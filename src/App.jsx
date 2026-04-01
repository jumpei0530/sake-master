import { useState, useEffect, useCallback } from "react";

const SECTIONS = [
  { id: "home", label: "ホーム", icon: "🏠" },
  { id: "fermentation", label: "発酵", icon: "🫧" },
  { id: "ingredients", label: "原料", icon: "🌾" },
  { id: "brewing", label: "製法", icon: "⚗️" },
  { id: "types", label: "分類", icon: "🏷️" },
  { id: "four", label: "4タイプ", icon: "🍶" },
  { id: "temp", label: "温度帯", icon: "🌡️" },
  { id: "history", label: "歴史", icon: "📜" },
  { id: "quiz", label: "模擬試験", icon: "✍️" },
];

const quizQuestions = [
  { q: "日本酒の発酵方式は？", choices: ["単発酵", "単行複発酵", "並行複発酵", "二段発酵"], answer: 2, explanation: "日本酒は糖化と発酵が同一タンク内で同時に進む「並行複発酵」。世界でもユニークな醸造法。" },
  { q: "アルコール発酵で酵母が糖から生成するのは、エタノールと…？", choices: ["アミノ酸", "炭酸ガス(CO₂)", "グリセリン", "デンプン"], answer: 1, explanation: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂。糖がエタノール＋炭酸ガスに分解される。" },
  { q: "「酒米の王」と呼ばれる品種は？", choices: ["五百万石", "美山錦", "山田錦", "雄町"], answer: 2, explanation: "山田錦（兵庫県）は心白が大きく高精米に適し、栽培面積第1位。" },
  { q: "製麹の最大の目的は？", choices: ["香気成分の分泌", "酵母の培養", "乳酸菌の育成", "糖化酵素の供給"], answer: 3, explanation: "麹菌がアミラーゼを生産し、米のデンプンを糖に変換（糖化）する。" },
  { q: "精米歩合60%の意味は？", choices: ["60%削った", "40%削った", "60%が水分", "40%が残った"], answer: 1, explanation: "精米歩合60% = 外側の40%を削り、60%の米が残った状態。" },
  { q: "現在最も広く使われている協会酵母は？", choices: ["6号", "7号", "9号", "1801号"], answer: 1, explanation: "協会7号（長野・真澄由来）は最も汎用性が高く使用量第1位。" },
  { q: "三段仕込みの2日目「踊り」の目的は？", choices: ["温度を下げる", "酵母を増殖させる", "麹を休ませる", "搾りの準備"], answer: 1, explanation: "原料投入を1日休み、酵母の密度を確保してから次の投入に備える。" },
  { q: "醸造用水に含まれると劣化の原因となる成分は？", choices: ["カリウム", "マグネシウム", "鉄", "リン酸"], answer: 2, explanation: "鉄(Fe)とマンガン(Mn)は着色・劣化の原因。仕込み水では厳禁。" },
  { q: "火入れの温度は？", choices: ["30〜35℃", "45〜50℃", "60〜65℃", "80〜85℃"], answer: 2, explanation: "約60〜65℃で酵素を失活させ殺菌。パスツールより約300年前に日本で実践。" },
  { q: "純米大吟醸の精米歩合条件は？", choices: ["70%以下", "60%以下", "50%以下", "規定なし"], answer: 2, explanation: "純米大吟醸 = 精米歩合50%以下＋米・米麹のみ（醸造アルコール不使用）。" },
  { q: "「ひやおろし」の説明で正しいのは？", choices: ["二度火入れした酒", "春に火入れ後、秋に出荷（出荷時火入れなし）", "一度も火入れしない酒", "加水していない原酒"], answer: 1, explanation: "春に1回火入れ→夏を越して熟成→秋に火入れなしで出荷。まろやかな味わい。" },
  { q: "「鰻の蒲焼」「麻婆豆腐」と好相性のタイプは？", choices: ["薫酒", "爽酒", "醇酒", "熟酒"], answer: 3, explanation: "熟酒（Aged）は濃厚な味わいで、コッテリした料理と好相性。" },
  { q: "日本酒度が「+」の場合、一般的にどんな味？", choices: ["甘口", "辛口", "酸味が強い", "苦味が強い"], answer: 1, explanation: "日本酒度+はドライ（辛口）傾向。糖分が少ないため比重が軽い。" },
  { q: "灘（兵庫）の名水「宮水」の特徴は？", choices: ["軟水・甘口", "硬水・辛口", "中硬水・中口", "超軟水・淡麗"], answer: 1, explanation: "宮水は硬水。ミネラル豊富で発酵が活発 → 辛口の「男酒」を生む。" },
  { q: "古事記・風土記での日本酒の呼名は？", choices: ["マキ", "ユキ", "ミキ", "サキ"], answer: 2, explanation: "古代日本では酒を「ミキ（神酒）」と呼んでいた。" },
  { q: "「諸白造り」が確立された時代は？", choices: ["奈良時代", "平安時代", "室町時代", "江戸時代"], answer: 2, explanation: "室町時代に麹米にも掛米にも精白米を使う「諸白造り」が確立。" },
  { q: "現在の酒母造りの主流（約90%）は？", choices: ["生酛", "山廃酛", "速醸酛", "高温糖化酛"], answer: 2, explanation: "速醸酛は醸造用乳酸を直接添加。約2週間と短期間で安定した酒母が得られる。" },
  { q: "薫酒のテイスティング表現で適切なのは？", choices: ["ドライフルーツ、スパイス", "リンゴ、バナナ、花", "穀物、乳製品", "カラメル、ハチミツ"], answer: 1, explanation: "薫酒（Kunshu）はフルーティで華やか。Apple, banana, melon, floralなど。" },
  { q: "「人肌燗」の温度は？", choices: ["30℃", "35℃", "40℃", "45℃"], answer: 1, explanation: "人肌燗 = 体温に近い35℃。ほんのり温かく米の甘みが感じやすい。" },
  { q: "国際唎酒師の最も重要な役割は？", choices: ["高い酒を売る", "消費者の好みに適切な日本酒を提案する", "歴史を語る", "自分の好みを広める"], answer: 1, explanation: "唎酒師は「消費者視点」。お客様の好みを察知し最適な酒を提案するプロ。" },
];

// ─── Sub-components ───

function VisualCard({ title, children, accent = "#c2185b" }) {
  return (
    <div style={{ background: "#fff", borderRadius: 16, padding: "24px 20px", marginBottom: 20, boxShadow: "0 2px 16px rgba(0,0,0,0.06)", borderTop: `4px solid ${accent}` }}>
      {title && <h3 style={{ margin: "0 0 16px", fontSize: 17, color: accent, fontWeight: 700, letterSpacing: ".02em" }}>{title}</h3>}
      {children}
    </div>
  );
}

function Tag({ children, color = "#c2185b" }) {
  return <span style={{ display: "inline-block", background: color + "18", color, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600, marginRight: 6, marginBottom: 4 }}>{children}</span>;
}

function Pill({ label, value, color = "#333" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
      <span style={{ fontSize: 12, color: "#888", minWidth: 80 }}>{label}</span>
      <span style={{ fontSize: 14, fontWeight: 600, color }}>{value}</span>
    </div>
  );
}

// ─── Section: Home ───
function HomeSection() {
  return (
    <div>
      <div style={{ textAlign: "center", padding: "30px 0 20px" }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>🍶</div>
        <h1 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 4px", color: "#1a1a2e" }}>国際唎酒師</h1>
        <p style={{ fontSize: 13, color: "#888", margin: 0 }}>International Kikisake-shi</p>
        <p style={{ fontSize: 13, color: "#888" }}>ビジュアル学習テキスト＆模擬試験</p>
      </div>
      <VisualCard title="📋 試験の全体像" accent="#1a1a2e">
        <div style={{ display: "grid", gap: 12 }}>
          {[
            { num: "1次", title: "筆記（基礎知識）", desc: "酒類全般・原料・製法・表示・歴史", icon: "📝", color: "#2196f3" },
            { num: "2次", title: "筆記（サービス）", desc: "4タイプ・温度・ペアリング・プロモーション", icon: "🍽️", color: "#e65100" },
            { num: "3次", title: "テイスティング＋記述", desc: "品質評価・タイプ判定・お客様への提案", icon: "🥂", color: "#6a1b9a" },
          ].map((t, i) => (
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", background: t.color + "08", borderRadius: 12, padding: 14, border: `1px solid ${t.color}22` }}>
              <div style={{ fontSize: 28, lineHeight: 1 }}>{t.icon}</div>
              <div>
                <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
                  <span style={{ background: t.color, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 6 }}>{t.num}</span>
                  <span style={{ fontWeight: 700, fontSize: 14, color: "#222" }}>{t.title}</span>
                </div>
                <p style={{ margin: 0, fontSize: 12, color: "#666" }}>{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, padding: 12, background: "#f5f5f5", borderRadius: 10, fontSize: 12, color: "#555" }}>
          各試験 <b>50分・100点満点</b>。全試験 <b>70点以上</b> で合格。<br />
          選択式 約80% ＋ 記述式 約20%
        </div>
      </VisualCard>
      <VisualCard title="🗺️ 学習の進め方" accent="#388e3c">
        <div style={{ fontSize: 13, color: "#444", lineHeight: 1.8 }}>
          下のタブを左から順に学習 → 最後に「模擬試験」で実力チェック。<br />
          各セクションの<b>図解・チャート・アニメーション</b>で直感的に理解できます。
        </div>
      </VisualCard>
    </div>
  );
}

// ─── Section: Fermentation ───
function FermentationSection() {
  const [active, setActive] = useState(null);
  const types = [
    { id: "single", label: "単発酵", en: "Single Fermentation", color: "#7b1fa2", emoji: "🍇", example: "ワイン", desc: "原料に元から糖が含まれる → 酵母がそのまま発酵", flow: ["ブドウ（糖あり）", "→ 酵母が発酵", "→ ワイン"], steps: 1 },
    { id: "double", label: "単行複発酵", en: "Sequential Double", color: "#e65100", emoji: "🍺", example: "ビール", desc: "まず糖化、その後に発酵（2段階が別々）", flow: ["大麦（デンプン）", "→ 麦芽で糖化", "→ 酵母が発酵", "→ ビール"], steps: 2 },
    { id: "parallel", label: "並行複発酵", en: "Multiple Parallel", color: "#c2185b", emoji: "🍶", example: "日本酒", desc: "糖化と発酵が同一タンク内で同時進行！", flow: ["米（デンプン）", "→ 麹が糖化 ⇄ 酵母が発酵", "→ 日本酒"], steps: 0, highlight: true },
  ];

  return (
    <div>
      <VisualCard title="🫧 発酵方式を理解する" accent="#c2185b">
        <p style={{ fontSize: 13, color: "#555", margin: "0 0 16px", lineHeight: 1.7 }}>
          <b>アルコール発酵</b> = 酵母が<b>糖</b>を<b>エタノール＋CO₂</b>に分解する反応。<br />
          問題は「原料に糖があるか？」。なければ先に<b>糖化</b>が必要。
        </p>
        <div style={{ background: "#fce4ec", borderRadius: 12, padding: 14, marginBottom: 16, textAlign: "center", fontSize: 15, fontWeight: 600, color: "#c2185b" }}>
          C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂<br />
          <span style={{ fontSize: 11, fontWeight: 400, color: "#888" }}>糖 → エタノール ＋ 炭酸ガス</span>
        </div>
      </VisualCard>

      {types.map((t) => (
        <div key={t.id} onClick={() => setActive(active === t.id ? null : t.id)}
          style={{ background: active === t.id ? t.color + "0c" : "#fff", borderRadius: 16, padding: "18px 16px", marginBottom: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.05)", border: t.highlight ? `2px solid ${t.color}` : `1px solid #eee`, cursor: "pointer", transition: "all .2s" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: active === t.id ? 14 : 0 }}>
            <span style={{ fontSize: 32 }}>{t.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontWeight: 700, fontSize: 16, color: t.color }}>{t.label}</span>
                {t.highlight && <span style={{ background: t.color, color: "#fff", fontSize: 10, padding: "2px 8px", borderRadius: 10, fontWeight: 700 }}>★ 日本酒</span>}
              </div>
              <span style={{ fontSize: 11, color: "#888" }}>{t.en} — {t.example}</span>
            </div>
            <span style={{ fontSize: 18, color: "#ccc" }}>{active === t.id ? "▲" : "▼"}</span>
          </div>
          {active === t.id && (
            <div>
              <p style={{ fontSize: 13, color: "#444", margin: "0 0 12px", lineHeight: 1.7 }}>{t.desc}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 4, flexWrap: "wrap" }}>
                {t.flow.map((step, i) => (
                  <span key={i} style={{ background: i === 0 ? t.color + "15" : i === t.flow.length - 1 ? t.color : "transparent", color: i === t.flow.length - 1 ? "#fff" : step.startsWith("→") ? t.color : "#333", padding: step.startsWith("→") ? "2px 4px" : "6px 12px", borderRadius: 8, fontSize: 12, fontWeight: step.startsWith("→") ? 400 : 600 }}>
                    {step}
                  </span>
                ))}
              </div>
              {t.highlight && (
                <div style={{ marginTop: 12, padding: 12, background: "#fff3e0", borderRadius: 10, fontSize: 12, color: "#e65100", fontWeight: 600 }}>
                  💡 同時進行だから醸造酒で<b>世界最高のアルコール度数（約20%）</b>が可能！
                </div>
              )}
            </div>
          )}
        </div>
      ))}

      <VisualCard title="📊 酒類の大分類" accent="#1565c0">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
          {[
            { cat: "醸造酒", en: "Brewed", color: "#c2185b", items: ["日本酒", "ワイン", "ビール"] },
            { cat: "蒸留酒", en: "Distilled", color: "#e65100", items: ["焼酎", "ウイスキー", "ブランデー"] },
            { cat: "混成酒", en: "Compounded", color: "#6a1b9a", items: ["リキュール", "梅酒", "みりん"] },
          ].map((c, i) => (
            <div key={i} style={{ background: c.color + "08", borderRadius: 12, padding: 12, textAlign: "center" }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: c.color, marginBottom: 2 }}>{c.cat}</div>
              <div style={{ fontSize: 10, color: "#888", marginBottom: 8 }}>{c.en}</div>
              {c.items.map((it, j) => <div key={j} style={{ fontSize: 12, color: "#444", marginBottom: 2 }}>{it}</div>)}
            </div>
          ))}
        </div>
      </VisualCard>
    </div>
  );
}

// ─── Section: Ingredients ───
function IngredientsSection() {
  const [polishRatio, setPolishRatio] = useState(60);
  return (
    <div>
      <VisualCard title="🌾 日本酒の4大原料" accent="#33691e">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { icon: "🍚", name: "米", en: "Rice", desc: "うるち米。特に酒造好適米", color: "#33691e" },
            { icon: "💧", name: "水", en: "Water", desc: "全体の約80%。名水＝名酒", color: "#1565c0" },
            { icon: "🦠", name: "麹", en: "Koji", desc: "国菌。デンプンを糖に変換", color: "#e65100" },
            { icon: "🧫", name: "酵母", en: "Yeast", desc: "糖→アルコール＋CO₂", color: "#6a1b9a" },
          ].map((m, i) => (
            <div key={i} style={{ background: m.color + "08", borderRadius: 14, padding: 14, border: `1px solid ${m.color}18` }}>
              <div style={{ fontSize: 28, marginBottom: 4 }}>{m.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 14, color: m.color }}>{m.name} <span style={{ fontWeight: 400, fontSize: 11, color: "#888" }}>{m.en}</span></div>
              <div style={{ fontSize: 12, color: "#555", marginTop: 4 }}>{m.desc}</div>
            </div>
          ))}
        </div>
      </VisualCard>

      <VisualCard title="🍚 精米歩合シミュレーター" accent="#795548">
        <p style={{ fontSize: 12, color: "#666", margin: "0 0 12px" }}>スライダーで精米歩合を変えてみよう。<b>低いほど多く削る</b>。</p>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
          <div style={{ width: 100, height: 100, borderRadius: "50%", background: `radial-gradient(circle, #fff ${polishRatio * 0.8}%, #d7ccc8 ${polishRatio * 0.8}%, #8d6e63 100%)`, display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid #795548", flexShrink: 0 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#795548" }}>{polishRatio}%</div>
              <div style={{ fontSize: 9, color: "#888" }}>残っている</div>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <input type="range" min={20} max={90} value={polishRatio} onChange={(e) => setPolishRatio(+e.target.value)} style={{ width: "100%", accentColor: "#795548" }} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#888" }}>
              <span>20%（超高精米）</span><span>90%（低精米）</span>
            </div>
            <div style={{ marginTop: 8, fontSize: 12, color: "#444" }}>
              外側の <b style={{ color: "#c2185b" }}>{100 - polishRatio}%</b> を削り取った状態<br />
              {polishRatio <= 50 ? <Tag color="#c2185b">大吟醸レベル</Tag> : polishRatio <= 60 ? <Tag color="#e65100">吟醸レベル</Tag> : polishRatio <= 70 ? <Tag color="#1565c0">本醸造レベル</Tag> : <Tag color="#555">普通酒レベル</Tag>}
            </div>
          </div>
        </div>
        <div style={{ background: "#efebe9", borderRadius: 10, padding: 10, fontSize: 11, color: "#5d4037" }}>
          🔑 米の外側＝タンパク質・脂質（雑味の原因）、中心＝デンプン（旨味の元）<br />
          → 削るほどクリアで繊細な味わいに。中心部の白い部分が「<b>心白</b>」。
        </div>
      </VisualCard>

      <VisualCard title="🏆 主要酒造好適米 TOP5" accent="#33691e">
        {[
          { name: "山田錦", area: "兵庫県", rank: 1, note: "酒米の王。心白大・高精米向き", bar: 100 },
          { name: "五百万石", area: "新潟県", rank: 2, note: "淡麗辛口向き", bar: 75 },
          { name: "美山錦", area: "長野県", rank: 3, note: "寒冷地品種", bar: 50 },
          { name: "雄町", area: "岡山県", rank: 4, note: "現存最古。濃醇な味", bar: 40 },
          { name: "出羽燦々", area: "山形県", rank: 5, note: "山形開発品種", bar: 30 },
        ].map((r, i) => (
          <div key={i} style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
              <span style={{ fontWeight: 700, fontSize: 14, color: "#222" }}><span style={{ color: "#33691e", marginRight: 4 }}>#{r.rank}</span>{r.name}</span>
              <Tag color="#33691e">{r.area}</Tag>
            </div>
            <div style={{ background: "#e8f5e9", borderRadius: 6, height: 8, overflow: "hidden" }}>
              <div style={{ background: "#33691e", height: "100%", width: `${r.bar}%`, borderRadius: 6, transition: "width .5s" }} />
            </div>
            <div style={{ fontSize: 11, color: "#666", marginTop: 2 }}>{r.note}</div>
          </div>
        ))}
      </VisualCard>

      <VisualCard title="💧 水の硬度と酒質" accent="#1565c0">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div style={{ background: "#e3f2fd", borderRadius: 12, padding: 14, textAlign: "center" }}>
            <div style={{ fontSize: 28 }}>💪</div>
            <div style={{ fontWeight: 700, color: "#1565c0", marginBottom: 4 }}>硬水（灘・宮水）</div>
            <div style={{ fontSize: 12, color: "#555" }}>ミネラル豊富<br />発酵が活発<br /><b>辛口・力強い</b><br />「男酒」</div>
          </div>
          <div style={{ background: "#fce4ec", borderRadius: 12, padding: 14, textAlign: "center" }}>
            <div style={{ fontSize: 28 }}>🌸</div>
            <div style={{ fontWeight: 700, color: "#c2185b", marginBottom: 4 }}>軟水（伏見）</div>
            <div style={{ fontSize: 12, color: "#555" }}>ミネラル少ない<br />発酵が穏やか<br /><b>甘口・柔らかい</b><br />「女酒」</div>
          </div>
        </div>
        <div style={{ marginTop: 10, padding: 10, background: "#fff3e0", borderRadius: 10, fontSize: 11, color: "#e65100" }}>
          ⚠️ <b>必要</b>：K, Mg, リン酸（酵母の栄養源）　<b>不要</b>：Fe, Mn（着色・劣化の原因）
        </div>
      </VisualCard>

      <VisualCard title="🧫 主要協会酵母" accent="#6a1b9a">
        {[
          { num: "6号", origin: "秋田・新政", note: "穏やかな香り", star: false },
          { num: "7号", origin: "長野・真澄", note: "最も広く使用！", star: true },
          { num: "9号", origin: "熊本・香露", note: "吟醸香が高い", star: false },
          { num: "1801号", origin: "—", note: "カプロン酸エチル。高い吟醸香", star: false },
        ].map((y, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid #f0f0f0" }}>
            <span style={{ background: y.star ? "#6a1b9a" : "#f3e5f5", color: y.star ? "#fff" : "#6a1b9a", fontWeight: 700, fontSize: 13, padding: "4px 10px", borderRadius: 8, minWidth: 60, textAlign: "center" }}>{y.num}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: "#888" }}>{y.origin}</div>
              <div style={{ fontSize: 13, color: "#333", fontWeight: y.star ? 700 : 400 }}>{y.note}</div>
            </div>
            {y.star && <span style={{ fontSize: 16 }}>⭐</span>}
          </div>
        ))}
      </VisualCard>
    </div>
  );
}

