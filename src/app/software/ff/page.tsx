import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const PAGE_TITLE = 'FF（ファイナルファンタジー）の買取価格【2026年12月】駿河屋・ゲオの実測比較｜FF7 リバース・レゾナンス';
const CHECKED = '2026年11月17日';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description:
    'FF7 リバース・FF16・FF レゾナンスなどFFシリーズの買取価格を、駿河屋公式で2026年12月20日に再確認しました（FF7 リバースのSwitch 2版は2,500円）。11月17日の駿河屋・ゲオ宅配買取の比較では15組中10組で駿河屋が高い結果です。',
  keywords: ['ff 買取 価格', 'FF 買取', 'ファイナルファンタジー 買取', 'FF7リバース 買取', 'FF16 買取', 'FF7 リメイク 買取'],
  openGraph: {
    images: ['/og.png'],
    title: PAGE_TITLE,
    description: 'FFシリーズの買取価格を駿河屋とゲオ宅配買取の公式ページで2026年11月17日に確認し、タイトル・機種別に比較しています。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

// 2026-11-17 に各社公式の買取検索で当編集部が確認した値（国内版パッケージ）
// 駿河屋: suruga-ya.jp/kaitori の検索結果に表示される買取価格（美品・未開封の上乗せ前）。'quote' は「メールにてお見積」表示
// ゲオ: buy.geo-online.co.jp（ゲオの宅配買取）の検索結果に表示される「最高価格」。null は検索結果に表示なし
type Price = number | 'quote' | null;
type Row = { title: string; platform: string; surugaya: Price; geo: Price; note?: string };
const compareRows: Row[] = [
  { title: 'FF7 リバース', platform: 'PS5', surugaya: 1500, geo: 2000, note: 'ゲオは同名の商品が3件表示され、いずれも2,000円。駿河屋の新価格版は2,000円' },
  { title: 'FF7 リバース', platform: 'Switch 2', surugaya: 3000, geo: 3500 },
  { title: 'FF7 リバース デラックスエディション', platform: 'PS5', surugaya: 5100, geo: null },
  { title: 'FF7 リバース コレクターズエディション', platform: 'PS5', surugaya: 16000, geo: null },
  { title: 'FF16（FINAL FANTASY XVI）', platform: 'PS5', surugaya: 'quote', geo: 500 },
  { title: 'FF16 DELUXE EDITION', platform: 'PS5', surugaya: 3100, geo: null },
  { title: 'FF16 Collector’s Edition', platform: 'PS5', surugaya: 13000, geo: null },
  { title: 'FF7 リメイク インターグレード', platform: 'PS5', surugaya: 2300, geo: 1300, note: '駿河屋の新価格版は「メールにてお見積」' },
  { title: 'FF7 リメイク インターグレード', platform: 'Switch 2', surugaya: 2900, geo: 2000 },
  { title: 'FF7 リメイク', platform: 'PS4', surugaya: 'quote', geo: 100 },
  { title: 'クライシス コア -FF7- リユニオン', platform: 'Switch', surugaya: 2000, geo: 1000 },
  { title: 'クライシス コア -FF7- リユニオン', platform: 'PS5', surugaya: 1300, geo: 500 },
  { title: 'クライシス コア -FF7- リユニオン', platform: 'PS4', surugaya: 1100, geo: 100 },
  { title: 'FF I-VI コレクション（2023年4月20日発売）', platform: 'Switch', surugaya: 11000, geo: null },
  { title: 'FF I-VI コレクション メモリアルパッケージ', platform: 'Switch', surugaya: 5000, geo: 9500 },
  { title: 'FF I-VI コレクション メモリアルパッケージ', platform: 'PS4', surugaya: 5000, geo: 5500 },
  { title: 'FF I-VI ピクセルリマスター FF35周年限定特装版', platform: 'PS4', surugaya: 42000, geo: null },
  { title: 'FF I-VI ピクセルリマスター FF35周年限定特装版', platform: 'Switch', surugaya: 27000, geo: null },
  { title: 'FF10/10-2 HDリマスター', platform: 'Switch 2', surugaya: 4000, geo: 4000 },
  { title: 'FF10/10-2 HDリマスター', platform: 'Switch', surugaya: 3500, geo: 3000 },
  { title: 'FF10/10-2 HDリマスター', platform: 'PS4', surugaya: 2400, geo: 1500 },
  { title: 'FF12 ザ ゾディアック エイジ', platform: 'Switch', surugaya: 2400, geo: 2000 },
  { title: 'FF12 ザ ゾディアック エイジ', platform: 'PS4', surugaya: 1000, geo: 500 },
  { title: 'FF12 ザ ゾディアック エイジ コレクターズエディション', platform: 'PS4', surugaya: 18000, geo: 4000 },
];

// 旧作（駿河屋のみ。同日のゲオ宅配買取の検索結果には表示なし）
const retroRows: Row[] = [
  { title: 'FF7 インターナショナル', platform: 'PS', surugaya: 1000, geo: null },
  { title: 'FF7 インターナショナル［PSone Books］', platform: 'PS', surugaya: 600, geo: null },
  { title: 'FF7', platform: 'PS', surugaya: 'quote', geo: null },
  { title: 'FF6', platform: 'SFC', surugaya: 'quote', geo: null },
];

// 2026-12-20 駿河屋の再確認（公式買取検索・品名検索とJANで同じ商品を照合）。prev=11/17の値、now=12/20の値、null=12/20の検索で該当商品を特定できず
// ゲオ宅配買取（buy.geo-online.co.jp）は 2026-12-19 20:55 からサーバーメンテナンスで全ページ閲覧不可のため、12/20 は再確認できず
const RECHECKED = '2026年12月20日';
type Recheck = { title: string; platform: string; prev: Price; now: Price };
const recheckRows: Recheck[] = [
  { title: 'FF7 リバース', platform: 'PS5', prev: 1500, now: 1500 },
  { title: 'FF7 リバース（新価格版）', platform: 'PS5', prev: 2000, now: 2000 },
  { title: 'FF7 リバース', platform: 'Switch 2', prev: 3000, now: 2500 },
  { title: 'FF7 リバース デラックスエディション', platform: 'PS5', prev: 5100, now: 5100 },
  { title: 'FF16（FINAL FANTASY XVI）', platform: 'PS5', prev: 'quote', now: 'quote' },
  { title: 'FF16 DELUXE EDITION', platform: 'PS5', prev: 3100, now: 3100 },
  { title: 'FF7 リメイク インターグレード', platform: 'PS5', prev: 2300, now: 2000 },
  { title: 'クライシス コア -FF7- リユニオン', platform: 'PS5', prev: 1300, now: 1300 },
  { title: 'クライシス コア -FF7- リユニオン', platform: 'PS4', prev: 1100, now: 'quote' },
  { title: 'FF I-VI コレクション メモリアルパッケージ', platform: 'Switch', prev: 5000, now: 5000 },
  { title: 'FF I-VI ピクセルリマスター FF35周年限定特装版', platform: 'PS4', prev: 42000, now: 42000 },
  { title: 'FF I-VI ピクセルリマスター FF35周年限定特装版', platform: 'Switch', prev: 27000, now: 27000 },
  { title: 'FF10/10-2 HDリマスター', platform: 'Switch', prev: 3500, now: 3200 },
  { title: 'FF10/10-2 HDリマスター', platform: 'PS4', prev: 2400, now: 2400 },
  { title: 'FF12 ザ ゾディアック エイジ', platform: 'Switch', prev: 2400, now: 2500 },
  { title: 'FF12 ザ ゾディアック エイジ', platform: 'PS4', prev: 1000, now: 1000 },
  { title: 'FF12 ザ ゾディアック エイジ コレクターズエディション', platform: 'PS4', prev: 18000, now: 18000 },
];
// 11/17 の表に無かったタイトル（12/20 駿河屋公式。ブックオフは公式「ゲームの高価買取情報」最終更新日 2026年12月17日表記の店舗買取価格、null=リストに掲載なし）
const addedRows: { title: string; platform: string; surugaya: number; bookoff: number | null }[] = [
  { title: 'FF レゾナンス', platform: 'Switch 2', surugaya: 3600, bookoff: 4800 },
  { title: 'FF レゾナンス', platform: 'Switch', surugaya: 3800, bookoff: 4800 },
  { title: 'FF レゾナンス', platform: 'PS5', surugaya: 3000, bookoff: null },
  { title: 'FFタクティクス イヴァリース クロニクルズ デラックスエディション', platform: 'Switch', surugaya: 6300, bookoff: null },
  { title: 'FFタクティクス イヴァリース クロニクルズ デラックスエディション', platform: 'PS4', surugaya: 4000, bookoff: null },
];
const recheckNum = recheckRows.filter((r) => typeof r.prev === 'number' && typeof r.now === 'number') as { title: string; platform: string; prev: number; now: number }[];
const recheckDown = recheckNum.filter((r) => r.now < r.prev).length;
const recheckUp = recheckNum.filter((r) => r.now > r.prev).length;
const recheckSame = recheckNum.filter((r) => r.now === r.prev).length;

function fmt(v: Price) {
  if (v === 'quote') return '見積';
  if (v === null) return '—';
  return `${v.toLocaleString()}円`;
}
const pairs = compareRows.filter((r): r is Row & { surugaya: number; geo: number } => typeof r.surugaya === 'number' && typeof r.geo === 'number');
const surugayaWins = pairs.filter((r) => r.surugaya > r.geo).length;
const geoWins = pairs.filter((r) => r.geo > r.surugaya).length;
const ties = pairs.filter((r) => r.geo === r.surugaya).length;

const faqs = [
  { q: 'FFソフトの買取はどこが高いですか？', a: `${CHECKED}に駿河屋とゲオ宅配買取の公式ページで確認したところ、両社の価格を比べられた${pairs.length}組のうち、駿河屋が高いものが${surugayaWins}組、ゲオが高いものが${geoWins}組、同額が${ties}組でした。クライシス コア リユニオン、FF10/10-2 HD（Switch・PS4）、FF12 ザ ゾディアック エイジなどは駿河屋が高く、FF7 リバース（PS5・Switch 2）とFF I-VI コレクション メモリアルパッケージはゲオが高い結果です。駿河屋の宅配買取では通信買取手数料（660〜990円）が差し引かれるため、差が小さい場合は手取りでの比較をおすすめします。` },
  { q: 'FF7 リバースの買取価格はいくらですか？', a: `${CHECKED}の確認では、PS5版は駿河屋1,500円（新価格版2,000円）、ゲオ宅配買取2,000円でした。Switch 2版は駿河屋3,000円、ゲオ宅配買取3,500円です。PS5のデラックスエディションは駿河屋で5,100円、コレクターズエディションは16,000円でした。` },
  { q: 'FF16の買取価格はいくらですか？', a: `${CHECKED}の確認では、PS5の通常版は駿河屋が「メールにてお見積」で価格の表示がなく、ゲオ宅配買取は500円でした。駿河屋ではDELUXE EDITIONが3,100円、Collector’s Editionが13,000円です。` },
  { q: '限定版は通常版よりどれくらい高く売れますか？', a: `${CHECKED}の駿河屋の価格では、FF7 リバースのコレクターズエディション（16,000円）は通常版（1,500円）の約10.7倍、FF12 ザ ゾディアック エイジのコレクターズエディション（18,000円）は通常版（1,000円）の18倍でした。FF I-VI ピクセルリマスター FF35周年限定特装版はPS4版42,000円、Switch版27,000円です。限定版の価格は特典がそろった状態が前提のため、付属品の有無をご確認ください。` },
  { q: '同じタイトルでも機種によって価格は違いますか？', a: `違います。${CHECKED}の駿河屋の価格では、クライシス コア リユニオンはSwitch版2,000円・PS5版1,300円・PS4版1,100円、FF10/10-2 HDはSwitch 2版4,000円・Switch版3,500円・PS4版2,400円でした。今回確認したタイトルでは、Switch・Switch 2版がPS4・PS5版より高い傾向がありましたが、すべてのタイトルに当てはまるとは限りません。` },
  { q: 'SFC・PS1の旧作FFは売れますか？', a: `${CHECKED}の駿河屋では、PSのFF7 インターナショナルが1,000円、PSone Books版が600円でした。PSのFF7とSFCのFF6は「メールにてお見積」で、価格の表示はありませんでした。同日のゲオ宅配買取の検索結果には、これらの旧作は表示されませんでした。` },
];

const sources = [
  { label: '駿河屋公式の買取検索', url: 'https://www.suruga-ya.jp/kaitori/kaitori.html' },
  { label: 'ゲオの買取（宅配買取）', url: 'https://buy.geo-online.co.jp/' },
];

export default function FFPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: PAGE_TITLE, datePublished: '2026-03-15', dateModified: '2026-12-20', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: 'FFシリーズの買取価格' }]} />

      {/* Hero */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            FF（ファイナルファンタジー）の買取価格【2026年12月】駿河屋・ゲオの実測比較
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-4" style={{ color: '#CBD5E1' }}>
            FFシリーズの主要タイトルについて、{CHECKED}に駿河屋とゲオ宅配買取の公式ページで買取価格を確認しました。両社の価格を比べられた{pairs.length}組のうち、<strong className="text-white">駿河屋が高いものが{surugayaWins}組、ゲオが高いものが{geoWins}組、同額が{ties}組</strong>です。FF7 リバースはゲオ、クライシス コア リユニオンやFF10/10-2 HDは駿河屋が高く、どちらが高いかはタイトルと機種によって異なります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新：2026年12月20日（駿河屋は{RECHECKED}に再確認。<a href="#recheck" className="underline">最新の価格</a>／11月17日の駿河屋・ゲオ比較は下の表）</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* 比較表 */}
        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />FFシリーズの買取価格 駿河屋・ゲオ比較【{CHECKED}・各社公式】</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>タイトル</th>
                  <th>機種</th>
                  <th>駿河屋</th>
                  <th>ゲオ宅配買取</th>
                  <th>備考</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row) => {
                  const both = typeof row.surugaya === 'number' && typeof row.geo === 'number';
                  const sTop = both && (row.surugaya as number) >= (row.geo as number);
                  const gTop = both && (row.geo as number) >= (row.surugaya as number);
                  return (
                    <tr key={row.title + row.platform}>
                      <td className="font-bold text-sm">{row.title}</td>
                      <td className="text-sm whitespace-nowrap">{row.platform}</td>
                      <td className="text-sm whitespace-nowrap" style={sTop ? { color: 'var(--color-electric-green)', fontWeight: 700 } : undefined}>{fmt(row.surugaya)}</td>
                      <td className="text-sm whitespace-nowrap" style={gTop ? { color: 'var(--color-electric-green)', fontWeight: 700 } : undefined}>{fmt(row.geo)}</td>
                      <td className="text-xs">{row.note ?? ''}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3 leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
            出典：<a href={sources[0].url} target="_blank" rel="noopener noreferrer nofollow" className="underline">{sources[0].label}</a>、<a href={sources[1].url} target="_blank" rel="noopener noreferrer nofollow" className="underline">{sources[1].label}</a>の検索結果（いずれも{CHECKED}閲覧、タイトル名で検索）。駿河屋は国内版の通常の買取価格（美品・未開封の上乗せ前）、「見積」は「メールにてお見積」の表示で価格の掲載がないものです。ゲオは宅配買取の検索結果に表示される「最高価格」で、「—」は検索結果に表示がなかったものです。ゲオの宅配買取の価格は店頭買取の価格とは同一ではないと定められています。緑字は両社を比べて高い方（同額は両方）を示します。
          </p>
        </section>

        {/* 結果の読み取り */}
        {/* 12/20 再確認 */}
        <section className="mb-12" id="recheck">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />{RECHECKED}の再確認：駿河屋の最新価格と新しく加えたタイトル</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>
            11月17日の表のうち、{RECHECKED}に駿河屋の公式買取検索で同じ商品を特定できた{recheckRows.length}件の価格です。価格を比べられた{recheckNum.length}件では、据え置き{recheckSame}件・値下がり{recheckDown}件・値上がり{recheckUp}件でした（FF7 リバースのSwitch 2版は3,000円から2,500円、FF7 リメイク インターグレードのPS5版は2,300円から2,000円に下がっています）。ゲオの宅配買取は、公式サイトが2026年12月19日20時55分からサーバーメンテナンスで閲覧できないため、再確認できていません。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead>
                <tr><th>タイトル</th><th>機種</th><th>駿河屋（11月17日）</th><th>駿河屋（{RECHECKED}）</th></tr>
              </thead>
              <tbody>
                {recheckRows.map((r) => (
                  <tr key={`rc-${r.title}-${r.platform}`}>
                    <td className="font-bold text-sm">{r.title}</td>
                    <td className="text-sm whitespace-nowrap">{r.platform}</td>
                    <td className="text-sm whitespace-nowrap">{fmt(r.prev)}</td>
                    <td className="text-sm whitespace-nowrap font-bold">{fmt(r.now)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="font-bold mt-6 mb-3" style={{ color: 'var(--color-deep-blue)' }}>11月17日の表に無かったタイトル（{RECHECKED}確認）</h3>
          <p className="text-sm mb-3" style={{ color: 'var(--color-text-light)' }}>
            FF レゾナンスは、ブックオフの店頭の高価買取リスト（2026年12月17日更新）でSwitch版・Switch 2版とも4,800円と、駿河屋（3,800円・3,600円）より高く掲載されていました。FFタクティクス イヴァリース クロニクルズは、駿河屋の買取検索ではデラックスエディションのみ表示されました。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead>
                <tr><th>タイトル</th><th>機種</th><th>駿河屋</th><th>ブックオフ（店頭）</th></tr>
              </thead>
              <tbody>
                {addedRows.map((r) => (
                  <tr key={`ad-${r.title}-${r.platform}`}>
                    <td className="font-bold text-sm">{r.title}</td>
                    <td className="text-sm whitespace-nowrap">{r.platform}</td>
                    <td className="text-sm whitespace-nowrap">{r.surugaya.toLocaleString()}円</td>
                    <td className="text-sm whitespace-nowrap">{r.bookoff !== null ? `${r.bookoff.toLocaleString()}円` : 'リストに掲載なし'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-2" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋公式の買取検索（{RECHECKED}閲覧・美品／未開封の上乗せ前の表示価格。「見積」は「メールにてお見積」表示）、ブックオフ公式「ゲームの高価買取情報」（bookoff.co.jp/selllist/game/・{RECHECKED}閲覧）。2026年12月21日の追加確認では、FF7 リバース コレクターズエディション（PS5）が16,000円、FFタクティクス イヴァリース クロニクルズ デラックスエディション（PS5）が2,400円、FF15 通常版（PS4）は「メールにてお見積」でした。11月17日の表のその他の商品で、今回の検索で特定できなかったものは掲載していません。</p>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />比較の結果について</h2>
          <div className="glass-card p-5 space-y-3">
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              ゲオが高かったのは、FF7 リバース（PS5 2,000円・Switch 2 3,500円）とFF I-VI コレクション メモリアルパッケージ（Switch 9,500円・PS4 5,500円）の4組です。特にメモリアルパッケージのSwitch版は、ゲオ（9,500円）が駿河屋（5,000円）を4,500円上回りました。
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              駿河屋が高かったのは、FF7 リメイク インターグレード、クライシス コア リユニオン（3機種）、FF10/10-2 HD（Switch・PS4）、FF12 ザ ゾディアック エイジ（通常版2機種・コレクターズエディション）などです。FF12 ザ ゾディアック エイジ コレクターズエディション（PS4）は、駿河屋18,000円に対しゲオ4,000円でした。
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              FF16の通常版（PS5）とFF7 リメイク（PS4）は、駿河屋が「メールにてお見積」、ゲオがそれぞれ500円・100円でした。限定版の多くはゲオの検索結果に表示がなく、価格を確認できたのは駿河屋のみです。
            </p>
          </div>
        </section>

        {/* 旧作 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS・SFCの旧作FFの買取価格【{CHECKED}・駿河屋公式】</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead>
                <tr><th>タイトル</th><th>機種</th><th>駿河屋</th></tr>
              </thead>
              <tbody>
                {retroRows.map((row) => (
                  <tr key={row.title + row.platform}>
                    <td className="font-bold text-sm">{row.title}</td>
                    <td className="text-sm">{row.platform}</td>
                    <td className="text-sm whitespace-nowrap">{fmt(row.surugaya)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-2" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋公式の買取検索（{CHECKED}閲覧）。同日のゲオ宅配買取の検索結果には、これらの旧作は表示されませんでした。</p>
        </section>

        {/* 売る前の確認事項 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />FFソフトを売る前の確認事項</h2>
          <div className="glass-card p-6">
            <ul className="text-sm space-y-3" style={{ color: 'var(--color-text-light)' }}>
              <li>・<strong>版を確認する</strong>：FF7 リバース（PS5）は駿河屋で通常版1,500円、新価格版2,000円、デラックスエディション5,100円、コレクターズエディション16,000円と、版によって価格が異なります（{CHECKED}確認）。</li>
              <li>・<strong>機種を確認する</strong>：今回確認したタイトルでは、同じ作品でもSwitch・Switch 2版がPS4・PS5版より高い傾向がありました（例：クライシス コア リユニオンの駿河屋価格 Switch 2,000円／PS5 1,300円／PS4 1,100円）。</li>
              <li>・<strong>限定版は特典をそろえる</strong>：限定版の価格は付属品がそろった状態が前提です。欠品があると減額の対象になります。</li>
              <li>・<strong>手数料を含めて比べる</strong>：駿河屋の宅配買取では通信買取手数料（660〜990円）が差し引かれます。ゲオの宅配買取は送料以外の手数料はかからないと定めています。</li>
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />よくある質問</h2>
          <div>
            {faqs.map((faq, i) => (
              <details key={i} className="faq-item">
                <summary>{faq.q}</summary>
                <div className="faq-answer">{faq.a}</div>
              </details>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: faqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.q,
                  acceptedAnswer: { '@type': 'Answer', text: faq.a },
                })),
              }),
            }}
          />
        </section>

        {/* CTA */}
        <section className="glass-card-dark p-8 text-center">
          <h2 className="text-xl font-extrabold mb-3" style={{ color: '#FFFFFF' }}>
            FFソフトの<span style={{ color: 'var(--color-electric-green)' }}>買取価格</span>の確認方法
          </h2>
          <p className="text-sm mb-6" style={{ color: '#94A3B8' }}>
            FFシリーズは版と機種によって買取価格が異なります。売却前に、各社の最新の買取価格をご確認ください。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/" className="btn-primary py-3 px-8">
              おすすめランキングを見る
            </Link>
          </div>
        </section>

        {/* Internal Links */}
        <section className="mt-12">
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>関連記事</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/software/dragon-quest/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ドラクエの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>駿河屋・ゲオの実測比較</p>
            </Link>
            <Link href="/software/ps5-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5ソフト買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>PS5ソフトの買取価格</p>
            </Link>
            <Link href="/software/high-value/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>高く売れるソフトランキング</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>公式買取価格で横断比較</p>
            </Link>
          </div>
        </section>

        <p className="text-xs mt-8 text-center" style={{ color: 'var(--color-text-light)' }}>最終更新：2026年11月17日</p>
        <AuthorBox />
      </div>
    </>
  );
}
