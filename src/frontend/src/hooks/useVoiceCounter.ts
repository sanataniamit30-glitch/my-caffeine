import { useCallback, useEffect, useRef, useState } from "react";

const VOICE_STORAGE_KEY = "shri-radha-voice-enabled";
const RADHA_KEYWORD = "राधा";

// Typed wrappers for Web Speech API (not in all TS libs)
interface ISpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onresult: ((event: ISpeechRecognitionEvent) => void) | null;
  onerror: ((event: ISpeechRecognitionErrorEvent) => void) | null;
}

interface ISpeechRecognitionResult {
  readonly isFinal: boolean;
  readonly length: number;
  [index: number]: { transcript: string };
}

interface ISpeechRecognitionEvent {
  readonly resultIndex: number;
  readonly results: {
    readonly length: number;
    [index: number]: ISpeechRecognitionResult;
  };
}

interface ISpeechRecognitionErrorEvent {
  readonly error: string;
}

interface ISpeechRecognitionCtor {
  new (): ISpeechRecognition;
}

// Detect Web Speech API support
function isSpeechRecognitionSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    ("SpeechRecognition" in window || "webkitSpeechRecognition" in window)
  );
}

// Get the SpeechRecognition constructor
function getSpeechRecognitionCtor(): ISpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: ISpeechRecognitionCtor;
    webkitSpeechRecognition?: ISpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function loadVoiceEnabled(): boolean {
  try {
    return localStorage.getItem(VOICE_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export function saveVoiceEnabled(enabled: boolean) {
  try {
    localStorage.setItem(VOICE_STORAGE_KEY, String(enabled));
  } catch {
    // ignore
  }
}

interface UseVoiceCounterOptions {
  enabled: boolean;
  onIncrement: () => void;
}

export function useVoiceCounter({
  enabled,
  onIncrement,
}: UseVoiceCounterOptions) {
  const isSupported = isSpeechRecognitionSupported();
  const recognitionRef = useRef<ISpeechRecognition | null>(null);
  // Track whether we intentionally stopped (to prevent auto-restart)
  const intentionalStopRef = useRef(false);
  const enabledRef = useRef(enabled);
  const onIncrementRef = useRef(onIncrement);
  // Cooldown: timestamp of last increment — prevents double-counting single utterance
  const lastIncrementTimeRef = useRef<number>(0);
  const COOLDOWN_MS = 400;
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  useEffect(() => {
    onIncrementRef.current = onIncrement;
  }, [onIncrement]);

  const startRecognition = useCallback(() => {
    if (!isSupported) return;
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) return;

    // Stop existing instance if any
    if (recognitionRef.current) {
      intentionalStopRef.current = true;
      recognitionRef.current.abort();
      recognitionRef.current = null;
    }

    const recognition = new Ctor();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "hi-IN";
    recognition.maxAlternatives = 3;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: ISpeechRecognitionEvent) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        // Accept both interim and final results for faster response
        const result = event.results[i];
        // Check all alternatives for the keyword
        for (let j = 0; j < result.length; j++) {
          const transcript = result[j].transcript.trim().toLowerCase();
          if (transcript.includes(RADHA_KEYWORD.toLowerCase())) {
            const now = Date.now();
            // Cooldown: ignore if within 400ms of last detection (prevents double-counting)
            if (now - lastIncrementTimeRef.current >= COOLDOWN_MS) {
              lastIncrementTimeRef.current = now;
              onIncrementRef.current();
            }
            break; // count only once per result
          }
        }
      }
    };

    recognition.onerror = (event: ISpeechRecognitionErrorEvent) => {
      // 'no-speech' is normal, don't treat as fatal
      if (event.error === "no-speech") return;
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
      // Auto-restart if still enabled and not intentionally stopped
      if (enabledRef.current && !intentionalStopRef.current) {
        setTimeout(() => {
          if (enabledRef.current) {
            startRecognition();
          }
        }, 300);
      }
      intentionalStopRef.current = false;
    };

    intentionalStopRef.current = false;
    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      setIsListening(false);
    }
  }, [isSupported]);

  const stopRecognition = useCallback(() => {
    if (recognitionRef.current) {
      intentionalStopRef.current = true;
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsListening(false);
  }, []);

  // Start/stop based on enabled prop
  useEffect(() => {
    if (enabled && isSupported) {
      startRecognition();
    } else {
      stopRecognition();
    }
    return () => {
      // Cleanup on unmount
      if (recognitionRef.current) {
        intentionalStopRef.current = true;
        recognitionRef.current.abort();
        recognitionRef.current = null;
      }
    };
  }, [enabled, isSupported, startRecognition, stopRecognition]);

  return {
    isListening,
    isSupported,
  };
}
