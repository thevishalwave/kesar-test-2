import type { Product } from "../data";

/* ------------------------------------------------------------------ */
/* Brand mark — drawn, not rasterised                                  */
/* ------------------------------------------------------------------ */
export function Mark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Keshar Amruttulya mark">
      <circle cx="24" cy="24" r="23" fill="#E6A817" />
      <path
        d="M20.5 12.5c-2.4 2.2-2.4 4.4 0 6.6M27.5 12.5c-2.4 2.2-2.4 4.4 0 6.6"
        stroke="#382417"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
        opacity=".85"
      />
      <path
        d="M12.5 23.5h21.2l-1.6 7.4c-.9 4.2-4.6 7.2-9 7.2s-8.1-3-9-7.2z"
        fill="#FFF9EC"
        stroke="#382417"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M34 26.2c3.4 0 5.4 2 5.4 4.6s-2 4.4-5 4.4"
        fill="none"
        stroke="#382417"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M9.5 41.4h27" stroke="#382417" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Logo lockup — Devanagari wordmark set in real type                  */
/* ------------------------------------------------------------------ */
export function Lockup({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Mark className={compact ? "h-9 w-9" : "h-11 w-11"} />
      <span className="flex flex-col leading-none">
        <span
          className={`deva ${compact ? "text-[20px]" : "text-[24px]"} font-bold tracking-tight ${
            light ? "text-ivory" : "text-espresso"
          }`}
        >
          केशर
        </span>
        <span
          className={`mt-1 text-[9.5px] font-bold uppercase tracking-[0.26em] ${
            light ? "text-saffron" : "text-golden"
          }`}
        >
          Amruttulya
        </span>
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Drink illustrations — one per product card                          */
/* ------------------------------------------------------------------ */
export function DrinkArt({ p }: { p: Product }) {
  const stroke = "#382417";
  const body =
    p.shape === "tall" || p.shape === "frost" ? "#E9F2F5" : "#FFFDF7";

  return (
    <svg viewBox="0 0 200 150" className="h-full w-full" role="img" aria-label={`${p.name} illustration`}>
      <defs>
        <linearGradient id={`fill-${p.name.replace(/\s/g, "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.accent} stopOpacity="0.95" />
          <stop offset="100%" stopColor={p.accent} stopOpacity="0.72" />
        </linearGradient>
      </defs>

      {/* saffron wash behind the vessel */}
      <circle cx="100" cy="74" r="52" fill="#E6A817" opacity="0.13" />
      <path d="M32 128h136" stroke="#D9BE86" strokeWidth="1.6" strokeLinecap="round" />

      {(p.shape === "teacup" || p.shape === "mug") && (
        <g>
          {/* saucer */}
          {p.shape === "teacup" && (
            <path
              d="M46 118h108c-4 8-16 12-30 12H76c-14 0-26-4-30-12z"
              fill={body}
              stroke={stroke}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          )}
          {/* cup */}
          <path
            d={
              p.shape === "mug"
                ? "M62 58h62v42c0 12-10 20-31 20s-31-8-31-20z"
                : "M58 62h72l-9 40c-2 10-12 16-27 16s-25-6-27-16z"
            }
            fill={body}
            stroke={stroke}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* handle */}
          <path
            d={p.shape === "mug" ? "M124 70c14 0 20 8 20 17s-7 16-19 16" : "M132 72c13 1 18 8 17 17s-7 14-18 15"}
            fill="none"
            stroke={stroke}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* liquid */}
          <path
            d={
              p.shape === "mug"
                ? "M66 68h54v10H66z"
                : "M63 72h62l-2 10H65z"
            }
            fill={`url(#fill-${p.name.replace(/\s/g, "")})`}
          />
          <path d={p.shape === "mug" ? "M66 68h54" : "M63 72h62"} stroke={stroke} strokeWidth="2.6" strokeLinecap="round" />
          {/* steam */}
          <path
            d="M84 52c-5-6 5-9 0-16M100 48c-5-6 5-10 0-17M116 52c-5-6 5-9 0-16"
            fill="none"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            opacity=".55"
          />
        </g>
      )}

      {(p.shape === "tall" || p.shape === "frost") && (
        <g>
          <path
            d={p.shape === "tall" ? "M74 44h52l-6 76H80z" : "M70 48h60l-7 72H77z"}
            fill={body}
            stroke={stroke}
            strokeWidth="2.6"
            strokeLinejoin="round"
            opacity=".95"
          />
          <path
            d={p.shape === "tall" ? "M77 62h46l-4 54H81z" : "M73 66h54l-5 50H78z"}
            fill={`url(#fill-${p.name.replace(/\s/g, "")})`}
          />
          <path d="M74 44h52" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" />
          {/* straw */}
          <path d="M118 30l-10 34" stroke="#E6A817" strokeWidth="6" strokeLinecap="round" />
          <path d="M118 30l-10 34" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" opacity=".5" />
        </g>
      )}

      {/* garnishes */}
      {p.garnish === "lemon" && (
        <g>
          <circle cx="140" cy="70" r="14" fill="#F2C230" stroke={stroke} strokeWidth="2.2" />
          <path d="M140 57v26M127 70h26M131 61l18 18M149 61l-18 18" stroke="#FFF9EC" strokeWidth="1.6" />
        </g>
      )}
      {p.garnish === "ice" && (
        <g fill="#FFFFFF" stroke={stroke} strokeWidth="1.8" opacity=".92">
          <rect x="86" y="70" width="16" height="16" rx="3" transform="rotate(-12 94 78)" />
          <rect x="104" y="82" width="16" height="16" rx="3" transform="rotate(14 112 90)" />
        </g>
      )}
      {p.garnish === "foam" && (
        <path
          d="M64 66c6-7 14-7 20-2 6-6 15-6 21 1 6-5 14-4 19 1"
          fill="none"
          stroke="#FFF9EC"
          strokeWidth="4"
          strokeLinecap="round"
        />
      )}
      {p.garnish === "spice" && (
        <g fill="#8A5A22" opacity=".9">
          <ellipse cx="88" cy="80" rx="5" ry="3.4" transform="rotate(-20 88 80)" />
          <ellipse cx="103" cy="86" rx="5" ry="3.4" transform="rotate(15 103 86)" />
          <ellipse cx="116" cy="78" rx="5" ry="3.4" transform="rotate(-8 116 78)" />
        </g>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Technical spec drawings — equipment that has no supplied photograph  */
/* ------------------------------------------------------------------ */
const S = {
  stroke: "#382417",
  accent: "#E6A817",
  fill: "#FFF9EC",
};

export function SpecArt({ kind, className = "" }: { kind: string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    counter: (
      <g>
        <path d="M22 62h156v14H22z" fill={S.accent} stroke={S.stroke} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M30 76v42M170 76v42" stroke={S.stroke} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M30 100h140" stroke={S.stroke} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M22 62l10-12h136l10 12" fill="none" stroke={S.stroke} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M60 86h40v10H60z" fill={S.fill} stroke={S.stroke} strokeWidth="2" />
      </g>
    ),
    burner: (
      <g>
        <rect x="44" y="46" width="112" height="70" rx="8" fill={S.fill} stroke={S.stroke} strokeWidth="2.4" />
        <circle cx="100" cy="81" r="26" fill="none" stroke={S.stroke} strokeWidth="2.4" />
        <circle cx="100" cy="81" r="15" fill={S.accent} stroke={S.stroke} strokeWidth="2.4" />
        <path d="M100 46v14M100 102v14M44 81h16M140 81h16" stroke={S.stroke} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M92 66c6 6 6 14 0 20" fill="none" stroke="#FFF9EC" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    ),
    basin: (
      <g>
        <path d="M52 62h96v18a34 34 0 0 1-34 34h-28a34 34 0 0 1-34-34z" fill={S.fill} stroke={S.stroke} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M52 62h96" stroke={S.stroke} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M100 62V40h24a10 10 0 0 1 10 10v8" fill="none" stroke={S.stroke} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M134 58v8" stroke={S.accent} strokeWidth="4" strokeLinecap="round" />
        <path d="M70 118h60" stroke={S.stroke} strokeWidth="2.4" strokeLinecap="round" />
      </g>
    ),
    table: (
      <g>
        <path d="M28 60h144v14H28z" fill={S.accent} stroke={S.stroke} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M42 74v44M158 74v44M42 100h116" stroke={S.stroke} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M42 92h116" stroke={S.stroke} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="6 7" />
        <path d="M28 46h144" stroke={S.stroke} strokeWidth="1.6" strokeDasharray="5 6" />
        <path d="M28 41v10M172 41v10" stroke={S.stroke} strokeWidth="1.6" />
      </g>
    ),
    trays: (
      <g>
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={36 + i * 5}
            y={44 + i * 17}
            width={128 - i * 4}
            height={22}
            rx="4"
            fill={i === 0 ? S.accent : S.fill}
            stroke={S.stroke}
            strokeWidth="2.2"
          />
        ))}
      </g>
    ),
    acrylic: (
      <g>
        <rect x="34" y="48" width="132" height="60" rx="6" fill={S.fill} stroke={S.stroke} strokeWidth="2.6" />
        <rect x="44" y="58" width="112" height="40" rx="3" fill="#FFF4D6" stroke={S.accent} strokeWidth="2.4" />
        <path d="M52 78h44M52 88h72" stroke={S.accent} strokeWidth="4" strokeLinecap="round" opacity=".85" />
        <path d="M100 108v14M74 122h52" stroke={S.stroke} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M24 40l10 8M176 40l-10 8M100 34v10" stroke={S.accent} strokeWidth="2.4" strokeLinecap="round" />
      </g>
    ),
    led: (
      <g>
        <rect x="28" y="54" width="144" height="52" rx="6" fill="#241610" stroke={S.stroke} strokeWidth="2.6" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((c) =>
          [0, 1, 2].map((r) => (
            <circle
              key={`${c}-${r}`}
              cx={42 + c * 17}
              cy={66 + r * 14}
              r="4.2"
              fill={(c + r) % 3 === 0 ? "#E6A817" : "#7A5A2A"}
            />
          )),
        )}
        <path d="M60 106v14M140 106v14M52 120h96" stroke={S.stroke} strokeWidth="2.4" strokeLinecap="round" />
      </g>
    ),
    menu: (
      <g>
        <path d="M50 38h74v84H50z" fill={S.fill} stroke={S.stroke} strokeWidth="2.4" />
        <path d="M124 38l26 14v70l-26-14z" fill="#F1E2BE" stroke={S.stroke} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M62 56h50M62 70h50M62 84h34M62 98h42" stroke={S.stroke} strokeWidth="2.4" strokeLinecap="round" opacity=".75" />
        <path d="M132 62h12M132 76h12M132 90h12" stroke={S.accent} strokeWidth="3" strokeLinecap="round" />
      </g>
    ),
    print: (
      <g>
        <rect x="52" y="34" width="96" height="92" rx="4" fill={S.fill} stroke={S.stroke} strokeWidth="2.4" />
        <path d="M66 52h68M66 64h68" stroke={S.stroke} strokeWidth="2.4" strokeLinecap="round" opacity=".7" />
        <path
          d="M100 74c16 6 22 20 14 32-10 14-30 12-38-2-6-11 2-24 24-30z"
          fill={S.accent}
          stroke={S.stroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M88 106c8-12 16-20 26-26" stroke={S.stroke} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M66 116h68" stroke={S.stroke} strokeWidth="2.4" strokeLinecap="round" opacity=".7" />
      </g>
    ),
    frames: (
      <g>
        {[0, 1, 2].map((c) =>
          [0, 1].map((r) => (
            <g key={`${c}-${r}`}>
              <rect
                x={36 + c * 46}
                y={40 + r * 44}
                width={38}
                height={36}
                rx="3"
                fill={(c + r) % 2 === 0 ? S.accent : S.fill}
                stroke={S.stroke}
                strokeWidth="2.4"
              />
              <path d={`M${46 + c * 46} ${64 + r * 44}h18`} stroke={S.stroke} strokeWidth="2.4" strokeLinecap="round" opacity=".6" />
            </g>
          )),
        )}
      </g>
    ),
    statue: (
      <g>
        <path
          d="M64 62h60c8 0 14 7 12 15l-6 26c-2 10-11 17-22 17H80c-11 0-20-7-22-17l-6-26c-2-8 4-15 12-15z"
          fill={S.accent}
          stroke={S.stroke}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M124 70c14 2 20 10 18 20-2 9-10 14-20 14" fill="none" stroke={S.stroke} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M64 74L48 60" stroke={S.stroke} strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="84" cy="86" r="4" fill="#382417" />
        <circle cx="108" cy="86" r="4" fill="#382417" />
        <path d="M86 100c6 5 14 5 20 0" stroke="#382417" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <path d="M56 130h88" stroke={S.stroke} strokeWidth="3" strokeLinecap="round" />
        <path d="M76 44c0-8 8-8 8-16M100 44c0-8 8-8 8-16" stroke={S.stroke} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".6" />
      </g>
    ),
  };

  return (
    <svg viewBox="0 0 200 150" className={className} role="img" aria-hidden="true" focusable="false">
      <rect x="4" y="4" width="192" height="142" rx="8" fill="#F8EBCB" opacity="0.55" />
      <path d="M14 14h16M14 14v16M186 136h-16M186 136v-16" stroke="#C98B24" strokeWidth="1.6" strokeLinecap="round" />
      {paths[kind] ?? paths.table}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Small utility icons                                                 */
/* ------------------------------------------------------------------ */
export function Chevron({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.66.15-.2.3-.76.96-.93 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.66-1.58-.9-2.17-.24-.57-.48-.49-.66-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.75-.71 2-1.4.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z" />
      <path d="M12.04 2C6.6 2 2.17 6.43 2.17 11.87c0 1.74.46 3.44 1.32 4.94L2 22l5.34-1.4a9.83 9.83 0 0 0 4.7 1.2h.01c5.43 0 9.86-4.43 9.86-9.87 0-2.64-1.03-5.12-2.9-6.98A9.8 9.8 0 0 0 12.04 2zm0 17.97c-1.46 0-2.89-.4-4.14-1.15l-.3-.18-3.17.83.85-3.09-.2-.32a8.14 8.14 0 0 1-1.25-4.36c0-4.5 3.67-8.17 8.18-8.17 2.18 0 4.23.85 5.78 2.4a8.13 8.13 0 0 1 2.39 5.78c0 4.51-3.67 8.18-8.16 8.18z" />
    </svg>
  );
}
