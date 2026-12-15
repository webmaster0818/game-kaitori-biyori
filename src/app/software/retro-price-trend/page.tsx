import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "レトロゲームの買取価格は高騰している？約10年前と比べたスーファミ・ファミコンソフト81本【2026年】";
const DESCRIPTION = "スーパーファミコン・ファミコンソフト81本の駿河屋の買取価格を、2015〜2016年の保存ページと2026年12月の掲載価格で比較しました。値上がりは78本、値下がりは3本です。上昇率の大きいソフトと、直近の動きもまとめています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["レトロゲーム 高騰", "レトロゲーム 値上がり", "レトロゲーム 買取価格 推移", "スーファミ ソフト 高騰", "ファミコン ソフト 値上がり"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/retro-price-trend/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const muted = { color: 'var(--color-text-light)' } as const;
const strong = { color: 'var(--color-deep-blue)' } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html';

const faqs = [
  { q: "レトロゲームは高騰していますか？", a: "駿河屋の買取価格では、2015〜2016年と2026年12月を比較できたスーパーファミコン・ファミコンソフト81本のうち78本が値上がりしており、上昇率の中央値は約4.8倍でした。ただし、値下がりしたソフトも3本あります。" },
  { q: "どのレトロゲームが値上がりしていますか？", a: "比較できたソフトの中で上昇率が最も高かったのは、スーパーファミコンの「ヴェルヌワールド」で、1,000円から60,000円になりました。ゼルダの伝説 神々のトライフォースは500円から4,000円です。" },
  { q: "今売るのと待つのとでは、どちらが得ですか？", a: "今後の価格は予測できません。当サイトが10月28日と12月14日に確認した5本は同額で、短期間では変わらない例もありました。現在の価格に納得できるかどうかで判断することをおすすめします。" },
  { q: "箱や説明書がないソフトも高く売れますか？", a: "駿河屋の減額基準リストでは、箱（ケース）・説明書など必須付属品の欠品は大幅な減額対象とされています。このページの価格は減額前の掲載価格です。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "レトロゲームの買取価格は高騰している？約10年前との比較", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "レトロゲームの高騰" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            レトロゲームの買取価格は高騰している？<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>スーパーファミコン・ファミコンソフト81本を、2015〜2016年と2026年12月の駿河屋の価格で比較</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            駿河屋の買取価格を約10年前の保存ページと比べたところ、確認できた81本のうち78本が値上がりしており、上昇率の中央値は約4.8倍でした。一方で、値下がりしたソフトも3本あり、すべてのレトロゲームが高騰しているわけではありません。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月16日（現在の価格は2026年12月14日、過去の価格はインターネットアーカイブの保存ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>結論：81本中78本が値上がりし、中央値は約4.8倍です</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>約10年前との比較：</span>掲載価格の中央値は、2015〜2016年の1,500円から、2026年12月は7,600円になりました。</li>
            <li>・<span className="font-bold" style={strong}>大きく上がったソフト：</span>10倍以上になったソフトが16本ありました。最大は「ヴェルヌワールド」の1,000円→60,000円です。</li>
            <li>・<span className="font-bold" style={strong}>上がっていないソフト：</span>「ライブ ア ライブ」「スーパーボンバーマン4」など3本は、約10年前より低い価格でした。</li>
            <li>・<span className="font-bold" style={strong}>直近の動き：</span>2026年10月28日と12月14日の両方で価格を確認した5本は、すべて同額でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="ratio">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />約10年前と比べた買取価格の変化（81本の集計）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>変化</th><th>本数</th><th>割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"10倍以上"}</td><td className="text-sm">{"16本"}</td><td className="text-sm">{"19.8%"}</td></tr>
                <tr><td className="font-bold text-sm">{"5倍以上10倍未満"}</td><td className="text-sm">{"22本"}</td><td className="text-sm">{"27.2%"}</td></tr>
                <tr><td className="font-bold text-sm">{"2倍以上5倍未満"}</td><td className="text-sm">{"31本"}</td><td className="text-sm">{"38.3%"}</td></tr>
                <tr><td className="font-bold text-sm">{"1倍を超え2倍未満"}</td><td className="text-sm">{"9本"}</td><td className="text-sm">{"11.1%"}</td></tr>
                <tr><td className="font-bold text-sm">{"同額または値下がり"}</td><td className="text-sm">{"3本"}</td><td className="text-sm">{"3.7%"}</td></tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>スーパーファミコン：</span>59本の中央値は、1,200円から6,800円になりました（上昇率の中央値は約4.8倍）。</li>
            <li>・<span className="font-bold" style={strong}>ファミコン：</span>22本の中央値は、3,450円から11,750円になりました（同 約5.0倍）。</li>
            <li>・<span className="font-bold" style={strong}>もとの価格による違い：</span>約10年前に1,000円未満だった28本の上昇率の中央値は約6.3倍、10,000円以上だった10本は約3.0倍でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：現在の価格は{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%95%E3%82%A1%E3%83%9F%E3%82%B3%E3%83%B3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月14日確認）、過去の価格はインターネットアーカイブに保存された駿河屋の買取価格ページ（例：{ext("https://web.archive.org/web/20150723/http://www.suruga-ya.jp:80/kaitori_detail/167001202", "ロックマンX3")}、{ext("https://web.archive.org/web/20150805/http://www.suruga-ya.jp:80/kaitori_detail/174000607", "魔界村")}、{ext("https://web.archive.org/web/20160501/http://www.suruga-ya.jp:80/kaitori_detail/167000062", "ゼルダの伝説 神々のトライフォース")}）。</p>
        </section>
        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />値上がり率が高いソフト（上位12本）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ソフト名</th><th>機種</th><th>過去の確認時期</th><th>当時の価格</th><th>2026年12月14日</th><th>倍率</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ヴェルヌワールド"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2015年12月"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"60,000円"}</td><td className="text-sm">{"60.0倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"平安風雲伝"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2015年12月"}</td><td className="text-sm">{"600円"}</td><td className="text-sm">{"24,000円"}</td><td className="text-sm">{"40.0倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニチブツコレクション2"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2015年5月"}</td><td className="text-sm">{"200円"}</td><td className="text-sm">{"7,200円"}</td><td className="text-sm">{"36.0倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"真・女神転生"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2015年10月"}</td><td className="text-sm">{"100円"}</td><td className="text-sm">{"2,800円"}</td><td className="text-sm">{"28.0倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"ミランドラ (RPG)"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2016年7月"}</td><td className="text-sm">{"600円"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"26.7倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"データック バトルラッシュ"}</td><td className="text-sm">{"ファミコン"}</td><td className="text-sm">{"2015年7月"}</td><td className="text-sm">{"51,000円"}</td><td className="text-sm">{"1,200,000円"}</td><td className="text-sm">{"23.5倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパー大航海時代"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2015年9月"}</td><td className="text-sm">{"700円"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"22.9倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"マジカルポップン"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2015年10月"}</td><td className="text-sm">{"24,000円"}</td><td className="text-sm">{"500,000円"}</td><td className="text-sm">{"20.8倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"グール・パトロール"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2015年10月"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"98,000円"}</td><td className="text-sm">{"19.6倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニチブツコレクション"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2015年11月"}</td><td className="text-sm">{"100円"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"18.0倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"DOOM(ACG)"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2015年7月"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"31,000円"}</td><td className="text-sm">{"15.5倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"スペースエース"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2016年5月"}</td><td className="text-sm">{"700円"}</td><td className="text-sm">{"8,800円"}</td><td className="text-sm">{"12.6倍"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={muted}>
            上の12本のうち7本は、当時の価格が1,000円未満でした。以前に低い価格だったソフトも、処分する前に現在の価格を確認することをおすすめします。
          </p>
        </section>
        <section className="mb-12" id="famous">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />よく知られたタイトルの変化</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ソフト名</th><th>機種</th><th>過去の確認時期</th><th>当時の価格</th><th>2026年12月14日</th><th>倍率</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"真・女神転生"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2015年10月"}</td><td className="text-sm">{"100円"}</td><td className="text-sm">{"2,800円"}</td><td className="text-sm">{"28.0倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゼルダの伝説 神々のトライフォース"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2016年5月"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"4,000円"}</td><td className="text-sm">{"8.0倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"天地創造"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2016年8月"}</td><td className="text-sm">{"900円"}</td><td className="text-sm">{"6,500円"}</td><td className="text-sm">{"7.2倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"魔界村"}</td><td className="text-sm">{"ファミコン"}</td><td className="text-sm">{"2015年8月"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"7,300円"}</td><td className="text-sm">{"4.9倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドラゴンクエストI・II"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2016年5月"}</td><td className="text-sm">{"400円"}</td><td className="text-sm">{"1,400円"}</td><td className="text-sm">{"3.5倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパー魂斗羅"}</td><td className="text-sm">{"ファミコン"}</td><td className="text-sm">{"2016年4月"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"24,000円"}</td><td className="text-sm">{"3.0倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"メタルギア"}</td><td className="text-sm">{"ファミコン"}</td><td className="text-sm">{"2015年6月"}</td><td className="text-sm">{"2,700円"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"3.0倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"スペランカー"}</td><td className="text-sm">{"ファミコン"}</td><td className="text-sm">{"2015年3月"}</td><td className="text-sm">{"2,700円"}</td><td className="text-sm">{"7,800円"}</td><td className="text-sm">{"2.9倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"ロックマンX3"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2015年7月"}</td><td className="text-sm">{"3,700円"}</td><td className="text-sm">{"9,000円"}</td><td className="text-sm">{"2.4倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"グーニーズ"}</td><td className="text-sm">{"ファミコン"}</td><td className="text-sm">{"2015年11月"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"2,700円"}</td><td className="text-sm">{"1.8倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパーマリオRPG"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2015年7月"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"1,400円"}</td><td className="text-sm">{"1.8倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"ライブ ア ライブ"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2015年7月"}</td><td className="text-sm">{"3,000円"}</td><td className="text-sm">{"2,800円"}</td><td className="text-sm">{"0.9倍"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={muted}>
            同じ有名作でも、変化の幅には差があります。なお、MOTHER2 ギーグの逆襲とスーパーマリオブラザーズ（ファミコン版）は、現在の表示が「メールにてお見積」のため比較から除いています。保存ページの価格は、それぞれ900円（2016年5月）と1,300円（2015年7月）でした。
          </p>
        </section>
        <section className="mb-12" id="down">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />値上がりしていないソフト</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ソフト名</th><th>機種</th><th>過去の確認時期</th><th>当時の価格</th><th>2026年12月14日</th><th>倍率</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"スーパーボンバーマン4"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2015年7月"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"1,300円"}</td><td className="text-sm">{"0.9倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"SDガンダム GX"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2016年1月"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"900円"}</td><td className="text-sm">{"0.9倍"}</td></tr>
                <tr><td className="font-bold text-sm">{"ライブ ア ライブ"}</td><td className="text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"2015年7月"}</td><td className="text-sm">{"3,000円"}</td><td className="text-sm">{"2,800円"}</td><td className="text-sm">{"0.9倍"}</td></tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="mb-12" id="recent">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />直近1か月半の動き</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ソフト名</th><th>2026年10月28日</th><th>2026年12月14日</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"レンダリング・レンジャーR2（スーパーファミコン）"}</td><td className="text-sm">{"290,400円"}</td><td className="text-sm">{"290,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"MOTHER（ファミコン）"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"11,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパーメトロイド（スーパーファミコン）"}</td><td className="text-sm">{"8,100円"}</td><td className="text-sm">{"8,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ロックマン7 宿命の対決（スーパーファミコン）"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"6,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゼルダの伝説 神々のトライフォース（スーパーファミコン）"}</td><td className="text-sm">{"4,000円"}</td><td className="text-sm">{"4,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={muted}>
            約10年の単位では大きく上がっていても、短い期間では動かないソフトもあります。12月14日の駿河屋の買取検索では、ファミコン47件・スーパーファミコン45件の商品に「価格上昇中」の表示がありました。お手元のソフトにこの表示があるかどうかは、買取検索で確認できます。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%95%E3%82%A1%E3%83%9F%E3%82%B3%E3%83%B3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（各日に当サイトで確認）。</p>
        </section>
        <section className="mb-12" id="method">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />比較の方法と注意点</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>対象：</span>駿河屋の買取価格ページのうち、2015〜2016年の保存ページがあり、当時と現在の両方で価格が掲載されている市販ソフト81本です。体験版・当選品・書換版などは除いています。</li>
            <li>・<span className="font-bold" style={strong}>偏り：</span>保存ページが残っているソフトだけを比べているため、レトロゲーム全体の上昇率を示すものではありません。</li>
            <li>・<span className="font-bold" style={strong}>同じ商品の比較：</span>駿河屋の管理番号が同じ商品どうしを比べています。ファミコンソフトの当時のページの多くは「箱説あり」の価格です。箱・説明書がない場合は減額対象になります。</li>
            <li>・<span className="font-bold" style={strong}>上昇の理由：</span>価格が上がった理由は、駿河屋の公式ページに記載がなく、当サイトでは確認できていません。今後も上がるかどうかも予測できません。</li>
          </ul>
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
          <h3 className="font-bold mb-4" style={strong}>関連記事</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/software/retro-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>レトロゲームソフトの買取</p>
              <p className="text-xs" style={muted}>プレミアソフトを高く売るコツ</p>
            </Link>
            <Link href="/software/famicom-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ファミコンソフトの買取価格</p>
              <p className="text-xs" style={muted}>駿河屋1,266件の価格分布</p>
            </Link>
            <Link href="/hardware/retro/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>レトロゲーム機の買取</p>
              <p className="text-xs" style={muted}>本体の買取価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
