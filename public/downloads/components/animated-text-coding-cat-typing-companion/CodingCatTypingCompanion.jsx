// Usage:
import { CatLaptopInput } from "./CatLaptopInput";

<CatLaptopInput
  sleepDelay={1800}
  placeholder="Type something to wake the coding cat..."
  enableSfx={true}
  onStateChange={(state) => console.log("Cat state:", state)}
/>

// Component:
import React, { useEffect, useRef, useState } from "react";

export type CatState = "sleeping" | "waking" | "typing";

export interface CatLaptopInputProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  sleepDelay?: number;
  enableSfx?: boolean;
  position?: "left" | "center" | "right";
  onStateChange?: (state: CatState) => void;
}

export function CatLaptopInput({
  value,
  onChange,
  placeholder = "Type something to wake the coding cat...",
  sleepDelay = 1800,
  enableSfx = false,
  position = "center",
  onStateChange,
}: CatLaptopInputProps) {
  const [internalText, setInternalText] = useState("");
  const [catState, setCatState] = useState<CatState>("sleeping");
  const [typeSpeed, setTypeSpeed] = useState("0.24s");

  const sleepTimerRef = useRef<number | null>(null);
  const wakeTimerRef = useRef<number | null>(null);
  const lastKeyRef = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const text = value !== undefined ? value : internalText;

  const updateState = (next: CatState) => {
    setCatState((prev) => {
      if (prev !== next) onStateChange?.(next);
      return next;
    });
  };

  const playKeyClack = () => {
    if (!enableSfx || typeof window === "undefined") return;
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current && Ctx) audioCtxRef.current = new Ctx();
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(270 + Math.random() * 70, now);
      osc.frequency.exponentialRampToValueAtTime(115, now + 0.032);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.036);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    } catch {}
  };

  useEffect(() => {
    return () => {
      if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
      if (wakeTimerRef.current) window.clearTimeout(wakeTimerRef.current);
    };
  }, []);

  const handleInput = (nextVal: string) => {
    if (value === undefined) setInternalText(nextVal);
    onChange?.(nextVal);

    if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);

    if (!nextVal.trim()) {
      if (wakeTimerRef.current) window.clearTimeout(wakeTimerRef.current);
      updateState("sleeping");
      return;
    }

    const now = performance.now();
    setTypeSpeed(now - lastKeyRef.current < 130 ? "0.15s" : "0.24s");
    lastKeyRef.current = now;
    playKeyClack();

    if (catState === "sleeping") {
      updateState("waking");
      wakeTimerRef.current = window.setTimeout(() => updateState("typing"), 280);
    }

    sleepTimerRef.current = window.setTimeout(() => {
      if (wakeTimerRef.current) window.clearTimeout(wakeTimerRef.current);
      updateState("sleeping");
    }, sleepDelay);
  };

  const handleBlur = () => {
    if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
    if (wakeTimerRef.current) window.clearTimeout(wakeTimerRef.current);
    updateState("sleeping");
  };

  const posClass =
    position === "left"
      ? "left-4"
      : position === "right"
      ? "right-4"
      : "left-1/2 -translate-x-1/2";

  return (
    <div className="relative w-full max-w-[420px] mt-44 mx-auto">
      <style>{`
        @keyframes catSleep { 0%,100%{transform:translateY(3px)} 50%{transform:scale(1.02,0.97) translateY(6px)} }
        @keyframes bubbleInflate { 0%,100%{transform:scale(0.42);opacity:.72} 50%{transform:scale(1.08);opacity:.96} }
        @keyframes zzzFloat { 0%{opacity:0;transform:translate(0,8px) scale(.6)} 30%{opacity:.9} 100%{opacity:0;transform:translate(16px,-28px) scale(1.15)} }
        @keyframes catWakePop { 0%{transform:translateY(5px)} 45%{transform:translateY(-7px) scale(.96,1.05)} 100%{transform:translateY(0)} }
        @keyframes catTypeBob { 0%,100%{transform:translateY(0) rotate(-.7deg)} 50%{transform:translateY(2px) rotate(.9deg)} }
        @keyframes tailWag { 0%,100%{transform:rotate(-7deg)} 50%{transform:rotate(13deg)} }
        @keyframes pawTapL { 0%,100%{transform:translate(0,-6px) rotate(-8deg)} 50%{transform:translate(3px,2px) rotate(6deg)} }
        @keyframes pawTapR { 0%,100%{transform:translate(-3px,2px) rotate(-6deg)} 50%{transform:translate(0,-6px) rotate(8deg)} }
      `}</style>

      {/* Perched Coding Cat & Laptop SVG */}
      <div className={`pointer-events-none select-none absolute bottom-[calc(100%-24px)] w-[260px] z-20 ${posClass}`}>
        <svg viewBox="0 0 320 195" fill="none" className="w-full h-auto overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="reactLaptopGlow" x1="160" y1="158" x2="160" y2="78" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0" />
            </linearGradient>
          </defs>

          <ellipse cx="160" cy="177" rx="76" ry="7.5" fill="#241D48" fillOpacity="0.09" />

          {catState === "sleeping" && (
            <g stroke="#3E2A20" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M224 68 L236 68 L224 80 L236 80" style={{ animation: "zzzFloat 2.8s ease-out infinite 0s" }} />
              <path d="M240 48 L254 48 L240 62 L254 62" style={{ animation: "zzzFloat 2.8s ease-out infinite 0.9s" }} />
              <path d="M256 26 L272 26 L256 42 L272 42" style={{ animation: "zzzFloat 2.8s ease-out infinite 1.8s" }} />
            </g>
          )}

          {catState === "waking" && (
            <g>
              <path d="M68 48 L73 74" stroke="#3E2A20" strokeWidth="5.2" strokeLinecap="round" />
              <circle cx="75" cy="86" r="3.4" fill="#3E2A20" />
            </g>
          )}

          <g style={{ transformOrigin: "215px 152px", animation: catState === "typing" ? "tailWag 1.15s ease-in-out infinite" : "none" }}>
            <path d="M214 152 C244 152 266 132 260 105 C257 93 244 92 242 103 C240 113 248 124 232 136 C225 141 219 142 213 142 Z" fill="#F4A261" stroke="#3E2A20" strokeWidth="4" strokeLinejoin="round" />
          </g>

          <g
            style={{
              transformOrigin: "160px 162px",
              animation:
                catState === "sleeping"
                  ? "catSleep 3.2s ease-in-out infinite"
                  : catState === "waking"
                  ? "catWakePop 0.3s cubic-bezier(0.34,1.56,0.64,1) forwards"
                  : "catTypeBob 0.46s ease-in-out infinite",
            }}
          >
            <path d="M106 82 L99 45 C98 39 105 36 111 40 L139 62 Z" fill="#F4A261" stroke="#3E2A20" strokeWidth="4.2" strokeLinejoin="round" />
            <path d="M110 74 L106 50 L129 66 Z" fill="#F8B4B4" />
            <path d="M214 82 L221 45 C222 39 215 36 209 40 L181 62 Z" fill="#F4A261" stroke="#3E2A20" strokeWidth="4.2" strokeLinejoin="round" />
            <path d="M210 74 L214 50 L191 66 Z" fill="#F8B4B4" />
            <path d="M98 164 C92 146 92 114 99 92 C107 67 129 56 160 56 C191 56 213 67 221 92 C228 114 228 146 222 164 Z" fill="#F4A261" stroke="#3E2A20" strokeWidth="4.3" strokeLinejoin="round" />
            <g stroke="#C86D3B" strokeWidth="4.2" strokeLinecap="round">
              <path d="M160 59 L160 73" /><path d="M148 61 L151 72" /><path d="M172 61 L169 72" />
            </g>
            <ellipse cx="160" cy="119" rx="22" ry="13.5" fill="#FFF3E4" />
            <ellipse cx="119" cy="116" rx="8" ry="4.6" fill="#F8A5A5" opacity="0.78" />
            <ellipse cx="201" cy="116" rx="8" ry="4.6" fill="#F8A5A5" opacity="0.78" />
            <path d="M155 112.5 L165 112.5 L160 118.5 Z" fill="#F28B82" stroke="#3E2A20" strokeWidth="2.6" strokeLinejoin="round" />

            {catState === "sleeping" ? (
              <>
                <g stroke="#3E2A20" strokeWidth="3.8" strokeLinecap="round">
                  <path d="M122 104 Q130 109.5 138 104" />
                  <path d="M182 104 Q190 109.5 198 104" />
                </g>
                <ellipse cx="160" cy="124.5" rx="4.2" ry="4.6" fill="#F29494" stroke="#3E2A20" strokeWidth="2.8" />
                <g style={{ transformOrigin: "166px 116px", animation: "bubbleInflate 3.2s ease-in-out infinite" }}>
                  <path d="M165 115 C168 105 164 88 178 82 C190 77 202 89 196 103 C191 114 174 118 165 115 Z" fill="#BAE6FD" fillOpacity="0.8" stroke="#3E2A20" strokeWidth="3.2" strokeLinejoin="round" />
                </g>
              </>
            ) : (
              <>
                <circle cx="130" cy="103" r="5.6" fill="#3E2A20" />
                <circle cx="128.2" cy="101" r="1.9" fill="#FFFFFF" />
                <circle cx="190" cy="103" r="5.6" fill="#3E2A20" />
                <circle cx="188.2" cy="101" r="1.9" fill="#FFFFFF" />
                <path d="M151 122.5 Q155.5 127 160 121.5 Q164.5 127 169 122.5" stroke="#3E2A20" strokeWidth="3.2" strokeLinecap="round" />
              </>
            )}
          </g>

          {catState !== "sleeping" && (
            <path d="M114 134 L94 84 L226 84 L206 134 Z" fill="url(#reactLaptopGlow)" />
          )}

          {/* Alternating Tapping Paws */}
          <g style={{ transformOrigin: "120px 155px", animation: catState === "typing" ? `pawTapL ${typeSpeed} ease-in-out infinite` : "none" }}>
            <ellipse cx="116" cy="156" rx="16.5" ry="11.5" fill="#FFF3E4" stroke="#3E2A20" strokeWidth="3.8" />
          </g>
          <g style={{ transformOrigin: "200px 155px", animation: catState === "typing" ? `pawTapR ${typeSpeed} ease-in-out infinite` : "none" }}>
            <ellipse cx="204" cy="156" rx="16.5" ry="11.5" fill="#FFF3E4" stroke="#3E2A20" strokeWidth="3.8" />
          </g>

          {/* Silver Laptop */}
          <path d="M96 167 L224 167 L232 175 C233 176.5 232 178 229 178 L91 178 C88 178 87 176.5 88 175 Z" fill="#E8ECF4" stroke="#3E2A20" strokeWidth="3.6" strokeLinejoin="round" />
          <path d="M114 123 L206 123 C210 123 213 126 214 130 L220 167 L100 167 L106 130 C107 126 110 123 114 123 Z" fill="#DCE1EC" stroke="#3E2A20" strokeWidth="3.8" strokeLinejoin="round" />
          <g fill="#9AA6BF" opacity="0.9">
            <ellipse cx="160" cy="148" rx="5.5" ry="4.4" />
            <circle cx="153.5" cy="142.5" r="2.2" />
            <circle cx="158" cy="139.5" r="2.2" />
            <circle cx="162.5" cy="139.5" r="2.2" />
            <circle cx="166.5" cy="142.5" r="2.2" />
          </g>
        </svg>
      </div>

      {/* Rounded Texting Area */}
      <div className="bg-white border-[2.5px] border-[#241D48] rounded-[22px] shadow-[0_7px_0_0_#C6C2FF] p-2.5">
        <textarea
          rows={2}
          value={text}
          onChange={(e) => handleInput(e.target.value)}
          onBlur={handleBlur}
          placeholder={placeholder}
          className="w-full resize-none bg-transparent px-3 py-2 text-[15px] font-medium text-[#1E183B] placeholder-[#8E87A8] focus:outline-none"
        />
      </div>
    </div>
  );
}