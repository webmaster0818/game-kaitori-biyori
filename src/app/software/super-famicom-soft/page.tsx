import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "スーパーファミコンソフトの買取価格｜駿河屋1,571件の価格分布と外箱だけの価格【2026年12月】";
const DESCRIPTION = "スーパーファミコンソフトの買取価格を駿河屋の公式買取検索で国内版1,571件確認しました。中央値は3,200円です。有名20タイトルの価格、外箱だけの買取価格、発売年別の中央値をまとめています（2026年12月16日確認）。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["スーパーファミコン ソフト 買取", "スーファミ ソフト 買取", "スーパーファミコン ソフト 買取価格", "スーパーファミコン 箱なし 買取", "スーファミ 高く売れるソフト"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/super-famicom-soft/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const muted = { color: 'var(--color-text-light)' } as const;
const strong = { color: 'var(--color-deep-blue)' } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html';

const faqs = [
  { q: "スーパーファミコンソフトの買取価格はいくらですか？", a: "2026年12月16日に駿河屋の公式買取検索で確認した国内版1,571件のうち、価格が掲載されていた1,406件の中央値は3,200円でした。最も低い掲載価格は300円です。" },
  { q: "マリオやドラクエは高く売れますか？", a: "同日の価格は、スーパーマリオワールドが2,800円、スーパーマリオカートが1,200円、ドラゴンクエストI・IIが1,400円でした。ドラゴンクエストVは「メールにてお見積」で、価格の掲載がありませんでした。" },
  { q: "箱や説明書がないカセットだけでも売れますか？", a: "駿河屋の減額基準リストでは、箱・説明書など必須付属品の欠品は大幅な減額対象とされています。減額後の金額は公開されていないため、査定で確認してください。" },
  { q: "箱だけでも売れますか？", a: "駿河屋では「外箱のみ」の商品が1,657件登録され、745件に価格の掲載がありました。クロノトリガーの外箱は800円、スーパーメトロイドの外箱は1,500円です（2026年12月16日確認）。" },
  { q: "値上がりしていますか？", a: "当サイトが駿河屋の2015〜2016年の価格と比べたスーパーファミコン・ファミコンソフト81本では、78本が値上がりしていました。詳しくは「レトロゲームの高騰」のページをご覧ください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "スーパーファミコンソフトの買取価格｜駿河屋の価格分布と外箱だけの価格", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "スーパーファミコンソフト 買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            スーパーファミコンソフトの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の国内版1,571件を集計し、有名20タイトルと外箱のみの価格を確認【2026年12月16日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            スーパーファミコンソフトの買取価格は、2026年12月16日の駿河屋の公式買取検索で、価格が掲載されていた国内版1,406件の中央値が3,200円でした。1万円を超えるソフトは324件あります。カセットがなくても、外箱だけで価格が付くタイトルもあります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月16日（価格は同日に駿河屋・ゲオの公式買取価格検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>結論：中央値は3,200円、約2割のソフトが1万円を超えます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の分布：</span>国内版1,571件のうち、価格の掲載は1,406件（中央値3,200円・最低300円）でした。</li>
            <li>・<span className="font-bold" style={strong}>有名タイトル：</span>スーパーメトロイドは8,100円、クロノトリガーは2,600円、スーパーマリオカートは1,200円です。</li>
            <li>・<span className="font-bold" style={strong}>外箱のみ：</span>745件に価格の掲載があり、ソフトの価格の約13%（中央値）でした。</li>
            <li>・<span className="font-bold" style={strong}>最高額：</span>発売日の記載があるソフトでは「スーパー信長の野望 武将風雲録 with サウンドウェア[限定版]」の541,200円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="distribution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />スーパーファミコンソフトの買取価格の分布（駿河屋・2026年12月16日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している1,406件に占める割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"300〜500円"}</td><td className="text-sm">{"135件"}</td><td className="text-sm">{"9.6%"}</td></tr>
                <tr><td className="font-bold text-sm">{"501〜1,000円"}</td><td className="text-sm">{"129件"}</td><td className="text-sm">{"9.2%"}</td></tr>
                <tr><td className="font-bold text-sm">{"1,001〜3,000円"}</td><td className="text-sm">{"426件"}</td><td className="text-sm">{"30.3%"}</td></tr>
                <tr><td className="font-bold text-sm">{"3,001〜10,000円"}</td><td className="text-sm">{"392件"}</td><td className="text-sm">{"27.9%"}</td></tr>
                <tr><td className="font-bold text-sm">{"10,001円以上"}</td><td className="text-sm">{"324件"}</td><td className="text-sm">{"23.0%"}</td></tr>
                <tr><td className="font-bold text-sm">{"メールにてお見積（価格の掲載なし）"}</td><td className="text-sm">{"165件"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B9%E3%83%BC%E3%83%91%E3%83%BC%E3%83%95%E3%82%A1%E3%83%9F%E3%82%B3%E3%83%B3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索（ゲーム・ソフト・価格の高い順）')}（2026年12月16日に全ページを取得）。商品の種類が「スーパーファミコンソフト」の1,659件から、北米版・アジア版などの海外版88件を除いた1,571件を集計しています。成年向け商品は検索の初期設定で除かれています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>1万円を超えるソフトは約2割：</span>324件（23.0%）が10,001円以上でした。1,000円以下は264件（18.8%）です。</li>
            <li>・<span className="font-bold" style={strong}>価格の掲載は約9割：</span>国内版1,571件のうち1,406件（89.5%）に価格の掲載がありました。残りの165件は「メールにてお見積」です。</li>
          </ul>
        </section>
        <section className="mb-12" id="titles">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />有名タイトルの買取価格と「外箱のみ」の価格（駿河屋・2026年12月16日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル</th><th>発売日</th><th>ソフトの買取価格</th><th>外箱のみの買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"スーパーメトロイド"}</td><td className="text-sm">{"1994/03/19"}</td><td className="text-sm">{"8,100円"}</td><td className="text-sm">{"1,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ロックマンX"}</td><td className="text-sm">{"1993/12/29"}</td><td className="text-sm">{"8,300円"}</td><td className="text-sm">{"1,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ロックマン7 宿命の対決"}</td><td className="text-sm">{"1995/03/24"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゼルダの伝説 神々のトライフォース"}</td><td className="text-sm">{"1991/11/21"}</td><td className="text-sm">{"4,000円"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"星のカービィ3"}</td><td className="text-sm">{"1998/03/27"}</td><td className="text-sm">{"4,000円"}</td><td className="text-sm">{"登録なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパーマリオワールド"}</td><td className="text-sm">{"1990/11/21"}</td><td className="text-sm">{"2,800円"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"星のカービィ スーパーデラックス"}</td><td className="text-sm">{"1996/03/21"}</td><td className="text-sm">{"2,700円"}</td><td className="text-sm">{"400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"クロノトリガー"}</td><td className="text-sm">{"1995/03/11"}</td><td className="text-sm">{"2,600円"}</td><td className="text-sm">{"800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファイナルファンタジー IV"}</td><td className="text-sm">{"1991/07/19"}</td><td className="text-sm">{"2,300円"}</td><td className="text-sm">{"300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"スターフォックス"}</td><td className="text-sm">{"1993/02/21"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファイナルファンタジー V"}</td><td className="text-sm">{"1992/12/06"}</td><td className="text-sm">{"1,600円"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパーマリオRPG"}</td><td className="text-sm">{"1996/03/09"}</td><td className="text-sm">{"1,400円"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドラゴンクエストI・II"}</td><td className="text-sm">{"1993/12/18"}</td><td className="text-sm">{"1,400円"}</td><td className="text-sm">{"300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパーマリオカート"}</td><td className="text-sm">{"1992/08/27"}</td><td className="text-sm">{"1,200円"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパードンキーコング 2 ディクシー＆ディディ"}</td><td className="text-sm">{"1995/11/21"}</td><td className="text-sm">{"1,100円"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"聖剣伝説 2"}</td><td className="text-sm">{"1993/08/06"}</td><td className="text-sm">{"1,100円"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパードンキーコング"}</td><td className="text-sm">{"1994/11/26"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファイナルファンタジーVI"}</td><td className="text-sm">{"1994/04/02"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドラゴンクエストV 天空の花嫁"}</td><td className="text-sm">{"1992/09/27"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"MOTHER2 ギーグの逆襲"}</td><td className="text-sm">{"1994/08/27"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"700円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B9%E3%83%BC%E3%83%91%E3%83%BC%E3%83%95%E3%82%A1%E3%83%9F%E3%82%B3%E3%83%B3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索（スーパーファミコン）')}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E5%A4%96%E7%AE%B1%E3%81%AE%E3%81%BF%20%E3%82%B9%E3%83%BC%E3%83%91%E3%83%BC%E3%83%95%E3%82%A1%E3%83%9F%E3%82%B3%E3%83%B3%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '同（外箱のみ）')}（2026年12月16日確認）。「ソフトの買取価格」は、箱・説明書がそろった通常品の減額前の価格です。「登録なし」は、同じ商品名の外箱のみの商品を検索結果で確認できなかったものです。</p>
          <p className="text-sm mt-4" style={muted}>
            販売本数の多いシリーズ作品は、1,000〜4,000円台が中心でした。一方、スーパーメトロイドやロックマンXのように8,000円を超えるものもあります。クロノトリガーには、通常版のほかに「Vジャンプ版 当選通知書付」（120,000円）も登録されており、同じ題名でも版によって価格が大きく異なります。
          </p>
        </section>
        <section className="mb-12" id="box">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />箱だけでも買取価格が付いています</h2>
          <p className="text-sm mt-4" style={muted}>
            駿河屋の公式買取検索には、「外箱のみ」のスーパーファミコンソフトが1,657件登録されており、745件に価格の掲載がありました（中央値1,000円）。ソフトと外箱の両方に価格がある626本で比べると、外箱のみの価格はソフトの買取価格の約13%（中央値）です。
          </p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>高い外箱の例：</span>「マジカルポップン」は80,000円、「レンダリング・レンジャーR2」は56,000円です。</li>
            <li>・<span className="font-bold" style={strong}>箱が残っている場合：</span>カセットが見つからなくても、箱を捨てる前に「外箱のみ」の商品名で検索してください。</li>
            <li>・<span className="font-bold" style={strong}>カセットだけの場合：</span>箱・説明書の欠品は大幅な減額対象とされています。減額後の金額は公開されていないため、査定で確認する必要があります。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E5%A4%96%E7%AE%B1%E3%81%AE%E3%81%BF%20%E3%82%B9%E3%83%BC%E3%83%91%E3%83%BC%E3%83%95%E3%82%A1%E3%83%9F%E3%82%B3%E3%83%B3%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索（外箱のみ）')}（2026年12月16日に全1,707件を取得）。</p>
        </section>
        <section className="mb-12" id="year">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />発売年別の買取価格の中央値（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>発売年</th><th>件数（価格の掲載あり）</th><th>中央値</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1990〜1992年"}</td><td className="text-sm">{"203件"}</td><td className="text-sm">{"2,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1993年"}</td><td className="text-sm">{"245件"}</td><td className="text-sm">{"2,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1994年"}</td><td className="text-sm">{"330件"}</td><td className="text-sm">{"3,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1995年"}</td><td className="text-sm">{"336件"}</td><td className="text-sm">{"4,250円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1996年"}</td><td className="text-sm">{"165件"}</td><td className="text-sm">{"2,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1997〜2000年"}</td><td className="text-sm">{"58件"}</td><td className="text-sm">{"3,450円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：同上（2026年12月16日確認）。発売日の記載がある国内版を集計しています。2001年以降に発売された復刻品などは除いています。</p>
          <p className="text-sm mt-4" style={muted}>
            発売年による差はファミコンソフトほど大きくありません。スーパーファミコンソフトは、発売時期よりもタイトルごとの差を確認することが大切です。
          </p>
        </section>
        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格が高いスーパーファミコンソフト（駿河屋の上位10件）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>ソフト名（駿河屋の記載）</th><th>発売日</th><th>買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1"}</td><td className="text-sm">{"スーパー信長の野望 武将風雲録 with サウンドウェア[限定版]"}</td><td className="text-sm">{"1991/12/21"}</td><td className="text-sm">{"541,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2"}</td><td className="text-sm">{"マジカルポップン"}</td><td className="text-sm">{"1995/03/10"}</td><td className="text-sm">{"500,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"3"}</td><td className="text-sm">{"テレビアニメ スラムダンク 集英社LIMITED"}</td><td className="text-sm">{"1995/10/27"}</td><td className="text-sm">{"475,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"4"}</td><td className="text-sm">{"ポコニャン! へんぽこりんアドベンチャー"}</td><td className="text-sm">{"1994/12/22"}</td><td className="text-sm">{"290,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"5"}</td><td className="text-sm">{"レンダリング・レンジャーR2"}</td><td className="text-sm">{"1995/11/17"}</td><td className="text-sm">{"290,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"6"}</td><td className="text-sm">{"ビッグハート(SPG)"}</td><td className="text-sm">{"1995/12/01"}</td><td className="text-sm">{"237,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"7"}</td><td className="text-sm">{"マイティモーフィン パワーレンジャー"}</td><td className="text-sm">{"1995/11/24"}</td><td className="text-sm">{"178,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"8"}</td><td className="text-sm">{"マジカルドロップ2 文化放送スペシャルバージョン"}</td><td className="text-sm">{"1996/09/20"}</td><td className="text-sm">{"162,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"9"}</td><td className="text-sm">{"スパイダーマン リーサルフォーズ"}</td><td className="text-sm">{"1995/03/17"}</td><td className="text-sm">{"135,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"10"}</td><td className="text-sm">{"おとぼけ忍者コロシアム"}</td><td className="text-sm">{"1995/02/25"}</td><td className="text-sm">{"119,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B9%E3%83%BC%E3%83%91%E3%83%BC%E3%83%95%E3%82%A1%E3%83%9F%E3%82%B3%E3%83%B3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月16日確認）。発売日の記載がある国内版を対象とし、体験版・懸賞品・非売品・サンプル版と記載されたものは除いています。</p>
        </section>
        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオで売る場合</h2>
          <p className="text-sm mt-4" style={muted}>
            {ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=%E3%82%B9%E3%83%BC%E3%83%91%E3%83%BC%E3%83%95%E3%82%A1%E3%83%9F%E3%82%B3%E3%83%B3', 'ゲオ宅配買取の買取価格検索')}で2026年12月16日に「スーパーファミコン」「クロノトリガー」「スーパードンキーコング」「ロックマン7」を検索したところ、スーパーファミコンソフトの価格は表示されませんでした。表示されたのは本体（スーパーファミコンジュニア 8,000円など）や、ほかの機種のソフトです。事前に価格を調べたい場合は、駿河屋の買取検索が目安になります。
          </p>
        </section>
        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />査定で減額される条件（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・箱（ケース）・説明書など必須付属品が欠品している場合は、大幅な減額対象です。</li>
            <li>・カセットタイプのゲームは、はがき・チラシの有無は減額対象になりません（一部対象外の商品があります）。</li>
            <li>・古い商品の経年劣化は、減額対象とはなりません。</li>
            <li>・通常の使用で自然につく傷みは減額対象外です（高額商品は少しの傷みでも減額される場合があります）。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext(SURUGAYA_RULES, '駿河屋 減額基準リスト')}（2026年12月16日確認）。</p>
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
            <Link href="/software/retro-price-trend/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>レトロゲームの高騰</p>
              <p className="text-xs" style={muted}>約10年前と比べた81本の価格</p>
            </Link>
            <Link href="/software/famicom-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ファミコンソフトの買取</p>
              <p className="text-xs" style={muted}>国内版1,266件の価格分布</p>
            </Link>
            <Link href="/hardware/retro/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>レトロゲーム機の買取</p>
              <p className="text-xs" style={muted}>スーパーファミコン本体などの買取相場</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
