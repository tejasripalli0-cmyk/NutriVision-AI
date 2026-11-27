import type { ReactNode } from "react";

/**
 * Original, hand-drawn SVG food illustrations (no third-party assets, no licensing
 * concerns). Each one lives in a 100x100 box and is intentionally simple and flat.
 */
export type FoodArtName =
  | "biryani" | "dosa" | "idli" | "samosa" | "paneer" | "roti" | "gulabJamun"
  | "jalebi" | "vada" | "chole" | "pavBhaji" | "paniPuri" | "ladoo" | "thali";

const shadow = <ellipse cx="50" cy="88" rx="32" ry="4" fill="#795548" opacity=".12" />;

const art: Record<FoodArtName, ReactNode> = {
  biryani: (
    <>
      {shadow}
      <path d="M14 52h72c0 20-14 33-36 33S14 72 14 52z" fill="#C96B45" />
      <path d="M14 52h72" stroke="#A9532F" strokeWidth="3" />
      <path d="M20 52c0-18 13-29 30-29s30 11 30 29z" fill="#F2D4B8" />
      {[[34, 40, "#D9A441"], [46, 33, "#E8892B"], [58, 41, "#D9A441"], [66, 47, "#E8892B"], [40, 47, "#E8892B"], [52, 46, "#FFF9F0"], [28, 48, "#D9A441"], [72, 40, "#FFF9F0"], [48, 28, "#FFF9F0"]].map(([x, y, c], i) => (
        <ellipse key={i} cx={x as number} cy={y as number} rx="4" ry="1.8" fill={c as string} transform={`rotate(${i * 37} ${x} ${y})`} />
      ))}
      <circle cx="42" cy="38" r="3.2" fill="#B5382B" />
      <path d="M52 24c2-9 11-11 15-6-3 6-10 8-15 6z" fill="#66754A" />
      <path d="M55 23c4-2 7-3 10-3" stroke="#4F5C39" strokeWidth="1" fill="none" />
    </>
  ),
  dosa: (
    <>
      {shadow}
      <ellipse cx="50" cy="60" rx="43" ry="26" fill="#FFF9F0" stroke="#E6D9C3" strokeWidth="2" />
      <path d="M9 60Q45 16 92 44Q58 72 9 60z" fill="#E3A94A" />
      <path d="M9 60Q45 16 92 44" stroke="#B9742E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M22 56Q48 34 80 46M24 59Q50 42 78 50" stroke="#C98A3B" strokeWidth="1.4" fill="none" opacity=".7" />
      {[[40, 46], [52, 44], [64, 48], [34, 54], [58, 52]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.6" fill="#B9742E" opacity=".75" />)}
      <circle cx="74" cy="72" r="8" fill="#FFF9F0" stroke="#E6D9C3" /><circle cx="74" cy="72" r="5.5" fill="#8A9A6B" />
      <circle cx="30" cy="74" r="7" fill="#FFF9F0" stroke="#E6D9C3" /><circle cx="30" cy="74" r="4.5" fill="#C96B45" />
    </>
  ),
  idli: (
    <>
      {shadow}
      <ellipse cx="50" cy="66" rx="44" ry="22" fill="#66754A" />
      <ellipse cx="50" cy="64" rx="38" ry="18" fill="#FFF9F0" />
      {[[30, 62], [52, 62], [41, 50]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x - 13} ${y + 4}a13 13 0 0 1 26 0z`} fill="#FFFDF7" stroke="#DCCDB1" strokeWidth="1.6" />
          <path d={`M${x - 9} ${y - 3}a10 8 0 0 1 8-4`} stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="76" cy="58" r="9" fill="#B9602F" /><circle cx="76" cy="58" r="6.5" fill="#D98339" />
      <circle cx="74" cy="56" r="1.4" fill="#66754A" /><circle cx="78" cy="60" r="1.2" fill="#66754A" />
    </>
  ),
  samosa: (
    <>
      {shadow}
      <path d="M50 11L91 80Q50 91 9 80z" fill="#D49A4A" stroke="#9C6422" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M50 11L70 45Q50 52 30 45z" fill="#E5B568" opacity=".7" />
      <path d="M19 66Q50 74 81 66M30 46Q50 54 70 46" stroke="#9C6422" strokeWidth="1.6" fill="none" opacity=".8" />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={16 + i * 8.5} y1="80" x2={18 + i * 8.5} y2="85" stroke="#9C6422" strokeWidth="1.5" strokeLinecap="round" />)}
      <circle cx="44" cy="60" r="1.8" fill="#8A5A1E" /><circle cx="58" cy="57" r="1.6" fill="#8A5A1E" /><circle cx="50" cy="38" r="1.5" fill="#8A5A1E" />
    </>
  ),
  paneer: (
    <>
      {shadow}
      <path d="M12 46h76c0 22-14 38-38 38S12 68 12 46z" fill="#66754A" />
      <ellipse cx="50" cy="46" rx="38" ry="12" fill="#E07B39" />
      <ellipse cx="50" cy="46" rx="33" ry="9" fill="#EA8C47" />
      {[[34, 42], [50, 40], [66, 43], [42, 50], [58, 50]].map(([x, y], i) => (
        <rect key={i} x={x - 6} y={y - 5} width="12" height="10" rx="2.5" fill="#FFF9F0" stroke="#E6D9C3" transform={`rotate(${i * 11 - 20} ${x} ${y})`} />
      ))}
      <path d="M36 46c6-6 14-6 20 0s12 2 14-2" stroke="#FFF9F0" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity=".9" />
      <path d="M48 32c-3-7 2-12 8-12 0 6-3 10-8 12zM56 33c4-5 10-6 13-3-3 5-8 6-13 3z" fill="#4F5C39" />
    </>
  ),
  roti: (
    <>
      {shadow}
      <ellipse cx="50" cy="66" rx="38" ry="14" fill="#D9B070" />
      <ellipse cx="50" cy="60" rx="38" ry="14" fill="#E8C48A" />
      <ellipse cx="50" cy="52" rx="38" ry="14" fill="#F0D29C" />
      {[[34, 50], [48, 46], [62, 52], [42, 56], [70, 48], [56, 57], [28, 54]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="3.2" ry="1.6" fill="#B07A3A" opacity=".75" />)}
      <ellipse cx="52" cy="50" rx="6" ry="2.6" fill="#F7E08A" opacity=".9" />
    </>
  ),
  gulabJamun: (
    <>
      {shadow}
      <path d="M12 50h76c0 20-14 34-38 34S12 70 12 50z" fill="#D9A441" />
      <ellipse cx="50" cy="50" rx="38" ry="10" fill="#E8B866" />
      {[[34, 46], [52, 42], [68, 47]].map(([x, y], i) => (
        <g key={i}><circle cx={x} cy={y} r="11" fill="#6D3B22" /><circle cx={x - 3.5} cy={y - 4} r="3" fill="#A56A45" opacity=".8" /></g>
      ))}
      <path d="M46 34l4-3M60 36l5-1M30 38l4-4" stroke="#66754A" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="52" cy="56" r="1.2" fill="#F7E08A" /><circle cx="40" cy="57" r="1.2" fill="#F7E08A" />
    </>
  ),
  jalebi: (
    <>
      {shadow}
      <circle cx="50" cy="50" r="38" fill="#FFF9F0" stroke="#E6D9C3" strokeWidth="2" />
      <path d="M50 52c6-6 14 2 8 10s-20 6-22-6 8-24 24-24 28 12 26 28-14 30-34 28" stroke="#D9701F" strokeWidth="8" fill="none" strokeLinecap="round" transform="translate(-4 -3) scale(.96)" />
      <path d="M50 52c6-6 14 2 8 10s-20 6-22-6 8-24 24-24 28 12 26 28-14 30-34 28" stroke="#F4A83E" strokeWidth="3.2" fill="none" strokeLinecap="round" transform="translate(-4 -3) scale(.96)" />
    </>
  ),
  vada: (
    <>
      {shadow}
      <ellipse cx="50" cy="62" rx="42" ry="22" fill="#8A9A6B" />
      <ellipse cx="50" cy="60" rx="36" ry="18" fill="#9DAD7E" />
      {[[36, 58], [62, 56]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="14" stroke="#B9742E" strokeWidth="11" fill="none" />
          <circle cx={x} cy={y} r="14" stroke="#D9A441" strokeWidth="3.6" fill="none" strokeDasharray="30 12" />
        </g>
      ))}
      <circle cx="80" cy="36" r="8" fill="#FFF9F0" stroke="#E6D9C3" /><circle cx="80" cy="36" r="5" fill="#F2D4B8" />
    </>
  ),
  chole: (
    <>
      {shadow}
      <path d="M12 46h76c0 22-14 38-38 38S12 68 12 46z" fill="#F2D4B8" stroke="#C96B45" strokeWidth="2" />
      <ellipse cx="50" cy="46" rx="38" ry="12" fill="#B5622A" />
      {[[30, 44], [40, 50], [50, 42], [60, 50], [70, 44], [45, 46], [56, 46], [36, 42], [64, 42]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill={i % 2 ? "#E3B866" : "#D9A441"} />
      ))}
      <circle cx="48" cy="36" r="6" stroke="#C0577A" strokeWidth="1.6" fill="none" /><circle cx="48" cy="36" r="3" stroke="#C0577A" strokeWidth="1.2" fill="none" />
      <path d="M62 36l12-3" stroke="#66754A" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  pavBhaji: (
    <>
      {shadow}
      <rect x="8" y="58" width="30" height="20" rx="9" fill="#E8C48A" stroke="#C99A55" strokeWidth="1.6" />
      <rect x="14" y="40" width="30" height="20" rx="9" fill="#F0D29C" stroke="#C99A55" strokeWidth="1.6" />
      <path d="M52 52h42c0 16-8 28-21 28S52 68 52 52z" fill="#795548" />
      <path d="M50 52c0-12 10-20 23-20s23 8 23 20z" fill="#C8442F" />
      <rect x="64" y="34" width="14" height="9" rx="2" fill="#F5D878" transform="rotate(-8 71 38)" />
      <path d="M58 40l5-3M80 42l5 2" stroke="#66754A" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  paniPuri: (
    <>
      {shadow}
      {[[26, 58], [50, 66], [72, 56]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="14" fill="#E3A944" stroke="#B9742E" strokeWidth="2" />
          <ellipse cx={x} cy={y - 8} rx="6" ry="2.6" fill="#8A5A1E" />
          <path d={`M${x - 8} ${y + 2}a9 9 0 0 0 7 6`} stroke="#F4D27C" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <path d="M38 14h24l-3 22q-9 4-18 0z" fill="#E6F0DF" stroke="#8A9A6B" strokeWidth="1.5" />
      <path d="M40 22h20l-1.6 14q-8 3-16.800 0z" fill="#6FA24A" />
    </>
  ),
  ladoo: (
    <>
      {shadow}
      {[[32, 66], [68, 66], [50, 40]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x - 16} ${y + 6}h32l-3 12h-26z`} fill="#C96B45" opacity={i === 2 ? 0 : 0.9} />
          <circle cx={x} cy={y} r="16" fill="#EDA82E" />
          <circle cx={x - 5} cy={y - 6} r="4" fill="#F7CB6A" opacity=".8" />
          {[[-6, 4], [5, 5], [2, -5], [-8, -4], [9, -2]].map(([dx, dy], j) => <circle key={j} cx={x + dx} cy={y + dy} r="1.4" fill={j % 2 ? "#66754A" : "#C98A1E"} />)}
        </g>
      ))}
    </>
  ),
  thali: (
    <>
      <ellipse cx="50" cy="93" rx="38" ry="4" fill="#795548" opacity=".12" />
      <circle cx="50" cy="48" r="46" fill="#F4F1EA" stroke="#BDB5A5" strokeWidth="2.5" />
      <circle cx="50" cy="48" r="39" fill="none" stroke="#D9D2C3" strokeWidth="1.5" />
      {[[50, 20, "#D9A441"], [76, 39, "#C96B45"], [66, 68, "#66754A"], [34, 68, "#B5382B"], [24, 39, "#FFF9F0"]].map(([x, y, c], i) => (
        <g key={i}><circle cx={x as number} cy={y as number} r="11" fill="#E4DED0" stroke="#BDB5A5" /><circle cx={x as number} cy={y as number} r="8.5" fill={c as string} /></g>
      ))}
      <circle cx="50" cy="48" r="11" fill="#FFF9F0" stroke="#E6D9C3" />
      {[[46, 46], [52, 50], [50, 43], [55, 46]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="2.4" ry="1" fill={i % 2 ? "#D9A441" : "#E6D9C3"} />)}
      <circle cx="40" cy="48" r="3" fill="#6D3B22" opacity=".0" />
    </>
  ),
};

export function FoodArt({ name, size = 80, className = "" }: { name: FoodArtName; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      {art[name]}
    </svg>
  );
}

/** Maps catalog food keys to an available illustration. */
export const ART_FOR_KEY: Record<string, FoodArtName> = {
  dosa: "dosa", masala_dosa: "dosa", rava_dosa: "dosa", uttapam: "dosa", idli: "idli", samosa: "samosa",
  paneer_butter_masala: "paneer", palak_paneer: "paneer", paneer_tikka: "paneer", roti: "roti", naan: "roti",
  paratha: "roti", gulab_jamun: "gulabJamun", rasgulla: "gulabJamun", jalebi: "jalebi", medu_vada: "vada",
  chole: "chole", rajma: "chole", pav_bhaji: "pavBhaji", pani_puri: "paniPuri", besan_ladoo: "ladoo",
  chicken_biryani: "biryani", veg_pulao: "biryani",
};
