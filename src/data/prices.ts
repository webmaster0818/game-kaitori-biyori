// ============================================================
// 買取価格 一元管理データ（全ページで動的に参照する単一の真実）
// 運用: 定期的にこの crossStorePrices を最新の公式買取価格で更新する（最終実測日=PRICE_SURVEY_DATE）。
//   - 全て各社公式買取ページで確認した実価格（創作禁止・確認できない店は null）
//   - 価格は完品（箱・説明書あり）想定の参考買取価格。店舗/在庫/状態で変動。
//   - ソフト: ブックオフ=高価買取情報ページの店舗買取価格 / ゲオ=高価買取品リストの店頭参考買取価格 / 駿河屋=公式買取検索の掲載価格
// ============================================================

export const PRICE_SURVEY_DATE = '2026-12-22'; // 最終調査日
export const PRICE_PREV_SURVEY_DATE: string | null = '2026-11-19'; // 前回調査日（前回比の基準）

export type StoreKey = 'bookoff' | 'geo' | 'surugaya' | 'retrog';

export const STORE_LABELS: Record<StoreKey, string> = {
  bookoff: 'ブックオフ',
  geo: 'ゲオ',
  surugaya: '駿河屋',
  retrog: 'レトログ',
};

export type TitlePrice = {
  title: string;
  platform: string;
  prices: Partial<Record<StoreKey, number>>; // 円。未確認の店は省略
  prevPrices?: Partial<Record<StoreKey, number>>; // 前回値（前回比用）
  sourceUrls?: string[];
  note?: string;
};

// 2026-12-22 各社公式買取ページで確認（店舗横断マトリクス）
// prices=2026-12-22調査値 / prevPrices=2026-11-19調査値（前回比用）
// bookoff=高価買取情報(bookoff.co.jp/selllist/game/index.html〜index_6.html・「最終更新日 2026年12月17日」表記・店舗買取価格。JANコードで照合)
// surugaya=公式買取検索(search_buy?search_word=<JANコード>)の掲載価格（国内通常版）。「メールにてお見積」表示は価格非公表として省略。robots.txt の Crawl-delay 30秒を守る
// ★ゲオ(geo)は2026-12-22に確認できず（店舗サイトは403・宅配買取サイトはサーバーメンテナンス中）、比較から外した。前回値は geoLastSoft / geoLastHardware に残す
export const crossStorePrices: TitlePrice[] = [
  { title: 'スーパーマリオ 3Dコレクション', platform: 'Switch', prices: { bookoff: 1500 }, prevPrices: { bookoff: 2000 }, note: 'ブックオフ2,000→1,500円(-500円)。駿河屋は引き続き「メールにてお見積」表示で価格非公表' },
  { title: 'ファイアーエムブレム 風花雪月', platform: 'Switch', prices: { bookoff: 3100, surugaya: 3800 }, prevPrices: { bookoff: 3500, surugaya: 3800 }, note: '駿河屋(通常版 HAC-P-ANVYA)3,800円据置で最高値。ブックオフは3,500→3,100円(-400円)' },
  { title: 'スーパーマリオパーティ ジャンボリー', platform: 'Switch', prices: { bookoff: 2500, surugaya: 3300 }, prevPrices: { bookoff: 2700, surugaya: 3000 }, note: '駿河屋は3,000→3,300円(+300円)で最高値。ブックオフは2,700→2,500円(-200円)。Switch 2 Edition＋ジャンボリーTVはブックオフ3,500円' },
  { title: '大乱闘スマッシュブラザーズ SPECIAL', platform: 'Switch', prices: { bookoff: 3000, surugaya: 3000 }, prevPrices: { bookoff: 3000, surugaya: 3000 }, note: 'ブックオフ・駿河屋とも3,000円据置で同額' },
  { title: 'スプラトゥーン3', platform: 'Switch', prices: { bookoff: 2700, surugaya: 2500 }, prevPrices: { bookoff: 2400, surugaya: 2500 }, note: 'ブックオフは2,400→2,700円(+300円)で最高値。駿河屋は2,500円据置' },
  { title: 'ゼルダの伝説 ティアーズ オブ ザ キングダム（通常版）', platform: 'Switch', prices: { bookoff: 2000, surugaya: 3000 }, prevPrices: { bookoff: 1700, surugaya: 2500 }, note: '駿河屋(通常版 HAC-P-AXN7A)は2,500→3,000円(+500円)で最高値。ブックオフは1,700→2,000円(+300円)' },
  { title: 'あつまれ どうぶつの森', platform: 'Switch', prices: { bookoff: 1500, surugaya: 2200 }, prevPrices: { bookoff: 1200, surugaya: 2200 }, note: '通常版は駿河屋(HAC-P-ACBAA)2,200円据置、ブックオフは1,200→1,500円(+300円)。Switch 2 Editionはブックオフ3,000円・駿河屋2,800円' },
  { title: 'マリオカート ワールド', platform: 'Switch2', prices: { bookoff: 3500, surugaya: 5000 }, prevPrices: { bookoff: 3500, surugaya: 5300 }, note: '駿河屋(BEE-P-AAAAA)は5,300→5,000円(-300円)で最高値。ブックオフは3,500円据置' },
  { title: 'マリオカート8 デラックス', platform: 'Switch', prices: { bookoff: 1700, surugaya: 1800 }, prevPrices: { bookoff: 1700, surugaya: 1800 }, note: '駿河屋(HAC-P-AABPA)1,800円・ブックオフ1,700円とも据置' },
  { title: 'ポケットモンスター スカーレット', platform: 'Switch', prices: { bookoff: 1200, surugaya: 2200 }, prevPrices: { bookoff: 1200, surugaya: 2000 }, note: '駿河屋(HAC-P-ALZXA)は2,000→2,200円(+200円)で最高値。ブックオフは1,200円据置' },
  { title: 'ポケットモンスター バイオレット', platform: 'Switch', prices: { bookoff: 1500, surugaya: 2000 }, prevPrices: { bookoff: 1000, surugaya: 2200 }, note: 'ブックオフは1,000→1,500円(+500円)。駿河屋(HAC-P-ALZYA)は2,200→2,000円(-200円)で最高値' },
];


