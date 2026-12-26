import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "ニンテンドー64ソフトの買取価格｜駿河屋225件の価格分布と有名20本・64DD【2026年12月】";
const DESCRIPTION = "ニンテンドー64ソフトの買取価格を駿河屋の公式買取検索で国内版225件確認しました。中央値は3,900円です。マリオ64やゼルダなど20本の価格、拡張パック同梱版と単品の差額、64DD用ソフトの価格を掲載しています（2026年12月17日確認）。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["64 ソフト 買取", "ニンテンドー64 ソフト 買取", "ニンテンドウ64 ソフト 買取価格", "64 ソフト 高く売れる", "64DD ソフト 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/n64-soft/' },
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
  { q: "ニンテンドー64のソフトはいくらで売れますか？", a: "2026年12月17日に駿河屋の公式買取検索で確認した国内版225件のうち、価格が掲載されていた209件の中央値は3,900円でした。最も低い掲載価格は300円です。" },
  { q: "マリオ64やスマブラの買取価格はいくらですか？", a: "同日の駿河屋の掲載価格は、スーパーマリオ64が2,300円、ニンテンドウオールスター!大乱闘スマッシュブラザーズが2,700円、マリオカート64（ソフト単品）が1,300円でした。" },
  { q: "箱や説明書がないカセットだけでも売れますか？", a: "駿河屋の減額基準リストでは、箱・説明書など必須付属品の欠品は大幅な減額対象とされています。減額後の金額は公開されていないため、査定で確認してください。" },
  { q: "海外版のニンテンドー64ソフトも売れますか？", a: "駿河屋の買取検索には海外版が171件登録されています。国内版とは別の商品で価格も異なるため、箱の表記を確認して検索してください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ニンテンドー64ソフトの買取価格｜駿河屋の価格分布と有名20本・64DD", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "ニンテンドー64ソフト 買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ニンテンドー64ソフトの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の国内版225件を集計し、有名20本・同梱版と単品の差・64DD用ソフトを確認【2026年12月17日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ニンテンドー64ソフトの買取価格は、2026年12月17日の駿河屋の公式買取検索で、価格が掲載されていた国内版209件の中央値が3,900円でした。スーパーマリオ64は2,300円、ゼルダの伝説 時のオカリナは3,600円です。メモリー拡張パックなどの同梱品が残っている場合は、単品より高い価格が掲載されています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月17日（価格は同日に駿河屋の公式買取検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>結論：中央値は3,900円、同梱品が残っていると高くなります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の分布：</span>国内版225件のうち、価格の掲載は209件（中央値3,900円・最低300円）でした。</li>
            <li>・<span className="font-bold" style={strong}>同梱版の差：</span>ムジュラの仮面は拡張パック付きが13,000円、ソフトのみが6,000円でした。</li>
            <li>・<span className="font-bold" style={strong}>発売年：</span>2000〜2001年発売の中央値は6,550円で、1996〜1997年の1,600円を上回りました。</li>
            <li>・<span className="font-bold" style={strong}>64DD：</span>専用ディスクは4,200円〜280,000円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="titles">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />有名タイトル20本の買取価格（駿河屋・2026年12月17日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル（駿河屋の記載）</th><th>発売日</th><th>買取価格</th><th>美品の価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"罪と罰 地球の継承者"}</td><td className="text-sm">{"2000/11/21"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"どうぶつの森"}</td><td className="text-sm">{"2001/04/14"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゴールデンアイ007"}</td><td className="text-sm">{"1997/08/23"}</td><td className="text-sm">{"6,600円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゼルダの伝説 ムジュラの仮面"}</td><td className="text-sm">{"2000/04/27"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゼルダの伝説 時のオカリナ"}</td><td className="text-sm">{"1998/11/21"}</td><td className="text-sm">{"3,600円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"F-ZERO X"}</td><td className="text-sm">{"1998/07/14"}</td><td className="text-sm">{"3,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドウオールスター!大乱闘スマッシュブラザーズ"}</td><td className="text-sm">{"1999/01/21"}</td><td className="text-sm">{"2,700円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケモンスナップ"}</td><td className="text-sm">{"1999/03/21"}</td><td className="text-sm">{"2,500円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパーマリオ64"}</td><td className="text-sm">{"1996/06/23"}</td><td className="text-sm">{"2,300円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"バンジョーとカズーイの大冒険2"}</td><td className="text-sm">{"2000/11/27"}</td><td className="text-sm">{"2,300円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"バンジョーとカズーイの大冒険"}</td><td className="text-sm">{"1998/12/06"}</td><td className="text-sm">{"2,200円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケモンスタジアム金銀(赤緑青ピカ金銀クリ対応)"}</td><td className="text-sm">{"2000/12/14"}</td><td className="text-sm">{"2,200円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ピカチュウげんきでちゅう"}</td><td className="text-sm">{"1998/12/12"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"不思議のダンジョン 風来のシレン2～鬼襲来!シレン城!～"}</td><td className="text-sm">{"2000/09/27"}</td><td className="text-sm">{"1,600円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"カスタムロボ"}</td><td className="text-sm">{"1999/12/08"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"マリオストーリー"}</td><td className="text-sm">{"2000/08/11"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"マリオカート64(ソフト単品)"}</td><td className="text-sm">{"1996/12/14"}</td><td className="text-sm">{"1,300円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"星のカービィ64"}</td><td className="text-sm">{"2000/03/24"}</td><td className="text-sm">{"1,100円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"マリオパーティ"}</td><td className="text-sm">{"1998/12/18"}</td><td className="text-sm">{"900円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ヨッシーストーリー"}</td><td className="text-sm">{"1997/12/21"}</td><td className="text-sm">{"900円"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%8B%E3%83%B3%E3%83%86%E3%83%B3%E3%83%89%E3%82%A664&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。箱・説明書などの付属品がそろった状態の減額前の価格です。「－」は美品の価格の掲載がないものです。</p>
          <p className="text-sm mt-4" style={muted}>
            マリオやカービィの定番作品は900〜2,300円、ゴールデンアイ007は6,600円、罪と罰とどうぶつの森は11,000円でした。
          </p>
        </section>
        <section className="mb-12" id="set">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />同梱版とソフト単品の価格の差</h2>
          <p className="text-sm mt-4" style={muted}>
            ニンテンドウ64では、拡張パックやコントローラーを同梱した版と、ソフト単品の版で買取価格が分かれています。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル</th><th>同梱品</th><th>同梱版</th><th>ソフト単品</th><th>差額</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ゼルダの伝説 ムジュラの仮面"}</td><td className="text-sm">{"メモリー拡張パック"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"7,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドンキーコング64"}</td><td className="text-sm">{"メモリー拡張パック"}</td><td className="text-sm">{"5,500円"}</td><td className="text-sm">{"1,300円"}</td><td className="text-sm">{"4,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"スターフォックス64"}</td><td className="text-sm">{"振動パック"}</td><td className="text-sm">{"4,800円"}</td><td className="text-sm">{"1,600円"}</td><td className="text-sm">{"3,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケモンスタジアム"}</td><td className="text-sm">{"64GBパック"}</td><td className="text-sm">{"3,900円"}</td><td className="text-sm">{"1,200円"}</td><td className="text-sm">{"2,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"マリオカート64"}</td><td className="text-sm">{"コントローラー"}</td><td className="text-sm">{"3,500円"}</td><td className="text-sm">{"1,300円"}</td><td className="text-sm">{"2,200円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%8B%E3%83%B3%E3%83%86%E3%83%B3%E3%83%89%E3%82%A664&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            ムジュラの仮面は、拡張パック付きとソフトだけの登録で7,000円の差がありました。メモリー拡張パックは本体に取り付けて使うため、本体に差したままになっていないかを確認してください。
          </p>
        </section>
        <section className="mb-12" id="64dd">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />64DD用ソフトの買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ソフト名（駿河屋の記載）</th><th>発売日</th><th>買取価格</th><th>美品の価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"64DD 日本プロゴルフツアー64"}</td><td className="text-sm">{"2000/05/01"}</td><td className="text-sm">{"280,000円"}</td><td className="text-sm">{"336,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"64DD 巨人のドシン解放戦線 チビッコチッコ大集合"}</td><td className="text-sm">{"2000/05/17"}</td><td className="text-sm">{"112,000円"}</td><td className="text-sm">{"132,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"64DD マリオアーティスト タレントスタジオ (キャプチャーカセット・マイク同梱)"}</td><td className="text-sm">{"2000/03/01"}</td><td className="text-sm">{"23,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"64DD マリオアーティスト ペイントスタジオ (マウス同梱)"}</td><td className="text-sm">{"1999/12/01"}</td><td className="text-sm">{"23,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"64DD F-ZERO X エクスパンションキット"}</td><td className="text-sm">{"2000/04/01"}</td><td className="text-sm">{"18,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"巨人のドシン1(64DD)"}</td><td className="text-sm">{"1999/12/01"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"15,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"64DD マリオアーティスト ポリゴンスタジオ"}</td><td className="text-sm">{"2000/08/01"}</td><td className="text-sm">{"9,700円"}</td><td className="text-sm">{"11,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"64DD シムシティ64"}</td><td className="text-sm">{"2000/03/01"}</td><td className="text-sm">{"7,700円"}</td><td className="text-sm">{"9,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"64DD マリオアーティスト ペイントスタジオ(ソフト単品)"}</td><td className="text-sm">{"1999/12/01"}</td><td className="text-sm">{"7,300円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"64DD マリオアーティスト コミュニケーションキット"}</td><td className="text-sm">{"2000/06/29"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"5,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"64DD マリオアーティスト タレントスタジオ(ソフト単品)"}</td><td className="text-sm">{"2000/03/01"}</td><td className="text-sm">{"4,200円"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%8B%E3%83%B3%E3%83%86%E3%83%B3%E3%83%89%E3%82%A664&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。価格の掲載がある国内版の64DD用ソフトをすべて掲載しています。</p>
          <p className="text-sm mt-4" style={muted}>
            周辺機器「64DD」専用のディスクは11件に価格の掲載があり、最も低いものでも4,200円でした。64DD本体の価格は<Link href="/hardware/n64/" style={linkStyle}>ニンテンドー64の買取価格</Link>に掲載しています。
          </p>
        </section>
        <section className="mb-12" id="distribution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ニンテンドウ64ソフトの買取価格の分布（駿河屋・2026年12月17日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している209件に占める割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"300〜500円"}</td><td className="text-sm">{"15件"}</td><td className="text-sm">{"7.2%"}</td></tr>
                <tr><td className="font-bold text-sm">{"501〜1,000円"}</td><td className="text-sm">{"18件"}</td><td className="text-sm">{"8.6%"}</td></tr>
                <tr><td className="font-bold text-sm">{"1,001〜3,000円"}</td><td className="text-sm">{"60件"}</td><td className="text-sm">{"28.7%"}</td></tr>
                <tr><td className="font-bold text-sm">{"3,001〜10,000円"}</td><td className="text-sm">{"72件"}</td><td className="text-sm">{"34.4%"}</td></tr>
                <tr><td className="font-bold text-sm">{"10,001円以上"}</td><td className="text-sm">{"44件"}</td><td className="text-sm">{"21.1%"}</td></tr>
                <tr><td className="font-bold text-sm">{"メールにてお見積（価格の掲載なし）"}</td><td className="text-sm">{"16件"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%8B%E3%83%B3%E3%83%86%E3%83%B3%E3%83%89%E3%82%A664&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日に全ページを取得）。商品の種類がニンテンドウ64用ソフト（64DD用を含む）の420件から、北米版などの海外版171件と、サンプル版・操作一覧表のみなどの登録24件を除いた225件を集計しています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>1万円を超えるソフトは約2割：</span>44件（21.1%）が10,001円以上でした。1,000円以下は33件（15.8%）です。</li>
            <li>・<span className="font-bold" style={strong}>美品の上乗せ：</span>美品の価格がある46件では、美品の価格は通常の約1.19倍（中央値）でした。紙箱のソフトは、箱の状態が価格に反映されやすいと考えられます。</li>
          </ul>
        </section>
        <section className="mb-12" id="year">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />発売年別の買取価格の中央値（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>発売年</th><th>件数（価格の掲載あり）</th><th>中央値</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1996〜1997年"}</td><td className="text-sm">{"45件"}</td><td className="text-sm">{"1,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1998年"}</td><td className="text-sm">{"57件"}</td><td className="text-sm">{"4,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1999年"}</td><td className="text-sm">{"59件"}</td><td className="text-sm">{"4,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2000〜2001年"}</td><td className="text-sm">{"46件"}</td><td className="text-sm">{"6,550円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：同上（2026年12月17日確認）。発売日の記載があるソフトを集計しています。</p>
          <p className="text-sm mt-4" style={muted}>
            発売年が新しいほど中央値が高く、1996〜1997年の1,600円に対し、2000〜2001年は6,550円でした。
          </p>
        </section>
        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格が高いニンテンドウ64ソフト（駿河屋の上位10件）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>ソフト名（駿河屋の記載）</th><th>発売日</th><th>買取価格</th><th>美品の価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1"}</td><td className="text-sm">{"マリオのふぉとぴー(通常版)"}</td><td className="text-sm">{"1998/12/04"}</td><td className="text-sm">{"78,000円"}</td><td className="text-sm">{"92,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2"}</td><td className="text-sm">{"マリオのふぉとぴー (スマートメディアキット同梱)"}</td><td className="text-sm">{"1998/12/04"}</td><td className="text-sm">{"64,000円"}</td><td className="text-sm">{"76,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"3"}</td><td className="text-sm">{"忍たま乱太郎64ゲームギャラリー"}</td><td className="text-sm">{"2000/04/14"}</td><td className="text-sm">{"60,000円"}</td><td className="text-sm">{"72,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"4"}</td><td className="text-sm">{"ラストレジオン UX"}</td><td className="text-sm">{"1999/05/28"}</td><td className="text-sm">{"50,000円"}</td><td className="text-sm">{"59,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"5"}</td><td className="text-sm">{"井出洋介の麻雀塾"}</td><td className="text-sm">{"2000/04/21"}</td><td className="text-sm">{"44,000円"}</td><td className="text-sm">{"52,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"6"}</td><td className="text-sm">{"ゲッターラブ!!"}</td><td className="text-sm">{"1998/12/04"}</td><td className="text-sm">{"32,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"7"}</td><td className="text-sm">{"爆裂無敵バンガイオー"}</td><td className="text-sm">{"1999/09/03"}</td><td className="text-sm">{"27,000円"}</td><td className="text-sm">{"31,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"8"}</td><td className="text-sm">{"バイオハザード2"}</td><td className="text-sm">{"2000/01/28"}</td><td className="text-sm">{"26,000円"}</td><td className="text-sm">{"31,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"9"}</td><td className="text-sm">{"ズール 魔獣使い伝説"}</td><td className="text-sm">{"1999/06/11"}</td><td className="text-sm">{"26,000円"}</td><td className="text-sm">{"31,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"10"}</td><td className="text-sm">{"エクストリームG2"}</td><td className="text-sm">{"1999/09/10"}</td><td className="text-sm">{"24,000円"}</td><td className="text-sm">{"28,300円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%8B%E3%83%B3%E3%83%86%E3%83%B3%E3%83%89%E3%82%A664&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。発売日の記載がある国内版を対象とし、64DD用とサンプル版は除いています。</p>
        </section>
        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオで売る場合</h2>
          <p className="text-sm mt-4" style={muted}>
            {ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=%E3%83%8B%E3%83%B3%E3%83%86%E3%83%B3%E3%83%89%E3%82%A664', 'ゲオ宅配買取の買取価格検索')}で2026年12月17日に「ニンテンドウ64」と代表的なソフト10語を検索したところ、本体の価格（3,500円から）は表示されましたが、ニンテンドウ64用ソフトの価格は見つかりませんでした。
          </p>
        </section>
        <section className="mb-12" id="check">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に確認すること</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>箱・説明書：</span>箱・説明書などの必須付属品がない場合は、大幅な減額対象です。このページの価格はそろった状態のもので、カセットだけの価格は確認できませんでした。</li>
            <li>・<span className="font-bold" style={strong}>操作一覧表：</span>駿河屋には「操作一覧表のみ」という登録があります。箱の中に残っているかを確認してください。</li>
            <li>・<span className="font-bold" style={strong}>はがき・チラシ：</span>カセットタイプのゲームでは、有無は減額対象になりません（一部対象外の商品があります）。</li>
            <li>・<span className="font-bold" style={strong}>経年劣化：</span>古い商品の経年劣化は、減額対象とはなりません。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext(SURUGAYA_RULES, '駿河屋 減額基準リスト')}（2026年12月17日確認）。</p>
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
            <Link href="/hardware/n64/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ニンテンドー64本体の買取</p>
              <p className="text-xs" style={muted}>カラー別・64DDの買取価格</p>
            </Link>
            <Link href="/software/super-famicom-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>スーパーファミコンソフトの買取</p>
              <p className="text-xs" style={muted}>価格分布と外箱だけの価格</p>
            </Link>
            <Link href="/software/gamecube-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲームキューブソフトの買取</p>
              <p className="text-xs" style={muted}>有名20本と付属品の有無の差</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
