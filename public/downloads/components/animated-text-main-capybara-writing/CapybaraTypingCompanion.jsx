// Usage:
import { CapybaraInput } from "./CapybaraInput";

<CapybaraInput
  sleepDelay={1800}
  placeholder="Type a message..."
  enableSfx={true}
/>

// Component:
import React, { useEffect, useRef, useState } from "react";

export type CapyState = "sleeping" | "waking" | "writing";

export interface CapybaraInputProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  sleepDelay?: number;
  enableSfx?: boolean;
  position?: "left" | "center" | "right";
  onStateChange?: (state: CapyState) => void;
}

export function CapybaraInput({
  value,
  onChange,
  placeholder = "Type something to wake the capybara...",
  sleepDelay = 1800,
  enableSfx = false,
  position = "center",
  onStateChange,
}: CapybaraInputProps) {
  const [internalText, setInternalText] = useState("");
  const [capyState, setCapyState] = useState<CapyState>("sleeping");
  const [scribbleSpeed, setScribbleSpeed] = useState("0.26s");

  const sleepTimerRef = useRef<number | null>(null);
  const wakeTimerRef = useRef<number | null>(null);
  const lastKeyRef = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const text = value !== undefined ? value : internalText;

  const updateState = (next: CapyState) => {
    setCapyState((prev) => {
      if (prev !== next) onStateChange?.(next);
      return next;
    });
  };

  const playTickSfx = () => {
    if (!enableSfx || typeof window === "undefined") return;
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current && Ctx) audioCtxRef.current = new Ctx();
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();

      const duration = 0.045;
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.sin((i / data.length) * Math.PI) * 0.3;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1900;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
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
    setScribbleSpeed(now - lastKeyRef.current < 130 ? "0.16s" : "0.26s");
    lastKeyRef.current = now;
    playTickSfx();

    if (capyState === "sleeping") {
      updateState("waking");
      wakeTimerRef.current = window.setTimeout(() => updateState("writing"), 280);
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

  const inkOffset = (idx: number) => {
    const p = Math.max(0, Math.min(1, (text.trim().length - idx * 20) / 20));
    return 44 * (1 - p);
  };

  return (
    <div className="relative w-full max-w-[420px] mt-40 mx-auto">
      <style>{`
        @keyframes capyBreathe { 0%,100%{transform:scale(1) translateY(0)} 50%{transform:scale(1.02,0.97) translateY(2.5px)} }
        @keyframes snortInflate { 0%,100%{transform:scale(0.42);opacity:.7} 50%{transform:scale(1.08);opacity:.96} }
        @keyframes zzzFloat { 0%{opacity:0;transform:translate(0,8px) scale(.6)} 30%{opacity:.9} 100%{opacity:0;transform:translate(16px,-28px) scale(1.15)} }
        @keyframes capyWakePop { 0%{transform:translateY(3px)} 45%{transform:translateY(-7px) scale(.97,1.04)} 100%{transform:translateY(0)} }
        @keyframes capyWriteBob { 0%,100%{transform:translateY(0) rotate(-.8deg)} 50%{transform:translateY(1.8px) rotate(1deg)} }
        @keyframes pencilScribble { 0%,100%{transform:translate(0,-1px) rotate(-4deg)} 25%{transform:translate(7px,2px) rotate(9deg)} 50%{transform:translate(2px,4px) rotate(-2deg)} 75%{transform:translate(9px,0) rotate(11deg)} }
      `}</style>

      {/* Perched Capybara SVG */}
      <div className={`pointer-events-none select-none absolute bottom-[calc(100%-22px)] w-[245px] z-20 ${posClass}`}>
        <svg viewBox="0 0 300 185" fill="none" className="w-full h-auto overflow-visible" aria-hidden="true">
          <ellipse cx="150" cy="160" rx="64" ry="7" fill="#241D48" fillOpacity="0.08" />

          {capyState === "sleeping" && (
            <g stroke="#4A3222" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M212 68 L224 68 L212 80 L224 80" style={{ animation: "zzzFloat 2.8s ease-out infinite 0s" }} />
              <path d="M228 48 L242 48 L228 62 L242 62" style={{ animation: "zzzFloat 2.8s ease-out infinite 0.9s" }} />
              <path d="M244 26 L260 26 L244 42 L260 42" style={{ animation: "zzzFloat 2.8s ease-out infinite 1.8s" }} />
            </g>
          )}

          {capyState === "waking" && (
            <g>
              <path d="M62 48 L67 74" stroke="#4A3222" strokeWidth="5.5" strokeLinecap="round" />
              <circle cx="69" cy="86" r="3.4" fill="#4A3222" />
            </g>
          )}

          <g
            style={{
              transformOrigin: "150px 158px",
              animation:
                capyState === "sleeping"
                  ? "capyBreathe 3.2s ease-in-out infinite"
                  : capyState === "waking"
                  ? "capyWakePop 0.3s cubic-bezier(0.34,1.56,0.64,1) forwards"
                  : "capyWriteBob 0.48s ease-in-out infinite",
            }}
          >
            <path d="M104 68 C94 53 77 62 84 79 C87 86 95 87 101 82 Z" fill="#C4956A" stroke="#4A3222" strokeWidth="4.2" strokeLinejoin="round" />
            <path d="M196 68 C206 53 223 62 216 79 C213 86 205 87 199 82 Z" fill="#C4956A" stroke="#4A3222" strokeWidth="4.2" strokeLinejoin="round" />
            <path d="M90 156 C84 140 82 114 88 94 C94 72 116 58 150 58 C184 58 206 72 212 94 C218 114 216 140 210 156 Z" fill="#C4956A" stroke="#4A3222" strokeWidth="4.5" strokeLinejoin="round" />
            <ellipse cx="150" cy="53" rx="14" ry="11" fill="#FF9F43" stroke="#4A3222" strokeWidth="3.6" />
            <path d="M150 43 C150 35 159 33 160 39 C161 43 155 45 150 43 Z" fill="#6AB04C" stroke="#4A3222" strokeWidth="3.2" strokeLinejoin="round" />
            <ellipse cx="150" cy="114" rx="22" ry="18" fill="#8E6242" opacity="0.52" />
            <ellipse cx="107" cy="115" rx="7" ry="4.2" fill="#F8A5A5" opacity="0.72" />
            <ellipse cx="193" cy="115" rx="7" ry="4.2" fill="#F8A5A5" opacity="0.72" />
            <path d="M144 104 L150 109 L156 104 M150 109 L150 118" stroke="#4A3222" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

            {capyState === "sleeping" ? (
              <>
                <g stroke="#4A3222" strokeWidth="4" strokeLinecap="round">
                  <path d="M111 103 Q118 107 125 103" />
                  <path d="M175 103 Q182 107 189 103" />
                </g>
                <ellipse cx="150" cy="123" rx="4.8" ry="5.5" fill="#F29494" stroke="#4A3222" strokeWidth="3.2" />
                <g style={{ transformOrigin: "154px 104px", animation: "snortInflate 3.2s ease-in-out infinite" }}>
                  <path d="M154 103 C157 93 152 75 166 68 C179 62 192 75 186 90 C181 101 163 105 154 103 Z" fill="#BAE6FD" fillOpacity="0.78" stroke="#4A3222" strokeWidth="3.2" strokeLinejoin="round" />
                </g>
              </>
            ) : (
              <>
                <circle cx="118" cy="103" r="5.2" fill="#4A3222" />
                <circle cx="116.5" cy="101.2" r="1.7" fill="#FFFFFF" />
                <circle cx="182" cy="103" r="5.2" fill="#4A3222" />
                <circle cx="180.5" cy="101.2" r="1.7" fill="#FFFFFF" />
                <path d="M144 123 Q150 118 156 123" stroke="#4A3222" strokeWidth="3.5" strokeLinecap="round" />
              </>
            )}
          </g>

          {/* Notebook & Progressive Ink Lines */}
          <path d="M114 147 L190 147 L185 175 L109 175 Z" fill="#FFFDF8" stroke="#4A3222" strokeWidth="3.6" strokeLinejoin="round" />
          <g stroke="#E08E45" strokeWidth="2.3" strokeLinecap="round" fill="none">
            <path d="M128 155 Q133 152 138 155 T148 155 T158 155 T168 155" strokeDasharray="44" strokeDashoffset={inkOffset(0)} />
            <path d="M126 162 Q131 159 136 162 T146 162 T156 162 T166 162" strokeDasharray="44" strokeDashoffset={inkOffset(1)} />
            <path d="M124 169 Q129 166 134 169 T144 169 T154 169 T164 169" strokeDasharray="44" strokeDashoffset={inkOffset(2)} />
          </g>

          {/* Paws & Animated Yellow Pencil */}
          <ellipse cx="188" cy="151" rx="16" ry="11" fill="#8E6242" stroke="#4A3222" strokeWidth="4" />
          <g
            style={{
              transformOrigin: "120px 146px",
              animation: capyState === "writing" ? `pencilScribble ${scribbleSpeed} ease-in-out infinite` : "none",
            }}
          >
            <g transform="rotate(-24 126 154)">
              <rect x="119" y="124" width="10" height="8" rx="3" fill="#F8A5A5" stroke="#4A3222" strokeWidth="3.2" />
              <rect x="119" y="131" width="10" height="24" fill="#F6B93B" stroke="#4A3222" strokeWidth="3.2" />
              <path d="M119 155 L129 155 L124 166 Z" fill="#FDEBD0" stroke="#4A3222" strokeWidth="3.2" strokeLinejoin="round" />
            </g>
            <ellipse cx="114" cy="150" rx="16" ry="11" fill="#8E6242" stroke="#4A3222" strokeWidth="4" />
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