// ─── Section: Brewing Process ───
function BrewingSection() {
  const [step, setStep] = useState(0);
  const steps = [
    { icon: "⬇️", name: "精米", en: "Polishing", desc: "外側のタンパク質・脂質を削り取る", time: "", color: "#795548" },
    { icon: "💦", name: "洗米・浸漬", en: "Washing / Soaking", desc: "精米した米を洗い、水を吸わせる（吟醸は秒単位管理）", time: "", color: "#1565c0" },
    { icon: "♨️", name: "蒸米", en: "Steaming", desc: "甑で蒸す → 麹米と掛米に分ける", time: "", color: "#c62828" },
    { icon: "🦠", name: "製麹", en: "Koji Making", desc: "蒸米に麹菌を振りかけ約48時間。糖化酵素を生産", time: "約48時間", color: "#e65100" },
    { icon: "🧪", name: "酒母造り", en: "Shubo / Moto", desc: "大量の酵母を培養するスターター作り", time: "約2〜4週間", color: "#6a1b9a" },
    { icon: "🫗", name: "三段仕込み", en: "3-Step Brewing", desc: "初添え→踊り→仲添え→留添え（4日間）", time: "4日間", color: "#c2185b" },
    { icon: "⏳", name: "醪（もろみ）", en: "Fermentation", desc: "約3〜5週間、並行複発酵が進行", time: "3〜5週間", color: "#00695c" },
    { icon: "🧹", name: "搾り", en: "Pressing", desc: "清酒と酒粕に分離", time: "", color: "#37474f" },
    { icon: "🔥", name: "火入れ", en: "Pasteurization", desc: "約60〜65℃で加熱殺菌（通常2回）", time: "", color: "#d84315" },
    { icon: "🏺", name: "貯蔵・瓶詰め", en: "Storage & Bottling", desc: "熟成後、加水調整して瓶詰め", time: "", color: "#263238" },
  ];

  return (
    <div>
      <VisualCard title="⚗️ 製造工程フロー" accent="#c2185b">
        <p style={{ fontSize: 12, color: "#666", margin: "0 0 16px" }}>各工程をタップして詳細を確認。全{steps.length}ステップ。</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {steps.map((s, i) => (
            <div key={i} onClick={() => setStep(i)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 12, background: step === i ? s.color + "10" : "transparent", cursor: "pointer", border: step === i ? `2px solid ${s.color}` : "2px solid transparent", transition: "all .15s" }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: step === i ? s.color : "#eee", color: step === i ? "#fff" : "#888", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, flexShrink: 0, transition: "all .15s" }}>
                {step === i ? s.icon : i + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: step === i ? s.color : "#333" }}>{s.name} <span style={{ fontWeight: 400, fontSize: 11, color: "#999" }}>{s.en}</span></div>
                {step === i && (
                  <div style={{ fontSize: 12, color: "#555", marginTop: 4, lineHeight: 1.6 }}>
                    {s.desc}
                    {s.time && <span style={{ display: "block", color: s.color, fontWeight: 600, marginTop: 2 }}>⏱ {s.time}</span>}
                  </div>
                )}
              </div>
              {i < steps.length - 1 && step !== i && <div style={{ color: "#ddd", fontSize: 10 }}>▼</div>}
            </div>
          ))}
        </div>
      </VisualCard>

      <VisualCard title="🫗 三段仕込みの4日間" accent="#c2185b">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {[
            { day: "1日目", name: "初添え", en: "Hatsuzoe", desc: "最初の投入", fill: 25, color: "#c2185b" },
            { day: "2日目", name: "踊り", en: "Odori", desc: "休息日（酵母増殖）", fill: 25, color: "#ff9800", rest: true },
            { day: "3日目", name: "仲添え", en: "Nakazoe", desc: "約2倍量を投入", fill: 55, color: "#c2185b" },
            { day: "4日目", name: "留添え", en: "Tomezoe", desc: "最終投入（さらに2倍）", fill: 100, color: "#c2185b" },
          ].map((d, i) => (
            <div key={i} style={{ background: d.rest ? "#fff3e0" : "#fce4ec", borderRadius: 12, padding: 12, textAlign: "center", border: d.rest ? "2px dashed #ff9800" : "none" }}>
              <div style={{ fontSize: 11, color: "#888" }}>{d.day}</div>
              <div style={{ fontWeight: 700, fontSize: 15, color: d.color }}>{d.name}</div>
              <div style={{ fontSize: 10, color: "#888", marginBottom: 8 }}>{d.en}</div>
              <div style={{ background: "#fff", borderRadius: 20, height: 32, overflow: "hidden", position: "relative", border: "1px solid #eee" }}>
                <div style={{ background: d.rest ? "#ff9800" : "#c2185b", height: "100%", width: `${d.fill}%`, borderRadius: 20, transition: "width .5s", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {d.rest && <span style={{ fontSize: 14 }}>💤</span>}
                </div>
              </div>
              <div style={{ fontSize: 11, color: "#555", marginTop: 4 }}>{d.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, padding: 10, background: "#f5f5f5", borderRadius: 10, fontSize: 11, color: "#555" }}>
          💡 段階的に投入する理由 → 一度に入れると酵母密度が薄まり<b>雑菌が繁殖</b>するから
        </div>
      </VisualCard>

      <VisualCard title="🧪 酒母の種類（4つ）" accent="#6a1b9a">
        {[
          { name: "生酛", en: "Kimoto", days: "約30日", desc: "自然の乳酸菌。山卸し（すりつぶし）あり", pct: 0 },
          { name: "山廃酛", en: "Yamahai", days: "約25日", desc: "山卸し廃止。自然の乳酸菌利用", pct: 0 },
          { name: "速醸酛", en: "Sokujo", days: "約14日", desc: "醸造用乳酸を添加。現在の主流（約90%）", pct: 90, main: true },
          { name: "高温糖化酛", en: "Ko-on Toka", days: "約7〜10日", desc: "高温で雑菌を死滅→酵母添加", pct: 0 },
        ].map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: "1px solid #f0f0f0" }}>
            <div style={{ minWidth: 62, textAlign: "center" }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: s.main ? "#6a1b9a" : "#333" }}>{s.name}</div>
              <div style={{ fontSize: 10, color: "#888" }}>{s.en}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: "#555" }}>{s.desc}</div>
              <div style={{ fontSize: 11, color: "#6a1b9a", marginTop: 2 }}>⏱ {s.days}</div>
            </div>
            {s.main && <Tag color="#6a1b9a">主流!</Tag>}
          </div>
        ))}
      </VisualCard>
    </div>
  );
}

