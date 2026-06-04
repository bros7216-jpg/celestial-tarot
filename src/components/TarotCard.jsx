// カードのSVGアート（金のエンブレム・スート記号・カード裏・カード面）

const EMBLEMS = {
  fool: (
    <g>
      <circle cx="50" cy="48" r="9" fill="none" />
      {[0,1,2,3,4].map(i => (
        <ellipse key={i} cx="50" cy="32" rx="7" ry="13"
          transform={`rotate(${i*72} 50 48)`} fill="none" />
      ))}
      <circle cx="50" cy="48" r="3.2" fill="currentColor" stroke="none" />
      <path d="M50 57 L50 82 M50 70 Q40 66 36 74 M50 64 Q60 60 64 68" fill="none" />
    </g>
  ),
  magician: (
    <g>
      <path d="M30 38 Q40 28 50 38 Q60 48 70 38 Q60 28 50 38 Q40 48 30 38 Z" fill="none" />
      <line x1="36" y1="58" x2="64" y2="86" />
      <circle cx="34" cy="56" r="3.5" fill="currentColor" stroke="none" />
      <circle cx="66" cy="88" r="3.5" fill="currentColor" stroke="none" />
    </g>
  ),
  priestess: (
    <g>
      <line x1="30" y1="24" x2="30" y2="86" /><line x1="70" y1="24" x2="70" y2="86" />
      <circle cx="30" cy="20" r="4" fill="none" /><circle cx="70" cy="20" r="4" fill="none" />
      <path d="M62 50 A14 14 0 1 1 50 36 A10 10 0 1 0 62 50 Z" fill="currentColor" stroke="none" />
    </g>
  ),
  empress: (
    <g>
      <circle cx="50" cy="40" r="14" fill="none" />
      <line x1="50" y1="54" x2="50" y2="82" /><line x1="40" y1="68" x2="60" y2="68" />
      {[0,1,2,3,4,5,6,7].map(i => (
        <line key={i} x1="50" y1="40" x2="50" y2="22" transform={`rotate(${i*45} 50 40)`} stroke="currentColor" opacity="0.5" />
      ))}
    </g>
  ),
  emperor: (
    <g>
      <path d="M28 60 Q18 50 24 36 Q30 44 38 44 M72 60 Q82 50 76 36 Q70 44 62 44" fill="none" />
      <path d="M38 44 Q50 38 62 44 L60 70 Q50 78 40 70 Z" fill="none" />
      <circle cx="44" cy="54" r="2.5" fill="currentColor" stroke="none" /><circle cx="56" cy="54" r="2.5" fill="currentColor" stroke="none" />
    </g>
  ),
  hierophant: (
    <g>
      <path d="M42 30 L42 80 M58 30 L58 80" fill="none" />
      <circle cx="42" cy="26" r="5" fill="none" /><circle cx="58" cy="26" r="5" fill="none" />
      <line x1="34" y1="46" x2="66" y2="46" /><line x1="38" y1="58" x2="62" y2="58" />
      <path d="M42 80 L38 88 M58 80 L62 88" fill="none" />
    </g>
  ),
  lovers: (
    <g>
      <path d="M40 44 C40 36 28 36 28 46 C28 56 40 64 40 64 C40 64 52 56 52 46 C52 36 40 36 40 44 Z" fill="none" />
      <path d="M60 52 C60 44 48 44 48 54 C48 64 60 72 60 72 C60 72 72 64 72 54 C72 44 60 44 60 52 Z" fill="none" />
      {[0,1,2,3,4].map(i => <line key={i} x1="50" y1="22" x2="50" y2="12" transform={`rotate(${(i-2)*22} 50 28)`} stroke="currentColor" opacity="0.6" />)}
    </g>
  ),
  chariot: (
    <g>
      <circle cx="50" cy="54" r="22" fill="none" />
      <circle cx="50" cy="54" r="6" fill="none" />
      {[0,1,2,3,4,5,6,7].map(i => <line key={i} x1="50" y1="38" x2="50" y2="32" transform={`rotate(${i*45} 50 54)`} />)}
      {[0,1,2,3,4,5,6,7].map(i => <line key={'s'+i} x1="50" y1="48" x2="50" y2="38" transform={`rotate(${i*45+22} 50 54)`} opacity="0.5" />)}
      <path d="M40 24 L44 20 L48 24 M52 24 L56 20 L60 24" fill="none" />
    </g>
  ),
  strength: (
    <g>
      <path d="M34 50 Q34 34 50 34 Q66 34 66 50 Q66 70 50 74 Q34 70 34 50 Z" fill="none" />
      <circle cx="42" cy="50" r="2.6" fill="currentColor" stroke="none" /><circle cx="58" cy="50" r="2.6" fill="currentColor" stroke="none" />
      <path d="M44 60 Q50 64 56 60" fill="none" />
      {[0,1,2,3,4,5,6,7].map(i => <line key={i} x1="50" y1="34" x2="50" y2="26" transform={`rotate(${i*45} 50 52)`} opacity="0.55" />)}
      <path d="M30 22 Q40 16 50 22 Q60 16 70 22 Q60 28 50 22 Q40 28 30 22 Z" fill="none" opacity="0.7" />
    </g>
  ),
  hermit: (
    <g>
      <line x1="64" y1="20" x2="64" y2="86" />
      <rect x="28" y="40" width="26" height="32" rx="4" fill="none" transform="rotate(-4 41 56)" />
      <path d="M41 48 L36 56 L46 56 Z M41 64 L36 56 M41 64 L46 56" fill="currentColor" stroke="none" transform="rotate(-4 41 56)" />
      <path d="M30 40 L41 30 L52 40" fill="none" transform="rotate(-4 41 40)" />
    </g>
  ),
  wheel: (
    <g>
      <circle cx="50" cy="50" r="26" fill="none" />
      <circle cx="50" cy="50" r="16" fill="none" opacity="0.6" />
      <circle cx="50" cy="50" r="5" fill="none" />
      {[0,1,2,3,4,5,6,7].map(i => <line key={i} x1="50" y1="24" x2="50" y2="76" transform={`rotate(${i*22.5} 50 50)`} opacity="0.55" />)}
    </g>
  ),
  justice: (
    <g>
      <line x1="50" y1="24" x2="50" y2="78" />
      <line x1="28" y1="36" x2="72" y2="36" />
      <path d="M28 36 L20 56 Q28 64 36 56 Z" fill="none" />
      <path d="M72 36 L64 56 Q72 64 80 56 Z" fill="none" />
      <line x1="40" y1="80" x2="60" y2="80" />
      <circle cx="50" cy="22" r="4" fill="currentColor" stroke="none" />
    </g>
  ),
  hanged: (
    <g>
      <line x1="22" y1="24" x2="78" y2="24" /><line x1="64" y1="24" x2="64" y2="36" />
      <circle cx="50" cy="66" r="9" fill="none" />
      <path d="M50 57 L50 40 M50 40 L64 36" fill="none" />
      <path d="M44 74 L36 86 M56 74 L60 86" fill="none" />
      {[0,1,2,3,4,5,6,7].map(i => <line key={i} x1="50" y1="55" x2="50" y2="50" transform={`rotate(${i*45} 50 66)`} opacity="0.5" />)}
    </g>
  ),
  death: (
    <g>
      <path d="M26 78 Q24 40 56 30 Q78 24 76 40 Q72 48 60 44" fill="none" />
      <line x1="26" y1="78" x2="74" y2="78" /><line x1="40" y1="78" x2="40" y2="56" />
      <circle cx="40" cy="48" r="9" fill="none" />
      <circle cx="36.5" cy="47" r="2" fill="currentColor" stroke="none" /><circle cx="43.5" cy="47" r="2" fill="currentColor" stroke="none" />
    </g>
  ),
  temperance: (
    <g>
      <path d="M30 36 L42 36 L40 50 Q36 54 32 50 Z" fill="none" />
      <path d="M58 50 L70 50 L68 64 Q64 68 60 64 Z" fill="none" />
      <path d="M40 44 Q50 50 60 56" fill="none" strokeDasharray="3 4" />
      <path d="M50 18 L54 26 L46 26 Z" fill="none" />
      <circle cx="50" cy="26" r="2.2" fill="currentColor" stroke="none" />
    </g>
  ),
  devil: (
    <g>
      <path d="M50 26 L62 64 L30 40 L70 40 L38 64 Z" fill="none" />
      <path d="M30 28 Q22 20 26 14 Q30 22 38 22 M70 28 Q78 20 74 14 Q70 22 62 22" fill="none" />
      <circle cx="50" cy="46" r="3" fill="currentColor" stroke="none" />
    </g>
  ),
  tower: (
    <g>
      <path d="M36 84 L36 44 L64 44 L64 84 Z" fill="none" />
      <path d="M34 44 L50 30 L66 44" fill="none" />
      <path d="M50 14 L42 36 L54 34 L46 52" fill="none" />
      <line x1="44" y1="58" x2="44" y2="84" opacity="0.5" /><line x1="56" y1="58" x2="56" y2="84" opacity="0.5" />
      <circle cx="50" cy="26" r="2.5" fill="currentColor" stroke="none" />
    </g>
  ),
  star: (
    <g>
      {[0,1,2,3,4,5,6,7].map(i => <path key={i} d="M50 22 L52 50 L50 56 L48 50 Z" fill="currentColor" stroke="none" transform={`rotate(${i*45} 50 50)`} />)}
      <circle cx="50" cy="50" r="4" fill="none" />
      <circle cx="26" cy="30" r="1.8" fill="currentColor" stroke="none" /><circle cx="76" cy="32" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="30" cy="74" r="1.5" fill="currentColor" stroke="none" /><circle cx="72" cy="72" r="1.5" fill="currentColor" stroke="none" />
    </g>
  ),
  moon: (
    <g>
      <path d="M62 50 A22 22 0 1 1 44 28 A16 16 0 1 0 62 50 Z" fill="currentColor" stroke="none" />
      <path d="M40 76 L40 82 M50 78 L50 84 M60 76 L60 82" fill="none" opacity="0.7" />
      {[0,1,2,3,4].map(i => <line key={i} x1="36" y1="30" x2="30" y2="24" transform={`rotate(${i*14} 50 50)`} opacity="0.4" />)}
    </g>
  ),
  sun: (
    <g>
      <circle cx="50" cy="50" r="18" fill="none" />
      {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => <line key={i} x1="50" y1="26" x2="50" y2="14" transform={`rotate(${i*30} 50 50)`} />)}
      {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => <line key={'b'+i} x1="50" y1="30" x2="50" y2="22" transform={`rotate(${i*30+15} 50 50)`} opacity="0.55" />)}
      <circle cx="44" cy="48" r="2.4" fill="currentColor" stroke="none" /><circle cx="56" cy="48" r="2.4" fill="currentColor" stroke="none" />
      <path d="M43 56 Q50 62 57 56" fill="none" />
    </g>
  ),
  judgement: (
    <g>
      <path d="M28 40 L66 32 L66 48 Z" fill="none" />
      <circle cx="68" cy="40" r="6" fill="none" />
      <path d="M22 30 L30 38 M20 44 L30 44 M22 58 L30 50" fill="none" opacity="0.7" />
      <path d="M40 56 Q50 68 60 56" fill="none" opacity="0.6" />
    </g>
  ),
  world: (
    <g>
      <ellipse cx="50" cy="50" rx="20" ry="30" fill="none" />
      <path d="M40 18 Q50 24 60 18 M40 82 Q50 76 60 82" fill="none" />
      <path d="M44 50 L48 42 L56 50 L48 58 Z" fill="none" />
      <circle cx="50" cy="14" r="2" fill="currentColor" stroke="none" /><circle cx="50" cy="86" r="2" fill="currentColor" stroke="none" />
      <circle cx="26" cy="50" r="2" fill="currentColor" stroke="none" /><circle cx="74" cy="50" r="2" fill="currentColor" stroke="none" />
    </g>
  ),
};

