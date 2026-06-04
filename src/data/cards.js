// 78枚フルデッキのデータ
const MAJOR = [
  { n: 0,  nameJa: "愚者",       nameEn: "The Fool",          roman: "0",     emblem: "fool",      keywords: ["自由", "無垢", "可能性", "冒険"] },
  { n: 1,  nameJa: "魔術師",     nameEn: "The Magician",      roman: "I",     emblem: "magician",  keywords: ["創造", "才能", "意志", "始まり"] },
  { n: 2,  nameJa: "女教皇",     nameEn: "High Priestess",    roman: "II",    emblem: "priestess", keywords: ["直感", "知恵", "神秘", "静寂"] },
  { n: 3,  nameJa: "女帝",       nameEn: "The Empress",       roman: "III",   emblem: "empress",   keywords: ["豊穣", "母性", "愛情", "美"] },
  { n: 4,  nameJa: "皇帝",       nameEn: "The Emperor",       roman: "IV",    emblem: "emperor",   keywords: ["支配", "安定", "責任", "意志"] },
  { n: 5,  nameJa: "教皇",       nameEn: "The Hierophant",    roman: "V",     emblem: "hierophant",keywords: ["慈悲", "信頼", "道徳", "援助"] },
  { n: 6,  nameJa: "恋人",       nameEn: "The Lovers",        roman: "VI",    emblem: "lovers",    keywords: ["愛", "選択", "調和", "結合"] },
  { n: 7,  nameJa: "戦車",       nameEn: "The Chariot",       roman: "VII",   emblem: "chariot",   keywords: ["勝利", "前進", "意志", "行動"] },
  { n: 8,  nameJa: "力",         nameEn: "Strength",          roman: "VIII",  emblem: "strength",  keywords: ["勇気", "忍耐", "慈愛", "内なる力"] },
  { n: 9,  nameJa: "隠者",       nameEn: "The Hermit",        roman: "IX",    emblem: "hermit",    keywords: ["探求", "内省", "賢明", "孤独"] },
  { n: 10, nameJa: "運命の輪",   nameEn: "Wheel of Fortune",  roman: "X",     emblem: "wheel",     keywords: ["転機", "運命", "好機", "変化"] },
  { n: 11, nameJa: "正義",       nameEn: "Justice",           roman: "XI",    emblem: "justice",   keywords: ["公正", "均衡", "誠実", "決断"] },
  { n: 12, nameJa: "吊られた男", nameEn: "The Hanged Man",    roman: "XII",   emblem: "hanged",    keywords: ["試練", "忍耐", "犠牲", "視点"] },
  { n: 13, nameJa: "死神",       nameEn: "Death",             roman: "XIII",  emblem: "death",     keywords: ["終焉", "変容", "再生", "解放"] },
  { n: 14, nameJa: "節制",       nameEn: "Temperance",        roman: "XIV",   emblem: "temperance",keywords: ["調和", "節度", "融合", "浄化"] },
  { n: 15, nameJa: "悪魔",       nameEn: "The Devil",         roman: "XV",    emblem: "devil",     keywords: ["束縛", "欲望", "執着", "誘惑"] },
  { n: 16, nameJa: "塔",         nameEn: "The Tower",         roman: "XVI",   emblem: "tower",     keywords: ["崩壊", "衝撃", "変革", "解放"] },
  { n: 17, nameJa: "星",         nameEn: "The Star",          roman: "XVII",  emblem: "star",      keywords: ["希望", "願い", "癒し", "導き"] },
  { n: 18, nameJa: "月",         nameEn: "The Moon",          roman: "XVIII", emblem: "moon",      keywords: ["不安", "幻想", "無意識", "神秘"] },
  { n: 19, nameJa: "太陽",       nameEn: "The Sun",           roman: "XIX",   emblem: "sun",       keywords: ["成功", "喜び", "活力", "祝福"] },
  { n: 20, nameJa: "審判",       nameEn: "Judgement",         roman: "XX",    emblem: "judgement", keywords: ["復活", "決断", "覚醒", "報い"] },
  { n: 21, nameJa: "世界",       nameEn: "The World",         roman: "XXI",   emblem: "world",     keywords: ["完成", "達成", "統合", "成就"] },
];

