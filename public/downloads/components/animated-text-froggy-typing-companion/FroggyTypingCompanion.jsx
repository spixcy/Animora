// Usage:
import { FroggyInput } from "./FroggyInput";

<FroggyInput
  sleepDelay={1800}
  placeholder="Type something to make Froggy hop..."
  enableSfx={true}
/>

// Component:
import React, { useEffect, useRef, useState } from "react";

export type FroggyState = "sleeping" | "waking" | "jumping";

export interface FroggyInputProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  sleepDelay?: number;
  enableSfx?: boolean;
  position?: "left" | "center" | "right";
  onStateChange?: (state: FroggyState) => void;
}

export function FroggyInput({
  value,
  onChange,
  placeholder = "Type something to make Froggy hop...",
  sleepDelay = 1800,
  enableSfx = false,
  position = "center",
  onStateChange,
}: FroggyInputProps) {
  const [internalText, setInternalText] = useState("");
  const [froggyState, setFroggyState] = useState<FroggyState>("sleeping");
  const [hopSpeed, setHopSpeed] = useState("0.48s");

  const sleepTimerRef = useRef<number | null>(null);
  const wakeTimerRef = useRef<number | null>(null);
  const lastKeyRef = useRef<number>(0);
  const lastSfxRef = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const text = value !== undefined ? value : internalText;

  const updateState = (next: FroggyState) => {
    setFroggyState((prev) => {
      if (prev !== next) onStateChange?.(next);
      return next;
    });
  };

  const playHopSfx = () => {
    if (!enableSfx || typeof window === "undefined") return;
    const nowMs = performance.now();
    if (nowMs - lastSfxRef.current < 150) return;
    lastSfxRef.current = nowMs;
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current && Ctx) audioCtxRef.current = new Ctx();
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(510, now + 0.085);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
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
    const delta = now - lastKeyRef.current;
    lastKeyRef.current = now;
    setHopSpeed(delta < 120 ? "0.38s" : delta < 240 ? "0.48s" : "0.58s");
    playHopSfx();

    if (froggyState === "sleeping") {
      updateState("waking");
      wakeTimerRef.current = window.setTimeout(() => updateState("jumping"), 280);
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
    <div className="relative w-full max-w-[420px] mt-48 mx-auto">
      <style>{`
        @keyframes frogBreathe { 0%,100%{transform:scale(1) translateY(0)} 50%{transform:scale(1.03,0.96) translateY(2px)} }
        @keyframes bubbleInflate { 0%,100%{transform:scale(0.42);opacity:.72} 50%{transform:scale(1.1);opacity:.96} }
        @keyframes zzzFloat { 0%{opacity:0;transform:translate(0,8px) scale(.6)} 30%{opacity:.9} 100%{opacity:0;transform:translate(18px,-30px) scale(1.15)} }
        @keyframes frogWake { 0%{transform:scale(1.1,0.88) translateY(3px)} 55%{transform:scale(.96,1.05) translateY(-6px)} 100%{transform:scale(1) translateY(0)} }
        @keyframes frogHop { 0%{transform:translateY(4px) scale(1.13,0.85)} 20%{transform:translateY(-14px) scale(.88,1.14)} 48%{transform:translateY(-40px) scale(.96,1.04) rotate(-2deg)} 78%{transform:translateY(-10px) scale(.91,1.10) rotate(1.5deg)} 92%{transform:translateY(5px) scale(1.15,0.84)} 100%{transform:translateY(4px) scale(1.13,0.85)} }
        @keyframes legLeft { 0%,100%{transform:none} 20%,48%{transform:translate(-4px,14px) rotate(-26deg) scaleY(1.18)} 92%{transform:rotate(3deg)} }
        @keyframes legRight { 0%,100%{transform:none} 20%,48%{transform:translate(4px,14px) rotate(26deg) scaleY(1.18)} 92%{transform:rotate(-3deg)} }
        @keyframes armLeft { 0%,100%{transform:rotate(-6deg)} 20%,48%{transform:translate(-6px,-10px) rotate(58deg)} 92%{transform:rotate(-8deg)} }
        @keyframes armRight { 0%,100%{transform:rotate(6deg)} 20%,48%{transform:translate(6px,-10px) rotate(-58deg)} 92%{transform:rotate(8deg)} }
        @keyframes shadowHop { 0%,100%{transform:scale(1.08);opacity:1} 48%{transform:scale(0.55);opacity:0.4} 92%{transform:scale(1.12);opacity:1} }
        @keyframes lilyBounce { 0%,100%{transform:translateY(3px) scaleX(1.03)} 20%,48%{transform:translateY(0) scaleX(1)} 92%{transform:translateY(3px) scaleX(1.03)} }
      `}</style>

      {/* Perched Froggy SVG */}
      <div className={`pointer-events-none select-none absolute bottom-[calc(100%-22px)] w-[260px] z-20 ${posClass}`}>
        <svg viewBox="0 0 320 220" fill="none" className="w-full h-auto overflow-visible" aria-hidden="true">
          <ellipse cx="160" cy="204" rx="76" ry="7" fill="#241D48" fillOpacity="0.10" />

          {/* Notched Lily Pad */}
          <g
            style={{
              transformOrigin: "160px 190px",
              animation: froggyState === "jumping" ? `lilyBounce ${hopSpeed} linear infinite` : "none",
            }}
          >
            <path d="M238 186 C230 175 198 168 160 168 C114 168 78 177 78 190 C78 203 114 212 160 212 C198 212 231 205 239 194 L206 190 Z" fill="#6CB85B" stroke="#364D31" strokeWidth="4" strokeLinejoin="round" />
            <path d="M90 185 C106 175 148 172 192 175" stroke="#84CC72" strokeWidth="3.6" strokeLinecap="round" opacity="0.85" />
          </g>

          {/* Grounding Shadow */}
          <ellipse
            cx="160"
            cy="184"
            rx="46"
            ry="9"
            fill="#241D48"
            fillOpacity="0.14"
            style={{
              transformOrigin: "160px 184px",
              animation: froggyState === "jumping" ? `shadowHop ${hopSpeed} linear infinite` : "none",
            }}
          />

          {froggyState === "sleeping" && (
            <g stroke="#364D31" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M222 86 L234 86 L222 98 L234 98" style={{ animation: "zzzFloat 2.8s ease-out infinite 0s" }} />
              <path d="M238 64 L252 64 L238 78 L252 78" style={{ animation: "zzzFloat 2.8s ease-out infinite 0.9s" }} />
              <path d="M256 42 L272 42 L256 58 L272 58" style={{ animation: "zzzFloat 2.8s ease-out infinite 1.8s" }} />
            </g>
          )}

          {froggyState === "waking" && (
            <g>
              <path d="M74 62 L80 90" stroke="#364D31" strokeWidth="6" strokeLinecap="round" />
              <circle cx="82" cy="103" r="3.8" fill="#364D31" />
            </g>
          )}

          {/* Master Frog Rig */}
          <g
            style={{
              transformOrigin: "160px 178px",
              animation:
                froggyState === "sleeping"
                  ? "frogBreathe 3.2s ease-in-out infinite"
                  : froggyState === "waking"
                  ? "frogWake 0.28s cubic-bezier(0.34,1.56,0.64,1) forwards"
                  : `frogHop ${hopSpeed} linear infinite`,
            }}
          >
            <g style={{ transformOrigin: "122px 164px", animation: froggyState === "jumping" ? `legLeft ${hopSpeed} linear infinite` : "none" }}>
              <path d="M124 152 C102 146 92 162 100 175 C106 184 122 184 132 177" fill="#82C272" stroke="#364D31" strokeWidth="4" strokeLinecap="round" />
              <path d="M116 177 C106 176 96 178 96 183 C96 187 104 187 109 185 C108 189 114 190 118 186 C121 189 128 187 126 181 Z" fill="#9AD489" stroke="#364D31" strokeWidth="3.8" strokeLinejoin="round" />
            </g>
            <g style={{ transformOrigin: "198px 164px", animation: froggyState === "jumping" ? `legRight ${hopSpeed} linear infinite` : "none" }}>
              <path d="M196 152 C218 146 228 162 220 175 C214 184 198 184 188 177" fill="#82C272" stroke="#364D31" strokeWidth="4" strokeLinecap="round" />
              <path d="M204 177 C214 176 224 178 224 183 C224 187 216 187 211 185 C212 189 206 190 202 186 C199 189 192 187 194 181 Z" fill="#9AD489" stroke="#364D31" strokeWidth="3.8" strokeLinejoin="round" />
            </g>

            <path d="M108 118 C103 102 110 82 128 82 C140 82 147 90 150 96 C156 94 164 94 170 96 C173 90 180 82 192 82 C210 82 217 102 212 118 C219 130 218 156 206 170 C195 182 178 184 160 184 C142 184 125 182 114 170 C102 156 101 130 108 118 Z" fill="#9AD489" stroke="#364D31" strokeWidth="4.2" strokeLinejoin="round" />
            <ellipse cx="160" cy="158" rx="33" ry="19" fill="#ECF8DA" />

            <g style={{ transformOrigin: "124px 146px", animation: froggyState === "jumping" ? `armLeft ${hopSpeed} linear infinite` : "none" }}>
              <path d="M122 146 C114 156 116 170 126 174 C130 176 134 174 134 170 C136 173 140 172 139 167 C141 167 142 163 138 160 C134 157 132 152 132 146" fill="#9AD489" stroke="#364D31" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <g style={{ transformOrigin: "196px 146px", animation: froggyState === "jumping" ? `armRight ${hopSpeed} linear infinite` : "none" }}>
              <path d="M198 146 C206 156 204 170 194 174 C190 176 186 174 186 170 C184 173 180 172 181 167 C179 167 178 163 182 160 C186 157 188 152 188 146" fill="#9AD489" stroke="#364D31" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            <ellipse cx="120" cy="122" rx="9" ry="5.2" fill="#F7A7B4" opacity="0.85" />
            <ellipse cx="200" cy="122" rx="9" ry="5.2" fill="#F7A7B4" opacity="0.85" />

            {froggyState === "sleeping" ? (
              <>
                <g stroke="#364D31" strokeWidth="4" strokeLinecap="round">
                  <path d="M118 104 Q128 112 138 104" />
                  <path d="M182 104 Q192 112 202 104" />
                </g>
                <path d="M153 123 Q156.5 120.5 160 123 Q163.5 120.5 167 123" stroke="#364D31" strokeWidth="3.2" strokeLinecap="round" />
                <g style={{ transformOrigin: "165px 124px", animation: "bubbleInflate 3.2s ease-in-out infinite" }}>
                  <path d="M165 123 C169 113 166 95 180 88 C194 82 207 95 200 110 C194 121 175 125 165 123 Z" fill="#CFEFFF" fillOpacity="0.80" stroke="#364D31" strokeWidth="3.2" strokeLinejoin="round" />
                </g>
              </>
            ) : (
              <>
                <circle cx="128" cy="102" r="13.5" fill="#FFFFFF" stroke="#364D31" strokeWidth="3.4" />
                <circle cx="129" cy="102" r="9.6" fill="#263622" />
                <circle cx="125.5" cy="98.2" r="3.4" fill="#FFFFFF" />
                <circle cx="192" cy="102" r="13.5" fill="#FFFFFF" stroke="#364D31" strokeWidth="3.4" />
                <circle cx="191" cy="102" r="9.6" fill="#263622" />
                <circle cx="187.5" cy="98.2" r="3.4" fill="#FFFFFF" />
                {froggyState === "waking" ? (
                  <ellipse cx="160" cy="125" rx="6.5" ry="7.8" fill="#F48C9C" stroke="#364D31" strokeWidth="3.4" />
                ) : (
                  <>
                    <path d="M147 121 Q160 137 173 121 Q160 124 147 121 Z" fill="#364D31" stroke="#364D31" strokeWidth="3.2" strokeLinejoin="round" />
                    <path d="M153 127 Q160 124 167 127 Q160 134 153 127 Z" fill="#F48C9C" />
                  </>
                )}
              </>
            )}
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