const SUIT_SYMBOL = {
  wands: (
    <g>
      <line x1="50" y1="14" x2="50" y2="86" />
      <path d="M50 30 Q40 22 38 12 Q48 16 50 24 M50 30 Q60 22 62 12 Q52 16 50 24" fill="none" />
    </g>
  ),
  cups: (
    <g>
      <path d="M30 30 Q50 56 70 30 Z" fill="none" />
      <line x1="50" y1="52" x2="50" y2="74" /><line x1="38" y1="80" x2="62" y2="80" />
      <path d="M44 80 L42 74 L58 74 L56 80" fill="none" />
    </g>
  ),
  swords: (
    <g>
      <line x1="50" y1="12" x2="50" y2="74" />
      <path d="M50 12 L46 22 L50 18 L54 22 Z" fill="currentColor" stroke="none" />
      <line x1="36" y1="74" x2="64" y2="74" />
      <line x1="50" y1="74" x2="50" y2="88" />
      <circle cx="50" cy="90" r="3" fill="none" />
    </g>
  ),
  pentacles: (
    <g>
      <circle cx="50" cy="50" r="30" fill="none" />
      <path d="M50 26 L57 46 L78 46 L61 58 L67 78 L50 66 L33 78 L39 58 L22 46 L43 46 Z" fill="none" />
    </g>
  ),
};

