import { useState, useEffect } from "react";
import { TAROT_CARDS } from "./data/cards.js";
import { TarotCard, CardBack } from "./components/TarotCard.jsx";

const ACCENTS = {
  violet: { a: "#9a6bff", b: "#5b8cff", c: "#ff7bd5", name: "コズミック・ヴァイオレット" },
  aurora: { a: "#3fd9c8", b: "#5b8cff", c: "#8a7bff", name: "オーロラ・ティール" },
  rose:   { a: "#ffae6b", b: "#ff6b9d", c: "#c98bff", name: "ローズ・ゴールド" },
};

const MODES = {
  one:   { label: "今日のワンカード", sub: "ひとつの導きを受け取る", count: 1,
           positions: ["今日のメッセージ"] },
  three: { label: "3枚引き", sub: "過去・現在・未来を読む", count: 3,
           positions: ["過去", "現在", "未来"] },
};

const TWEAK_DEFAULTS = {
  homeLayout: "arch",
  resultLayout: "stacked",
  accent: "violet",
  starfield: true,
};

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateReading({ mode, picks }) {
  const m = MODES[mode];
  return {
    positions: picks.map((c, i) => ({
      label: m.positions[i],
      title: c.keywords[0] + "の兆し",
      body: `${c.nameJa}は「${c.keywords.join("・")}」を示しています。このカードはいま、あなたに${c.keywords[0]}を大切にするよう静かに語りかけています。`,
    })),
    summary: `引かれた${picks.length}枚のカードは、移ろう運命のなかであなたが進むべき方向をやさしく照らしています。`,
    advice: picks[0].keywords[0] + "を信じて。",
  };
}

function Atmosphere({ accent }) {
  return (
    <div className="atmos" aria-hidden="true">
      <div className="aurora a1" style={{ background: `radial-gradient(closest-side, ${accent.a}55, transparent)` }} />
      <div className="aurora a2" style={{ background: `radial-gradient(closest-side, ${accent.c}44, transparent)` }} />
      <div className="aurora a3" style={{ background: `radial-gradient(closest-side, ${accent.b}3a, transparent)` }} />
      <div className="stars" />
    </div>
  );
}

function FlipCard({ card, faceUp, size = "md", onClick, style, className = "" }) {
  return (
    <div className={`flip ${faceUp ? "up" : ""} sz-${size} ${className}`} style={style} onClick={onClick}>
      <div className="flip-inner">
        <div className="flip-face flip-back"><CardBack /></div>
        <div className="flip-face flip-front">{card ? <TarotCard card={card} /> : null}</div>
      </div>
    </div>
  );
}