// ---- ゲーム機本体の実測（2026-07-04調査開始・v5 S1） ----
// 2026-12-22実測（型番で照合・国内版のみ。prevPrices=2026-11-18）:
//   ブックオフ=宅配買取の買取価格検索(sell.bookoff.co.jp/online/search/keyword/<型番>)の「参考買取価格」（箱・説明書ありの行。【箱説なし】の行は不採用）
//   駿河屋=公式買取検索(suruga-ya.jp/kaitori/search_buy?search_word=<型番>)の掲載価格
//   レトログ=買取価格表 Switch/PS5(kaitori-retrog.jp/buypricelist/…。ページの更新表記は2026/12/22 14:24)。掲載のない機種は省略
//   ゲオ=宅配買取サイトがメンテナンスで停止中のため対象外（前回値は geoLastHardware）
export const HARDWARE_SURVEY_DATE = '2026-12-22';
export const hardwarePrices: TitlePrice[] = [
  { title: 'Nintendo Switch 2 本体', platform: '本体', prices: { bookoff: 37000, surugaya: 37000 }, prevPrices: { bookoff: 35000, surugaya: 37000 }, note: '日本語・国内専用(BEE-S-KB6CA)。ブックオフ(宅配の参考買取価格)は35,000→37,000円(+2,000円)で、37,000円据置の駿河屋と同額。レトログの価格表に掲載なし' },
  { title: 'Switch 有機ELモデル（ホワイト/ネオン）', platform: '本体', prices: { bookoff: 10000, surugaya: 16000, retrog: 6900 }, prevPrices: { bookoff: 12001, surugaya: 13000, retrog: 6900 }, note: 'ホワイト(HEG-S-KAAAA)の価格。駿河屋は13,000→16,000円(+3,000円・ネオンも16,000円)。ブックオフは12,001→10,000円(箱説なしは8,000円)。レトログはホワイト6,900円・ネオン8,000円' },
  { title: 'Nintendo Switch（旧型・ネオン 現行パッケージ）', platform: '本体', prices: { bookoff: 3000, surugaya: 12000, retrog: 5000 }, prevPrices: { bookoff: 5000, surugaya: 12000, retrog: 5000 }, note: 'バッテリー拡張モデル(HAD-S-KABAH)。駿河屋12,000円・レトログ5,000円は据置。ブックオフは5,000→3,000円(-2,000円・箱説なしも3,000円)' },
  { title: 'Nintendo Switch Lite', platform: '本体', prices: { bookoff: 4000, surugaya: 10000, retrog: 4200 }, prevPrices: { bookoff: 5000, surugaya: 10000, retrog: 3200 }, note: '駿河屋グレー(HDH-S-GAZAA)10,000円据置。ブックオフ(グレー)は5,000→4,000円(箱説なしは3,000円)。レトログはイエロー3,200→4,200円(グレーは価格表に掲載なし)' },
  { title: 'PS5 Slim 通常版（CFI-2000）', platform: '本体', prices: { bookoff: 62000, surugaya: 68000 }, prevPrices: { bookoff: 57000, surugaya: 60000 }, note: '駿河屋(CFI-2000A01)は60,000→68,000円(+8,000円)で最高値。ブックオフは57,000→62,000円(+5,000円・箱説なしは60,000円)。レトログの価格表に掲載なし' },
  { title: 'PS5 Slim デジタル・エディション（CFI-2000B）', platform: '本体', prices: { bookoff: 25000, surugaya: 60000 }, prevPrices: { bookoff: 25000, surugaya: 56000 }, note: '駿河屋(CFI-2000B01)は56,000→60,000円(+4,000円)で最高値。ブックオフは25,000円据置(箱説なしは22,500円)。レトログの価格表に掲載なし' },
  { title: 'PS5 旧型 通常版（CFI-1200A01）', platform: '本体', prices: { bookoff: 44000, surugaya: 53000, retrog: 48000 }, prevPrices: { bookoff: 39000, surugaya: 50000, retrog: 36000 }, note: '駿河屋は50,000→53,000円(+3,000円)で最高値。レトログは36,000→48,000円(+12,000円)、ブックオフは39,000→44,000円(+5,000円・箱説なしは42,000円)' },
];