const SUIT_COLOR = {
  wands:     { glow: "#ff8a3c", from: "#3a1306", to: "#160603", ring: "#ffd9a0" },
  cups:      { glow: "#3fc8e0", from: "#062a40", to: "#03101d", ring: "#7fecff" },
  swords:    { glow: "#b79bff", from: "#1c1438", to: "#0a0818", ring: "#cbbfff" },
  pentacles: { glow: "#46d68a", from: "#0a2c1a", to: "#04130b", ring: "#9fffcc" },
};

const PIP_LAYOUT = {
  1:  [[50,50,1.7]],
  2:  [[50,32,1],[50,68,1]],
  3:  [[50,28,0.9],[50,50,0.9],[50,72,0.9]],
  4:  [[36,32,0.85],[64,32,0.85],[36,68,0.85],[64,68,0.85]],
  5:  [[34,30,0.78],[66,30,0.78],[50,50,0.78],[34,70,0.78],[66,70,0.78]],
  6:  [[36,28,0.72],[64,28,0.72],[36,50,0.72],[64,50,0.72],[36,72,0.72],[64,72,0.72]],
  7:  [[36,26,0.66],[64,26,0.66],[36,46,0.66],[64,46,0.66],[50,58,0.66],[36,72,0.66],[64,72,0.66]],
  8:  [[36,24,0.62],[64,24,0.62],[36,42,0.62],[64,42,0.62],[36,60,0.62],[64,60,0.62],[36,78,0.62],[64,78,0.62]],
  9:  [[34,24,0.58],[50,24,0.58],[66,24,0.58],[34,50,0.58],[50,50,0.58],[66,50,0.58],[34,76,0.58],[50,76,0.58],[66,76,0.58]],
  10: [[34,22,0.54],[50,22,0.54],[66,22,0.54],[34,42,0.54],[66,42,0.54],[50,50,0.54],[34,58,0.54],[66,58,0.54],[34,78,0.54],[50,78,0.54]],
};