function Home({ t, onStart }) {
  const [q, setQ] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => { const id = setTimeout(() => setReady(true), 40); return () => clearTimeout(id); }, []);
  const layout = t.homeLayout;
  const rc = ready ? "ready" : "";

  const QInput = (
    <input className="q-input" value={q} onChange={(ev) => setQ(ev.target.value)}
      placeholder="占いたいことを入力（任意）" />
  );
  const ModeBtns = (
    <div className="mode-row">
      {Object.keys(MODES).map((k) => (
        <button key={k} className="mode-btn" onClick={() => onStart(k, q)}>
          <span className="mode-label">{MODES[k].label}</span>
          <span className="mode-sub">{MODES[k].sub}</span>
        </button>
      ))}
    </div>
  );

  if (layout === "split") {
    return (
      <div className={`home split ${rc}`}>
        <div className="split-l">
          <p className="eyebrow">CELESTIAL TAROT</p>
          <h1 className="title">星が照らす<br/>あなたの<em>物語</em></h1>
          <p className="lead">78枚のカードが、いまのあなたに必要な導きを映し出します。静かに心を澄ませ、問いを思い浮かべてください。</p>
          {QInput}
          {ModeBtns}
        </div>
        <div className="split-r">
          <div className="fan-deco">
            {[-2,-1,0,1,2].map((i) => (
              <div key={i} className="fan-deco-card" style={{ transform: `rotate(${i*11}deg) translateY(${Math.abs(i)*14}px)` }}>
                <CardBack />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (layout === "minimal") {
    return (
      <div className={`home minimal ${rc}`}>
        <div className="moon-mark"><CardBack /></div>
        <p className="eyebrow">CELESTIAL TAROT</p>
        <h1 className="title sm">今日の導きを引く</h1>
        {QInput}
        {ModeBtns}
      </div>
    );
  }

  return (
    <div className={`home arch ${rc}`}>
      <div className="arch-glow" />
      <p className="eyebrow">✦ CELESTIAL TAROT ✦</p>
      <h1 className="title">運命の扉を<em>ひらく</em></h1>
      <p className="lead">心を鎮め、知りたいことを思い浮かべて。<br/>星々のカードがあなたに語りかけます。</p>
      {QInput}
      {ModeBtns}
      <div className="arch-fan">
        {[-3,-2,-1,0,1,2,3].map((i) => (
          <div key={i} className="arch-fan-card"
            style={{ transform: `rotate(${i*9}deg) translateY(${Math.abs(i)*10}px)` }}>
            <CardBack />
          </div>
        ))}
      </div>
    </div>
  );
}

function Draw({ mode, onComplete, onBack }) {
  const m = MODES[mode];
  const [deck] = useState(() => shuffle(TAROT_CARDS).slice(0, 13));
  const [phase, setPhase] = useState("shuffle");
  const [picks, setPicks] = useState([]);
  const pickedIds = new Set(picks.map((p) => p.id));

  useEffect(() => {
    const id = setTimeout(() => setPhase("pick"), 1500);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (picks.length >= m.count) {
      const id = setTimeout(() => onComplete(picks), 1300);
      return () => clearTimeout(id);
    }
  }, [picks.length]);

  function pick(card) {
    if (phase !== "pick" || pickedIds.has(card.id) || picks.length >= m.count) return;
    setPicks((p) => [...p, card]);
  }

  const remaining = m.count - picks.length;
  const ready = picks.length >= m.count;

  return (
    <div className="draw">
      <button className="back-btn" onClick={onBack}>← 戻る</button>
      <div className="draw-head">
        <h2 className="draw-title">{m.label}</h2>
        <p className="draw-guide">
          {phase === "shuffle" ? "カードを切っています…"
            : ready ? "鑑定を開いています…" : `カードを ${remaining} 枚 お選びください`}
        </p>
      </div>

      <div className="slots">
        {m.positions.map((pos, i) => (
          <div key={i} className={`slot ${picks[i] ? "filled" : ""}`}>
            <div className="slot-card">
              {picks[i]
                ? <FlipCard card={picks[i]} faceUp size="sm" />
                : <div className="slot-ghost"><span>{i + 1}</span></div>}
            </div>
            <span className="slot-label">{pos}</span>
          </div>
        ))}
      </div>

      <div className={`fan ${phase}`}>
        {deck.map((card, i) => {
          const n = deck.length;
          const ang = (i - (n - 1) / 2) * 7;
          const picked = pickedIds.has(card.id);
          return (
            <div key={card.id}
              className={`fan-card ${picked ? "picked" : ""}`}
              style={{
                transform: phase === "shuffle"
                  ? `translateX(${(i - n/2) * 2}px) rotate(${(i%2?1:-1) * 3}deg)`
                  : `rotate(${ang}deg) translateY(${Math.abs(ang) * 1.7}px)`,
                transitionDelay: phase === "pick" ? `${i * 45}ms` : "0ms",
                zIndex: picked ? 0 : 10 + i,
              }}
              onClick={() => pick(card)}>
              <div className="fan-card-lift"><CardBack /></div>
            </div>
          );
        })}
      </div>

      <div className="draw-foot">
        <button className={`primary-btn ${ready ? "" : "disabled"}`} disabled={!ready}
          onClick={() => onComplete(picks)}>占い結果を見る →</button>
      </div>
    </div>
  );
}

function Result({ mode, question, picks, onAgain, onHome }) {
  const m = MODES[mode];
  const [reading, setReading] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => { const id = setTimeout(() => setReady(true), 40); return () => clearTimeout(id); }, []);

  useEffect(() => {
    const r = generateReading({ mode, picks });
    const id = setTimeout(() => setReading(r), 800);
    return () => clearTimeout(id);
  }, []);

  const layout = TWEAK_DEFAULTS.resultLayout;
  const loading = !reading;

  const Cards = (
    <div className={`res-cards count-${picks.length}`}>
      {picks.map((c, i) => (
        <div key={c.id} className="res-card-wrap" style={{ transitionDelay: `${i*140}ms` }}>
          <div className="res-pos">{m.positions[i]}</div>
          <FlipCard card={c} faceUp size="md" />
          <div className="res-name">{c.nameJa}</div>
          <div className="res-kw">{c.keywords.slice(0,3).join(" ・ ")}</div>
        </div>
      ))}
    </div>
  );

  const ReadingBody = (
    <div className="reading">
      {question && question.trim() ? <p className="res-q">「{question.trim()}」</p> : null}
      {loading ? (
        <div className="reading-loading">
          <div className="orbit"><span/><span/><span/></div>
          <p>星々が言葉を紡いでいます…</p>
        </div>
      ) : (
        <>
          {reading.positions.map((p, i) => (
            <div key={i} className="read-block" style={{ transitionDelay: `${i*120}ms` }}>
              <div className="read-card-thumb">{picks[i] ? <FlipCard card={picks[i]} faceUp size="sm" /> : null}</div>
              <div className="read-body">
                <div className="read-head">
                  <span className="read-pos">{p.label}</span>
                  <span className="read-card">{picks[i] ? picks[i].nameJa : ""}</span>
                </div>
                <h3 className="read-title">{p.title}</h3>
                <p className="read-text">{p.body}</p>
              </div>
            </div>
          ))}
          <div className="read-summary">
            <p className="read-summary-label">総合</p>
            <p className="read-summary-text">{reading.summary}</p>
            {reading.advice ? <p className="read-advice">✦ {reading.advice}</p> : null}
          </div>
        </>
      )}
    </div>
  );

  return (
    <div className={`result lay-${layout} ${ready ? "ready" : ""}`}>
      <button className="back-btn" onClick={onHome}>← トップ</button>
      <div className="result-grid">
        <div className="result-cards-col">{Cards}</div>
        <div className="result-read-col">{ReadingBody}</div>
      </div>
      <div className="result-foot">
        <button className="ghost-btn" onClick={onHome}>トップへ</button>
        <button className="primary-btn" onClick={onAgain}>もう一度引く</button>
      </div>
    </div>
  );
}

export default function App() {
  const t = TWEAK_DEFAULTS;
  const [screen, setScreen] = useState("home");
  const [mode, setMode] = useState("one");
  const [question, setQuestion] = useState("");
  const [picks, setPicks] = useState([]);

  const accent = ACCENTS[t.accent] || ACCENTS.violet;

  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty("--acc-a", accent.a);
    r.style.setProperty("--acc-b", accent.b);
    r.style.setProperty("--acc-c", accent.c);
  }, []);

  const start = (m, q) => { setMode(m); setQuestion(q); setPicks([]); setScreen("draw"); };
  const complete = (p) => { setPicks(p); setScreen("result"); };

  return (
    <div className={`app ${t.starfield ? "" : "no-stars"}`}>
      <Atmosphere accent={accent} />
      <div className="stage">
        {screen === "home" && <Home t={t} onStart={start} />}
        {screen === "draw" && <Draw mode={mode} onComplete={complete} onBack={() => setScreen("home")} />}
        {screen === "result" && (
          <Result mode={mode} question={question} picks={picks}
            onAgain={() => setScreen("draw")} onHome={() => setScreen("home")} />
        )}
      </div>
    </div>
  );
}