// ─── Section: Classification ───
function ClassificationSection() {
  return (
    <div>
      <VisualCard title="🏷️ 特定名称酒マップ" accent="#1a237e">
        <p style={{ fontSize: 12, color: "#666", margin: "0 0 12px" }}>縦軸＝精米歩合、横軸＝醸造アルコール添加の有無</p>
        <div style={{ display: "grid", gridTemplateColumns: "auto 1fr 1fr", gap: 1, background: "#ccc", borderRadius: 12, overflow: "hidden" }}>
          <div style={{ background: "#f5f5f5", padding: 8, fontSize: 11, fontWeight: 700, color: "#888" }}></div>
          <div style={{ background: "#e8eaf6", padding: 8, textAlign: "center", fontSize: 12, fontWeight: 700, color: "#1a237e" }}>純米系<br /><span style={{ fontSize: 10, fontWeight: 400 }}>米・米麹のみ</span></div>
          <div style={{ background: "#fce4ec", padding: 8, textAlign: "center", fontSize: 12, fontWeight: 700, color: "#c2185b" }}>アル添系<br /><span style={{ fontSize: 10, fontWeight: 400 }}>＋醸造アルコール</span></div>
          
          <div style={{ background: "#f5f5f5", padding: 8, fontSize: 11, fontWeight: 700, color: "#555", display: "flex", alignItems: "center" }}>50%以下</div>
          <div style={{ background: "#c5cae9", padding: 10, textAlign: "center" }}><b style={{ color: "#1a237e" }}>純米大吟醸</b></div>
          <div style={{ background: "#f8bbd0", padding: 10, textAlign: "center" }}><b style={{ color: "#c2185b" }}>大吟醸</b></div>
          
          <div style={{ background: "#f5f5f5", padding: 8, fontSize: 11, fontWeight: 700, color: "#555", display: "flex", alignItems: "center" }}>60%以下</div>
          <div style={{ background: "#dce1f5", padding: 10, textAlign: "center" }}><b style={{ color: "#1a237e" }}>純米吟醸</b><br /><span style={{ fontSize: 10, color: "#666" }}>特別純米</span></div>
          <div style={{ background: "#fdd", padding: 10, textAlign: "center" }}><b style={{ color: "#c2185b" }}>吟醸</b><br /><span style={{ fontSize: 10, color: "#666" }}>特別本醸造</span></div>
          
          <div style={{ background: "#f5f5f5", padding: 8, fontSize: 11, fontWeight: 700, color: "#555", display: "flex", alignItems: "center" }}>70%以下</div>
          <div style={{ background: "#e8eaf640", padding: 10, textAlign: "center", color: "#888" }}>—</div>
          <div style={{ background: "#fce4ec40", padding: 10, textAlign: "center" }}><b style={{ color: "#c2185b" }}>本醸造</b></div>
          
          <div style={{ background: "#f5f5f5", padding: 8, fontSize: 11, fontWeight: 700, color: "#555", display: "flex", alignItems: "center" }}>規定なし</div>
          <div style={{ background: "#e8eaf620", padding: 10, textAlign: "center" }}><b style={{ color: "#1a237e" }}>純米</b></div>
          <div style={{ background: "#fce4ec20", padding: 10, textAlign: "center", color: "#888" }}>—</div>
        </div>
      </VisualCard>

      <VisualCard title="📝 特殊名称・キーワード" accent="#00695c">
        {[
          { term: "生酒", en: "Nama-zake", fire: "🔥×0", desc: "一度も火入れなし。フレッシュ" },
          { term: "生貯蔵酒", en: "Nama-chozo", fire: "🔥×1(出荷前)", desc: "生で貯蔵→出荷前に1回火入れ" },
          { term: "生詰め酒", en: "Nama-zume", fire: "🔥×1(貯蔵前)", desc: "貯蔵前に火入れ→出荷時は火入れなし" },
          { term: "ひやおろし", en: "Hiya-oroshi", fire: "🔥×1(春)", desc: "春に火入れ→夏越し→秋出荷" },
          { term: "原酒", en: "Genshu", fire: "加水なし", desc: "加水調整なし。度数17〜20%" },
          { term: "にごり酒", en: "Nigori", fire: "—", desc: "粗い目の布で搾った白濁酒" },
          { term: "古酒", en: "Koshu", fire: "—", desc: "長期熟成。琥珀色・複雑な風味" },
        ].map((t, i) => (
          <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: "1px solid #f5f5f5", alignItems: "center" }}>
            <div style={{ minWidth: 80 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: "#00695c" }}>{t.term}</div>
              <div style={{ fontSize: 10, color: "#888" }}>{t.en}</div>
            </div>
            <div style={{ flex: 1, fontSize: 12, color: "#555" }}>{t.desc}</div>
            <div style={{ fontSize: 10, color: "#e65100", fontWeight: 600, minWidth: 60, textAlign: "right" }}>{t.fire}</div>
          </div>
        ))}
      </VisualCard>

      <VisualCard title="📐 日本酒度×酸度の読み方" accent="#e65100">
        <div style={{ position: "relative", background: "#fff8e1", borderRadius: 12, padding: 20, height: 180 }}>
          <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 2, background: "#e65100" }} />
          <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 2, background: "#e65100" }} />
          <div style={{ position: "absolute", top: 8, left: "50%", transform: "translateX(-50%)", fontSize: 11, color: "#e65100", fontWeight: 600 }}>酸度 高い</div>
          <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", fontSize: 11, color: "#e65100", fontWeight: 600 }}>酸度 低い</div>
          <div style={{ position: "absolute", top: "50%", left: 8, transform: "translateY(-50%)", fontSize: 11, color: "#e65100", fontWeight: 600 }}>甘口(−)</div>
          <div style={{ position: "absolute", top: "50%", right: 8, transform: "translateY(-50%)", fontSize: 11, color: "#e65100", fontWeight: 600 }}>辛口(+)</div>
          <div style={{ position: "absolute", top: "18%", right: "12%", fontSize: 12, fontWeight: 700, color: "#c2185b" }}>濃醇辛口</div>
          <div style={{ position: "absolute", top: "18%", left: "12%", fontSize: 12, fontWeight: 700, color: "#6a1b9a" }}>濃醇甘口</div>
          <div style={{ position: "absolute", bottom: "18%", right: "12%", fontSize: 12, fontWeight: 700, color: "#1565c0" }}>淡麗辛口</div>
          <div style={{ position: "absolute", bottom: "18%", left: "12%", fontSize: 12, fontWeight: 700, color: "#388e3c" }}>淡麗甘口</div>
        </div>
        <div style={{ marginTop: 8, fontSize: 11, color: "#888", textAlign: "center" }}>甘辛の感じ方は<b>日本酒度＋酸度の組み合わせ</b>で決まる</div>
      </VisualCard>
    </div>
  );
}

