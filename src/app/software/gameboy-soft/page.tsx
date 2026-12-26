import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "ゲームボーイソフトの買取価格｜駿河屋1,444件の価格分布とポケモンなど20本【2026年12月】";
const DESCRIPTION = "ゲームボーイソフトの買取価格を駿河屋の公式買取検索で国内版1,444件確認しました。中央値は3,900円です。ポケモン赤・緑・青など20本の価格と、発売年別の中央値、版による価格差をまとめています（2026年12月16日確認）。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ゲームボーイ ソフト 買取", "ゲームボーイ ソフト 買取価格", "ゲームボーイカラー ソフト 買取", "ゲームボーイ ソフト 高く売れる", "ゲームボーイ ポケモン 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/gameboy-soft/' },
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
  { q: "ゲームボーイソフトの買取価格はいくらですか？", a: "2026年12月16日に駿河屋の公式買取検索で確認した国内版1,444件のうち、価格が掲載されていた1,339件の中央値は3,900円でした。最も低い掲載価格は300円です。" },
  { q: "ポケモン赤・緑はいくらで売れますか？", a: "同日の駿河屋の掲載価格は、赤が12,000円、緑が9,500円でした。箱・説明書がそろった状態の価格で、欠品があると大幅に減額されます。" },
  { q: "ポケモン金・銀は売れますか？", a: "駿河屋の買取検索には登録がありますが、12月16日時点では「メールにてお見積」と表示され、価格の掲載はありませんでした。" },
  { q: "箱や説明書がないカセットだけでも売れますか？", a: "駿河屋の減額基準リストでは、箱・説明書など必須付属品の欠品は大幅な減額対象とされています。減額後の金額は公開されていないため、査定で確認してください。" },
  { q: "ゲームボーイアドバンスのソフトも同じ価格ですか？", a: "別の商品として扱われます。このページの集計は、ゲームボーイとゲームボーイカラー用のソフトが対象で、アドバンス用のソフトは含めていません。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ゲームボーイソフトの買取価格｜駿河屋の価格分布とポケモンなど20本", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "ゲームボーイソフト 買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲームボーイソフトの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の国内版1,444件を価格帯別・発売年別に集計し、ポケモンなど20本の価格を確認【2026年12月16日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲームボーイソフト（カラー対応を含む）の買取価格は、2026年12月16日の駿河屋の公式買取検索で、価格が掲載されていた国内版1,339件の中央値が3,900円でした。ポケットモンスター赤は12,000円です。1991〜1994年に発売されたソフトは、中央値が6,200円と高めでした。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月16日（価格は同日に駿河屋・ゲオの公式買取価格検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>結論：中央値は3,900円、1991〜1994年発売のソフトが高めです</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の分布：</span>国内版1,444件のうち、価格の掲載は1,339件（中央値3,900円・最低300円）でした。</li>
            <li>・<span className="font-bold" style={strong}>ポケモン：</span>青14,000円、赤12,000円、クリスタル11,000円、緑9,500円です。金・銀は「メールにてお見積」でした。</li>
            <li>・<span className="font-bold" style={strong}>発売年：</span>1991〜1994年発売の中央値は6,200円、1998〜1999年発売は2,600円でした。</li>
            <li>・<span className="font-bold" style={strong}>版の違い：</span>ポケットモンスター青は、JANコード無し版だと8,000円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="distribution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームボーイソフトの買取価格の分布（駿河屋・2026年12月16日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している1,339件に占める割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"300〜500円"}</td><td className="text-sm">{"68件"}</td><td className="text-sm">{"5.1%"}</td></tr>
                <tr><td className="font-bold text-sm">{"501〜1,000円"}</td><td className="text-sm">{"80件"}</td><td className="text-sm">{"6.0%"}</td></tr>
                <tr><td className="font-bold text-sm">{"1,001〜3,000円"}</td><td className="text-sm">{"411件"}</td><td className="text-sm">{"30.7%"}</td></tr>
                <tr><td className="font-bold text-sm">{"3,001〜10,000円"}</td><td className="text-sm">{"480件"}</td><td className="text-sm">{"35.8%"}</td></tr>
                <tr><td className="font-bold text-sm">{"10,001円以上"}</td><td className="text-sm">{"300件"}</td><td className="text-sm">{"22.4%"}</td></tr>
                <tr><td className="font-bold text-sm">{"メールにてお見積（価格の掲載なし）"}</td><td className="text-sm">{"105件"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%83%9C%E3%83%BC%E3%82%A4&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索（ゲーム・ソフト・価格の高い順）')}（2026年12月16日に全ページを取得）。商品の種類が「GBソフト」の1,958件から、北米版・アジア版などの海外版514件を除いた1,444件を集計しています。成年向け商品は検索の初期設定で除かれています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>1万円を超えるソフトは約2割：</span>300件（22.4%）が10,001円以上でした。1,000円以下は148件（11.1%）です。</li>
            <li>・<span className="font-bold" style={strong}>価格の掲載は9割以上：</span>国内版1,444件のうち1,339件（92.7%）に価格の掲載がありました。残りの105件は「メールにてお見積」です。</li>
            <li>・<span className="font-bold" style={strong}>アドバンス用は別に集計：</span>同じ検索に表示されるゲームボーイアドバンス用ソフト（GBAソフト）は、この集計に含めていません。</li>
          </ul>
        </section>
        <section className="mb-12" id="titles">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />有名タイトルの買取価格（駿河屋・2026年12月16日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル（駿河屋の記載）</th><th>発売日</th><th>買取価格</th><th>美品の価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ロックマンワールド4"}</td><td className="text-sm">{"1993/10/29"}</td><td className="text-sm">{"18,000円"}</td><td className="text-sm">{"21,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケモンカードGB2 -GR団参上!-"}</td><td className="text-sm">{"2001/03/28"}</td><td className="text-sm">{"18,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター 青"}</td><td className="text-sm">{"1999/10/10"}</td><td className="text-sm">{"14,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター 赤"}</td><td className="text-sm">{"1996/02/27"}</td><td className="text-sm">{"12,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター クリスタルバージョン"}</td><td className="text-sm">{"2000/12/14"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"23,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"メトロイド2"}</td><td className="text-sm">{"1992/01/21"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター 緑"}</td><td className="text-sm">{"1996/02/27"}</td><td className="text-sm">{"9,500円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"Sa・Ga2 秘宝伝説"}</td><td className="text-sm">{"1990/12/14"}</td><td className="text-sm">{"7,000円"}</td><td className="text-sm">{"8,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター ピカチュウ"}</td><td className="text-sm">{"1998/09/12"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゼルダの伝説 ふしぎの木の実～大地の章～"}</td><td className="text-sm">{"2001/02/27"}</td><td className="text-sm">{"4,400円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゼルダの伝説 夢をみる島"}</td><td className="text-sm">{"1993/06/06"}</td><td className="text-sm">{"3,200円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドンキーコング"}</td><td className="text-sm">{"1994/06/14"}</td><td className="text-sm">{"2,700円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"星のカービィ"}</td><td className="text-sm">{"1992/04/27"}</td><td className="text-sm">{"2,100円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"テトリス[後期版]"}</td><td className="text-sm">{"1989/06/14"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"2,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Dr.MARIO ドクターマリオ"}</td><td className="text-sm">{"1990/07/27"}</td><td className="text-sm">{"1,200円"}</td><td className="text-sm">{"1,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドラゴンクエスト I・II"}</td><td className="text-sm">{"1999/09/23"}</td><td className="text-sm">{"1,100円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドラゴンクエストモンスターズ テリーのワンダーランド"}</td><td className="text-sm">{"1998/09/25"}</td><td className="text-sm">{"400円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパーマリオランド"}</td><td className="text-sm">{"1989/04/21"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター 金"}</td><td className="text-sm">{"1999/11/21"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター 銀"}</td><td className="text-sm">{"1999/11/21"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%83%9C%E3%83%BC%E3%82%A4&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索（ゲームボーイ）')}（2026年12月16日確認）。箱・説明書がそろった状態の減額前の価格です。「－」は美品の価格の掲載がないものです。</p>
          <p className="text-sm mt-4" style={muted}>
            ポケットモンスターの初期作品は高めで、青が14,000円、赤が12,000円、緑が9,500円でした。青には「JANコード無し版」の登録もあり、こちらは8,000円です。外箱にバーコードがあるかどうかで価格が分かれています。DSやアドバンスを含むポケモンソフトの価格は<Link href="/software/pokemon/" style={linkStyle}>ポケモンソフトの買取価格</Link>をご覧ください。
          </p>
        </section>
        <section className="mb-12" id="year">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />発売年別の買取価格の中央値（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>発売年</th><th>件数（価格の掲載あり）</th><th>中央値</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1989〜1990年"}</td><td className="text-sm">{"138件"}</td><td className="text-sm">{"3,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1991〜1992年"}</td><td className="text-sm">{"224件"}</td><td className="text-sm">{"6,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1993〜1994年"}</td><td className="text-sm">{"169件"}</td><td className="text-sm">{"6,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1995〜1997年"}</td><td className="text-sm">{"166件"}</td><td className="text-sm">{"2,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1998〜1999年"}</td><td className="text-sm">{"256件"}</td><td className="text-sm">{"2,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2000〜2003年"}</td><td className="text-sm">{"315件"}</td><td className="text-sm">{"3,500円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：同上（2026年12月16日確認）。発売日の記載がある国内版を集計しています。2004年以降に発売されたソフトは除いています。</p>
          <p className="text-sm mt-4" style={muted}>
            1991〜1994年に発売されたソフトの中央値が6,200円と最も高く、1998〜1999年の2,600円の2倍を超えていました。ポケットモンスターの発売（1996年）より前のソフトがある場合は、題名を知らないものも1本ずつ検索することをおすすめします。
          </p>
        </section>
        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格が高いゲームボーイソフト（駿河屋の上位10件）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>ソフト名（駿河屋の記載）</th><th>発売日</th><th>買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1"}</td><td className="text-sm">{"ドラえもんのスタディボーイ ～かんじのよみかきマスター～"}</td><td className="text-sm">{"2003/07/18"}</td><td className="text-sm">{"730,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2"}</td><td className="text-sm">{"フォアマンフォーリアル"}</td><td className="text-sm">{"1995/10/27"}</td><td className="text-sm">{"330,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"3"}</td><td className="text-sm">{"地球解放軍ジアース"}</td><td className="text-sm">{"1992/12/18"}</td><td className="text-sm">{"310,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"4"}</td><td className="text-sm">{"ジャッジ・ドレッド"}</td><td className="text-sm">{"1995/10/27"}</td><td className="text-sm">{"260,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"5"}</td><td className="text-sm">{"ファンタズム"}</td><td className="text-sm">{"1992/11/06"}</td><td className="text-sm">{"140,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"6"}</td><td className="text-sm">{"バニシングレーサー"}</td><td className="text-sm">{"1991/07/30"}</td><td className="text-sm">{"140,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"7"}</td><td className="text-sm">{"英単語センター1500 99年度版 [書籍流通版]"}</td><td className="text-sm">{"1998/08/01"}</td><td className="text-sm">{"140,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"8"}</td><td className="text-sm">{"バットマン リターン オブ ザ ジョーカー"}</td><td className="text-sm">{"1992/03/28"}</td><td className="text-sm">{"120,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"9"}</td><td className="text-sm">{"トリップワールド"}</td><td className="text-sm">{"1992/11/27"}</td><td className="text-sm">{"120,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"10"}</td><td className="text-sm">{"おとぎ話大戦"}</td><td className="text-sm">{"1995/08/04"}</td><td className="text-sm">{"120,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%83%9C%E3%83%BC%E3%82%A4&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月16日確認）。発売日の記載がある国内版を対象とし、体験版・懸賞品・非売品と記載されたものと、発売日がゲームボーイ本体の発売（1989年4月）より前の日付で登録されているものは除いています。</p>
        </section>
        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオで売る場合</h2>
          <p className="text-sm mt-4" style={muted}>
            {ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%83%9C%E3%83%BC%E3%82%A4', 'ゲオ宅配買取の買取価格検索')}で2026年12月16日に「ゲームボーイ」を検索すると107件が表示され、上位には本体が並びました。「ポケットモンスター 赤」「スーパーマリオランド」の検索では、ゲームボーイ用ソフトの価格は表示されませんでした。本体の価格は3社を比べた<Link href="/hardware/gameboy/" style={linkStyle}>ゲームボーイ本体の買取</Link>に掲載しています。
          </p>
        </section>
        <section className="mb-12" id="check">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に確認すること</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>箱と説明書：</span>必須付属品の欠品は大幅な減額対象です。ゲームボーイソフトの価格は箱・説明書がそろった状態のもので、カセットだけの価格は確認できませんでした。</li>
            <li>・<span className="font-bold" style={strong}>版の違い：</span>「初期版・後期版」「初回版・通常版」「JANコード無し版」は別の商品として登録され、価格も異なります。外箱の表記と型番を確認してください。</li>
            <li>・<span className="font-bold" style={strong}>状態：</span>「美品」の価格がある311件では、美品の価格は通常の約1.19倍（中央値）でした。</li>
            <li>・<span className="font-bold" style={strong}>はがき・チラシ：</span>カセットタイプのゲームは、はがき・チラシの有無は減額対象になりません（一部対象外の商品があります）。</li>
            <li>・<span className="font-bold" style={strong}>経年劣化：</span>古い商品の経年劣化は、減額対象とはなりません。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext(SURUGAYA_RULES, '駿河屋 減額基準リスト')}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%83%9C%E3%83%BC%E3%82%A4&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索（ゲームボーイ）')}（2026年12月16日確認）。</p>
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
            <Link href="/software/pokemon/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ポケモンソフトの買取</p>
              <p className="text-xs" style={muted}>歴代タイトルの買取価格</p>
            </Link>
            <Link href="/hardware/gameboy/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲームボーイ本体の買取</p>
              <p className="text-xs" style={muted}>初代からミクロまで3社で比較</p>
            </Link>
            <Link href="/software/super-famicom-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>スーパーファミコンソフトの買取</p>
              <p className="text-xs" style={muted}>価格分布と外箱だけの価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
