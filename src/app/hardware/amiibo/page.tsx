import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

// 2026-12-11 新設（競合参考ページ拡張・KW「amiibo 買取」）。ゲオ宅配買取「買取価格検索」word=amiibo（全168件・価格が高い順・9ページ全件）と、駿河屋 公式買取検索（12体を個別に検索）を 2026-12-11 2時台に実測。
const TITLE = 'amiiboの買取価格｜ゲオ163体の58%は100円以下、最高4,500円（駿河屋と12体比較）【2026年12月11日実測】';
const DESCRIPTION =
  'amiiboの買取価格を、ゲオの宅配買取（163体の全件）と駿河屋の公式買取検索で2026年12月11日に確認しました。ゲオは94体（58%）が100円以下で、最高はカービィのエアライダーシリーズの4,500円です。12体の価格を2社で比べています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['amiibo 買取', 'amiibo 買取価格', 'amiibo 売る', 'amiibo 買取 ゲオ', 'amiibo 買取 駿河屋'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/amiibo/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const SURVEY_DATE = '2026年12月11日';
const GEO_URL = 'https://buy.geo-online.co.jp/search/result/?word=amiibo&sort=3';
const SURUGAYA_SEARCH = 'https://www.suruga-ya.jp/kaitori/search_buy?category=&search_word=';
const NINTENDO_AMIIBO = 'https://www.nintendo.com/jp/hardware/amiibo/';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// ゲオ「amiibo」の検索結果168件のうち、商品名が「amiibo」で始まるフィギュア163体の価格帯（当サイト集計）
const bands = [
  { band: '50〜100円', count: 94, share: '58%' },
  { band: '200〜500円', count: 58, share: '36%' },
  { band: '600〜1,000円', count: 5, share: '3%' },
  { band: '1,300〜4,500円', count: 6, share: '4%' },
];

// シリーズ別（体数の多い順・上位6）
const series = [
  { name: '大乱闘スマッシュブラザーズシリーズ', count: 57, low: 39, max: '500円' },
  { name: 'ゼルダの伝説シリーズ', count: 25, low: 19, max: '1,300円' },
  { name: 'スプラトゥーンシリーズ', count: 25, low: 12, max: '800円' },
  { name: 'スーパーマリオシリーズ', count: 17, low: 9, max: '800円' },
  { name: 'カービィのエアライダーシリーズ', count: 7, low: 0, max: '4,500円' },
  { name: 'メトロイドシリーズ', count: 6, low: 4, max: '200円' },
];

// ゲオの価格上位と代表的なフィギュアを、駿河屋の公式買取検索で1体ずつ検索して比較
const compare = [
  { name: 'ソードカービィ＆ドラグーン（カービィのエアライダー）', geo: '4,500円', suruga: '3,000円', q: 'amiibo ソードカービィ' },
  { name: 'ノワールデデデ＆ハイドラ（カービィのエアライダー）', geo: '4,500円', suruga: '3,000円', q: 'amiibo ノワールデデデ' },
  { name: 'デデデ大王＆タンクスター（カービィのエアライダー）', geo: '2,500円', suruga: '2,900円', q: 'amiibo デデデ大王&タンクスター' },
  { name: 'コックカワサキ＆ホップスター（カービィのエアライダー）', geo: '2,000円', suruga: '2,500円', q: 'amiibo コックカワサキ' },
  { name: 'メタナイト＆デビルスター（カービィのエアライダー）', geo: '1,500円', suruga: '1,900円', q: 'amiibo メタナイト&デビルスター' },
  { name: 'ミネルゴーレム【ティアーズ オブ ザ キングダム】', geo: '1,300円', suruga: '2,300円', q: 'amiibo ミネルゴーレム' },
  { name: 'あみぐるみヨッシー ビッグ（ヨッシー ウールワールド）', geo: '1,000円', suruga: '13,000円', q: 'amiibo あみぐるみヨッシー ビッグ' },
  { name: 'カービィ＆ワープスター（カービィのエアライダー）', geo: '800円', suruga: '1,400円', q: 'amiibo カービィ&ワープスター' },
  { name: 'ガール【ネオンピンク】（スプラトゥーン）', geo: '800円', suruga: '1,600円', q: 'amiibo ガール【ネオンピンク】' },
  { name: 'マリオ＆チコ（スーパーマリオ）', geo: '800円', suruga: '1,600円', q: 'amiibo マリオ&チコ' },
  { name: 'マリオ（大乱闘スマッシュブラザーズ）', geo: '50円', suruga: 'メールにてお見積', q: 'amiibo マリオ(大乱闘' },
  { name: 'ピカチュウ（大乱闘スマッシュブラザーズ）', geo: '50円', suruga: 'メールにてお見積', q: 'amiibo ピカチュウ(大乱闘' },
];