export const TAROT_SUITS = {
  wands:     { ja: "ワンド",    element: "火", theme: "情熱・行動・創造" },
  cups:      { ja: "カップ",    element: "水", theme: "感情・愛・関係" },
  swords:    { ja: "ソード",    element: "風", theme: "思考・葛藤・真実" },
  pentacles: { ja: "ペンタクル", element: "地", theme: "物質・仕事・豊かさ" },
};

const RANKS = [
  { r: 1,  ja: "エース",  court: false },
  { r: 2,  ja: "2",      court: false },
  { r: 3,  ja: "3",      court: false },
  { r: 4,  ja: "4",      court: false },
  { r: 5,  ja: "5",      court: false },
  { r: 6,  ja: "6",      court: false },
  { r: 7,  ja: "7",      court: false },
  { r: 8,  ja: "8",      court: false },
  { r: 9,  ja: "9",      court: false },
  { r: 10, ja: "10",     court: false },
  { r: 11, ja: "ペイジ",  court: true },
  { r: 12, ja: "ナイト",  court: true },
  { r: 13, ja: "クイーン",court: true },
  { r: 14, ja: "キング",  court: true },
];

const KW = {
  wands: {
    1:["情熱","始動","創造の火"], 2:["計画","展望","決断"], 3:["拡大","先見","協力"],
    4:["祝祭","安定","達成"], 5:["競争","葛藤","試練"], 6:["勝利","栄誉","自信"],
    7:["防衛","奮闘","立場"], 8:["進展","迅速","知らせ"], 9:["忍耐","粘り","防御"],
    10:["重荷","責任","負担"], 11:["探究","熱意","旅立ち"], 12:["冒険","情熱","行動"],
    13:["自信","魅力","情熱"], 14:["統率","先見","カリスマ"],
  },
  cups: {
    1:["愛","感情の芽生え","豊かさ"], 2:["結びつき","愛情","調和"], 3:["友情","祝福","喜び"],
    4:["倦怠","内省","不満"], 5:["喪失","後悔","悲嘆"], 6:["郷愁","純真","思い出"],
    7:["幻想","選択","夢想"], 8:["旅立ち","離別","探求"], 9:["満足","願望成就","幸福"],
    10:["幸福","調和","家庭"], 11:["感受性","創造","便り"], 12:["ロマンス","誘い","理想"],
    13:["愛情","共感","直感"], 14:["寛容","包容","情緒の安定"],
  },
  swords: {
    1:["真実","明晰","突破"], 2:["葛藤","均衡","保留"], 3:["心痛","悲嘆","別離"],
    4:["休息","静養","回復"], 5:["敗北","対立","不和"], 6:["移行","旅立ち","回復"],
    7:["策略","機転","逃避"], 8:["束縛","制限","迷い"], 9:["不安","苦悩","心配"],
    10:["終焉","どん底","再生"], 11:["好奇心","警戒","知性"], 12:["突進","決断","行動"],
    13:["明晰","公正","知性"], 14:["知性","権威","判断"],
  },
  pentacles: {
    1:["富","好機","繁栄の種"], 2:["調整","やりくり","柔軟"], 3:["技術","協働","評価"],
    4:["所有","安定","執着"], 5:["困窮","不安","試練"], 6:["援助","分配","寛大"],
    7:["評価","忍耐","成長"], 8:["努力","鍛錬","熟練"], 9:["豊かさ","自立","達成"],
    10:["繁栄","遺産","安泰"], 11:["学習","好奇心","着実"], 12:["堅実","勤勉","責任"],
    13:["豊かさ","安心","実り"], 14:["成功","安定","豊穣"],
  },
};

const CARDS = [];
MAJOR.forEach((m) => {
  CARDS.push({
    id: "major-" + m.n,
    arcana: "major",
    nameJa: m.nameJa,
    nameEn: m.nameEn,
    roman: m.roman,
    emblem: m.emblem,
    keywords: m.keywords,
  });
});
Object.keys(TAROT_SUITS).forEach((suitKey) => {
  const s = TAROT_SUITS[suitKey];
  RANKS.forEach((rk) => {
    const name = s.ja + "の" + rk.ja;
    CARDS.push({
      id: suitKey + "-" + rk.r,
      arcana: "minor",
      suit: suitKey,
      rank: rk.r,
      court: rk.court,
      nameJa: name,
      nameEn: suitKey + " " + rk.r,
      element: s.element,
      keywords: KW[suitKey][rk.r],
    });
  });
});

export const TAROT_CARDS = CARDS;