// ---- 前回比（高騰/急落）ヘルパー ----
export type PriceMove = { title: string; platform: string; store: StoreKey; from: number; to: number; delta: number };
// 各タイトル・店舗で前回比の変動を抽出（delta != 0 のみ）。降順=高騰、昇順=急落で使う。
export function priceMoves(list: TitlePrice[] = crossStorePrices): PriceMove[] {
  const moves: PriceMove[] = [];
  for (const t of list) {
    if (!t.prevPrices) continue;
    for (const [store, to] of Object.entries(t.prices) as [StoreKey, number][]) {
      const from = t.prevPrices[store];
      if (typeof from === 'number' && typeof to === 'number' && from !== to) {
        moves.push({ title: t.title, platform: t.platform, store, from, to, delta: to - from });
      }
    }
  }
  return moves.sort((a, b) => b.delta - a.delta);
}

// ---- 集計ヘルパー（柱1: 価格インデックス） ----
export type PriceAnalysis = {
  title: string;
  platform: string;
  best: { store: StoreKey; price: number };
  low: number;
  gap: number; // 最高 - 最安
  prices: Partial<Record<StoreKey, number>>;
};

export function analyzeTitle(t: TitlePrice): PriceAnalysis | null {
  const entries = (Object.entries(t.prices) as [StoreKey, number][]).filter(([, v]) => typeof v === 'number');
  if (entries.length === 0) return null;
  let best = entries[0];
  let low = entries[0][1];
  for (const e of entries) {
    if (e[1] > best[1]) best = e;
    if (e[1] < low) low = e[1];
  }
  return { title: t.title, platform: t.platform, best: { store: best[0], price: best[1] }, low, gap: best[1] - low, prices: t.prices };
}