const faqs = [
  { q: 'amiiboの買取価格はいくらですか？', a: '2026年12月11日にゲオの宅配買取「買取価格検索」で確認したamiiboのフィギュア163体の最高価格は50〜4,500円でした。94体（58%）が100円以下で、1,000円を超えたのは6体です。最も高いのは、カービィのエアライダーシリーズの「ソードカービィ＆ドラグーン」と「ノワールデデデ＆ハイドラ」の4,500円でした。' },
  { q: 'ゲオと駿河屋では、どちらが高いですか？', a: '同日に12体を比べたところ、価格が出ていた10体のうち駿河屋が高かったのは8体、ゲオが高かったのは2体（ソードカービィ＆ドラグーン、ノワールデデデ＆ハイドラ）でした。差が最も大きかったのは「あみぐるみヨッシー ビッグ」で、ゲオ1,000円、駿河屋13,000円です。フィギュアごとに高い店が変わるため、売る前に両方を確認してください。' },
  { q: 'スマブラのamiiboは売れますか？', a: 'ゲオの検索結果では、大乱闘スマッシュブラザーズシリーズのamiiboが57体と最も多く、そのうち39体が100円以下、最高は500円でした。マリオ・ピカチュウは50円です。駿河屋では同じ2体が「メールにてお見積」で、金額は掲載されていませんでした（2026年12月11日確認）。' },
  { q: 'amiiboのデータは消してから売るべきですか？', a: '任天堂のamiibo公式ページでは、amiiboをゲーム機にタッチすると、たとえば『大乱闘スマッシュブラザーズ SPECIAL』でフィギュアプレイヤーとして性格や性能が変化し「世界に1体だけのamiibo」に成長すると紹介されています。amiiboにゲームのデータが残るため、手放す前に、お使いのゲーム機の設定やゲームの案内に沿ってデータを消しておくことをおすすめします。' },
  { q: 'amiiboはどのゲーム機で使えますか？', a: '任天堂のamiibo公式ページでは、対応ハードとしてNintendo Switch 2、Nintendo Switchファミリー、ニンテンドー3DS、Wii Uが挙げられています（2026年12月11日確認）。' },
];

