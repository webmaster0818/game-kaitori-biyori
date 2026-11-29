import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox'

export const metadata: Metadata = {
  title: 'ゲーム買取の最適な時期カレンダー｜月別おすすめ売り時',
  description:
    'ゲーム買取の売り時を月別のカレンダーで解説します。当サイトが2026年6〜10月に4社の買取価格を測った結果（7月→10月で41件中25件が下落）をもとに、季節ごとの値動きをまとめています。',
  keywords: ['ゲーム買取 時期 いつがいい', 'ゲーム 売り時 カレンダー', 'ゲーム 買取 月別', 'ゲーム 売る時期'],
  openGraph: {
    images: ['/og.png'],
    title: 'ゲーム買取の最適な時期カレンダー｜月別おすすめ売り時',
    description: 'ゲーム買取の月別の売り時カレンダーで、売却に適したタイミングを解説します。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const intervals = [{"a": "06/20", "b": "07/02", "n": 25, "up": 3, "down": 9, "same": 13, "med": 0.0, "mean": -4.1}, {"a": "07/02", "b": "08/02", "n": 24, "up": 5, "down": 7, "same": 12, "med": 0.0, "mean": -0.7}, {"a": "08/02", "b": "08/29", "n": 41, "up": 6, "down": 12, "same": 23, "med": 0.0, "mean": -1.7}, {"a": "08/29", "b": "09/16", "n": 41, "up": 2, "down": 16, "same": 23, "med": 0.0, "mean": -3.9}, {"a": "09/16", "b": "10/15", "n": 40, "up": 9, "down": 16, "same": 15, "med": 0.0, "mean": -2.5}];
const julToOct = [{"t": "あつまれ どうぶつの森", "p": "Switch", "s": "ブックオフ", "a": 2800, "b": 1200, "pct": -57}, {"t": "スーパーマリオ 3Dコレクション", "p": "Switch", "s": "ブックオフ", "a": 3800, "b": 2500, "pct": -34}, {"t": "Nintendo Switch（旧型・ネオン 現行パッケージ）", "p": "本体", "s": "駿河屋", "a": 18000, "b": 12000, "pct": -33}, {"t": "Nintendo Switch Lite", "p": "本体", "s": "駿河屋", "a": 15000, "b": 10000, "pct": -33}, {"t": "ゼルダの伝説 ティアーズ オブ ザ キングダム（通常版）", "p": "Switch", "s": "ブックオフ", "a": 2800, "b": 2000, "pct": -29}, {"t": "Switch 有機ELモデル（ホワイト/ネオン）", "p": "本体", "s": "駿河屋", "a": 22000, "b": 16000, "pct": -27}, {"t": "ゼルダの伝説 ティアーズ オブ ザ キングダム（通常版）", "p": "Switch", "s": "駿河屋", "a": 3400, "b": 2500, "pct": -26}, {"t": "スプラトゥーン3", "p": "Switch", "s": "ゲオ", "a": 4000, "b": 3000, "pct": -25}, {"t": "マリオカート8 デラックス", "p": "Switch", "s": "ブックオフ", "a": 2000, "b": 1500, "pct": -25}, {"t": "スプラトゥーン3", "p": "Switch", "s": "ブックオフ", "a": 3300, "b": 2500, "pct": -24}, {"t": "大乱闘スマッシュブラザーズ SPECIAL", "p": "Switch", "s": "駿河屋", "a": 3500, "b": 2700, "pct": -23}, {"t": "スーパーマリオパーティ ジャンボリー", "p": "Switch", "s": "ゲオ", "a": 3800, "b": 3000, "pct": -21}, {"t": "ポケットモンスター バイオレット", "p": "Switch", "s": "ブックオフ", "a": 1500, "b": 1200, "pct": -20}, {"t": "スーパーマリオパーティ ジャンボリー", "p": "Switch", "s": "ブックオフ", "a": 3300, "b": 2700, "pct": -18}, {"t": "ゼルダの伝説 ティアーズ オブ ザ キングダム（通常版）", "p": "Switch", "s": "ゲオ", "a": 3000, "b": 2500, "pct": -17}, {"t": "ポケットモンスター スカーレット", "p": "Switch", "s": "ブックオフ", "a": 2000, "b": 1700, "pct": -15}, {"t": "Nintendo Switch（旧型・ネオン 現行パッケージ）", "p": "本体", "s": "ゲオ", "a": 20000, "b": 17000, "pct": -15}, {"t": "スプラトゥーン3", "p": "Switch", "s": "駿河屋", "a": 3500, "b": 3000, "pct": -14}, {"t": "Nintendo Switch 2 本体", "p": "本体", "s": "ブックオフ", "a": 40000, "b": 35000, "pct": -12}, {"t": "Nintendo Switch 2 本体", "p": "本体", "s": "ゲオ", "a": 40000, "b": 35000, "pct": -12}, {"t": "大乱闘スマッシュブラザーズ SPECIAL", "p": "Switch", "s": "ブックオフ", "a": 3500, "b": 3200, "pct": -9}, {"t": "あつまれ どうぶつの森", "p": "Switch", "s": "駿河屋", "a": 2400, "b": 2200, "pct": -8}, {"t": "ファイアーエムブレム 風花雪月", "p": "Switch", "s": "駿河屋", "a": 4500, "b": 4200, "pct": -7}, {"t": "スーパーマリオパーティ ジャンボリー", "p": "Switch", "s": "駿河屋", "a": 2700, "b": 2500, "pct": -7}, {"t": "Nintendo Switch 2 本体", "p": "本体", "s": "駿河屋", "a": 41000, "b": 38000, "pct": -7}, {"t": "ファイアーエムブレム 風花雪月", "p": "Switch", "s": "ゲオ", "a": 4500, "b": 4500, "pct": 0}, {"t": "大乱闘スマッシュブラザーズ SPECIAL", "p": "Switch", "s": "ゲオ", "a": 3800, "b": 3800, "pct": 0}, {"t": "Switch 有機ELモデル（ホワイト/ネオン）", "p": "本体", "s": "ゲオ", "a": 25000, "b": 25000, "pct": 0}, {"t": "Switch 有機ELモデル（ホワイト/ネオン）", "p": "本体", "s": "レトログ", "a": 6900, "b": 6900, "pct": 0}, {"t": "Nintendo Switch Lite", "p": "本体", "s": "ゲオ", "a": 15000, "b": 15000, "pct": 0}, {"t": "Nintendo Switch Lite", "p": "本体", "s": "レトログ", "a": 3200, "b": 3200, "pct": 0}, {"t": "PS5 Slim 通常版（CFI-2000）", "p": "本体", "s": "ゲオ", "a": 60000, "b": 60000, "pct": 0}, {"t": "PS5 Slim デジタル・エディション（CFI-2000B）", "p": "本体", "s": "ゲオ", "a": 53000, "b": 53000, "pct": 0}, {"t": "PS5 旧型 通常版（CFI-1000〜1200）", "p": "本体", "s": "駿河屋", "a": 48000, "b": 48000, "pct": 0}, {"t": "PS5 Slim デジタル・エディション（CFI-2000B）", "p": "本体", "s": "駿河屋", "a": 50000, "b": 53000, "pct": 6}, {"t": "PS5 旧型 通常版（CFI-1000〜1200）", "p": "本体", "s": "レトログ", "a": 36000, "b": 38400, "pct": 7}, {"t": "PS5 Slim 通常版（CFI-2000）", "p": "本体", "s": "駿河屋", "a": 55000, "b": 60000, "pct": 9}, {"t": "ポケットモンスター スカーレット", "p": "Switch", "s": "駿河屋", "a": 1800, "b": 2000, "pct": 11}, {"t": "Nintendo Switch（旧型・ネオン 現行パッケージ）", "p": "本体", "s": "レトログ", "a": 4500, "b": 5000, "pct": 11}, {"t": "マリオカート8 デラックス", "p": "Switch", "s": "駿河屋", "a": 2100, "b": 2500, "pct": 19}, {"t": "ポケットモンスター バイオレット", "p": "Switch", "s": "駿河屋", "a": 1400, "b": 1800, "pct": 29}];

const monthlyCalendar = [
  { month: '1月', event: '冬休み明け・お年玉', measured: '未測定' },
  { month: '2月', event: '学年末', measured: '未測定' },
  { month: '3月', event: '春休み・引越し', measured: '未測定' },
  { month: '4月', event: '新学期', measured: '未測定' },
  { month: '5月', event: '大型連休', measured: '未測定' },
  { month: '6月', event: '夏休み前', measured: '6/20→7/2：25件中 下落9・据え置き13・上昇3' },
  { month: '7月', event: '夏休み開始・賞与', measured: '7/2→8/2：24件中 下落7・据え置き12・上昇5' },
  { month: '8月', event: '夏休み・お盆', measured: '8/2→8/29：41件中 下落12・据え置き23・上昇6' },
  { month: '9月', event: '夏休み明け', measured: '8/29→9/16：41件中 下落16・据え置き23・上昇2' },
  { month: '10月', event: '年末商戦の前', measured: '9/16→10/15：40件中 下落16・据え置き15・上昇9' },
  { month: '11月', event: '年末商戦', measured: '未測定' },
  { month: '12月', event: '冬休み・クリスマス', measured: '未測定' },
];

const faqs = [
  { q: 'ゲームを売るのに最も適した時期はいつですか？', a: '当サイトが2026年6月20日〜10月15日にブックオフ・ゲオ・駿河屋・レトログの買取価格を測った範囲では、夏休み（7〜8月）を含めて、上がった件数より下がった件数が多い結果でした。7月9日と10月15日を比べると41件中25件が下がり、中央値は−8.6%です。この期間に限っていえば、時期を待つより早めに売るほうが有利になりやすい結果です（目安）。11〜12月と1〜5月は測っていません。' },
  { q: '夏休みや年末は買取価格が上がりますか？', a: '夏休み（7/2→8/2）は24件中、上昇5・据え置き12・下落7で、全体として上がった傾向は見られませんでした。年末（11〜12月）は当サイトでまだ測っていないため、上がるかどうかは確認できていません。各社のキャンペーン（買取額アップ）は時期ごとに実施されるため、売る前に各社の公式ページでご確認ください。' },
  { q: '新作ゲームは発売後何日以内に売るべきですか？', a: '当サイトでは、新作の発売直後からの買取価格の推移を測っていないため、「何日で何%下がる」といった数字は載せていません。上の実測では、発売から時間がたったタイトル（あつまれ どうぶつの森・スプラトゥーン3など）でも3か月で1〜5割下がった例があり、遊び終えたら早めに売るほうが下落の影響を受けにくいといえます（目安）。' },
  { q: '本体とソフトで値動きに違いはありますか？', a: '7月9日→10月15日では、Switch 旧型・Lite・有機ELの駿河屋の価格が27〜33%下がった一方、PS5 本体はゲオで据え置き、駿河屋で6〜9%上がっていました。同じ本体でも店によって動きが異なるため、複数社の価格を比べてから売ることをおすすめします。' },
];

export default function SeasonalPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "ゲーム買取の最適な時期カレンダー｜月別おすすめ売り時", "datePublished": "2026-03-15", "dateModified": "2026-11-29", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: '買取時期カレンダー' }]} />

      {/* Hero */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>お役立ち情報</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲーム買取の最適な時期カレンダー
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲームを売るのに適した時期を、月別のカレンダーと、当サイトが2026年6〜10月にブックオフ・ゲオ・駿河屋・レトログで測った買取価格の値動きから解説します。
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="btn-primary py-2.5 px-6">
              おすすめ買取サービスを見る
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* 結論 */}
        <section className="mb-12 glass-card p-6">
          <h2 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：当サイトの実測では、季節を待っても上がりにくい結果でした</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・2026年6月20日〜10月15日に、ブックオフ・ゲオ・駿河屋・レトログの買取価格を11回測りました（1回あたり25〜43件）。</li>
            <li>・どの期間も「据え置き」が最も多く、上がった件数より下がった件数が多い結果でした。夏休み（7/2→8/2）も同様です。</li>
            <li>・7月9日と10月15日を比べると、41件中25件が下落、7件が上昇、9件が据え置きで、中央値は<strong>−8.6%</strong>でした（当サイト計算）。</li>
            <li>・11〜12月と1〜5月は測っていません。年末に上がるかどうかは、測定後にこのページでお知らせします。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>測定方法：各社の公式買取ページで同じ商品名・型番を検索し、表示された買取価格（ブックオフ＝宅配買取の参考価格、ゲオ＝状態最良時の価格、駿河屋＝通常買取価格、レトログ＝掲載価格）を記録しています。対象は Switch・PS5 の本体と人気ソフトで、ゲーム全体の傾向を表すものではありません。</p>
        </section>

        {/* 月別カレンダー */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />月別 売り時カレンダー（当サイトの実測つき）</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>各月の主な出来事と、当サイトが測った期間の値動き（同じ商品・同じ店の価格を前後で比べた件数）です。測っていない月は「未測定」としています。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>月</th>
                  <th>主な出来事</th>
                  <th>当サイトの実測（2026年）</th>
                </tr>
              </thead>
              <tbody>
                {monthlyCalendar.map((row) => (
                  <tr key={row.month}>
                    <td className="font-bold">{row.month}</td>
                    <td className="text-sm">{row.event}</td>
                    <td className="text-sm">{row.measured}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 期間別 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />期間別の値動き（2026年6月〜10月の実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>期間</th>
                  <th>比べた件数</th>
                  <th>上昇</th>
                  <th>据え置き</th>
                  <th>下落</th>
                  <th>変化率の平均</th>
                </tr>
              </thead>
              <tbody>
                {intervals.map((r) => (
                  <tr key={r.a}>
                    <td className="font-bold">{r.a}→{r.b}</td>
                    <td className="text-sm">{r.n}件</td>
                    <td className="text-sm">{r.up}</td>
                    <td className="text-sm">{r.same}</td>
                    <td className="text-sm">{r.down}</td>
                    <td className="text-sm">{r.mean}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：当サイト定期実測（data/price-history.csv・2026年6月20日〜10月15日）。変化率は商品・店ごとの増減率の単純平均で、当サイトが計算しました。</p>
        </section>

        {/* 7/9→10/15 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />7月9日→10月15日の商品別の変化（41件）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>商品</th>
                  <th>店</th>
                  <th>7/9</th>
                  <th>10/15</th>
                  <th>変化</th>
                </tr>
              </thead>
              <tbody>
                {julToOct.map((r) => (
                  <tr key={r.t + r.s}>
                    <td className="text-sm">{r.t}（{r.p}）</td>
                    <td className="text-sm">{r.s}</td>
                    <td className="text-sm">{r.a.toLocaleString()}円</td>
                    <td className="text-sm">{r.b.toLocaleString()}円</td>
                    <td className="text-sm font-bold" style={{ color: r.pct < 0 ? '#EF4444' : r.pct > 0 ? 'var(--color-electric-green)' : 'var(--color-text-light)' }}>{r.pct > 0 ? '+' : ''}{r.pct}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>レトログの価格は他社と基準が異なるため、店をまたいだ金額の比較には使えません。最新の価格は各社の公式ページでご確認ください。</p>
        </section>

        {/* 実測で見えた動き */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />実測で見えた動き</h2>
          <div className="space-y-4">
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>ポケモン旧作（スカーレット・バイオレット）は7月に下落</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>6月25日→7月2日に、スカーレットは駿河屋で2,000円→1,800円、バイオレットはブックオフで1,500円→1,200円・駿河屋で2,000円→1,400円に下がりました。その後、10月15日には駿河屋でスカーレット2,000円・バイオレット1,800円まで戻っており、下がったまま推移するとは限りません。</p>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>Switch の旧型本体は7月→10月に下落</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>駿河屋では旧型 18,000円→12,000円、Lite 15,000円→10,000円、有機EL 22,000円→16,000円でした。Switch 2 本体もブックオフ・ゲオで 40,000円→35,000円です。本体の最新の価格は<Link href="/price-index/" style={{ color: 'var(--color-electric-green)', fontWeight: 700 }}>価格インデックス</Link>でも確認できます。</p>
            </div>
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
            <span style={{ color: 'var(--color-electric-green)' }}>現在</span>の買取価格の確認
          </h2>
          <p className="text-sm mb-6" style={{ color: '#94A3B8' }}>
            当サイトの実測では、時期を待つ間に価格が下がった例が多く見られました。各社の買取価格を比べてからお売りください。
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
            <Link href="/knowledge/timing/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>売り時ガイド（総合）</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>タイミング全般の解説</p>
            </Link>
            <Link href="/knowledge/price-guide/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>買取相場ガイド</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>ハード・ソフト別の相場一覧</p>
            </Link>
            <Link href="/method/high-price/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>高価買取のポイント</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>高く売るためのガイド</p>
            </Link>
          </div>
        </section>

        <p className="text-xs mt-8 text-center" style={{ color: 'var(--color-text-light)' }}>最終更新: 2026年11月29日</p>
        <AuthorBox />
      </div>
    </>
  );
}