// ─── Section: Four Types ───
function FourTypesSection() {
  const [selected, setSelected] = useState(0);
  const types = [
    { name: "薫酒", en: "Kunshu", sub: "Fragrant", emoji: "🌸", color: "#e91e63", bg: "#fce4ec", aroma: "高い", taste: "軽い", aromas: ["リンゴ", "バナナ", "メロン", "花"], temp: "10〜15℃（冷やして）", sake: "大吟醸・吟醸", vessel: "ワイングラス", food: ["白身魚の刺身", "カルパッチョ", "フルーツ"] },
    { name: "爽酒", en: "Soshu", sub: "Light & Smooth", emoji: "💧", color: "#1976d2", bg: "#e3f2fd", aroma: "低い", taste: "軽い", aromas: ["ほのかなハーブ", "水のような清涼感"], temp: "5〜10℃（よく冷やして）", sake: "本醸造・普通酒・生酒", vessel: "小ぶりの酒杯", food: ["冷奴", "枝豆", "天ぷら", "寿司"] },
    { name: "醇酒", en: "Junshu", sub: "Rich", emoji: "🍚", color: "#795548", bg: "#efebe9", aroma: "低い", taste: "濃い", aromas: ["米", "穀物", "乳製品", "ナッツ"], temp: "15〜45℃（常温〜ぬる燗）", sake: "純米酒・生酛／山廃系", vessel: "陶器のぐい呑み", food: ["煮物", "焼き鳥（タレ）", "チーズ"] },
    { name: "熟酒", en: "Jukushu", sub: "Aged", emoji: "🥃", color: "#e65100", bg: "#fff3e0", aroma: "高い", taste: "濃い", aromas: ["ドライフルーツ", "スパイス", "カラメル", "ハチミツ"], temp: "15〜25℃（常温）", sake: "古酒・長期熟成酒", vessel: "小ぶりのブランデーグラス", food: ["鰻の蒲焼", "麻婆豆腐", "チョコレート"] },
  ];
  const t = types[selected];

  return (
    <div>
      <VisualCard title="🍶 4タイプ分類マップ" accent="#333">
        <div style={{ position: "relative", background: "#fafafa", borderRadius: 16, height: 220, margin: "0 0 8px" }}>
          <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", fontSize: 11, color: "#888", fontWeight: 600 }}>香り 高い ↑</div>
          <div style={{ position: "absolute", bottom: 10, left: "50%", transform: "translateX(-50%)", fontSize: 11, color: "#888", fontWeight: 600 }}>↓ 香り 低い</div>
          <div style={{ position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)", fontSize: 11, color: "#888", fontWeight: 600 }}>軽い</div>
          <div style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", fontSize: 11, color: "#888", fontWeight: 600 }}>濃い →</div>
          <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, background: "#ddd" }} />
          <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: "#ddd" }} />
          {types.map((tp, i) => {
            const positions = [{ top: "18%", left: "18%" }, { top: "68%", left: "18%" }, { top: "68%", right: "10%" }, { top: "18%", right: "10%" }];
            const pos = positions[i];
            return (
              <div key={i} onClick={() => setSelected(i)} style={{ position: "absolute", ...pos, background: selected === i ? tp.color : tp.bg, color: selected === i ? "#fff" : tp.color, borderRadius: 14, padding: "10px 14px", cursor: "pointer", textAlign: "center", border: `2px solid ${tp.color}`, transition: "all .2s", zIndex: selected === i ? 2 : 1 }}>
                <div style={{ fontSize: 22 }}>{tp.emoji}</div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{tp.name}</div>
                <div style={{ fontSize: 10, opacity: .8 }}>{tp.sub}</div>
              </div>
            );
          })}
        </div>
      </VisualCard>

      <div style={{ background: t.bg, borderRadius: 16, padding: 20, marginBottom: 20, border: `2px solid ${t.color}`, transition: "all .3s" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <span style={{ fontSize: 40 }}>{t.emoji}</span>
          <div>
            <div style={{ fontWeight: 800, fontSize: 22, color: t.color }}>{t.name}</div>
            <div style={{ fontSize: 13, color: "#888" }}>{t.en} — {t.sub}</div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
          <div style={{ background: "#fff", borderRadius: 10, padding: 10 }}>
            <div style={{ fontSize: 10, color: "#888" }}>香り</div>
            <div style={{ fontWeight: 700, color: t.color }}>{t.aroma}</div>
          </div>
          <div style={{ background: "#fff", borderRadius: 10, padding: 10 }}>
            <div style={{ fontSize: 10, color: "#888" }}>味わい</div>
            <div style={{ fontWeight: 700, color: t.color }}>{t.taste}</div>
          </div>
        </div>
        <div style={{ background: "#fff", borderRadius: 10, padding: 12, marginBottom: 8 }}>
          <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>🍃 香りの表現</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>{t.aromas.map((a, i) => <Tag key={i} color={t.color}>{a}</Tag>)}</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <div style={{ background: "#fff", borderRadius: 10, padding: 10 }}>
            <div style={{ fontSize: 10, color: "#888" }}>🌡️ 適温</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#333" }}>{t.temp}</div>
          </div>
          <div style={{ background: "#fff", borderRadius: 10, padding: 10 }}>
            <div style={{ fontSize: 10, color: "#888" }}>🍶 代表的な酒</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#333" }}>{t.sake}</div>
          </div>
          <div style={{ background: "#fff", borderRadius: 10, padding: 10 }}>
            <div style={{ fontSize: 10, color: "#888" }}>🥃 酒器</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#333" }}>{t.vessel}</div>
          </div>
          <div style={{ background: "#fff", borderRadius: 10, padding: 10 }}>
            <div style={{ fontSize: 10, color: "#888" }}>🍽️ ペアリング</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#333" }}>{t.food.join("、")}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Section: Temperature ───
function TempSection() {
  return (
    <div>
      <VisualCard title="🌡️ 日本酒の温度帯10段階" accent="#d32f2f">
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {[
            { temp: "55℃〜", name: "飛びきり燗", en: "Tobikiri-kan", emoji: "🔥🔥", hue: 0 },
            { temp: "50℃", name: "熱燗", en: "Atsu-kan", emoji: "🔥", hue: 10 },
            { temp: "45℃", name: "上燗", en: "Jo-kan", emoji: "♨️", hue: 25 },
            { temp: "40℃", name: "ぬる燗", en: "Nuru-kan", emoji: "☕", hue: 35 },
            { temp: "35℃", name: "人肌燗", en: "Hitohada-kan", emoji: "🤲", hue: 40 },
            { temp: "30℃", name: "日向燗", en: "Hinata-kan", emoji: "🌤️", hue: 45 },
            { temp: "20℃", name: "常温", en: "Joon", emoji: "🏠", hue: 55 },
            { temp: "15℃", name: "涼冷え", en: "Suzubie", emoji: "🌿", hue: 180 },
            { temp: "10℃", name: "花冷え", en: "Hanabie", emoji: "🌸", hue: 200 },
            { temp: "5℃", name: "雪冷え", en: "Yukibie", emoji: "❄️", hue: 220 },
          ].map((t, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 10, background: `hsl(${t.hue}, ${t.hue < 50 ? 60 : 50}%, ${t.hue < 50 ? 95 : 94}%)` }}>
              <span style={{ fontSize: 20, width: 28, textAlign: "center" }}>{t.emoji}</span>
              <span style={{ fontWeight: 700, fontSize: 14, color: `hsl(${t.hue}, 60%, 35%)`, minWidth: 44 }}>{t.temp}</span>
              <span style={{ fontWeight: 700, fontSize: 14, color: "#333" }}>{t.name}</span>
              <span style={{ fontSize: 11, color: "#888", marginLeft: "auto" }}>{t.en}</span>
            </div>
          ))}
        </div>
      </VisualCard>

      <VisualCard title="🍶 タイプ別おすすめ温度" accent="#00695c">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {[
            { type: "薫酒", range: "10〜15℃", note: "冷やして香りを楽しむ", color: "#e91e63" },
            { type: "爽酒", range: "5〜10℃", note: "キンキンに冷やして爽快に", color: "#1976d2" },
            { type: "醇酒", range: "15〜45℃", note: "幅広い温度帯OK。燗がおすすめ", color: "#795548" },
            { type: "熟酒", range: "15〜25℃", note: "常温で複雑な風味を味わう", color: "#e65100" },
          ].map((t, i) => (
            <div key={i} style={{ background: t.color + "10", borderRadius: 12, padding: 12, textAlign: "center", border: `1px solid ${t.color}30` }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: t.color }}>{t.type}</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#333", margin: "4px 0" }}>{t.range}</div>
              <div style={{ fontSize: 11, color: "#666" }}>{t.note}</div>
            </div>
          ))}
        </div>
      </VisualCard>
    </div>
  );
}

