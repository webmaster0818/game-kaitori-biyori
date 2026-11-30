import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox'

export const metadata: Metadata = {
  title: 'ゲームの売り時はいつ？Switchはいま売るべき？データで見る最適タイミング',
  description:
    '当サイトが2026年6〜10月に各社公式の買取ページで測った価格から、ゲームの売り時を解説します。Switch本体は店によって7〜10月の下がり方が違い、ソフトは発売からの年数より作品ごとの差が大きい結果でした。',
  keywords: ['ゲーム 売り時', 'いつ売るのがベスト', 'ゲーム 売るタイミング', 'ゲーム機 売り時'],
  openGraph: {
    images: ['/og.png'],
    title: 'ゲームの売り時はいつ？Switchはいま売るべき？データで見る最適タイミング',
    description: '当サイトが各社公式の買取ページで測った価格から、ゲームの売り時を解説します。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

// 当サイト実測（data/price-history.csv）。7/9 と 10/15 の両方を測れた行だけ
const hardware = [
  { model: 'Nintendo Switch（旧型・ネオン 現行パッケージ）', geo: '20,000 → 17,000円（−15.0%）', surugaya: '18,000 → 12,000円（−33.3%）', other: 'レトログ 4,500 → 5,000円（+11.1%）' },
  { model: 'Switch 有機ELモデル', geo: '25,000 → 25,000円（0%）', surugaya: '22,000 → 16,000円（−27.3%）', other: 'レトログ 6,900 → 6,900円（0%）' },
  { model: 'Nintendo Switch Lite', geo: '15,000 → 15,000円（0%）', surugaya: '15,000 → 10,000円（−33.3%）', other: 'レトログ 3,200 → 3,200円（0%）' },
  { model: 'Nintendo Switch 2 本体', geo: '40,000 → 35,000円（−12.5%）', surugaya: '41,000 → 38,000円（−7.3%）', other: 'ブックオフ 40,000 → 35,000円（−12.5%）' },
  { model: 'PS5 Slim 通常版（CFI-2000）', geo: '60,000 → 60,000円（0%）', surugaya: '55,000 → 60,000円（+9.1%）', other: '—' },
  { model: 'PS5 Slim デジタル・エディション（CFI-2000B）', geo: '53,000 → 53,000円（0%）', surugaya: '50,000 → 53,000円（+6.0%）', other: '—' },
];

// 発売日は任天堂・ポケモン公式の商品ページ（2026年11月30日確認）。価格は当サイト実測
const softByAge = [
  { title: 'マリオカート8 デラックス', release: '2017年4月28日', prices: 'ブックオフ 1,500円／駿河屋 2,500円', change: 'ブックオフ・駿河屋とも据え置き' },
  { title: 'ファイアーエムブレム 風花雪月', release: '2019年7月26日', prices: 'ゲオ 4,500円／駿河屋 4,200円／ブックオフ 3,500円', change: 'ゲオ据え置き・駿河屋 −6.7%' },
  { title: 'あつまれ どうぶつの森', release: '2020年3月20日', prices: '駿河屋 2,200円／ブックオフ 1,200円', change: 'ブックオフ −57.1%・駿河屋 −15.4%' },
  { title: 'スプラトゥーン3', release: '2022年9月9日', prices: 'ゲオ 3,000円／駿河屋 3,000円／ブックオフ 2,500円', change: '3社とも −9〜−14%' },
  { title: 'ポケットモンスター スカーレット', release: '2022年11月18日', prices: '駿河屋 2,000円／ブックオフ 1,700円', change: '駿河屋据え置き・ブックオフ −5.6%' },
  { title: 'ポケットモンスター バイオレット', release: '2022年11月18日', prices: '駿河屋 1,800円／ブックオフ 1,200円', change: '駿河屋 −10.0%・ブックオフ −20.0%' },
];

const faqs = [
  { q: 'ゲームを売る最適なタイミングはいつですか？', a: '当サイトが2026年6月20日〜10月15日に測った範囲では、待って上がった件数より下がった件数のほうが多い結果でした。遊ばなくなったものは、時期を待つより早めに複数社の価格を比べて売るほうが、下落を避けやすいと考えます。11〜12月と1〜5月は測っていないため、年末に上がるかどうかは確認できていません。' },
  { q: '新型ゲーム機が出たら旧型はすぐ売るべきですか？', a: 'Switch 2 の発売後、2026年7〜10月の実測では、旧型Switchの買取価格は店によって動きが違いました。駿河屋は旧型・有機EL・Lite とも27〜33%下がった一方、ゲオは有機EL・Lite が据え置きでした。発売直前・直後の値動きは測っていないため、「発表から何週間で何%下がる」といった目安は出していません。' },
  { q: '新作ソフトはいつ売るのが最も適していますか？', a: '発売直後からの値動きは当サイトでは測っていません。測った範囲では、発売からの年数と買取価格はそろっておらず、2019年発売の風花雪月（ゲオ 4,500円）が2022年発売のスプラトゥーン3（3,000円）より高い結果でした。年数ではなく作品ごとに、各社の買取価格を確かめてください。' },
  { q: 'Switch はいま売るべきですか？', a: '2026年10月15日の実測では、旧型Switch（ネオン 現行パッケージ）はゲオ 17,000円・駿河屋 12,000円で、7月9日からそれぞれ15%・33%下がっていました。遊んでいない場合は、下がる前に売ることを検討してよい状況です。売る場合は店によって差が大きいため、ゲオ・駿河屋・ブックオフの価格を比べてから決めることをおすすめします。' },
  { q: 'ゲームの価値は時間が経つと必ず下がりますか？', a: '必ずではありません。当サイトの実測でも、PS5 Slim は駿河屋で7月9日→10月15日に6〜9%上がっていました。ただし、測った41件のうち下がったものが25件と多く、上がったのは7件でした。' },
];

export default function TimingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "ゲームの売り時ガイド｜当サイトの実測で見る売るタイミング", "datePublished": "2026-03-15", "dateModified": "2026-11-30", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: '売り時ガイド' }]} />

      {/* Hero */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>お役立ち情報</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲームの売り時ガイド
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲーム機・ソフトを売るのに適した時期を、当サイトが2026年6〜10月にブックオフ・ゲオ・駿河屋・レトログの公式買取ページで測った価格から解説します。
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
          <h2 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：時期よりも「店」と「作品」で差が出る結果でした</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・当サイトは2026年6月20日〜10月15日に、ブックオフ・ゲオ・駿河屋・レトログの公式買取ページで、Switch・PS5 の本体と人気ソフトの買取価格を11回測りました。</li>
            <li>・Switch 本体は、7月9日→10月15日に駿河屋で27〜33%下がった一方、ゲオの有機EL・Lite は据え置きでした。<strong>同じ時期でも、どの店に売るかで下がり方が違います。</strong></li>
            <li>・ソフトは、発売からの年数と買取価格がそろっていませんでした。2019年発売の風花雪月が、2022年発売のスプラトゥーン3より高い価格でした。</li>
            <li>・発売直後の値動きと、11〜12月・1〜5月は測っていません。月ごとの値動きは<Link href="/knowledge/seasonal/" style={{ color: 'var(--color-electric-green)', fontWeight: 700 }}>季節別の売り時</Link>にまとめています。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>測定方法：各社の公式買取ページで同じ商品名・型番を検索し、表示された買取価格（ブックオフ＝宅配買取の参考価格、ゲオ＝状態最良時の価格、駿河屋＝通常買取価格、レトログ＝掲載価格）を記録しています。変化率は当サイトが計算しました。対象は一部の本体と人気ソフトで、ゲーム全体の傾向を表すものではありません。</p>
        </section>

        {/* Hardware */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />本体の買取価格：2026年7月9日→10月15日（当サイト実測）</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>Switch 2 の発売後の期間です。両日とも測れた店だけを載せています。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>機種</th>
                  <th>ゲオ</th>
                  <th>駿河屋</th>
                  <th>その他</th>
                </tr>
              </thead>
              <tbody>
                {hardware.map((row) => (
                  <tr key={row.model}>
                    <td className="font-bold">{row.model}</td>
                    <td className="text-sm">{row.geo}</td>
                    <td className="text-sm">{row.surugaya}</td>
                    <td className="text-sm">{row.other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：当サイト定期実測（2026年7月9日・10月15日、各社公式買取ページ）。レトログは掲載価格の基準が他社と異なるため、金額の比較ではなく値動きの参考としてご覧ください。</p>
        </section>

        {/* Software by age */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ソフトの発売日と買取価格（2026年10月15日の実測）</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>「古いソフトほど安い」とは限りません。発売日の古い順に並べると、価格の高い順とは一致しませんでした。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>タイトル</th>
                  <th>発売日（公式）</th>
                  <th>10月15日の買取価格</th>
                  <th>6月20日からの変化</th>
                </tr>
              </thead>
              <tbody>
                {softByAge.map((row) => (
                  <tr key={row.title}>
                    <td className="font-bold">{row.title}</td>
                    <td className="text-sm">{row.release}</td>
                    <td className="text-sm">{row.prices}</td>
                    <td className="text-sm">{row.change}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：発売日は任天堂公式の商品ページ（あつまれ どうぶつの森・スプラトゥーン3・マリオカート8 デラックス・ファイアーエムブレム 風花雪月）とポケモン公式（スカーレット・バイオレット）、2026年11月30日確認。価格は当サイト定期実測（2026年6月20日・10月15日）。ゲオは、あつまれ どうぶつの森・マリオカート8 デラックス・ポケモン スカーレット／バイオレットの10月15日の価格を記録していないため、載せていません。</p>
        </section>

        {/* Switch direct answer */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Switchはいま売るべき？【2026年10月15日の実測から】</h2>
          <div className="glass-card p-6" style={{ borderLeft: '4px solid var(--color-electric-green)' }}>
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--color-text-light)' }}>
              <strong>遊んでいない旧型Switchは、売ることを検討してよい状況と当サイトでは考えています。</strong>ただし、これは測った範囲からの見立てで、今後の価格を保証するものではありません。
            </p>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>① 旧型は7〜10月に下がっています：</span>旧型Switch（ネオン 現行パッケージ）はゲオ 20,000→17,000円、駿河屋 18,000→12,000円でした。</li>
              <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>② 店による差が広がっています：</span>10月15日の有機ELモデルはゲオ 25,000円・駿河屋 16,000円で、9,000円の差がありました（7月9日は3,000円差）。売る前に複数社を比べる価値が大きくなっています。</li>
              <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>③ Switch 2 本体も下がっています：</span>ゲオ・ブックオフで 40,000→35,000円でした。新型が出たら旧型だけが下がる、という単純な動きではありません。</li>
            </ul>
            <p className="text-sm leading-relaxed mt-3" style={{ color: 'var(--color-text-light)' }}>
              ダウンロード版のソフトはニンテンドーアカウントに紐づくため、本体を売っても Switch 2 で再ダウンロードできます。売却前は、本体の初期化とSDカードの取り外しを行ってください（<Link href="/knowledge/preparation/" style={{ color: 'var(--color-electric-green)', fontWeight: 700 }}>売る前の準備</Link>）。最新の本体価格は<Link href="/price-index/" style={{ color: 'var(--color-electric-green)', fontWeight: 700 }}>価格インデックス</Link>で更新しています。
            </p>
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
            当サイトの実測では、同じ日でも店によって買取価格に差がありました。売る前に複数社の価格を比べることをおすすめします。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/" className="btn-primary py-3 px-8">
              おすすめランキングを見る
            </Link>
          </div>
        </section>

        {/* Internal Links */}
        <section className="mt-12">
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>お役立ち情報</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/knowledge/price-guide/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>買取相場ガイド</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>ハード・ソフト別の相場一覧</p>
            </Link>
            <Link href="/knowledge/preparation/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>売る前の準備</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>初期化・データ消去の手順</p>
            </Link>
            <Link href="/knowledge/bulk/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>まとめ売り</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>まとめ売りのメリットとコツ</p>
            </Link>
          </div>
        </section>
        <AuthorBox />
      </div>
    </>
  );
}
