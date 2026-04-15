import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { useSetMemberName } from "@/hooks/useLeaderboard";
import { useSettings } from "@/hooks/useSettings";
import { TEAM_MEMBERS } from "@/types";
import {
  AppWindow,
  CheckCircle2,
  ImageIcon,
  Loader2,
  Mic,
  MicOff,
  PenLine,
  Trash2,
  Upload,
  Vibrate,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

// ── helper: read file as base64 data-URL ──────────────────────────────────────
function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ── reusable section card ─────────────────────────────────────────────────────
function SettingsSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
      <div className="px-4 pt-4 pb-2">
        <h3
          className="text-sm font-bold text-primary uppercase tracking-wider"
          style={{ fontFamily: "var(--font-devanagari)" }}
        >
          {title}
        </h3>
      </div>
      <div className="px-4 pb-4 flex flex-col gap-3">{children}</div>
    </section>
  );
}

// ── row wrapper ───────────────────────────────────────────────────────────────
function SettingsRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5 border-b border-border/50 last:border-0">
      {children}
    </div>
  );
}

export default function SettingsPage({
  voiceEnabled,
  isVoiceSupported,
  toggleVoice,
}: {
  voiceEnabled: boolean;
  isVoiceSupported: boolean;
  toggleVoice: () => void;
}) {
  const {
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
  } = useSettings();

  const setMemberName = useSetMemberName();

  // pending image state (base64 preview before save)
  const [pendingLogo, setPendingLogo] = useState<{
    file: File;
    preview: string;
  } | null>(null);
  const [pendingIcon, setPendingIcon] = useState<{
    file: File;
    preview: string;
  } | null>(null);
  const [pendingBg, setPendingBg] = useState<{
    file: File;
    preview: string;
  } | null>(null);

  // name change state
  const activeMember = TEAM_MEMBERS.find(
    (m) => m.id === settings.activeMemberId,
  );
  const [nameHindi, setNameHindi] = useState(activeMember?.nameHindi ?? "");
  const [nameEnglish, setNameEnglish] = useState(
    activeMember?.nameEnglish ?? "",
  );
  const [isSavingName, setIsSavingName] = useState(false);

  // isSpeechSupported is passed via prop (isVoiceSupported)
  const isSpeechSupported = isVoiceSupported;

  const logoInputRef = useRef<HTMLInputElement>(null);
  const iconInputRef = useRef<HTMLInputElement>(null);
  const bgInputRef = useRef<HTMLInputElement>(null);

  // ── image pickers ──────────────────────────────────────────────────────────
  const handleLogoPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const preview = await readFileAsDataURL(file);
    setPendingLogo({ file, preview });
    e.target.value = "";
  };

  const handleIconPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const preview = await readFileAsDataURL(file);
    setPendingIcon({ file, preview });
    e.target.value = "";
  };

  const handleBgPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const preview = await readFileAsDataURL(file);
    setPendingBg({ file, preview });
    e.target.value = "";
  };

  // ── save handlers ──────────────────────────────────────────────────────────
  const saveLogo = async () => {
    if (!pendingLogo) return;
    await uploadLogoImage(pendingLogo.file);
    setPendingLogo(null);
    toast.success("लोगो सहेजा गया ✓", {
      description: "ऐप का लोगो अपडेट कर दिया गया।",
    });
  };

  const saveIcon = async () => {
    if (!pendingIcon) return;
    try {
      await resizeAndUploadIcon(pendingIcon.file);
      setPendingIcon(null);
      toast.success("ऐप आइकन सहेजा गया ✓", {
        description: "आइकन 1024×1024 में सहेज दिया गया।",
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "अज्ञात त्रुटि";
      toast.error("आइकन सहेजने में त्रुटि", {
        description: msg,
      });
    }
  };

  const saveBg = async () => {
    if (!pendingBg) return;
    try {
      await uploadBackgroundImage(pendingBg.file);
      setPendingBg(null);
      toast.success("प्रोफाइल फोटो सहेजी गई ✓");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "अज्ञात त्रुटि";
      toast.error("DP सहेजने में त्रुटि", {
        description: msg,
      });
    }
  };

  const removeBg = async () => {
    setPendingBg(null);
    await clearBackgroundImage();
    toast.success("प्रोफाइल फोटो हटाई गई", {
      description: "डिफ़ॉल्ट ग्रेडिएंट पृष्ठभूमि पुनः लागू होगी।",
    });
  };

  // ── name save handler ─────────────────────────────────────────────────────
  const handleSaveName = async () => {
    if (!nameHindi.trim() || !nameEnglish.trim()) {
      toast.error("कृपया दोनों नाम भरें");
      return;
    }
    setIsSavingName(true);
    try {
      await setMemberName.mutateAsync({
        memberId: settings.activeMemberId,
        nameHindi: nameHindi.trim(),
        nameEnglish: nameEnglish.trim(),
      });
      toast.success("नाम सफलतापूर्वक बदल दिया गया 🙏", {
        description: `${nameHindi.trim()} (${nameEnglish.trim()})`,
      });
    } catch {
      toast.error("नाम बदलने में त्रुटि हुई, पुनः प्रयास करें");
    } finally {
      setIsSavingName(false);
    }
  };

  // Update name fields when active member changes
  const handleMemberSelect = (memberId: string) => {
    updateSettings({ activeMemberId: memberId });
    const member = TEAM_MEMBERS.find((m) => m.id === memberId);
    if (member) {
      setNameHindi(member.nameHindi);
      setNameEnglish(member.nameEnglish);
    }
  };

  // ── speed label ───────────────────────────────────────────────────────────
  const speedLabel = (v: number) => {
    if (v <= 0.6) return "बहुत धीमी";
    if (v <= 1.2) return "धीमी";
    if (v <= 1.8) return "सामान्य";
    if (v <= 2.4) return "तेज़";
    return "बहुत तेज़";
  };

  const displayBgUrl = pendingBg?.preview ?? backgroundImageUrl;
  const displayLogoUrl = pendingLogo?.preview ?? logoImageUrl;
  const displayIconUrl = pendingIcon?.preview ?? iconImageUrl;

  return (
    <div
      className="flex flex-col min-h-full"
      style={{ background: "var(--background)" }}
      data-ocid="settings.page"
    >
      {/* ── Page header ── */}
      <div className="bg-card border-b border-border px-5 py-4 sticky top-0 z-10 shadow-sm">
        <h2
          className="text-xl font-bold text-foreground"
          style={{ fontFamily: "var(--font-devanagari)" }}
          data-ocid="settings.section"
        >
          व्यक्तिगत सेटिंग्स ⚙️
        </h2>
        <p
          className="text-xs text-muted-foreground mt-0.5"
          style={{ fontFamily: "var(--font-devanagari)" }}
        >
          ऐप को अपनी पसंद के अनुसार सेट करें
        </p>
      </div>

      <div className="px-4 py-5 flex flex-col gap-4">
        {/* ══════════════════════════════════════════════════════════════ */}
        {/* SECTION 1 — सदस्य चुनें */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <SettingsSection title="👤 सदस्य चुनें">
          <p
            className="text-xs text-muted-foreground -mt-1"
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            जिस सदस्य का काउंटर चलाना है उसे चुनें
          </p>
          <div className="flex flex-col gap-2 mt-1">
            {TEAM_MEMBERS.map((member, i) => {
              const isActive = settings.activeMemberId === member.id;
              return (
                <button
                  type="button"
                  key={member.id}
                  onClick={() => handleMemberSelect(member.id)}
                  data-ocid={`settings.member_select.${i + 1}`}
                  className={[
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all duration-200 text-left w-full",
                    isActive
                      ? "bg-primary/10 border-primary/40 shadow-sm"
                      : "bg-background border-border hover:border-primary/25 hover:bg-primary/5",
                  ].join(" ")}
                >
                  {/* Avatar circle */}
                  <div
                    className={[
                      "w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 transition-colors duration-200",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground",
                    ].join(" ")}
                    style={{ fontFamily: "var(--font-devanagari)" }}
                  >
                    {member.nameHindi.charAt(0)}
                  </div>

                  {/* Name & role */}
                  <div className="flex-1 min-w-0">
                    <p
                      className={[
                        "text-sm font-semibold leading-tight",
                        isActive ? "text-primary" : "text-foreground",
                      ].join(" ")}
                      style={{ fontFamily: "var(--font-devanagari)" }}
                    >
                      {member.nameHindi}
                      {member.isAdmin && (
                        <span className="ml-1.5 text-[10px] bg-primary/15 text-primary px-1.5 py-0.5 rounded-full">
                          एडमिन
                        </span>
                      )}
                    </p>
                    <p
                      className="text-xs text-muted-foreground mt-0.5"
                      style={{ fontFamily: "var(--font-devanagari)" }}
                    >
                      {member.nameEnglish} · {member.roleHindi}
                    </p>
                  </div>

                  {/* Check indicator */}
                  {isActive ? (
                    <CheckCircle2
                      size={18}
                      className="text-primary flex-shrink-0"
                    />
                  ) : (
                    <div className="w-[18px] h-[18px] rounded-full border-2 border-border flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </SettingsSection>

        {/* ══════════════════════════════════════════════════════════════ */}
        {/* SECTION 2 — अपना नाम बदलें */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <SettingsSection title="✏️ अपना नाम बदलें">
          <p
            className="text-xs text-muted-foreground -mt-1"
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            चुने हुए सदस्य ({activeMember?.nameHindi}) का नाम बदलें
          </p>

          <div className="flex flex-col gap-3 mt-1">
            {/* Hindi name */}
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="name-hindi"
                className="text-xs font-semibold text-foreground/80"
                style={{ fontFamily: "var(--font-devanagari)" }}
              >
                हिंदी नाम
              </Label>
              <Input
                id="name-hindi"
                value={nameHindi}
                onChange={(e) => setNameHindi(e.target.value)}
                placeholder="हिंदी में नाम लिखें"
                className="rounded-xl border-border focus:border-primary/50"
                style={{ fontFamily: "var(--font-devanagari)" }}
                data-ocid="settings.name_hindi_input"
              />
            </div>

            {/* English name */}
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="name-english"
                className="text-xs font-semibold text-foreground/80"
              >
                English Name
              </Label>
              <Input
                id="name-english"
                value={nameEnglish}
                onChange={(e) => setNameEnglish(e.target.value)}
                placeholder="Enter name in English"
                className="rounded-xl border-border focus:border-primary/50"
                data-ocid="settings.name_english_input"
              />
            </div>

            {/* Save button */}
            <Button
              type="button"
              onClick={handleSaveName}
              disabled={isSavingName || setMemberName.isPending}
              data-ocid="settings.name_save_button"
              className="w-full rounded-xl gap-2 font-semibold"
              style={{ fontFamily: "var(--font-devanagari)" }}
            >
              <PenLine size={15} />
              {isSavingName || setMemberName.isPending
                ? "सहेज रहे हैं..."
                : "नाम सहेजें"}
            </Button>
          </div>
        </SettingsSection>

        {/* ══════════════════════════════════════════════════════════════ */}
        {/* SECTION 3.5 — आवाज़ से गिनती */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <SettingsSection title="🎤 आवाज़ से गिनती">
          <SettingsRow>
            <div className="flex items-center gap-3 flex-1">
              {voiceEnabled ? (
                <Mic
                  size={18}
                  className={
                    isSpeechSupported
                      ? "text-primary flex-shrink-0"
                      : "text-muted-foreground flex-shrink-0"
                  }
                />
              ) : (
                <MicOff
                  size={18}
                  className="text-muted-foreground flex-shrink-0"
                />
              )}
              <div>
                <Label
                  htmlFor="voice-toggle"
                  className="text-sm font-medium cursor-pointer"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  "राधा" बोलकर जाप
                </Label>
                <p
                  className="text-xs text-muted-foreground"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  {isSpeechSupported
                    ? '"राधा" बोलने पर स्वतः गिनती बढ़ेगी'
                    : "आपका ब्राउज़र वॉइस को सपोर्ट नहीं करता"}
                </p>
              </div>
            </div>
            <Switch
              id="voice-toggle"
              checked={voiceEnabled}
              disabled={!isSpeechSupported}
              onCheckedChange={toggleVoice}
              data-ocid="settings.voice_switch"
            />
          </SettingsRow>

          {/* Hint about keyword */}
          {isSpeechSupported && (
            <div className="bg-primary/5 border border-primary/20 rounded-xl px-3 py-2.5">
              <p
                className="text-xs text-primary/80 leading-relaxed"
                style={{ fontFamily: "var(--font-devanagari)" }}
              >
                📿 काउंटर खोलकर "राधा" बोलें — बिना छुए गिनती बढ़ेगी। मोबाइल पर माइक
                की अनुमति देना ज़रूरी है।
              </p>
            </div>
          )}
        </SettingsSection>

        {/* ══════════════════════════════════════════════════════════════ */}
        {/* SECTION 4 — ध्वनि और स्पर्श */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <SettingsSection title="🔔 ध्वनि और स्पर्श">
          <SettingsRow>
            <div className="flex items-center gap-3 flex-1">
              {settings.soundEnabled ? (
                <Volume2 size={18} className="text-primary flex-shrink-0" />
              ) : (
                <VolumeX
                  size={18}
                  className="text-muted-foreground flex-shrink-0"
                />
              )}
              <div>
                <Label
                  htmlFor="sound-toggle"
                  className="text-sm font-medium cursor-pointer"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  घंटी ध्वनि
                </Label>
                <p
                  className="text-xs text-muted-foreground"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  हर जाप पर मधुर घंटी बजेगी
                </p>
              </div>
            </div>
            <Switch
              id="sound-toggle"
              checked={settings.soundEnabled}
              onCheckedChange={(v) => updateSettings({ soundEnabled: v })}
              data-ocid="settings.sound_switch"
            />
          </SettingsRow>

          <SettingsRow>
            <div className="flex items-center gap-3 flex-1">
              <Vibrate
                size={18}
                className={
                  settings.hapticEnabled
                    ? "text-primary flex-shrink-0"
                    : "text-muted-foreground flex-shrink-0"
                }
              />
              <div>
                <Label
                  htmlFor="haptic-toggle"
                  className="text-sm font-medium cursor-pointer"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  वाइब्रेशन (Haptic)
                </Label>
                <p
                  className="text-xs text-muted-foreground"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  स्पर्श पर हल्का कंपन महसूस होगा
                </p>
              </div>
            </div>
            <Switch
              id="haptic-toggle"
              checked={settings.hapticEnabled}
              onCheckedChange={(v) => updateSettings({ hapticEnabled: v })}
              data-ocid="settings.haptic_switch"
            />
          </SettingsRow>
        </SettingsSection>

        {/* ══════════════════════════════════════════════════════════════ */}
        {/* SECTION 4 — गति नियंत्रण */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <SettingsSection title="⚡ गति नियंत्रण">
          <div className="flex items-center gap-3 mb-1">
            <Zap size={18} className="text-primary flex-shrink-0" />
            <div className="flex-1">
              <p
                className="text-sm font-medium text-foreground"
                style={{ fontFamily: "var(--font-devanagari)" }}
              >
                स्वचालित जाप की गति
              </p>
              <p
                className="text-xs text-muted-foreground"
                style={{ fontFamily: "var(--font-devanagari)" }}
              >
                ऑटो-मोड में जाप की रफ़्तार
              </p>
            </div>
            {/* current value badge */}
            <div className="bg-primary/10 border border-primary/25 rounded-lg px-2.5 py-1 text-center min-w-[72px]">
              <p
                className="text-lg font-bold text-primary leading-none"
                style={{ fontFamily: "var(--font-devanagari)" }}
              >
                {settings.autoSpeed.toFixed(1)}x
              </p>
              <p
                className="text-[10px] text-primary/70 mt-0.5"
                style={{ fontFamily: "var(--font-devanagari)" }}
              >
                {speedLabel(settings.autoSpeed)}
              </p>
            </div>
          </div>

          <div className="px-1 pt-1 pb-2">
            <Slider
              min={0.5}
              max={3}
              step={0.1}
              value={[settings.autoSpeed]}
              onValueChange={([v]) => updateSettings({ autoSpeed: v })}
              className="w-full"
              data-ocid="settings.speed_slider"
            />
            <div className="flex justify-between mt-1.5">
              <span
                className="text-xs text-muted-foreground"
                style={{ fontFamily: "var(--font-devanagari)" }}
              >
                0.5x धीमा
              </span>
              <span
                className="text-xs text-muted-foreground"
                style={{ fontFamily: "var(--font-devanagari)" }}
              >
                3x तेज़
              </span>
            </div>
          </div>
        </SettingsSection>

        {/* ══════════════════════════════════════════════════════════════ */}
        {/* SECTION — ऐप आइकन बदलें */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <SettingsSection title="📱 ऐप आइकन बदलें">
          {/* Section description */}
          <p
            className="text-xs text-muted-foreground -mt-1"
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            अपनी गैलरी से फोटो चुनें — आइकन 1024×1024 में स्वचालित रूप से बदल जाएगा
          </p>

          <div className="flex items-center gap-4 py-1">
            {/* Current saved icon (circular) */}
            <div className="flex flex-col items-center gap-1.5">
              <div
                className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary/40 shadow-md flex-shrink-0 bg-primary/5"
                data-ocid="settings.app_icon_preview"
              >
                {displayIconUrl ? (
                  <img
                    src={displayIconUrl}
                    alt="ऐप आइकन पूर्वावलोकन"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-3xl select-none">
                    🙏
                  </div>
                )}
              </div>
              <span
                className="text-[10px] text-muted-foreground"
                style={{ fontFamily: "var(--font-devanagari)" }}
              >
                {displayIconUrl ? "वर्तमान आइकन" : "डिफ़ॉल्ट"}
              </span>
            </div>

            {/* Right side: info + upload button */}
            <div className="flex-1 flex flex-col gap-2.5">
              <div className="bg-primary/5 border border-primary/15 rounded-xl px-3 py-2">
                <div className="flex items-start gap-2">
                  <AppWindow
                    size={14}
                    className="text-primary mt-0.5 flex-shrink-0"
                  />
                  <p
                    className="text-[11px] text-primary/80 leading-relaxed"
                    style={{ fontFamily: "var(--font-devanagari)" }}
                  >
                    फोटो स्वयं ही वर्गाकार बनकर 1024×1024 पिक्सेल में बदल जाएगी —
                    धुंधलापन नहीं होगा
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => iconInputRef.current?.click()}
                disabled={isUploadingIcon}
                data-ocid="settings.app_icon_upload_button"
                className="gap-2 rounded-xl border-primary/30 text-primary hover:bg-primary/8 font-semibold"
                style={{ fontFamily: "var(--font-devanagari)" }}
              >
                {isUploadingIcon ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : (
                  <Upload size={13} />
                )}
                {isUploadingIcon ? "बदल रहे हैं..." : "गैलरी से चुनें"}
              </Button>
            </div>
          </div>

          {/* Pending selection banner */}
          {pendingIcon && (
            <div className="flex items-center gap-2 bg-primary/8 border border-primary/25 rounded-xl px-3 py-2.5 mt-1">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/30 flex-shrink-0">
                <img
                  src={pendingIcon.preview}
                  alt="नया आइकन"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className="text-xs font-semibold text-primary leading-tight"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  नया आइकन चुना गया
                </p>
                <p
                  className="text-[10px] text-primary/70 mt-0.5"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  सहेजने पर 1024×1024 में बदलेगा
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                onClick={saveIcon}
                disabled={isUploadingIcon}
                data-ocid="settings.app_icon_save_button"
                className="rounded-lg h-8 px-3 text-xs font-semibold flex-shrink-0 gap-1.5"
                style={{ fontFamily: "var(--font-devanagari)" }}
              >
                {isUploadingIcon ? (
                  <Loader2 size={12} className="animate-spin" />
                ) : null}
                {isUploadingIcon ? "सहेज रहे..." : "सहेजें"}
              </Button>
              <button
                type="button"
                onClick={() => setPendingIcon(null)}
                className="text-muted-foreground hover:text-foreground transition-colors ml-1 flex-shrink-0"
                aria-label="रद्द करें"
              >
                ✕
              </button>
            </div>
          )}

          <input
            ref={iconInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={handleIconPick}
          />
        </SettingsSection>

        {/* ══════════════════════════════════════════════════════════════ */}
        {/* SECTION 5 — ऐप की थीम */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <SettingsSection title="🖼️ ऐप की थीम">
          {/* Logo upload */}
          <div className="flex flex-col gap-3 py-2 border-b border-border/50">
            <div className="flex items-center gap-3">
              {/* Preview */}
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/30 flex-shrink-0 shadow-sm">
                {displayLogoUrl ? (
                  <img
                    src={displayLogoUrl}
                    alt="लोगो पूर्वावलोकन"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-primary/10 flex items-center justify-center text-2xl select-none">
                    🙏
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className="text-sm font-medium text-foreground"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  ऐप लोगो
                </p>
                <p
                  className="text-xs text-muted-foreground"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  हेडर में प्रदर्शित होगा
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => logoInputRef.current?.click()}
                disabled={isUploadingLogo}
                data-ocid="settings.logo_upload_button"
                className="gap-1.5 rounded-lg border-primary/30 text-primary hover:bg-primary/5 flex-shrink-0"
                style={{ fontFamily: "var(--font-devanagari)" }}
              >
                <Upload size={13} />
                चुनें
              </Button>
              <input
                ref={logoInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleLogoPick}
              />
            </div>

            {/* Pending save row */}
            {pendingLogo && (
              <div className="flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-xl px-3 py-2">
                <p
                  className="flex-1 text-xs text-primary"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  नया लोगो चुना गया — सहेजने के लिए दबाएँ
                </p>
                <Button
                  type="button"
                  size="sm"
                  onClick={saveLogo}
                  disabled={isUploadingLogo}
                  data-ocid="settings.logo_save_button"
                  className="rounded-lg h-7 px-3 text-xs font-semibold"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  {isUploadingLogo ? "सहेज रहे..." : "सहेजें"}
                </Button>
                <button
                  type="button"
                  onClick={() => setPendingLogo(null)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="रद्द करें"
                >
                  ✕
                </button>
              </div>
            )}
          </div>

          {/* Profile photo (DP) upload */}
          <div className="flex flex-col gap-3 py-2">
            <div className="flex items-center gap-3">
              {/* Circular DP preview */}
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/30 flex-shrink-0 shadow-sm">
                {displayBgUrl ? (
                  <img
                    src={displayBgUrl}
                    alt="प्रोफाइल फोटो पूर्वावलोकन"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/30 flex items-center justify-center">
                    <ImageIcon size={20} className="text-primary/50" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className="text-sm font-medium text-foreground"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  प्रोफाइल फोटो (DP)
                </p>
                <p
                  className="text-xs text-muted-foreground"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  काउंटर की पृष्ठभूमि एवं आपकी DP
                </p>
              </div>
              <div className="flex gap-1.5 flex-shrink-0">
                {displayBgUrl && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={removeBg}
                    data-ocid="settings.bg_remove_button"
                    className="gap-1 rounded-lg border-destructive/30 text-destructive hover:bg-destructive/5 h-8 px-2"
                    aria-label="DP हटाएँ"
                  >
                    <Trash2 size={13} />
                  </Button>
                )}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => bgInputRef.current?.click()}
                  disabled={isUploadingBg}
                  data-ocid="settings.bg_upload_button"
                  className="gap-1.5 rounded-lg border-primary/30 text-primary hover:bg-primary/5 h-8 px-2.5"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  <Upload size={13} />
                  चुनें
                </Button>
              </div>
              <input
                ref={bgInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleBgPick}
              />
            </div>

            {/* Pending save row */}
            {pendingBg && (
              <div className="flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-xl px-3 py-2">
                <p
                  className="flex-1 text-xs text-primary"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  नई DP चुनी गई — सहेजने के लिए दबाएँ
                </p>
                <Button
                  type="button"
                  size="sm"
                  onClick={saveBg}
                  disabled={isUploadingBg}
                  data-ocid="settings.bg_save_button"
                  className="rounded-lg h-7 px-3 text-xs font-semibold gap-1"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  {isUploadingBg ? (
                    <Loader2 size={11} className="animate-spin" />
                  ) : null}
                  {isUploadingBg ? "सहेज रहे..." : "सहेजें"}
                </Button>
                <button
                  type="button"
                  onClick={() => setPendingBg(null)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="रद्द करें"
                >
                  ✕
                </button>
              </div>
            )}

            {/* Reset to default note */}
            {!displayBgUrl && !pendingBg && (
              <p
                className="text-xs text-muted-foreground italic"
                style={{ fontFamily: "var(--font-devanagari)" }}
              >
                अभी डिफ़ॉल्ट ग्रेडिएंट पृष्ठभूमि उपयोग हो रही है
              </p>
            )}
          </div>
        </SettingsSection>

        {/* ══════════════════════════════════════════════════════════════ */}
        {/* DIVIDER + footer */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <Separator className="my-1" />

        {/* App version footer */}
        <div className="text-center py-2" data-ocid="settings.version_info">
          <p
            className="text-xs text-muted-foreground font-medium"
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            संस्करण 1.0 | श्री राधा जाप ऐप
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1.5">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
