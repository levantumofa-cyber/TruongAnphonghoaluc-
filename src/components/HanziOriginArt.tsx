import type { HanziOriginEntry } from '../data/hanziOrigins';

interface HanziOriginArtProps {
  entry: HanziOriginEntry;
  stage: 0 | 1 | 2;
  highlightedPartId: string | null;
}

export default function HanziOriginArt({
  entry,
  stage,
  highlightedPartId,
}: HanziOriginArtProps) {
  const partOpacity = (partId: string) => {
    if (!highlightedPartId) return 1;
    return highlightedPartId === partId ? 1 : 0.28;
  };

  // Stage 2 overlays the modern character strokes clearly over faint pictorial ghost
  const pictureOpacity = stage === 0 ? 1 : stage === 1 ? 0.88 : 0.18;

  return (
    <div className="relative w-full aspect-square max-w-[270px] mx-auto rounded-2xl bg-[#FDF9F0] border-2 border-[#C88A2E]/60 overflow-hidden shadow-inner flex items-center justify-center">
      {/* Subtle warm scroll grid background */}
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        role="img"
        aria-label={`Minh họa hình tượng chữ ${entry.char} (${entry.meaning})`}
      >
        {/* Warm sunlit aura circle */}
        <circle cx="100" cy="100" r="82" fill="#F3E5CA" fillOpacity="0.55" />
        {stage >= 1 && (
          <g stroke="#B84233" strokeOpacity="0.18" strokeDasharray="4 4" strokeWidth="1">
            <line x1="100" y1="12" x2="100" y2="188" />
            <line x1="12" y1="100" x2="188" y2="100" />
          </g>
        )}

        {/* CUTE TIME-TRAVEL PICTORIAL DRAWINGS PER CHARACTER */}
        <g style={{ opacity: pictureOpacity, transition: 'opacity 300ms ease' }}>
          {entry.char === '茶' && (
            <g>
              {/* Top: 艹 Cute green tea sprouts */}
              <g style={{ opacity: partOpacity('cao'), transition: 'opacity 200ms' }}>
                <path d="M52 46 H148" stroke="#5F7A61" strokeWidth="6" strokeLinecap="round" />
                <path d="M78 46 Q74 28 64 24 Q78 24 84 40" fill="#7CA17E" stroke="#476049" strokeWidth="2.5" />
                <path d="M78 46 Q84 26 92 22 Q90 36 82 46" fill="#93B795" stroke="#476049" strokeWidth="2.5" />
                <path d="M122 46 Q116 26 108 22 Q112 36 120 46" fill="#93B795" stroke="#476049" strokeWidth="2.5" />
                <path d="M122 46 Q128 28 138 24 Q124 24 118 40" fill="#7CA17E" stroke="#476049" strokeWidth="2.5" />
                <circle cx="100" cy="28" r="3" fill="#C88A2E" />
              </g>
              {/* Middle: 人 Cozy Tang Pavilion Roof + Smiling Tiny Traveler */}
              <g style={{ opacity: partOpacity('ren'), transition: 'opacity 200ms' }}>
                <path
                  d="M42 106 Q74 78 100 62 Q126 78 158 106"
                  fill="none"
                  stroke="#C88A2E"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Cute round chibi head sipping tea under the roof */}
                <circle cx="100" cy="96" r="16" fill="#FDE5D2" stroke="#3B2416" strokeWidth="2.5" />
                {/* Cute Tang topknot */}
                <circle cx="100" cy="77" r="6" fill="#3B2416" />
                <line x1="91" y1="77" x2="109" y2="77" stroke="#C88A2E" strokeWidth="2.5" strokeLinecap="round" />
                {/* Happy closed eyes & rosy cheeks */}
                <path d="M93 95 Q95 92 97 95" fill="none" stroke="#3B2416" strokeWidth="2" strokeLinecap="round" />
                <path d="M103 95 Q105 92 107 95" fill="none" stroke="#3B2416" strokeWidth="2" strokeLinecap="round" />
                <circle cx="91" cy="100" r="2.5" fill="#F29E8E" />
                <circle cx="109" cy="100" r="2.5" fill="#F29E8E" />
                {/* Tiny steaming teacup */}
                <path d="M120 100 H134 L131 110 H123 Z" fill="#FAF3E3" stroke="#5F7A61" strokeWidth="2" />
                <path d="M125 96 Q127 91 125 87" fill="none" stroke="#C88A2E" strokeWidth="1.5" strokeLinecap="round" />
              </g>
              {/* Bottom: 木 Warm wooden tea tree trunk & branches */}
              <g style={{ opacity: partOpacity('mu'), transition: 'opacity 200ms' }}>
                <path d="M62 126 H138" stroke="#B84233" strokeWidth="7" strokeLinecap="round" />
                <path d="M100 112 V174 L91 166" fill="none" stroke="#B84233" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M84 138 Q68 152 54 166" fill="none" stroke="#B84233" strokeWidth="6" strokeLinecap="round" />
                <path d="M116 138 Q132 152 146 166" fill="none" stroke="#B84233" strokeWidth="6" strokeLinecap="round" />
              </g>
            </g>
          )}

          {entry.char === '好' && (
            <g>
              {/* Left: 女 Gentle Tang Lady in peach silk */}
              <g style={{ opacity: partOpacity('nv'), transition: 'opacity 200ms' }}>
                {/* Hair bun + peony flower */}
                <circle cx="66" cy="48" r="11" fill="#3B2416" />
                <circle cx="75" cy="43" r="5" fill="#F08B7E" stroke="#B84233" strokeWidth="1.5" />
                {/* Face */}
                <circle cx="66" cy="66" r="16" fill="#FDE5D2" stroke="#3B2416" strokeWidth="2.5" />
                <path d="M60 66 Q62 63 64 66" fill="none" stroke="#3B2416" strokeWidth="2" strokeLinecap="round" />
                <path d="M69 66 Q71 63 73 66" fill="none" stroke="#3B2416" strokeWidth="2" strokeLinecap="round" />
                <circle cx="58" cy="70" r="2.5" fill="#F29E8E" />
                <circle cx="74" cy="70" r="2.5" fill="#F29E8E" />
                {/* Flowing dress shaped like 女 */}
                <path
                  d="M66 82 L44 128 L86 158"
                  fill="none"
                  stroke="#B84233"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M84 96 Q68 134 42 162" fill="none" stroke="#B84233" strokeWidth="7" strokeLinecap="round" />
                <path d="M36 106 L92 98" stroke="#D97A64" strokeWidth="6" strokeLinecap="round" />
              </g>
              {/* Right: 子 Cute smiling baby waving both arms */}
              <g style={{ opacity: partOpacity('zi'), transition: 'opacity 200ms' }}>
                <circle cx="136" cy="66" r="15" fill="#FDE5D2" stroke="#3B2416" strokeWidth="2.5" />
                <path d="M132 51 Q136 44 140 51" fill="none" stroke="#3B2416" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="131" cy="66" r="2" fill="#3B2416" />
                <circle cx="141" cy="66" r="2" fill="#3B2416" />
                <path d="M132 72 Q136 76 140 72" fill="none" stroke="#B84233" strokeWidth="2" strokeLinecap="round" />
                {/* Swaddle & open arms forming 子 */}
                <path d="M106 108 H166" stroke="#C88A2E" strokeWidth="8" strokeLinecap="round" />
                <path
                  d="M136 82 V164 Q136 170 124 162"
                  fill="none"
                  stroke="#C88A2E"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Warm heart between mother and child */}
                <path
                  d="M100 56 C100 50 92 50 92 56 C92 61 100 66 100 66 C100 66 108 61 108 56 C108 50 100 50 100 56 Z"
                  fill="#B84233"
                />
              </g>
            </g>
          )}

          {entry.char === '你' && (
            <g>
              {/* Left: 亻 Standing friendly traveler waving */}
              <g style={{ opacity: partOpacity('ren_side'), transition: 'opacity 200ms' }}>
                <circle cx="62" cy="54" r="15" fill="#FDE5D2" stroke="#3B2416" strokeWidth="2.5" />
                <circle cx="62" cy="36" r="6" fill="#3B2416" />
                <circle cx="67" cy="53" r="2" fill="#3B2416" />
                <path d="M65 59 Q68 62 71 59" fill="none" stroke="#B84233" strokeWidth="2" strokeLinecap="round" />
                {/* Standing body forming 亻 */}
                <path d="M68 72 L42 108" stroke="#5F7A61" strokeWidth="9" strokeLinecap="round" />
                <path d="M58 90 V168" stroke="#5F7A61" strokeWidth="9" strokeLinecap="round" />
                {/* Waving hand */}
                <path d="M64 88 Q82 82 86 72" fill="none" stroke="#5F7A61" strokeWidth="5" strokeLinecap="round" />
              </g>
              {/* Right: 尔 Canopy + welcoming speech scroll */}
              <g style={{ opacity: partOpacity('er'), transition: 'opacity 200ms' }}>
                <path d="M116 42 L94 78" stroke="#C88A2E" strokeWidth="7" strokeLinecap="round" />
                <path d="M104 66 H158 L146 86" fill="none" stroke="#C88A2E" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M126 72 V164 L112 152" fill="none" stroke="#C88A2E" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M104 112 L90 140" stroke="#D99B43" strokeWidth="7" strokeLinecap="round" />
                <path d="M146 112 L162 140" stroke="#D99B43" strokeWidth="7" strokeLinecap="round" />
                {/* Cute waving sparkles */}
                <circle cx="152" cy="52" r="4" fill="#F08B7E" />
                <circle cx="164" cy="60" r="3" fill="#C88A2E" />
              </g>
            </g>
          )}

          {entry.char === '问' && (
            <g>
              {/* Outer: 门 Traditional Tang wooden courtyard gate */}
              <g style={{ opacity: partOpacity('men'), transition: 'opacity 200ms' }}>
                <path d="M48 36 L60 48" stroke="#B84233" strokeWidth="8" strokeLinecap="round" />
                <path d="M44 58 V168" stroke="#B84233" strokeWidth="9" strokeLinecap="round" />
                <path
                  d="M74 44 H156 V168 L138 156"
                  fill="none"
                  stroke="#B84233"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Cute brass door knockers */}
                <circle cx="56" cy="112" r="4" fill="#C88A2E" />
                <circle cx="144" cy="112" r="4" fill="#C88A2E" />
              </g>
              {/* Inner: 口 Cute talking mouth peeking through the gate */}
              <g style={{ opacity: partOpacity('kou'), transition: 'opacity 200ms' }}>
                <rect
                  x="76"
                  y="90"
                  width="48"
                  height="44"
                  rx="8"
                  fill="#FDE5D2"
                  stroke="#C88A2E"
                  strokeWidth="7"
                />
                {/* Cute smile / speaking waves */}
                <path d="M88 112 Q100 124 112 112" fill="none" stroke="#B84233" strokeWidth="3.5" strokeLinecap="round" />
                <text x="100" y="78" textAnchor="middle" fill="#8A5A20" fontSize="16" fontWeight="700">
                  ?
                </text>
              </g>
            </g>
          )}

          {entry.char === '安' && (
            <g>
              {/* Top: 宀 Cozy Tang curved tiled roof */}
              <g style={{ opacity: partOpacity('mian'), transition: 'opacity 200ms' }}>
                <path d="M100 28 V46" stroke="#5F7A61" strokeWidth="8" strokeLinecap="round" />
                <path d="M46 50 L36 74" stroke="#5F7A61" strokeWidth="8" strokeLinecap="round" />
                <path
                  d="M46 52 H156 L142 72"
                  fill="none"
                  stroke="#5F7A61"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Cute hanging red lantern under eaves */}
                <rect x="132" y="64" width="12" height="16" rx="5" fill="#F2B857" stroke="#B84233" strokeWidth="2" />
              </g>
              {/* Bottom: 女 Peaceful lady sitting serenely inside */}
              <g style={{ opacity: partOpacity('nv_an'), transition: 'opacity 200ms' }}>
                <circle cx="96" cy="86" r="14" fill="#FDE5D2" stroke="#3B2416" strokeWidth="2.5" />
                <circle cx="96" cy="69" r="5.5" fill="#3B2416" />
                <path d="M90 86 Q92 83 94 86" fill="none" stroke="#3B2416" strokeWidth="2" strokeLinecap="round" />
                <path d="M98 86 Q100 83 102 86" fill="none" stroke="#3B2416" strokeWidth="2" strokeLinecap="round" />
                <path d="M96 100 L70 132 L130 162" fill="none" stroke="#B84233" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M124 106 Q104 142 66 164" fill="none" stroke="#B84233" strokeWidth="7" strokeLinecap="round" />
                <path d="M42 114 H158" stroke="#C88A2E" strokeWidth="7" strokeLinecap="round" />
              </g>
            </g>
          )}

          {entry.char === '我' && (
            <g>
              {/* Left: 扌 Hand gripping staff */}
              <g style={{ opacity: partOpacity('shou'), transition: 'opacity 200ms' }}>
                <path d="M84 40 L44 56" stroke="#C88A2E" strokeWidth="8" strokeLinecap="round" />
                <path d="M68 52 V164 L48 152" fill="none" stroke="#C88A2E" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M36 128 L92 104" stroke="#C88A2E" strokeWidth="8" strokeLinecap="round" />
                {/* Cute round fist gripping */}
                <circle cx="68" cy="112" r="12" fill="#FDE5D2" stroke="#3B2416" strokeWidth="2.5" />
              </g>
              {/* Right: 戈 Antique ceremonial halberd with red tassel */}
              <g style={{ opacity: partOpacity('ge'), transition: 'opacity 200ms' }}>
                <path d="M36 88 L164 76" stroke="#B84233" strokeWidth="8" strokeLinecap="round" />
                <path
                  d="M108 32 Q126 112 154 156 Q164 166 168 136"
                  fill="none"
                  stroke="#B84233"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M152 96 Q128 130 96 152" fill="none" stroke="#B84233" strokeWidth="7" strokeLinecap="round" />
                {/* Cute red decorative tassel */}
                <circle cx="142" cy="48" r="8" fill="#F08B7E" stroke="#B84233" strokeWidth="2.5" />
              </g>
            </g>
          )}
        </g>

        {/* Stage 1 & Stage 2 Calligraphic Overlay showing how picture transforms into modern Hanzi */}
        {stage >= 1 && (
          <g
            transform="scale(2)"
            style={{
              opacity: stage === 1 ? 0.35 : 0.92,
              transition: 'opacity 300ms ease',
            }}
          >
            {entry.svgPaths.map((d, idx) => (
              <path
                key={idx}
                d={d}
                fill="none"
                stroke="#3B2416"
                strokeWidth={stage === 2 ? 5.2 : 3.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </g>
        )}
      </svg>

      {/* Bottom caption badge inside artwork frame */}
      <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 px-3 py-1.5 rounded-lg bg-[#FAF3E3]/92 border border-[#C88A2E]/45 text-center text-[11px] font-medium text-[#3B2416]">
        {entry.eraSteps[stage]}
      </div>
    </div>
  );
}
