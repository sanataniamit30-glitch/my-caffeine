import { type Backend, createActor } from "@/backend";
import type { AppSettings } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useCallback, useEffect, useState } from "react";

const SETTINGS_KEY = "shri-radha-settings";

function loadLocalSettings(): AppSettings {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (stored) return JSON.parse(stored) as AppSettings;
  } catch {
    // ignore
  }
  return {
    hapticEnabled: true,
    autoSpeed: 1,
    activeMemberId: "amit",
    soundEnabled: true,
  };
}

function saveLocalSettings(settings: AppSettings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

/** Center-crop an image file and resize to targetSize × targetSize.
 *  Returns a Blob (JPEG, quality 0.92).
 *  Includes timeout (10s) and full error handling so it never hangs. */
function resizeImageToSquare(file: File, targetSize = 1024): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    let settled = false;

    // Timeout guard — 10 seconds max
    const timeoutId = setTimeout(() => {
      if (settled) return;
      settled = true;
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Image resize timed out"));
    }, 10000);

    const cleanup = () => {
      clearTimeout(timeoutId);
      URL.revokeObjectURL(objectUrl);
    };

    img.onload = () => {
      if (settled) return;
      cleanup();

      try {
        const { naturalWidth: w, naturalHeight: h } = img;
        if (!w || !h) {
          settled = true;
          reject(new Error("Image has zero dimensions"));
          return;
        }
        const side = Math.min(w, h);
        const sx = Math.floor((w - side) / 2);
        const sy = Math.floor((h - side) / 2);

        const canvas = document.createElement("canvas");
        canvas.width = targetSize;
        canvas.height = targetSize;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          settled = true;
          reject(new Error("Canvas 2D context unavailable"));
          return;
        }

        ctx.drawImage(img, sx, sy, side, side, 0, 0, targetSize, targetSize);

        // toBlob timeout guard — 5 more seconds
        const blobTimeout = setTimeout(() => {
          if (settled) return;
          settled = true;
          reject(new Error("Canvas toBlob timed out"));
        }, 5000);

        canvas.toBlob(
          (blob) => {
            clearTimeout(blobTimeout);
            if (settled) return;
            settled = true;
            if (blob) resolve(blob);
            else reject(new Error("Canvas toBlob returned null"));
          },
          "image/jpeg",
          0.92,
        );
      } catch (err) {
        if (!settled) {
          settled = true;
          reject(err instanceof Error ? err : new Error("Canvas draw failed"));
        }
      }
    };

    img.onerror = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error("Image failed to load — check file format"));
    };

    img.src = objectUrl;
  });
}

