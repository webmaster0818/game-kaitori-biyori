import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "PS1ソフトの買取価格｜駿河屋4,502件の価格分布と廉価版・元の版の比較【2026年12月】";
const DESCRIPTION = "PS1（初代プレイステーション）ソフトの買取価格を駿河屋の公式買取検索で4,502件確認しました。中央値は1,300円です。有名20本と高額10本の価格、廉価版と元の版91組の比較を掲載しています（2026年12月17日確認）。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps1 ソフト 買取", "PS1 ソフト 買取価格", "プレステ1 ソフト 買取", "初代プレイステーション ソフト 買取", "PS1 プレミアソフト"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/ps1-soft/' },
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
  { q: "PS1のソフトはいくらで売れますか？", a: "2026年12月17日に駿河屋の公式買取検索で確認した国内版4,502件（2002年以前の発売）のうち、価格が掲載されていた2,577件の中央値は1,300円でした。最も低い掲載価格は300円です。" },
  { q: "高く売れるPS1ソフトは何ですか？", a: "同日の最高は「GERMS 狙われた街」の192,000円、続いて「LSD[初回版]」の106,000円、「ハームフルパーク」の80,000円でした。" },
  { q: "廉価版（ベスト版）は安くなりますか？", a: "一律ではありません。廉価版と元の版の両方に価格が掲載されていた91組では、廉価版のほうが高いものが42組、元の版のほうが高いものが41組でした。" },
  { q: "ファイナルファンタジーVIIはいくらで売れますか？", a: "12月17日時点で、駿河屋の買取検索では「メールにてお見積」と表示され、価格の掲載がありませんでした。インターナショナル版は1,100円です。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS1ソフトの買取価格｜駿河屋の価格分布と廉価版・元の版の比較", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "PS1ソフト 買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS1（初代プレイステーション）ソフトの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の国内版4,502件を集計し、有名20本と廉価版・元の版の差を確認【2026年12月17日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS1ソフトの買取価格は、2026年12月17日の駿河屋の公式買取検索で、価格が掲載されていた国内版2,577件（2002年以前の発売）の中央値が1,300円でした。最も高いのは「GERMS 狙われた街」の192,000円です。同じ題名でも、廉価版や再発版のほうが高いソフトがあります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月17日（価格は同日に駿河屋の公式買取検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>結論：中央値は1,300円、廉価版のほうが高いソフトもあります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の分布：</span>国内版4,502件のうち、価格の掲載は2,577件（中央値1,300円・最低300円）でした。</li>
            <li>・<span className="font-bold" style={strong}>1万円を超えるソフト：</span>59件（2.3%）です。</li>
            <li>・<span className="font-bold" style={strong}>廉価版との比較：</span>両方に価格がある91組のうち、42組で廉価版のほうが高い結果でした。</li>
            <li>・<span className="font-bold" style={strong}>代表作：</span>メタルギアソリッドは1,200円、クロノトリガーは1,500円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="titles">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />有名タイトル20本の買取価格（駿河屋・2026年12月17日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル（駿河屋の記載）</th><th>発売日</th><th>買取価格</th><th>美品の価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"SILENT HILL(サイレントヒル)"}</td><td className="text-sm">{"1999/03/04"}</td><td className="text-sm">{"4,300円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドラゴンクエストモンスターズ1・2 ～星降りの勇者と牧場の仲間たち～"}</td><td className="text-sm">{"2002/05/30"}</td><td className="text-sm">{"2,800円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"アインハンダー"}</td><td className="text-sm">{"1997/11/20"}</td><td className="text-sm">{"2,700円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ロックマンX3"}</td><td className="text-sm">{"1996/04/26"}</td><td className="text-sm">{"2,500円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ロックマン"}</td><td className="text-sm">{"1999/08/05"}</td><td className="text-sm">{"2,200円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ペルソナ2罪"}</td><td className="text-sm">{"1999/06/24"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ぼくのなつやすみ"}</td><td className="text-sm">{"2000/06/22"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"トルネコの大冒険2 ～不思議のダンジョン～"}</td><td className="text-sm">{"1999/09/15"}</td><td className="text-sm">{"1,700円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"クロノトリガー"}</td><td className="text-sm">{"1999/11/02"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"メタルギアソリッド[通常版]"}</td><td className="text-sm">{"1998/09/03"}</td><td className="text-sm">{"1,200円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゼノギアス"}</td><td className="text-sm">{"1998/02/11"}</td><td className="text-sm">{"1,200円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"風のクロノア ～door to phantomile～"}</td><td className="text-sm">{"1997/12/11"}</td><td className="text-sm">{"1,200円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファイナルファンタジー VII インターナショナル"}</td><td className="text-sm">{"1997/10/02"}</td><td className="text-sm">{"1,100円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"バイオハザード"}</td><td className="text-sm">{"1996/03/22"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"パラサイト・イヴ"}</td><td className="text-sm">{"1998/03/29"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポポロクロイス物語"}</td><td className="text-sm">{"1996/07/12"}</td><td className="text-sm">{"400円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファイナルファンタジーVII"}</td><td className="text-sm">{"1997/01/31"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドラゴンクエストVII エデンの戦士たち"}</td><td className="text-sm">{"2000/08/26"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"クロノ・クロス"}</td><td className="text-sm">{"1999/11/18"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"グランツーリスモ2"}</td><td className="text-sm">{"1999/12/11"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%97%E3%83%AC%E3%82%A4%E3%82%B9%E3%83%86%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。ケース・説明書などの付属品がそろった状態の減額前の価格です。「－」は美品の価格の掲載がないものです。</p>
          <p className="text-sm mt-4" style={muted}>
            ファイナルファンタジーVIIやグランツーリスモ2など、シリーズの代表作の一部は「メールにてお見積」と表示され、価格の掲載がありませんでした。これらは査定を申し込まないと金額が分かりません。
          </p>
        </section>
        <section className="mb-12" id="reissue">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />再発版・廉価版と元の版の価格の差</h2>
          <p className="text-sm mt-4" style={muted}>
            プレイステーションでは、「PlayStation the Best」「PS one Books」などの廉価版が多く発売されました。題名が一致し、廉価版と元の版の両方に価格が掲載されていた組み合わせは91組あり、廉価版のほうが高いものが42組、同額が8組、元の版のほうが高いものが41組でした。廉価版だから安いとは限りません。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル</th><th>再発版の名称</th><th>元の版</th><th>再発版</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"パラサイト・イヴ2"}</td><td className="text-sm">{"スクウェアミレニアムコレクション"}</td><td className="text-sm">{"1,600円"}</td><td className="text-sm">{"26,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゼノギアス"}</td><td className="text-sm">{"スクウェアミレニアムコレクション（ウォン・フェイフォンver.）"}</td><td className="text-sm">{"1,200円"}</td><td className="text-sm">{"11,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"キュイーン"}</td><td className="text-sm">{"BEST版"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"30,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"クーロンズ・ゲート"}</td><td className="text-sm">{"アートディンク ベスト"}</td><td className="text-sm">{"1,100円"}</td><td className="text-sm">{"3,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"メタルギアソリッド"}</td><td className="text-sm">{"コナミ ザ ベスト"}</td><td className="text-sm">{"1,200円"}</td><td className="text-sm">{"2,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ロックマンダッシュ"}</td><td className="text-sm">{"The Best"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"2,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"サイレントヒル"}</td><td className="text-sm">{"コナミ・ザ・ベスト"}</td><td className="text-sm">{"4,300円"}</td><td className="text-sm">{"4,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"クロノトリガー"}</td><td className="text-sm">{"PS one Books"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"1,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ぼくのなつやすみ"}</td><td className="text-sm">{"PS The Best"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"1,200円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%97%E3%83%AC%E3%82%A4%E3%82%B9%E3%83%86%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。集計は題名の末尾にある版の表記を除いて照合したもので、表記が異なる登録は含まれません。</p>
          <p className="text-sm mt-4" style={muted}>
            差が大きかったのはスクウェアミレニアムコレクションです。「パラサイト・イヴ2」は元の版が1,600円、ミレニアムコレクション版が26,000円でした。売る前に、ケースの背や帯の表記で版を確認してください。
          </p>
        </section>
        <section className="mb-12" id="distribution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS1ソフトの買取価格の分布（駿河屋・2026年12月17日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している2,577件に占める割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"300〜500円"}</td><td className="text-sm">{"468件"}</td><td className="text-sm">{"18.2%"}</td></tr>
                <tr><td className="font-bold text-sm">{"501〜1,000円"}</td><td className="text-sm">{"595件"}</td><td className="text-sm">{"23.1%"}</td></tr>
                <tr><td className="font-bold text-sm">{"1,001〜3,000円"}</td><td className="text-sm">{"1,053件"}</td><td className="text-sm">{"40.9%"}</td></tr>
                <tr><td className="font-bold text-sm">{"3,001〜10,000円"}</td><td className="text-sm">{"402件"}</td><td className="text-sm">{"15.6%"}</td></tr>
                <tr><td className="font-bold text-sm">{"10,001円以上"}</td><td className="text-sm">{"59件"}</td><td className="text-sm">{"2.3%"}</td></tr>
                <tr><td className="font-bold text-sm">{"メールにてお見積（価格の掲載なし）"}</td><td className="text-sm">{"1,925件"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%97%E3%83%AC%E3%82%A4%E3%82%B9%E3%83%86%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日に全ページを取得）。発売年を2002年以前に絞り込み、商品の種類が「PSソフト」の4,598件から、海外版65件と、体験版・説明書のみなどの登録31件を除いた4,502件を集計しています。2003年以降に発売されたソフトと、発売年の登録がないものは含みません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>3,000円以下が8割台：</span>価格を掲載している2,577件のうち2,116件（82.1%）が3,000円以下でした。</li>
            <li>・<span className="font-bold" style={strong}>価格の掲載がないソフト：</span>国内版4,502件のうち1,925件（42.8%）は「メールにてお見積」です。</li>
            <li>・<span className="font-bold" style={strong}>未開封の上乗せ：</span>未開封の価格がある319件では、通常の約1.11倍（中央値）でした。</li>
          </ul>
        </section>
        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格が高いPS1ソフト（駿河屋の上位10件）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>ソフト名（駿河屋の記載）</th><th>発売日</th><th>買取価格</th><th>美品の価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1"}</td><td className="text-sm">{"GERMS 狙われた街"}</td><td className="text-sm">{"1999/07/22"}</td><td className="text-sm">{"192,000円"}</td><td className="text-sm">{"211,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2"}</td><td className="text-sm">{"LSD[初回版]"}</td><td className="text-sm">{"1998/10/22"}</td><td className="text-sm">{"106,000円"}</td><td className="text-sm">{"149,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"3"}</td><td className="text-sm">{"ハームフルパーク"}</td><td className="text-sm">{"1997/02/14"}</td><td className="text-sm">{"80,000円"}</td><td className="text-sm">{"96,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"4"}</td><td className="text-sm">{"LSD [通常版]"}</td><td className="text-sm">{"1998/10/22"}</td><td className="text-sm">{"78,000円"}</td><td className="text-sm">{"85,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"5"}</td><td className="text-sm">{"ロックマンX4 SPECIAL LIMITED PACK[限定版]"}</td><td className="text-sm">{"1997/08/01"}</td><td className="text-sm">{"55,000円"}</td><td className="text-sm">{"64,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"6"}</td><td className="text-sm">{"メタルギアソリッドプレミアムパッケージ(メタルギアソリッド債発行記念)"}</td><td className="text-sm">{"1998/09/03"}</td><td className="text-sm">{"53,000円"}</td><td className="text-sm">{"61,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"7"}</td><td className="text-sm">{"serial experiments lain"}</td><td className="text-sm">{"1998/11/26"}</td><td className="text-sm">{"52,000円"}</td><td className="text-sm">{"80,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"8"}</td><td className="text-sm">{"ちっぽけラルフの大冒険"}</td><td className="text-sm">{"1999/06/03"}</td><td className="text-sm">{"39,000円"}</td><td className="text-sm">{"42,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"9"}</td><td className="text-sm">{"キュイーンBEST版"}</td><td className="text-sm">{"2000/02/24"}</td><td className="text-sm">{"30,000円"}</td><td className="text-sm">{"31,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"10"}</td><td className="text-sm">{"快速天使"}</td><td className="text-sm">{"1998/08/13"}</td><td className="text-sm">{"29,000円"}</td><td className="text-sm">{"31,900円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%97%E3%83%AC%E3%82%A4%E3%82%B9%E3%83%86%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。2002年以前に発売された国内版を対象とし、体験版・非売品は除いています。</p>
        </section>
        <section className="mb-12" id="year">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />発売年別の買取価格の中央値（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>発売年</th><th>件数（価格の掲載あり）</th><th>中央値</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1994〜1995年"}</td><td className="text-sm">{"59件"}</td><td className="text-sm">{"1,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1996年"}</td><td className="text-sm">{"248件"}</td><td className="text-sm">{"1,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1997年"}</td><td className="text-sm">{"306件"}</td><td className="text-sm">{"1,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1998年"}</td><td className="text-sm">{"395件"}</td><td className="text-sm">{"1,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1999年"}</td><td className="text-sm">{"490件"}</td><td className="text-sm">{"1,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2000年"}</td><td className="text-sm">{"469件"}</td><td className="text-sm">{"1,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2001年"}</td><td className="text-sm">{"321件"}</td><td className="text-sm">{"1,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2002年"}</td><td className="text-sm">{"289件"}</td><td className="text-sm">{"1,600円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：同上（2026年12月17日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            どの年も中央値は1,100〜1,600円の範囲で、発売年による差は小さい結果でした。発売年よりも、タイトルと版の違いが価格に影響していると考えられます。
          </p>
        </section>
        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオで売る場合</h2>
          <p className="text-sm mt-4" style={muted}>
            {ext('https://buy.geo-online.co.jp/search/', 'ゲオ宅配買取の買取価格検索')}で2026年12月17日に代表的なソフト20語を検索しましたが、PS1用ソフトの価格は見つかりませんでした。本体の価格は<Link href="/hardware/ps1/" style={linkStyle}>プレステ1の買取価格</Link>で駿河屋とゲオを比べています。
          </p>
        </section>
        <section className="mb-12" id="check">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に確認すること</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ディスクの傷：</span>ディスクタイプのゲームは、修復不可能な傷があると買取不可になります。複数枚組のソフトは、すべてのディスクを確認してください。</li>
            <li>・<span className="font-bold" style={strong}>ケース・説明書：</span>必須付属品がない場合は、大幅な減額対象です。説明書を取り出す際につくケース爪の跡などは、減額の対象になりません（高額商品などは例外があります）。</li>
            <li>・<span className="font-bold" style={strong}>限定版の同梱物：</span>同梱特典品がないものは減額対象です。</li>
            <li>・<span className="font-bold" style={strong}>はがき・チラシ：</span>有無は減額対象になりません（一部対象外の商品があります）。</li>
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
            <Link href="/hardware/ps1/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>プレステ1本体の買取</p>
              <p className="text-xs" style={muted}>型番別の買取価格</p>
            </Link>
            <Link href="/software/ps2-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS2ソフトの買取</p>
              <p className="text-xs" style={muted}>駿河屋6,284件の価格分布</p>
            </Link>
            <Link href="/software/retro-price-trend/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>レトロゲームの高騰</p>
              <p className="text-xs" style={muted}>約10年前と今の価格を比較</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