// ─── Section: History ───
function HistorySection() {
  const eras = [
    { era: "古代", emoji: "🏛️", events: ["「口噛み酒」— 唾液で糖化", "古事記・風土記で「ミキ」の呼称", "朝廷に「造酒司」設置"], color: "#5d4037" },
    { era: "中世", emoji: "⛩️", events: ["僧坊酒の醸造（天野酒）", "室町時代に「諸白造り」確立"], color: "#795548" },
    { era: "江戸", emoji: "🏯", events: ["灘・伏見の二大銘醸地確立", "宮水の発見（硬水→男酒）", "三段仕込み確立", "火入れ（パスツールより約300年前！）", "寒造りの確立"], color: "#6d4c41" },
    { era: "明治", emoji: "🏭", events: ["酒税が国家歳入の約30%", "速醸酛・山廃酛の開発", "竪型精米機の発明"], color: "#4e342e" },
    { era: "昭和", emoji: "📻", events: ["大戦中：三倍増醸酒（三増酒）", "純米酒復活の動き", "吟醸造りの広がり", "2003年：三増酒が清酒の定義から除外"], color: "#3e2723" },
    { era: "現在", emoji: "🌏", events: ["海外輸出の急増", "SAKEとして世界的認知", "和食ユネスコ無形文化遺産登録"], color: "#c2185b" },
  ];

  return (
    <div>
      <VisualCard title="📜 日本酒の歴史タイムライン" accent="#5d4037">
        <div style={{ position: "relative", paddingLeft: 24 }}>
          <div style={{ position: "absolute", left: 10, top: 0, bottom: 0, width: 3, background: "linear-gradient(to bottom, #8d6e63, #c2185b)", borderRadius: 2 }} />
          {eras.map((e, i) => (
            <div key={i} style={{ position: "relative", marginBottom: 20, paddingLeft: 20 }}>
              <div style={{ position: "absolute", left: -18, top: 2, width: 20, height: 20, borderRadius: "50%", background: e.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#fff", fontWeight: 700, zIndex: 1 }}>{e.emoji}</div>
              <div style={{ fontWeight: 700, fontSize: 15, color: e.color, marginBottom: 6 }}>{e.era}</div>
              {e.events.map((ev, j) => (
                <div key={j} style={{ fontSize: 12, color: "#555", marginBottom: 3, paddingLeft: 8, borderLeft: `2px solid ${e.color}30` }}>
                  {ev}
                </div>
              ))}
            </div>
          ))}
        </div>
      </VisualCard>
    </div>
  );
}

// ─── Section: Quiz ───
function QuizSection() {
  const [current, setCurrent] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const total = quizQuestions.length;
  const q = quizQuestions[current];

  const handleAnswer = (idx) => {
    if (answered !== null) return;
    setAnswered(idx);
    const correct = idx === q.answer;
    if (correct) setScore((s) => s + 1);
    setAnswers((a) => [...a, { qIdx: current, chosen: idx, correct }]);
  };

  const handleNext = () => {
    if (current < total - 1) {
      setCurrent((c) => c + 1);
      setAnswered(null);
    } else {
      setFinished(true);
    }
  };

  const handleReset = () => {
    setCurrent(0);
    setAnswered(null);
    setScore(0);
    setAnswers([]);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / total) * 100);
    const pass = pct >= 70;
    return (
      <div>
        <VisualCard accent={pass ? "#388e3c" : "#c2185b"}>
          <div style={{ textAlign: "center", padding: 16 }}>
            <div style={{ fontSize: 48 }}>{pass ? "🎉" : "📖"}</div>
            <div style={{ fontSize: 42, fontWeight: 800, color: pass ? "#388e3c" : "#c2185b", margin: "8px 0" }}>{pct}%</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: "#333" }}>{score} / {total} 正解</div>
            <div style={{ fontSize: 14, marginTop: 8, color: pass ? "#388e3c" : "#c2185b", fontWeight: 700 }}>
              {pass ? "合格ライン（70%）クリア！" : "合格ラインは70%。もう一度復習しよう！"}
            </div>
          </div>
        </VisualCard>

        <VisualCard title="📋 間違えた問題の復習" accent="#e65100">
          {answers.filter((a) => !a.correct).length === 0 ? (
            <p style={{ fontSize: 13, color: "#388e3c", fontWeight: 600 }}>全問正解！完璧です！</p>
          ) : (
            answers.filter((a) => !a.correct).map((a, i) => {
              const qq = quizQuestions[a.qIdx];
              return (
                <div key={i} style={{ marginBottom: 16, padding: 12, background: "#fff3e0", borderRadius: 12 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, color: "#333", marginBottom: 6 }}>Q{a.qIdx + 1}. {qq.q}</div>
                  <div style={{ fontSize: 12, color: "#c2185b", marginBottom: 2 }}>✕ あなたの回答：{qq.choices[a.chosen]}</div>
                  <div style={{ fontSize: 12, color: "#388e3c", marginBottom: 4 }}>○ 正解：{qq.choices[qq.answer]}</div>
                  <div style={{ fontSize: 11, color: "#555", background: "#fff", padding: 8, borderRadius: 8 }}>💡 {qq.explanation}</div>
                </div>
              );
            })
          )}
        </VisualCard>

        <button onClick={handleReset} style={{ width: "100%", padding: 14, background: "#1a1a2e", color: "#fff", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: "pointer" }}>もう一度チャレンジ</button>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: "#888" }}>Q{current + 1} / {total}</span>
        <span style={{ fontSize: 13, fontWeight: 600, color: "#388e3c" }}>正解：{score}</span>
      </div>
      <div style={{ background: "#eee", borderRadius: 6, height: 6, marginBottom: 16, overflow: "hidden" }}>
        <div style={{ background: "#c2185b", height: "100%", width: `${((current + 1) / total) * 100}%`, borderRadius: 6, transition: "width .3s" }} />
      </div>

      <VisualCard accent="#1a1a2e">
        <p style={{ fontWeight: 700, fontSize: 16, color: "#1a1a2e", margin: "0 0 16px", lineHeight: 1.6 }}>{q.q}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {q.choices.map((c, i) => {
            let bg = "#f5f5f5", border = "#eee", color = "#333";
            if (answered !== null) {
              if (i === q.answer) { bg = "#e8f5e9"; border = "#388e3c"; color = "#388e3c"; }
              else if (i === answered) { bg = "#ffebee"; border = "#c2185b"; color = "#c2185b"; }
            }
            return (
              <button key={i} onClick={() => handleAnswer(i)} style={{ padding: "12px 14px", borderRadius: 12, border: `2px solid ${border}`, background: bg, color, fontSize: 14, fontWeight: 600, textAlign: "left", cursor: answered === null ? "pointer" : "default", transition: "all .15s", display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ width: 24, height: 24, borderRadius: "50%", background: answered !== null && i === q.answer ? "#388e3c" : answered === i ? "#c2185b" : "#ddd", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                  {answered !== null ? (i === q.answer ? "○" : i === answered ? "✕" : "") : String.fromCharCode(65 + i)}
                </span>
                {c}
              </button>
            );
          })}
        </div>
        {answered !== null && (
          <div style={{ marginTop: 16, padding: 14, background: "#f5f5f5", borderRadius: 12, fontSize: 13, color: "#444", lineHeight: 1.7 }}>
            <div style={{ fontWeight: 700, color: answered === q.answer ? "#388e3c" : "#c2185b", marginBottom: 4 }}>
              {answered === q.answer ? "✅ 正解！" : "❌ 不正解"}
            </div>
            {q.explanation}
          </div>
        )}
      </VisualCard>

      {answered !== null && (
        <button onClick={handleNext} style={{ width: "100%", padding: 14, marginTop: 12, background: "#c2185b", color: "#fff", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
          {current < total - 1 ? "次の問題 →" : "結果を見る 📊"}
        </button>
      )}
    </div>
  );
}

// ─── Main App ───
export default function App() {
  const [section, setSection] = useState("home");

  const renderSection = () => {
    switch (section) {
      case "home": return <HomeSection />;
      case "fermentation": return <FermentationSection />;
      case "ingredients": return <IngredientsSection />;
      case "brewing": return <BrewingSection />;
      case "types": return <ClassificationSection />;
      case "four": return <FourTypesSection />;
      case "temp": return <TempSection />;
      case "history": return <HistorySection />;
      case "quiz": return <QuizSection />;
      default: return <HomeSection />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f8f6f3", fontFamily: "'Noto Sans JP', 'Helvetica Neue', sans-serif" }}>
      <div style={{ maxWidth: 480, margin: "0 auto", paddingBottom: 80 }}>
        <div style={{ padding: "0 16px" }}>
          {renderSection()}
        </div>
      </div>

      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff", borderTop: "1px solid #eee", zIndex: 100 }}>
        <div style={{ maxWidth: 480, margin: "0 auto", display: "flex", overflowX: "auto", padding: "6px 4px", gap: 2, WebkitOverflowScrolling: "touch" }}>
          {SECTIONS.map((s) => (
            <button key={s.id} onClick={() => setSection(s.id)} style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "4px 8px", borderRadius: 10, border: "none", background: section === s.id ? "#c2185b12" : "transparent", cursor: "pointer", flexShrink: 0, minWidth: 48, transition: "all .15s" }}>
              <span style={{ fontSize: 18 }}>{s.icon}</span>
              <span style={{ fontSize: 9, fontWeight: section === s.id ? 700 : 400, color: section === s.id ? "#c2185b" : "#888", whiteSpace: "nowrap" }}>{s.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