export function useSettings() {
  const { actor, isFetching } = useActor<Backend>(createActor);
  const [settings, setSettings] = useState<AppSettings>(loadLocalSettings);
  const [logoImageUrl, setLogoImageUrl] = useState<string | null>(null);
  const [iconImageUrl, setIconImageUrl] = useState<string | null>(null);
  const [backgroundImageUrl, setBackgroundImageUrl] = useState<string | null>(
    null,
  );
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [isUploadingIcon, setIsUploadingIcon] = useState(false);
  const [isUploadingBg, setIsUploadingBg] = useState(false);

  // Load images from backend
  useEffect(() => {
    if (!actor || isFetching) return;
    const backendActor = actor as unknown as {
      getAppLogo: () => Promise<{ __kind__: string; value?: number[] }>;
      getAppIcon: () => Promise<{ __kind__: string; value?: number[] }>;
      getMemberBackground: (
        id: string,
      ) => Promise<{ __kind__: string; value?: number[] }>;
    };

    backendActor
      .getAppLogo()
      .then((result) => {
        if (result.__kind__ === "Some" && result.value) {
          const blob = new Blob([new Uint8Array(result.value)], {
            type: "image/jpeg",
          });
          setLogoImageUrl(URL.createObjectURL(blob));
        }
      })
      .catch(() => {});

    // Try to load separate app icon; fall back to logo slot if not available
    backendActor
      .getAppIcon?.()
      .then((result) => {
        if (result.__kind__ === "Some" && result.value) {
          const blob = new Blob([new Uint8Array(result.value)], {
            type: "image/jpeg",
          });
          setIconImageUrl(URL.createObjectURL(blob));
        }
      })
      .catch(() => {
        // getAppIcon not available — no icon set yet
      });

    backendActor
      .getMemberBackground(settings.activeMemberId)
      .then((result) => {
        if (result.__kind__ === "Some" && result.value) {
          const blob = new Blob([new Uint8Array(result.value)], {
            type: "image/jpeg",
          });
          setBackgroundImageUrl(URL.createObjectURL(blob));
        }
      })
      .catch(() => {});
  }, [actor, isFetching, settings.activeMemberId]);

  const updateSettings = useCallback(
    async (updates: Partial<AppSettings>) => {
      const next = { ...settings, ...updates };
      setSettings(next);
      saveLocalSettings(next);
      if (actor && !isFetching) {
        try {
          await (
            actor as unknown as {
              updateMemberSettings: (
                id: string,
                settings: { hapticEnabled: boolean; autoSpeed: number },
              ) => Promise<void>;
            }
          ).updateMemberSettings(next.activeMemberId, {
            hapticEnabled: next.hapticEnabled,
            autoSpeed: next.autoSpeed,
          });
        } catch {
          // local-only fallback is fine
        }
      }
    },
    [actor, isFetching, settings],
  );

  const uploadLogoImage = useCallback(
    async (file: File) => {
      if (!actor || isFetching) return;
      setIsUploadingLogo(true);
      try {
        const arrayBuffer = await file.arrayBuffer();
        const bytes = Array.from(new Uint8Array(arrayBuffer));
        await (
          actor as unknown as {
            setAppLogo: (data: number[]) => Promise<void>;
          }
        ).setAppLogo(bytes);
        setLogoImageUrl(URL.createObjectURL(file));
      } catch {
        // ignore
      } finally {
        setIsUploadingLogo(false);
      }
    },
    [actor, isFetching],
  );

  /**
   * Center-crops the given File to a square, resizes it to 1024×1024,
   * then uploads as the app icon via setAppLogo (or setAppIcon if available).
   * Throws on failure so callers can show error state.
   */
  const resizeAndUploadIcon = useCallback(
    async (file: File) => {
      if (!actor || isFetching) return;
      setIsUploadingIcon(true);
      try {
        const resizedBlob = await resizeImageToSquare(file, 1024);
        const arrayBuffer = await resizedBlob.arrayBuffer();
        const bytes = Array.from(new Uint8Array(arrayBuffer));

        const backendActor = actor as unknown as {
          setAppIcon?: (data: number[]) => Promise<void>;
          setAppLogo: (data: number[]) => Promise<void>;
        };

        // Use setAppIcon if the backend exposes it; otherwise fall back to setAppLogo
        if (typeof backendActor.setAppIcon === "function") {
          await backendActor.setAppIcon(bytes);
        } else {
          await backendActor.setAppLogo(bytes);
          setLogoImageUrl(URL.createObjectURL(resizedBlob));
        }

        setIconImageUrl(URL.createObjectURL(resizedBlob));
      } finally {
        setIsUploadingIcon(false);
      }
    },
    [actor, isFetching],
  );

  const uploadBackgroundImage = useCallback(
    async (file: File) => {
      if (!actor || isFetching) return;
      setIsUploadingBg(true);
      try {
        const arrayBuffer = await file.arrayBuffer();
        const bytes = Array.from(new Uint8Array(arrayBuffer));
        await (
          actor as unknown as {
            setMemberBackground: (id: string, data: number[]) => Promise<void>;
          }
        ).setMemberBackground(settings.activeMemberId, bytes);
        setBackgroundImageUrl(URL.createObjectURL(file));
      } catch (err) {
        setIsUploadingBg(false);
        throw err;
      }
      setIsUploadingBg(false);
    },
    [actor, isFetching, settings.activeMemberId],
  );

  const clearBackgroundImage = useCallback(async () => {
    if (!actor || isFetching) {
      setBackgroundImageUrl(null);
      return;
    }
    try {
      await (
        actor as unknown as {
          setMemberBackground: (id: string, data: number[]) => Promise<void>;
        }
      ).setMemberBackground(settings.activeMemberId, []);
      setBackgroundImageUrl(null);
    } catch {
      setBackgroundImageUrl(null);
    }
  }, [actor, isFetching, settings.activeMemberId]);

  const triggerHaptic = useCallback(() => {
    if (settings.hapticEnabled && "vibrate" in navigator) {
      navigator.vibrate(12);
    }
  }, [settings.hapticEnabled]);

  return {
    settings,
    updateSettings,
    logoImageUrl,
    iconImageUrl,
    backgroundImageUrl,
    isUploadingLogo,
    isUploadingIcon,
    isUploadingBg,
    uploadLogoImage,
    resizeAndUploadIcon,
    uploadBackgroundImage,
    clearBackgroundImage,
    triggerHaptic,
  };
}