const COURT_LABEL = { 11: "P", 12: "Kn", 13: "Q", 14: "K" };

export function TarotCard({ card }) {
  const isMajor = card.arcana === "major";
  const sc = isMajor
    ? { glow: "#c9a6ff", from: "#2a1a4a", to: "#0c0820", ring: "#f3d98e" }
    : SUIT_COLOR[card.suit];
  const uid = card.id;
  const gid = "g_" + uid, bgid = "bg_" + uid, glid = "gl_" + uid;

  return (
    <svg viewBox="0 0 300 500" className="tc-svg" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbeec0" /><stop offset="0.45" stopColor="#e9c46a" />
          <stop offset="0.7" stopColor="#bd8c2c" /><stop offset="1" stopColor="#f6e2a0" />
        </linearGradient>
        <radialGradient id={bgid} cx="50%" cy="38%" r="80%">
          <stop offset="0" stopColor={sc.from} /><stop offset="1" stopColor={sc.to} />
        </radialGradient>
        <radialGradient id={glid} cx="50%" cy="42%" r="46%">
          <stop offset="0" stopColor={sc.glow} stopOpacity="0.55" />
          <stop offset="0.6" stopColor={sc.glow} stopOpacity="0.12" />
          <stop offset="1" stopColor={sc.glow} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="300" height="500" rx="20" fill={`url(#${bgid})`} />
      {Array.from({length: 26}).map((_, i) => {
        const x = (i * 53 + 17) % 280 + 10, y = (i * 89 + 31) % 470 + 15;
        const r = (i % 3 === 0) ? 1.4 : 0.8;
        return <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={(i % 4) * 0.06 + 0.12} />;
      })}
      <rect x="0" y="0" width="300" height="500" rx="20" fill={`url(#${glid})`} />

      <rect x="10" y="10" width="280" height="480" rx="15" fill="none" stroke={`url(#${gid})`} strokeWidth="3" />
      <rect x="18" y="18" width="264" height="464" rx="11" fill="none" stroke={`url(#${gid})`} strokeWidth="1" opacity="0.55" />
      {[[26,26,1,1],[274,26,-1,1],[26,474,1,-1],[274,474,-1,-1]].map(([cx,cy,sx,sy],i) => (
        <path key={i} d="M0 16 Q0 0 16 0 M4 10 Q4 4 10 4" fill="none" stroke={`url(#${gid})`} strokeWidth="1.4"
          transform={`translate(${cx} ${cy}) scale(${sx} ${sy})`} opacity="0.8" />
      ))}

      <g stroke={`url(#${gid})`} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
         color="#f3d98e" style={{ color: sc.glow }}>
        {isMajor ? (
          <g transform="translate(60 150) scale(1.8)">{EMBLEMS[card.emblem]}</g>
        ) : card.court ? (
          <g>
            <g transform="translate(95 150) scale(1.1)">{SUIT_SYMBOL[card.suit]}</g>
            <path d="M115 110 L122 124 L135 112 L148 124 L161 112 L168 124 L172 132 L113 132 Z"
              fill="none" transform="translate(0 -8)" />
          </g>
        ) : (
          <g>
            {PIP_LAYOUT[card.rank].map(([px,py,s], i) => (
              <g key={i} transform={`translate(${px*3} ${py*3 + 30}) scale(${s*0.62}) translate(-50 -50)`}>
                {SUIT_SYMBOL[card.suit]}
              </g>
            ))}
          </g>
        )}
      </g>

      {isMajor ? (
        <text x="150" y="62" textAnchor="middle" className="tc-roman" fill={`url(#${gid})`}>{card.roman}</text>
      ) : (
        <text x="150" y="62" textAnchor="middle" className="tc-roman" fill={`url(#${gid})`}>
          {card.court ? COURT_LABEL[card.rank] : card.rank}
        </text>
      )}

      <g>
        <line x1="60" y1="430" x2="240" y2="430" stroke={`url(#${gid})`} strokeWidth="1" opacity="0.6" />
        <text x="150" y="458" textAnchor="middle" className="tc-name" fill="#fbeeca">{card.nameJa}</text>
      </g>
    </svg>
  );
}