export default function AmiiboPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'amiiboの買取価格｜ゲオ163体の58%は100円以下、最高4,500円（駿河屋と12体比較）', datePublished: '2026-12-11', dateModified: '2026-12-11', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: 'amiibo 買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ハード別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            amiiboの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>ゲオ163体の全件と駿河屋を比較【{SURVEY_DATE}実測】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            amiiboの買取価格は、{SURVEY_DATE}のゲオの宅配買取で、フィギュア163体のうち94体（58%）が100円以下でした。1,000円を超えたのは6体で、最高はカービィのエアライダーシリーズの4,500円です。駿河屋では、同じフィギュアでも価格が大きく異なるものがあります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{SURVEY_DATE}（価格は同日にゲオの宅配買取「買取価格検索」と駿河屋の公式買取検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：多くは100円以下、カービィのエアライダーなど一部だけが高額です</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオ（163体）：</span>50〜4,500円。100円以下が94体（58%）、1,000円超は6体。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>高額なもの：</span>カービィのエアライダーシリーズ（7体すべて500円以上、最高4,500円）、ミネルゴーレム（1,300円）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>2社の比較（12体）：</span>価格が出ていた10体のうち8体は駿河屋が高く、あみぐるみヨッシー ビッグは駿河屋13,000円・ゲオ1,000円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>掲載価格は状態による減額前の金額で、査定額を保証するものではありません。売却の直前に各社の公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="bands">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオの買取価格の分布（163体・{SURVEY_DATE}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>最高価格</th><th>体数</th><th>割合</th></tr></thead>
              <tbody>
                {bands.map((r) => (
                  <tr key={r.band}>
                    <td className="font-bold text-sm">{r.band}</td>
                    <td className="text-sm">{r.count}体</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{r.share}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto mt-6">
            <table className="comparison-table">
              <thead><tr><th>シリーズ（体数の多い順）</th><th>体数</th><th>うち100円以下</th><th>最高価格</th></tr></thead>
              <tbody>
                {series.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="text-sm">{r.count}体</td>
                    <td className="text-sm">{r.low}体</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{r.max}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(GEO_URL, 'ゲオ 宅配買取「買取価格検索」')}（「amiibo」の検索結果168件の全件・{SURVEY_DATE}確認）。このうち商品名が「amiibo」で始まるフィギュア163体を当サイトが集計しました（amiibo同梱のゲーム機本体・ソフト5件は除外）。シリーズ名はゲオの商品名の表記です。割合は四捨五入のため合計が100%になりません。表示はゲオの「最高価格」で、状態により下がります。</p>
        </section>

        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオと駿河屋の比較（12体・{SURVEY_DATE}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>amiibo</th><th>ゲオ（宅配）</th><th>駿河屋</th></tr></thead>
              <tbody>
                {compare.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="text-sm">{r.geo}</td>
                    <td className="text-sm">{ext(`${SURUGAYA_SEARCH}${encodeURIComponent(r.q)}`, r.suruga)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ゲオは上と同じ検索結果、駿河屋は公式買取検索で1体ずつ検索した結果（いずれも{SURVEY_DATE}確認）。ゲオの価格上位10体と、スマブラシリーズの代表2体を選びました。駿河屋の「メールにてお見積」は金額の掲載がないことを示します。</p>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>比較から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>駿河屋が高いものが多い：</span>価格が出ていた10体のうち8体で駿河屋が上回りました（差は400〜12,000円）。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオが高いものもある：</span>ソードカービィ＆ドラグーンとノワールデデデ＆ハイドラは、ゲオ4,500円・駿河屋3,000円でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>まとめて売る前に1体ずつ確認：</span>同じシリーズでも価格の差が大きいため、高い可能性があるものは個別に検索してから売り先を分けるのが確実です。</li>
            </ul>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>差額は当サイトが上の掲載価格から計算したものです。</p>
          </div>
        </section>

        <section className="mb-12" id="before">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に知っておきたいこと</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・amiiboの対応ハードは、Nintendo Switch 2、Nintendo Switchファミリー、ニンテンドー3DS、Wii Uです。</li>
            <li>・ゲームによってはamiiboにデータが書き込まれます。任天堂は、『大乱闘スマッシュブラザーズ SPECIAL』ではフィギュアプレイヤーが戦いを重ねて性格や性能が変化し、世界に1体だけのamiiboに成長すると紹介しています。手放す前に、お使いのゲーム機・ゲームの案内に沿ってデータを消しておくと安心です。</li>
            <li>・amiibo同梱のソフト・本体は、ゲオでは別の商品として扱われています（例：Newニンテンドー2DS LL とびだせ どうぶつの森 amiibo+パックが20,000円）。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(NINTENDO_AMIIBO, '任天堂 amiibo 公式ページ')}（{SURVEY_DATE}確認）、ゲオ 宅配買取「買取価格検索」（同日）。</p>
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
            <Link href="/knowledge/controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>コントローラーの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>Joy-Con・DualSenseなど</p>
            </Link>
            <Link href="/knowledge/bulk/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>まとめ売り</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>大量に売るときのコツ</p>
            </Link>
            <Link href="/software/smash-bros/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>スマブラSPの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>ソフトの価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
