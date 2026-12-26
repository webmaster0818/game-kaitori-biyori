import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'Xbox 360の買取価格｜本体17型番は2,400〜38,000円・同梱版は最高31,000円（駿河屋）【2026年12月24日実測】';
const DESCRIPTION =
  'Xbox 360本体の買取価格を、駿河屋の公式買取検索で2026年12月24日に価格の高い順に全件確認しました。国内版・単体の本体17型番は2,400〜38,000円、同梱版は最高31,000円です。12月8日からの変化、後期型ほど高い傾向と減額条件もまとめています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['xbox 360 買取', 'xbox360 買取価格', 'xbox 360 本体 買取', 'xbox360 売る', 'xbox 360 エリート 買取'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/xbox-360/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const SURVEY_DATE = '2026年12月24日';
const PREV_DATE = '2026年12月8日';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html';
const GEO_URL = 'https://buy.geo-online.co.jp/search/result/?word=Xbox360&sort=3';
const SURUGAYA_SORTED = `https://www.suruga-ya.jp/kaitori/search_buy?category=&rankBy=purchase_price%28int%29%3Adescending&search_word=${encodeURIComponent('Xbox360本体')}`;

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;

type Row = { name: string; model: string; release: string; price: number };
function PriceTable({ rows }: { rows: Row[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="comparison-table">
        <thead><tr><th>商品名（駿河屋の記載）</th><th>型番</th><th>発売日</th><th>買取価格</th></tr></thead>
        <tbody>
          {rows.map((it) => (
            <tr key={it.model + it.name}>
              <td className="font-bold text-sm">{it.name}</td>
              <td className="text-sm">{it.model}</td>
              <td className="text-sm">{it.release}</td>
              <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(it.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 駿河屋 公式買取検索「Xbox360本体」を買取価格の高い順で1〜9ページ目まで取得（2026-12-24 16時台・最安2,400円まで）した国内版・単体の本体。発売日順
// 12/8 は関連度順の1〜2ページ目だけを見ていたため、RKH-00014・XGX-00029・XGX-00045・XGX-00062 の4型番が抜けていた
const bodies: Row[] = [
  { name: 'XBOX360本体', model: 'B4J-00037', release: '2005/12/10', price: 5900 },
  { name: 'Xbox360本体 コアシステム', model: '64S-00079', release: '2006/11/02', price: 2400 },
  { name: 'Xbox360本体 [エリート]', model: 'B4J-00128', release: '2007/10/11', price: 9600 },
  { name: 'Xbox360本体(HDMI端子搭載版)', model: 'B4J-00113', release: '2008/01/01', price: 9400 },
  { name: 'Xbox360本体 アーケード', model: 'XGX-00007', release: '2008/03/06', price: 2700 },
  { name: 'Xbox360本体(60GB)', model: 'B4J-00184', release: '2008/09/11', price: 5700 },
  { name: 'Xbox360 アーケード本体(メモリ内蔵型)', model: 'XGX-00029', release: '2008/12/01', price: 6400 },
  { name: 'Xbox 360 アーケード (HDMI端子搭載、256MBストレージ内蔵)', model: 'XGX-00045', release: '2009/03/01', price: 5100 },
  { name: 'Xbox360 アーケード (512MBストレージ内蔵モデル)', model: 'XGX-00062', release: '2009/04/01', price: 6800 },
  { name: 'Xbox360本体 エリート(120GB)', model: 'FAA-00069', release: '2009/09/10', price: 13000 },
  { name: 'XBOX360 250GB (新型モデル)', model: 'RKH-00014', release: '2010/06/24', price: 14000 },
  { name: 'Xbox360本体[4GB]', model: 'RKB-00014', release: '2010/09/09', price: 8400 },
  { name: 'Xbox360本体 リキッドブラック(250GB)', model: 'RKH-00054', release: '2012/02/23', price: 9400 },
  { name: 'Xbox360本体 250GB', model: 'M9V-00016', release: '2013/09/19', price: 24000 },
  { name: 'Xbox360本体 4GB', model: '1L9V-00016', release: '2013/09/19', price: 16000 },
  { name: 'Xbox360本体(4GB)', model: 'L9V-00016', release: '2014/01/20', price: 18000 },
  { name: 'XBOX360本体 500GB', model: '3M3-00019', release: '2015/10/01', price: 38000 },
];

// 同じ検索結果（価格の高い順）のうち、ソフトやKinectを同梱した国内版の上位8件（2026-12-24）
const packs: Row[] = [
  { name: 'XBOX360本体 500GBバリューパック(Halo4同梱版)', model: '—', release: '2015/03/19', price: 31000 },
  { name: 'Xbox360本体 320GB Halo4 リミテッド エディション', model: 'S4K-00081', release: '2012/11/08', price: 25000 },
  { name: 'Xbox360本体(320GB) Kinect スター・ウォーズ リミテッド エディション', model: '5XK-00014', release: '2012/04/05', price: 22000 },
  { name: 'Xbox360本体 Halo：Reach リミテッド エディション', model: 'W3G-00064', release: '2010/09/15', price: 21000 },
  { name: 'Xbox360本体 Gears Of War3同梱', model: 'S4K-00012', release: '2011/09/22', price: 20000 },
  { name: 'XBOX360本体(250GB) + Kinectアドベンチャー同梱', model: '—', release: '2010/11/20', price: 19000 },
  { name: 'Xbox360本体 250GB バリューパック', model: 'N2V-00019', release: '2013/09/19', price: 17000 },
  { name: 'Xbox360本体 4GB + Kinect', model: '—', release: '2013/09/19', price: 14000 },
];

// 12/8 に掲載した21商品の価格の変化（同じ商品で比較）
const changes = [
  { name: 'XBOX360本体 500GB（3M3-00019）', prev: 36000, now: 38000 },
  { name: 'Xbox360本体 Gears Of War3同梱（S4K-00012）', prev: 25000, now: 20000 },
  { name: 'Xbox360本体 THE LAST REMNANTプレミアムパック（52T-00267）', prev: 10000, now: 13000 },
];

// ゲオ 宅配買取「買取価格検索」（word=Xbox360・価格が高い順）の最高価格（2026-12-08 3時台）。ゲオ宅配買取は 12/21 から受付停止中のため再取得していない
const geo = [
  { name: 'Xbox360 E 500GB バリューパック（Halo4 同梱版）', price: 5500 },
  { name: 'Xbox360（スリムモデル）320GB Kinect スター・ウォーズ リミテッド エディション', price: 5500 },
  { name: 'Xbox360（スリムモデル）4GB + Kinect スペシャルエディション（ピュアホワイト）', price: 5500 },
  { name: 'Xbox360 コア システム トラスティベル ～ショパンの夢～ プレミアムパック', price: 5500 },
];

const faqs = [
  { q: 'Xbox 360本体の買取価格はいくらですか？', a: '2026年12月24日に駿河屋の公式買取検索を価格の高い順に確認したところ、国内版・単体の本体17型番の掲載価格は2,400〜38,000円でした。最も低いのはコアシステム（64S-00079）の2,400円、最も高いのは500GB（3M3-00019）の38,000円です（12月8日は36,000円）。付属品・状態による減額前の金額です。' },
  { q: 'Xbox 360は型番によって買取価格が違いますか？', a: '同日の駿河屋の掲載価格では、2013年以降に発売された250GB・4GB・500GBのモデルが16,000〜38,000円で、2005〜2008年発売のモデル（2,400〜9,600円）より高い傾向でした。同じ「アーケード」でも、XGX-00007は2,700円、512MBストレージ内蔵のXGX-00062は6,800円と型番で差があります。型番は本体のラベルや外箱で確認し、型番が一致する商品で買取価格を調べてください。' },
  { q: 'ゲオではXbox 360をいくらで買い取っていますか？', a: '2026年12月8日にゲオの宅配買取「買取価格検索」で「Xbox360」を検索した結果は4件で、いずれも同梱版の最高価格5,500円でした。ゲオの宅配買取は2026年12月21日から受付を停止しており（12月23日に当サイトで公式の案内を確認）、12月24日時点では再確認できていません。駿河屋では12月24日時点で同梱版が最高31,000円で、業者によって掲載状況と価格が大きく異なります。' },
  { q: '一番高く売れるXbox 360はどれですか？', a: '2026年12月24日に確認した中で最も高いのは、駿河屋の「XBOX360本体 500GB」（3M3-00019・2015年10月1日発売）の38,000円でした。同梱版では「XBOX360本体 500GBバリューパック(Halo4同梱版)」の31,000円が最高です。' },
  { q: '付属品がそろっていないと減額されますか？', a: '駿河屋の減額基準リストでは、箱・説明書・動作に必要な付属品機器が欠品している場合は大幅な減額対象とされています。動作不良品や、コントローラー・ケーブル類が欠品しているゲーム機は、一部の商品のみ買取可能です。' },
];

export default function Xbox360Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'Xbox 360の買取価格｜本体17型番は2,400〜38,000円・同梱版は最高31,000円（駿河屋）', datePublished: '2026-12-08', dateModified: '2026-12-24', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: 'Xbox 360 買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ハード別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Xbox 360の買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>本体17型番と同梱版を駿河屋の公式買取検索で確認【{SURVEY_DATE}実測】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Xbox 360本体の買取価格は、{SURVEY_DATE}の駿河屋の公式買取検索（価格の高い順に全件確認）で、国内版・単体の17型番が2,400〜38,000円でした。同梱版は最高31,000円です。{PREV_DATE}と比べると、500GB本体は2,000円上がり、Gears Of War3同梱版は5,000円下がりました。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{SURVEY_DATE}（価格は同日に駿河屋の公式買取検索で確認。ゲオは{PREV_DATE}の値）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：本体は2,400〜38,000円、後期型ほど高い傾向です</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>単体の本体（駿河屋）：</span>17型番で2,400〜38,000円（最安 コアシステム、最高 500GB）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>後期型が高い：</span>2013年以降発売の250GB・4GB・500GBは16,000〜38,000円、2005〜2008年発売のモデルは2,400〜9,600円。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>同梱版：</span>「500GBバリューパック(Halo4同梱版)」が31,000円で最高。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオ：</span>{PREV_DATE}は検索結果4件の同梱版がいずれも5,500円でした。宅配買取は12月21日から受付停止中です。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に各社の公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Xbox 360本体の型番別の買取価格（駿河屋・{SURVEY_DATE}実測）</h2>
          <PriceTable rows={bodies} />
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：<a href={SURUGAYA_SORTED} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>駿河屋 公式買取検索「Xbox360本体」（買取価格の高い順）</a>（{SURVEY_DATE}確認・最安2,400円の商品まで1〜9ページ目を確認）。国内版の単体の本体を発売日順に並べています。{PREV_DATE}の版は関連度順の1〜2ページ目だけを集計していたため、250GB（新型モデル・RKH-00014）とアーケード3型番（XGX-00029・XGX-00045・XGX-00062）が抜けていました。今回追加しています。「4GB」は同じ日に発売された1L9V-00016と、2014年発売のL9V-00016が別の商品として掲載されていました。
          </p>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>発売が新しいモデルほど高い：</span>2015年発売の500GB（38,000円）は、2005年発売の初代（5,900円）の約6.4倍でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>容量の小さい廉価版は低い：</span>コアシステム（2,400円）とアーケード（2,700円）は、同時期のエリート（9,600円）の3分の1以下でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>型番の確認が必要：</span>同じ「250GB」でもリキッドブラック（RKH-00054）9,400円、新型モデル（RKH-00014）14,000円、M9V-00016が24,000円と差があります。アーケードも2,700〜6,800円（XGX-00007・XGX-00045・XGX-00029・XGX-00062）に分かれます。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12" id="pack">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />同梱版・Kinectセットの買取価格（駿河屋）</h2>
          <PriceTable rows={packs} />
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：<a href={SURUGAYA_SORTED} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>駿河屋 公式買取検索「Xbox360本体」（買取価格の高い順）</a>（{SURVEY_DATE}確認）。国内版の同梱版のうち価格の高い8件を掲載しています。{PREV_DATE}の版で最高としていたGears Of War3同梱（当時25,000円）より高い商品が3件ありました。型番が掲載されていない商品は「—」としました。同梱版の価格は、同梱品・付属品がそろっていることが前提です。</p>
        </section>

        <section className="mb-12" id="change">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />{PREV_DATE}からの変化（駿河屋・同じ商品で比較）</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>{PREV_DATE}の版に掲載していた21商品（単体の本体13・同梱版8）の価格を{SURVEY_DATE}に確認したところ、上がったのは2件、下がったのは1件で、残りの18件は同額でした。</p>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            {changes.map((c) => (
              <li key={c.name}>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>{c.name}：</span>{yen(c.prev)} → {yen(c.now)}（{c.now > c.prev ? '+' : '−'}{yen(Math.abs(c.now - c.prev))}）</li>
            ))}
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索（{PREV_DATE}・{SURVEY_DATE}に当サイトで確認）。</p>
        </section>

        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />参考：ゲオの買取価格（{PREV_DATE}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品</th><th>最高価格</th></tr></thead>
              <tbody>
                {geo.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(r.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：<a href={GEO_URL} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>ゲオ 宅配買取「買取価格検索」</a>（{PREV_DATE}確認・「Xbox360」の検索結果4件の全件）。表示は状態の良い品の最高価格です。単体の本体は検索結果にありませんでした。ゲオの宅配買取は2026年12月21日11時40分から受付を停止しており（再開時期は未定・12月23日に当サイトで公式の案内を確認）、再開後に取り直します。</p>
        </section>

        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />査定で減額される条件（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・箱（ケース）・説明書・動作に必要な付属品機器が欠品している場合は、大幅な減額対象です。</li>
            <li>・本体・付属品・パッケージの傷み・汚れ・日焼けは減額対象で、程度によっては買取不可となります。</li>
            <li>・ゲーム機本体は、内蔵電池切れがあると減額対象です。</li>
            <li>・動作不良品や、動作必需品（コントローラー・ケーブル類等）が欠品しているゲーム機は、一部商品のみ買取可能です。</li>
            <li>・古い商品の経年劣化は、減額対象とはなりません。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            Xbox Series X|S・Xbox Oneの買取は<Link href="/hardware/xbox/" style={linkStyle}>Xboxの買取</Link>、売る前のデータの消し方は<Link href="/knowledge/data-delete/" style={linkStyle}>データ削除・初期化方法</Link>で解説しています。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：<a href={SURUGAYA_RULES} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>駿河屋 減額基準リスト</a>（{PREV_DATE}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details key={i} className="faq-item">
                <summary>{faq.q}</summary>
                <div className="faq-answer">{faq.a}</div>
              </details>
            ))}
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })) }) }} />
        </section>

        <section className="mt-12">
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>関連記事</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/hardware/xbox/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Xboxの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>Series X/S・Xbox One</p>
            </Link>
            <Link href="/hardware/ps3/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS3の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>同世代の本体価格</p>
            </Link>
            <Link href="/hardware/retro/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>レトロゲームの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>旧世代の本体・ソフト</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