export function CardBack() {
  return (
    <svg viewBox="0 0 300 500" className="tc-svg" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="cb_gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbeec0" /><stop offset="0.5" stopColor="#d8af55" /><stop offset="1" stopColor="#bd8c2c" />
        </linearGradient>
        <radialGradient id="cb_bg" cx="50%" cy="50%" r="75%">
          <stop offset="0" stopColor="#3a2470" /><stop offset="1" stopColor="#0c0820" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="300" height="500" rx="20" fill="url(#cb_bg)" />
      <rect x="10" y="10" width="280" height="480" rx="15" fill="none" stroke="url(#cb_gold)" strokeWidth="3" />
      <rect x="18" y="18" width="264" height="464" rx="11" fill="none" stroke="url(#cb_gold)" strokeWidth="1" opacity="0.5" />
      <g stroke="url(#cb_gold)" strokeWidth="1.1" fill="none" opacity="0.85">
        {Array.from({length: 7}).map((_, r) =>
          Array.from({length: 4}).map((_, c) => {
            const cx = 60 + c * 60, cy = 70 + r * 60;
            return <g key={r+'-'+c}>
              <circle cx={cx} cy={cy} r="11" />
              <path d={`M${cx} ${cy-18} L${cx+6} ${cy} L${cx} ${cy+18} L${cx-6} ${cy} Z`} />
            </g>;
          })
        )}
      </g>
      <circle cx="150" cy="250" r="46" fill="#0c0820" stroke="url(#cb_gold)" strokeWidth="2" />
      <g stroke="url(#cb_gold)" strokeWidth="1.6" fill="none">
        {[0,1,2,3,4,5,6,7].map(i => <path key={i} d="M150 250 L150 212" transform={`rotate(${i*45} 150 250)`} stroke="url(#cb_gold)" />)}
        <circle cx="150" cy="250" r="9" fill="#cbb0ff" stroke="none" opacity="0.8" />
      </g>
    </svg>
  );
}
