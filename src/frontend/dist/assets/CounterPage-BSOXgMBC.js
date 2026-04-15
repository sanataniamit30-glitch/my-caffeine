import { c as createLucideIcon, T as TEAM_MEMBERS, r as reactExports, f as formatIndianNumber, j as jsxRuntimeExports } from "./index-DpPyyYJT.js";
import { B as Button } from "./button-DpE1xKjG.js";
import { M as MicOff, a as Mic, I as Input, S as Slider } from "./slider-t0p1LXuv.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
];
const Pause = createLucideIcon("pause", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
const Pencil = createLucideIcon("pencil", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]];
const Play = createLucideIcon("play", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
function playBell() {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.setValueAtTime(1047, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(523, ctx.currentTime + 0.6);
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 0.7);
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(1568, ctx.currentTime);
    gain2.gain.setValueAtTime(0.1, ctx.currentTime);
    gain2.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 0.4);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.7);
    osc2.start(ctx.currentTime);
    osc2.stop(ctx.currentTime + 0.4);
  } catch {
  }
}
function MalaBeads({ count }) {
  const TOTAL = 108;
  const filled = count % TOTAL === 0 && count > 0 ? TOTAL : count % TOTAL;
  const cx = 130;
  const cy = 130;
  const r = 118;
  const beads = Array.from({ length: TOTAL }, (_, i) => {
    const angle = i / TOTAL * 2 * Math.PI - Math.PI / 2;
    const x = Math.round((cx + r * Math.cos(angle)) * 100) / 100;
    const y = Math.round((cy + r * Math.sin(angle)) * 100) / 100;
    const isActive = i < filled;
    const isLast = i === filled - 1;
    return { x, y, isActive, isLast, pos: i };
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      viewBox: "0 0 260 260",
      width: "260",
      height: "260",
      "aria-hidden": "true",
      className: "absolute inset-0 pointer-events-none",
      children: beads.map((bead) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "circle",
        {
          cx: bead.x,
          cy: bead.y,
          r: bead.isLast ? 4.5 : 3,
          fill: bead.isActive ? bead.isLast ? "oklch(0.6 0.18 38)" : "oklch(0.72 0.16 38)" : "oklch(0.88 0.03 70)",
          opacity: bead.isActive ? 1 : 0.6
        },
        `bead-pos-${bead.pos}`
      ))
    }
  );
}
function getSpeedLabel(speed) {
  if (speed <= 1) return "धीमा";
  if (speed <= 2.5) return "मध्यम";
  return "तेज़";
}
function MicPulseIndicator() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/15 border border-red-400/40 animate-pulse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-red-500 animate-pulse" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "text-xs font-semibold text-red-600",
        style: { fontFamily: "var(--font-devanagari)" },
        children: 'सुन रहा है... "राधा"'
      }
    )
  ] });
}
const FLOAT_VARIANTS = [
  "animate-radha-float",
  "animate-radha-float-r",
  "animate-radha-float-wide"
];
function CounterPage({
  activeMemberId,
  hapticEnabled,
  defaultAutoSpeed,
  soundEnabled,
  japaCounter,
  voiceEnabled,
  isListening,
  isVoiceSupported,
  toggleVoice
}) {
  const member = TEAM_MEMBERS.find((m) => m.id === activeMemberId) ?? TEAM_MEMBERS[0];
  const [isEditingCount, setIsEditingCount] = reactExports.useState(false);
  const [editValue, setEditValue] = reactExports.useState("");
  const [ripples, setRipples] = reactExports.useState([]);
  const rippleCounter = reactExports.useRef(0);
  const editInputRef = reactExports.useRef(null);
  const [floatingWords, setFloatingWords] = reactExports.useState([]);
  const floatCounter = reactExports.useRef(0);
  const [isShareOpen, setIsShareOpen] = reactExports.useState(false);
  const [shareMessage, setShareMessage] = reactExports.useState("");
  const [copySuccess, setCopySuccess] = reactExports.useState(false);
  const {
    count,
    isAutoMode,
    autoSpeed,
    isAnimating,
    increment,
    setCountManual,
    reset,
    setIsAutoMode,
    setAutoSpeed
  } = japaCounter;
  reactExports.useEffect(() => {
    setAutoSpeed(defaultAutoSpeed);
  }, [defaultAutoSpeed, setAutoSpeed]);
  const triggerRipple = reactExports.useCallback(() => {
    rippleCounter.current += 1;
    const id = rippleCounter.current;
    setRipples((prev) => [...prev, id]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r !== id)), 700);
  }, []);
  const handleTap = reactExports.useCallback(() => {
    if (isAutoMode || isEditingCount) return;
    increment(1);
    if (hapticEnabled && "vibrate" in navigator) navigator.vibrate(50);
    if (soundEnabled) playBell();
    triggerRipple();
  }, [
    isAutoMode,
    isEditingCount,
    increment,
    hapticEnabled,
    soundEnabled,
    triggerRipple
  ]);
  const prevCount = reactExports.useRef(count);
  reactExports.useEffect(() => {
    if (isAutoMode && count !== prevCount.current) {
      if (soundEnabled) playBell();
      if (hapticEnabled && "vibrate" in navigator) navigator.vibrate(30);
      triggerRipple();
    }
    prevCount.current = count;
  }, [count, isAutoMode, hapticEnabled, soundEnabled, triggerRipple]);
  reactExports.useEffect(() => {
    if (isEditingCount) {
      setTimeout(() => {
        var _a;
        return (_a = editInputRef.current) == null ? void 0 : _a.focus();
      }, 50);
    }
  }, [isEditingCount]);
  const openEditModal = reactExports.useCallback(
    (e) => {
      e.stopPropagation();
      if (isAutoMode) return;
      setEditValue(String(count));
      setIsEditingCount(true);
    },
    [isAutoMode, count]
  );
  const handleEditSubmit = reactExports.useCallback(() => {
    const parsed = Number.parseInt(editValue.replace(/[^0-9]/g, ""), 10);
    if (!Number.isNaN(parsed) && parsed >= 0) {
      setCountManual(parsed);
    }
    setIsEditingCount(false);
    setEditValue("");
  }, [editValue, setCountManual]);
  const handleEditCancel = reactExports.useCallback(() => {
    setIsEditingCount(false);
    setEditValue("");
  }, []);
  const handleReset = reactExports.useCallback(() => {
    reset();
    setIsAutoMode(false);
  }, [reset, setIsAutoMode]);
  const handleScreenTap = reactExports.useCallback(
    (e) => {
      if (e.currentTarget !== e.target) return;
      handleTap();
    },
    [handleTap]
  );
  const handleNameTap = reactExports.useCallback((e) => {
    var _a;
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const containerRect = (_a = e.currentTarget.closest('[data-ocid="counter.page"]')) == null ? void 0 : _a.getBoundingClientRect();
    if (!containerRect) return;
    floatCounter.current += 1;
    const id = floatCounter.current;
    const x = rect.left - containerRect.left + rect.width / 2 + (Math.random() - 0.5) * 50;
    const y = rect.top - containerRect.top - 4;
    const variant = FLOAT_VARIANTS[Math.floor(Math.random() * FLOAT_VARIANTS.length)];
    const duration = `${(1.8 + Math.random() * 0.45).toFixed(2)}s`;
    const sizes = ["1.2rem", "1.35rem", "1.4rem", "1.5rem"];
    const size = sizes[Math.floor(Math.random() * sizes.length)];
    setFloatingWords((prev) => [
      ...prev,
      { id, x, y, variant, duration, size }
    ]);
    setTimeout(
      () => setFloatingWords((prev) => prev.filter((w) => w.id !== id)),
      2400
    );
  }, []);
  const openShareModal = reactExports.useCallback(
    (e) => {
      e.stopPropagation();
      setShareMessage(
        `राधे राधे! आज मैंने ${formatIndianNumber(count)} राधा नाम का जाप किया। 🙏 श्री राधा जाप ऐप से`
      );
      setCopySuccess(false);
      setIsShareOpen(true);
    },
    [count]
  );
  const handleWhatsApp = reactExports.useCallback(() => {
    const encoded = encodeURIComponent(shareMessage);
    window.open(`https://wa.me/?text=${encoded}`, "_blank");
  }, [shareMessage]);
  const handleCopy = reactExports.useCallback(() => {
    navigator.clipboard.writeText(shareMessage).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2e3);
    });
  }, [shareMessage]);
  const memberDisplayName = `${member.nameHindi} जी का जाप`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "main",
    {
      className: "relative flex flex-col items-center min-h-full select-none overflow-hidden",
      "data-ocid": "counter.page",
      onClick: handleScreenTap,
      onKeyDown: () => {
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none opacity-[0.04]",
            style: {
              backgroundImage: "radial-gradient(circle at 25% 25%, oklch(0.6 0.18 38) 0%, transparent 50%), radial-gradient(circle at 75% 75%, oklch(0.68 0.14 18) 0%, transparent 50%)"
            }
          }
        ),
        floatingWords.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: w.variant,
            style: {
              left: w.x,
              top: w.y,
              "--float-duration": w.duration,
              "--float-size": w.size
            },
            "aria-hidden": "true",
            children: "श्री राधा"
          },
          w.id
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "w-full flex items-center justify-between px-4 pt-4 pb-2 pointer-events-none",
            onClick: (e) => e.stopPropagation(),
            onKeyDown: (e) => e.stopPropagation(),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "flex items-center gap-2 bg-secondary/20 px-5 py-2 rounded-full border border-secondary/40 shadow-warm pointer-events-auto cursor-pointer active:scale-95 transition-bounce",
                  onClick: handleNameTap,
                  "data-ocid": "counter.member_name_button",
                  "aria-label": "राधा नाम देखें",
                  title: "नाम छूने पर राधा नाम उड़ेगा",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-primary animate-pulse" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-sm font-semibold text-foreground/90",
                        style: { fontFamily: "var(--font-devanagari)" },
                        children: memberDisplayName
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-auto", children: !isVoiceSupported ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  title: "आपके ब्राउज़र में वॉइस सुविधा उपलब्ध नहीं है",
                  className: "w-11 h-11 flex items-center justify-center rounded-full border border-border/50 bg-muted/60 cursor-not-allowed opacity-50",
                  "data-ocid": "counter.voice_toggle",
                  "aria-disabled": "true",
                  "aria-label": "वॉइस उपलब्ध नहीं",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(MicOff, { size: 18, className: "text-muted-foreground" })
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: toggleVoice,
                  "data-ocid": "counter.voice_toggle",
                  "aria-label": voiceEnabled ? "आवाज़ बंद करें" : "आवाज़ से जाप शुरू करें",
                  "aria-pressed": voiceEnabled,
                  className: [
                    "w-11 h-11 flex items-center justify-center rounded-full border transition-all duration-200",
                    voiceEnabled ? "bg-red-500/15 border-red-400/50 text-red-600 hover:bg-red-500/25" : "bg-card border-border/60 text-muted-foreground hover:border-primary/40 hover:text-primary hover:bg-primary/5"
                  ].join(" "),
                  children: voiceEnabled ? /* @__PURE__ */ jsxRuntimeExports.jsx(Mic, { size: 18 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MicOff, { size: 18 })
                }
              ) })
            ]
          }
        ),
        isListening && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "pointer-events-none mb-1",
            onClick: (e) => e.stopPropagation(),
            onKeyDown: (e) => e.stopPropagation(),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(MicPulseIndicator, {})
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center gap-3 flex-1 justify-center w-full pointer-events-none",
            onClick: (e) => e.stopPropagation(),
            onKeyDown: (e) => e.stopPropagation(),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center justify-center pointer-events-none", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute", style: { width: 260, height: 260 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(MalaBeads, { count }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute w-56 h-56 mandala-ring opacity-50 pointer-events-none" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute w-48 h-48 mandala-ring-inner opacity-60 pointer-events-none" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: (e) => {
                      e.stopPropagation();
                      if (!isAutoMode && !isEditingCount) handleTap();
                    },
                    disabled: isAutoMode,
                    "data-ocid": "counter.tap_button",
                    "aria-label": "जाप करें — स्पर्श करके जाप गिनें",
                    className: [
                      "relative w-44 h-44 rounded-full bg-primary flex flex-col items-center justify-center z-10",
                      "shadow-glow-saffron focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/50",
                      isAutoMode ? "animate-japa-pulse cursor-default" : "active:scale-95 cursor-pointer hover:brightness-105 transition-bounce pointer-events-auto"
                    ].join(" "),
                    children: [
                      ripples.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "absolute inset-0 rounded-full border-4 border-primary/40 animate-ripple pointer-events-none"
                        },
                        id
                      )),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-xs text-primary-foreground/70 mb-0.5 tracking-widest",
                          style: { fontFamily: "var(--font-devanagari)", fontSize: "10px" },
                          children: "जप संख्या"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: [
                            "text-japa-counter",
                            isAnimating ? "animate-count-pop" : ""
                          ].join(" "),
                          "data-ocid": "counter.count_display",
                          children: count
                        }
                      ),
                      isListening && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-3 right-3 w-3 h-3 rounded-full bg-red-500 border-2 border-primary-foreground animate-pulse" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-lg text-foreground/70 mt-1",
                  style: { fontFamily: "var(--font-devanagari)" },
                  children: "🙏 राधे राधे"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontFamily: "var(--font-devanagari)" }, children: [
                  "माला: ",
                  count % 108 === 0 && count > 0 ? 108 : count % 108,
                  " / 108"
                ] }),
                count >= 108 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "ml-2 text-primary font-semibold",
                    style: { fontFamily: "var(--font-devanagari)" },
                    children: [
                      "(",
                      Math.floor(count / 108),
                      " माला पूर्ण)"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pointer-events-auto", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: openEditModal,
                    disabled: isAutoMode,
                    "data-ocid": "counter.edit_count_button",
                    "aria-label": "संख्या बदलें",
                    className: [
                      "flex flex-col items-center gap-1 px-4 py-2 rounded-2xl",
                      "border border-border/60 bg-card/70 shadow-sm transition-smooth",
                      isAutoMode ? "opacity-40 cursor-not-allowed" : "hover:bg-card hover:border-primary/40 hover:shadow-warm active:scale-95 cursor-pointer"
                    ].join(" "),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 16, className: "text-primary" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-xs text-muted-foreground",
                          style: { fontFamily: "var(--font-devanagari)" },
                          children: "संख्या बदलें"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: openShareModal,
                    "data-ocid": "counter.share_button",
                    "aria-label": "दोस्त को भेजें",
                    className: "flex flex-col items-center gap-1 px-4 py-2 rounded-2xl border border-border/60 bg-card/70 shadow-sm transition-smooth hover:bg-card hover:border-primary/40 hover:shadow-warm active:scale-95 cursor-pointer",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 16, className: "text-primary" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-xs text-muted-foreground",
                          style: { fontFamily: "var(--font-devanagari)" },
                          children: "दोस्त को भेजें"
                        }
                      )
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        isEditingCount && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm",
            onClick: (e) => e.stopPropagation(),
            onKeyDown: (e) => e.stopPropagation(),
            "data-ocid": "counter.edit_dialog",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-3xl shadow-warm-lg p-6 mx-6 w-full max-w-xs flex flex-col items-center gap-4 border border-border/60", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h2",
                {
                  className: "text-base font-semibold text-foreground",
                  style: { fontFamily: "var(--font-devanagari)" },
                  children: "संख्या बदलें"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs text-muted-foreground text-center",
                  style: { fontFamily: "var(--font-devanagari)" },
                  children: "नई जाप संख्या दर्ज करें"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  ref: editInputRef,
                  type: "number",
                  value: editValue,
                  onChange: (e) => setEditValue(e.target.value),
                  onKeyDown: (e) => {
                    if (e.key === "Enter") handleEditSubmit();
                    if (e.key === "Escape") handleEditCancel();
                  },
                  "data-ocid": "counter.edit_input",
                  className: "w-full text-center text-xl font-bold h-14 rounded-2xl border-primary/30 focus:border-primary",
                  placeholder: "संख्या"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 w-full", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    onClick: handleEditCancel,
                    "data-ocid": "counter.edit_cancel_button",
                    className: "flex-1 rounded-full",
                    style: { fontFamily: "var(--font-devanagari)" },
                    children: "रद्द"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    onClick: handleEditSubmit,
                    "data-ocid": "counter.edit_confirm_button",
                    className: "flex-1 rounded-full",
                    style: { fontFamily: "var(--font-devanagari)" },
                    children: "ठीक है"
                  }
                )
              ] })
            ] })
          }
        ),
        isShareOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 z-50 flex items-end justify-center bg-background/80 backdrop-blur-sm",
            onClick: (e) => {
              if (e.currentTarget === e.target) setIsShareOpen(false);
            },
            onKeyDown: (e) => e.stopPropagation(),
            "data-ocid": "counter.share_dialog",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-t-3xl shadow-warm-lg p-6 w-full max-w-md flex flex-col gap-4 border-t border-border/60 animate-in slide-in-from-bottom-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h2",
                  {
                    className: "text-base font-semibold text-foreground",
                    style: { fontFamily: "var(--font-devanagari)" },
                    children: "🙏 दोस्त को भेजें"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setIsShareOpen(false),
                    "data-ocid": "counter.share_close_button",
                    "aria-label": "बंद करें",
                    className: "w-8 h-8 flex items-center justify-center rounded-full border border-border/60 bg-muted/50 hover:bg-muted transition-smooth",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14, className: "text-muted-foreground" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "share-message",
                    className: "text-xs font-medium text-muted-foreground",
                    style: { fontFamily: "var(--font-devanagari)" },
                    children: "संदेश लिखें"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    id: "share-message",
                    value: shareMessage,
                    onChange: (e) => setShareMessage(e.target.value),
                    rows: 3,
                    "data-ocid": "counter.share_textarea",
                    className: "w-full rounded-2xl border border-input bg-background px-3 py-2.5 text-sm text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-smooth",
                    style: { fontFamily: "var(--font-devanagari)" },
                    placeholder: "राधा राधा! आज मैंने X जाप किए 🙏"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: handleWhatsApp,
                    "data-ocid": "counter.share_whatsapp_button",
                    className: "flex items-center justify-center gap-2.5 w-full h-12 rounded-full bg-[oklch(0.52_0.18_148)] hover:brightness-105 active:scale-[0.98] transition-smooth text-white font-semibold text-sm shadow-warm",
                    style: { fontFamily: "var(--font-devanagari)" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "svg",
                        {
                          viewBox: "0 0 24 24",
                          width: "18",
                          height: "18",
                          fill: "currentColor",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" })
                        }
                      ),
                      "WhatsApp पर भेजें"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: handleCopy,
                    "data-ocid": "counter.share_copy_button",
                    className: [
                      "flex items-center justify-center gap-2.5 w-full h-12 rounded-full border font-semibold text-sm transition-smooth active:scale-[0.98]",
                      copySuccess ? "bg-primary/10 border-primary/50 text-primary" : "bg-card border-border/60 text-foreground hover:border-primary/40 hover:bg-primary/5"
                    ].join(" "),
                    style: { fontFamily: "var(--font-devanagari)" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 16 }),
                      copySuccess ? "कॉपी हो गया ✓" : "Copy करें"
                    ]
                  }
                )
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "w-full max-w-sm flex flex-col gap-3 px-4 pb-4 pointer-events-auto",
            onClick: (e) => e.stopPropagation(),
            onKeyDown: (e) => e.stopPropagation(),
            children: [
              isAutoMode && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-warm-card p-4 rounded-2xl shadow-warm animate-in fade-in slide-in-from-bottom-2",
                  "data-ocid": "counter.speed_panel",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          className: "text-sm font-medium text-foreground",
                          style: { fontFamily: "var(--font-devanagari)" },
                          children: [
                            "गति: ",
                            autoSpeed.toFixed(1),
                            " / सेकंड"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-xs font-semibold text-primary px-2 py-0.5 bg-primary/10 rounded-full",
                          style: { fontFamily: "var(--font-devanagari)" },
                          children: getSpeedLabel(autoSpeed)
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Slider,
                      {
                        min: 0.5,
                        max: 3,
                        step: 0.5,
                        value: [autoSpeed],
                        onValueChange: ([v]) => setAutoSpeed(v),
                        "data-ocid": "counter.speed_slider",
                        className: "w-full"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground mt-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--font-devanagari)" }, children: "धीमा" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--font-devanagari)" }, children: "मध्यम" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--font-devanagari)" }, children: "तेज़" })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    onClick: handleTap,
                    disabled: isAutoMode,
                    "data-ocid": "counter.japa_button",
                    variant: "default",
                    className: "flex-1 h-12 text-base rounded-full shadow-warm-lg gap-2 transition-bounce",
                    style: { fontFamily: "var(--font-devanagari)" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "📿" }),
                      "जाप करें"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    onClick: () => setIsAutoMode(!isAutoMode),
                    "data-ocid": "counter.auto_toggle",
                    variant: isAutoMode ? "default" : "outline",
                    className: [
                      "h-12 px-4 rounded-full gap-2 transition-smooth",
                      isAutoMode ? "bg-accent text-accent-foreground hover:bg-accent/90 shadow-warm" : "border-primary/30 text-primary hover:bg-primary/5"
                    ].join(" "),
                    style: { fontFamily: "var(--font-devanagari)" },
                    children: [
                      isAutoMode ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 16 }),
                      isAutoMode ? "रुकें" : "ऑटो"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  onClick: handleReset,
                  "data-ocid": "counter.reset_button",
                  className: "w-full h-10 rounded-full text-muted-foreground border-border hover:border-destructive hover:text-destructive transition-smooth gap-2",
                  style: { fontFamily: "var(--font-devanagari)" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { size: 14 }),
                    "रीसेट"
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
export {
  CounterPage as default
};