// 価格差が大きい順（=店選びで差がつくランキング）
export function priceDiffRanking(list: TitlePrice[] = crossStorePrices): PriceAnalysis[] {
  return list.map(analyzeTitle).filter((x): x is PriceAnalysis => x !== null).sort((a, b) => b.gap - a.gap);
}

// 特定タイトルの行を名前一致で取得（シリーズページ等での動的挿入用）
export function getPricesByKeyword(keyword: string, list: TitlePrice[] = crossStorePrices): TitlePrice[] {
  return list.filter((t) => t.title.includes(keyword));
}

// ---- ゲオの前回実測（再開を確認して再調査したら crossStorePrices / hardwarePrices に戻す） ----
// ゲオの価格が掲載されていた商品について、同じ日の他社価格もそのまま残す（調査日の違う価格を混ぜないため）
export const GEO_SOFT_SURVEY_DATE = '2026-11-19';
export const GEO_HARDWARE_SURVEY_DATE = '2026-11-18';
export const geoLastSoft: TitlePrice[] = [
  { title: 'ファイアーエムブレム 風花雪月', platform: 'Switch', prices: { bookoff: 3500, geo: 4500, surugaya: 3800 } },
  { title: 'スーパーマリオパーティ ジャンボリー', platform: 'Switch', prices: { bookoff: 2700, geo: 3000, surugaya: 3000 } },
  { title: '大乱闘スマッシュブラザーズ SPECIAL', platform: 'Switch', prices: { bookoff: 3000, geo: 3500, surugaya: 3000 } },
  { title: 'スプラトゥーン3', platform: 'Switch', prices: { bookoff: 2400, geo: 3000, surugaya: 2500 } },
  { title: 'マリオカート ワールド', platform: 'Switch2', prices: { bookoff: 3500, geo: 4000, surugaya: 5300 } },
];
export const geoLastHardware: TitlePrice[] = [
  { title: 'Nintendo Switch 2 本体', platform: '本体', prices: { bookoff: 35000, geo: 35000, surugaya: 37000 } },
  { title: 'Switch 有機ELモデル（ホワイト/ネオン）', platform: '本体', prices: { bookoff: 12001, geo: 25000, surugaya: 13000, retrog: 6900 } },
  { title: 'Nintendo Switch（旧型・ネオン 現行パッケージ）', platform: '本体', prices: { bookoff: 5000, geo: 17000, surugaya: 12000, retrog: 5000 } },
  { title: 'Nintendo Switch Lite', platform: '本体', prices: { bookoff: 5000, geo: 15000, surugaya: 10000, retrog: 3200 } },
  { title: 'PS5 Slim 通常版（CFI-2000）', platform: '本体', prices: { bookoff: 57000, geo: 60000, surugaya: 60000 } },
  { title: 'PS5 Slim デジタル・エディション（CFI-2000B）', platform: '本体', prices: { bookoff: 25000, geo: 53000, surugaya: 56000 } },
  { title: 'PS5 旧型 通常版（CFI-1200A01）', platform: '本体', prices: { bookoff: 39000, geo: 48000, surugaya: 50000, retrog: 36000 } },
];

// 最高値が同額の店をすべて並べた表示名（例：ブックオフ・駿河屋）
export function bestStoresLabel(a: PriceAnalysis): string {
  return (Object.entries(a.prices) as [StoreKey, number][]).filter(([, v]) => v === a.best.price).map(([k]) => STORE_LABELS[k]).join('・');
}
