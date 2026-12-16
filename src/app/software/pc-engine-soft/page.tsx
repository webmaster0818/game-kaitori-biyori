import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PCエンジンのプレミアソフト一覧｜買取価格の上位20本と731件の価格分布【2026年12月】";
const DESCRIPTION = "PCエンジンのプレミアソフトを駿河屋の公式買取検索で確認しました。10,001円以上は77件、最高は1,200,000円です。上位20本とHuCARD・CD-ROM別の中央値、特別な版の価格差を掲載しています（2026年12月17日確認）。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["pcエンジン プレミアソフト", "PCエンジン ソフト 買取", "PCエンジン ソフト 買取価格", "HuCARD 買取", "PCエンジン CD-ROM 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/pc-engine-soft/' },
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
  { q: "PCエンジンで一番高く売れるソフトは何ですか？", a: "2026年12月17日の駿河屋の公式買取検索では、発売日の記載がある国内版の最高は「秋山仁の数学ミステリー 秘宝 インドの炎 を死守せよ!」の1,200,000円でした。懸賞品や体験版は除いています。" },
  { q: "普通のPCエンジンソフトはいくらで売れますか？", a: "同日に価格が掲載されていた国内版660件の中央値は2,300円です。1,000円以下のソフトも139件ありました。" },
  { q: "HuCARDとCD-ROMのどちらが高いですか？", a: "中央値はHuCARDが2,700円、SUPER CD-ROM2が2,400円、CD-ROM2が1,300円でした。ただし上位20本にはCD-ROMも11本入っており、タイトルごとの確認が必要です。" },
  { q: "箱や説明書がなくても売れますか？", a: "駿河屋の減額基準リストでは、箱（ケース）・説明書など必須付属品の欠品は大幅な減額対象とされています。減額後の金額は公開されていないため、査定で確認してください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PCエンジンのプレミアソフト一覧｜買取価格の上位20本", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "PCエンジン プレミアソフト" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PCエンジンのプレミアソフト一覧<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の買取価格の上位20本と、国内版731件の種類別・発売年別の集計【2026年12月17日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PCエンジンソフトで買取価格が最も高いのは、2026年12月17日の駿河屋の公式買取検索では「秋山仁の数学ミステリー 秘宝 インドの炎 を死守せよ!」の1,200,000円でした（発売日の記載がある国内版）。10,001円以上のソフトは77件あり、国内版で価格が掲載されていた660件の中央値は2,300円です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月17日（価格は同日に駿河屋の公式買取検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>結論：10,001円以上は77件、中央値は2,300円です</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>上位のソフト：</span>1位は1,200,000円、2位「将棋データベース 棋友」が210,000円、3位「熱血レジェンド ベースボーラー」が125,000円でした。</li>
            <li>・<span className="font-bold" style={strong}>種類別：</span>中央値はHuCARDが2,700円、SUPER CD-ROM2が2,400円、CD-ROM2が1,300円でした。</li>
            <li>・<span className="font-bold" style={strong}>発売年：</span>1995年以降に発売されたソフトの中央値は9,600円と高めです。</li>
            <li>・<span className="font-bold" style={strong}>版の違い：</span>ときめきメモリアルは通常版が700円、プレミアムパックが28,000円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格が高いPCエンジンソフト上位20本（駿河屋・2026年12月17日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>ソフト名（駿河屋の記載）</th><th>買取価格</th><th>種類</th><th>発売日</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1"}</td><td className="text-sm">{"秋山仁の数学ミステリー 秘宝 インドの炎 を死守せよ!"}</td><td className="text-sm">{"1,200,000円"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1994/12/10"}</td></tr>
                <tr><td className="font-bold text-sm">{"2"}</td><td className="text-sm">{"将棋データベース 棋友"}</td><td className="text-sm">{"210,000円"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1995/10/27"}</td></tr>
                <tr><td className="font-bold text-sm">{"3"}</td><td className="text-sm">{"熱血レジェンド ベースボーラー"}</td><td className="text-sm">{"125,000円"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1995/06/16"}</td></tr>
                <tr><td className="font-bold text-sm">{"4"}</td><td className="text-sm">{"レニーブラスター"}</td><td className="text-sm">{"115,000円"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1995/06/23"}</td></tr>
                <tr><td className="font-bold text-sm">{"5"}</td><td className="text-sm">{"魔導物語I"}</td><td className="text-sm">{"100,000円"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1996/12/13"}</td></tr>
                <tr><td className="font-bold text-sm">{"6"}</td><td className="text-sm">{"コリューン"}</td><td className="text-sm">{"94,000円"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1991/11/29"}</td></tr>
                <tr><td className="font-bold text-sm">{"7"}</td><td className="text-sm">{"銀河婦警伝説サファイア"}</td><td className="text-sm">{"90,000円"}</td><td className="text-sm">{"アーケードカード専用CD-ROM"}</td><td className="text-sm">{"1995/11/24"}</td></tr>
                <tr><td className="font-bold text-sm">{"8"}</td><td className="text-sm">{"マジカルチェイス 創立5周年記念 / PC Engine FAN版"}</td><td className="text-sm">{"90,000円"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1991/11/15"}</td></tr>
                <tr><td className="font-bold text-sm">{"9"}</td><td className="text-sm">{"バザールでござーるのゲームでござーる(特典バッグ付)"}</td><td className="text-sm">{"88,000円"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1996/07/26"}</td></tr>
                <tr><td className="font-bold text-sm">{"10"}</td><td className="text-sm">{"1941 COUNTER ATTACK(スーパーグラフィック専用)"}</td><td className="text-sm">{"81,000円"}</td><td className="text-sm">{"スーパーグラフィックス専用HuCARD"}</td><td className="text-sm">{"1991/08/23"}</td></tr>
                <tr><td className="font-bold text-sm">{"11"}</td><td className="text-sm">{"テラクレスタII マンドラーの逆襲"}</td><td className="text-sm">{"73,000円"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1992/11/27"}</td></tr>
                <tr><td className="font-bold text-sm">{"12"}</td><td className="text-sm">{"マジカルチェイス"}</td><td className="text-sm">{"66,000円"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1991/11/15"}</td></tr>
                <tr><td className="font-bold text-sm">{"13"}</td><td className="text-sm">{"TATSUJIN"}</td><td className="text-sm">{"65,000円"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1992/07/24"}</td></tr>
                <tr><td className="font-bold text-sm">{"14"}</td><td className="text-sm">{"THE TV SHOW"}</td><td className="text-sm">{"60,000円"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1995/09/29"}</td></tr>
                <tr><td className="font-bold text-sm">{"15"}</td><td className="text-sm">{"藤子・F・不二雄の21エモン めざせ!ホテル王"}</td><td className="text-sm">{"57,000円"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1994/12/16"}</td></tr>
                <tr><td className="font-bold text-sm">{"16"}</td><td className="text-sm">{"シルフィア"}</td><td className="text-sm">{"34,000円"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1993/10/22"}</td></tr>
                <tr><td className="font-bold text-sm">{"17"}</td><td className="text-sm">{"激写ボーイ"}</td><td className="text-sm">{"33,000円"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1992/10/02"}</td></tr>
                <tr><td className="font-bold text-sm">{"18"}</td><td className="text-sm">{"蒼き狼と白き牝鹿元朝秘史WITHセーブくん付き"}</td><td className="text-sm">{"33,000円"}</td><td className="text-sm">{"CD-ROM2"}</td><td className="text-sm">{"1993/09/24"}</td></tr>
                <tr><td className="font-bold text-sm">{"19"}</td><td className="text-sm">{"オルディネス(スーパーグラフィック専用)"}</td><td className="text-sm">{"32,000円"}</td><td className="text-sm">{"スーパーグラフィックス専用HuCARD"}</td><td className="text-sm">{"1991/02/22"}</td></tr>
                <tr><td className="font-bold text-sm">{"20"}</td><td className="text-sm">{"信長の野望・全国版 with セーブくん"}</td><td className="text-sm">{"31,000円"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1993/12/11"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PC%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%B3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。発売日の記載がある国内版を対象とし、体験版・サンプル版・懸賞品は除いています。</p>
          <p className="text-sm mt-4" style={muted}>
            上位20本のうち11本がCD-ROM、9本がHuCARDでした。1位の「秋山仁の数学ミステリー」や2位の「将棋データベース 棋友」のように、数学や将棋を題材としたソフトも上位に入っています。
          </p>
        </section>
        <section className="mb-12" id="format">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ソフトの種類別の件数と中央値</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>種類</th><th>登録件数</th><th>価格の掲載</th><th>中央値</th><th>10,001円以上</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"HuCARD"}</td><td className="text-sm">{"298件"}</td><td className="text-sm">{"271件"}</td><td className="text-sm">{"2,700円"}</td><td className="text-sm">{"34件"}</td></tr>
                <tr><td className="font-bold text-sm">{"CD-ROM2"}</td><td className="text-sm">{"156件"}</td><td className="text-sm">{"137件"}</td><td className="text-sm">{"1,300円"}</td><td className="text-sm">{"8件"}</td></tr>
                <tr><td className="font-bold text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"263件"}</td><td className="text-sm">{"238件"}</td><td className="text-sm">{"2,400円"}</td><td className="text-sm">{"31件"}</td></tr>
                <tr><td className="font-bold text-sm">{"アーケードカード専用CD-ROM"}</td><td className="text-sm">{"10件"}</td><td className="text-sm">{"10件"}</td><td className="text-sm">{"2,850円"}</td><td className="text-sm">{"2件"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパーグラフィックス専用HuCARD"}</td><td className="text-sm">{"4件"}</td><td className="text-sm">{"4件"}</td><td className="text-sm">{"20,800円"}</td><td className="text-sm">{"2件"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PC%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%B3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日に全ページを取得）。商品の種類がPCエンジン用ソフトの790件から、海外版12件と、体験版・サンプル版・懸賞品・帯のみなどの登録47件を除いた731件を集計しています。</p>
          <p className="text-sm mt-4" style={muted}>
            件数がまとまっている3種類を比べると、HuCARDの中央値が2,700円で最も高く、初期のCD-ROM2は1,300円でした。10,001円以上のソフトは全体で77件（価格を掲載している660件の11.7%）です。
          </p>
        </section>
        <section className="mb-12" id="edition">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />版の違いによる価格の差</h2>
          <p className="text-sm mt-4" style={muted}>
            同じ題名でも、特典付きの版や「SPECIAL VERSION」などの表記がある版は、別の商品として登録されています。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル</th><th>特別な版</th><th>特別な版の価格</th><th>通常の版の価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ときめきメモリアル"}</td><td className="text-sm">{"プレミアムパック"}</td><td className="text-sm">{"28,000円"}</td><td className="text-sm">{"700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"マジカルチェイス"}</td><td className="text-sm">{"PC Engine FAN版"}</td><td className="text-sm">{"90,000円"}</td><td className="text-sm">{"66,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"スプリガン マーク2"}</td><td className="text-sm">{"名作復刻版"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"5,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ソルジャーブレイド"}</td><td className="text-sm">{"スペシャルバージョン"}</td><td className="text-sm">{"50,000円"}</td><td className="text-sm">{"18,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ボンバーマン’93"}</td><td className="text-sm">{"SPECIAL VERSION"}</td><td className="text-sm">{"68,000円"}</td><td className="text-sm">{"1,300円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PC%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%B3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            通常の版が1,000円前後でも、特別な版には数万円の価格が付くことがあります。カードや盤面の印刷、ケースの表記に「SPECIAL VERSION」などの文字がないかを確認してください。
          </p>
        </section>
        <section className="mb-12" id="special">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />発売日の記載がないスペシャルバージョンなどの価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ソフト名（駿河屋の記載）</th><th>買取価格</th><th>美品の価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"パワーリーグ オールスター GOLD HuCARD"}</td><td className="text-sm">{"410,000円"}</td><td className="text-sm">{"430,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ガンヘッド スペシャルバージョン+地区大会準優勝メダル"}</td><td className="text-sm">{"240,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ダライアスα"}</td><td className="text-sm">{"190,000円"}</td><td className="text-sm">{"203,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ボンバーマン’93 SPECIAL VERSION"}</td><td className="text-sm">{"68,000円"}</td><td className="text-sm">{"73,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファイナルソルジャースペシャルバージョン"}</td><td className="text-sm">{"67,000円"}</td><td className="text-sm">{"70,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ガンヘッド スペシャルバージョン"}</td><td className="text-sm">{"56,000円"}</td><td className="text-sm">{"61,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ソルジャーブレイド スペシャルバージョン"}</td><td className="text-sm">{"50,000円"}</td><td className="text-sm">{"52,500円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PC%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%B3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。駿河屋に発売日の記載がない登録のうち、「スペシャルバージョン」などの表記があるHuCARDです。配布の経緯は駿河屋のページに記載がなく、当サイトでは確認していません。</p>
        </section>
        <section className="mb-12" id="titles">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />有名タイトル20本の買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル（駿河屋の記載）</th><th>種類</th><th>発売日</th><th>買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"悪魔城ドラキュラX 血の輪廻"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1993/10/29"}</td><td className="text-sm">{"14,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PC原人3"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1993/04/02"}</td><td className="text-sm">{"11,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ウインズ オブ サンダー"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1993/04/23"}</td><td className="text-sm">{"5,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SPRIGGAN Mark2 (スプリガン マーク2)"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1992/05/01"}</td><td className="text-sm">{"5,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"パロディウスだ!"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1992/02/21"}</td><td className="text-sm">{"4,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"R-TYPE COMPLETE CD"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1991/12/20"}</td><td className="text-sm">{"4,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"グラディウスII"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1992/12/18"}</td><td className="text-sm">{"4,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"沙羅曼蛇"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1991/12/06"}</td><td className="text-sm">{"3,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PC原人"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1989/12/15"}</td><td className="text-sm">{"3,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ワルキューレの伝説"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1990/08/09"}</td><td className="text-sm">{"3,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパースターソルジャー"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1990/07/06"}</td><td className="text-sm">{"3,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"桃太郎伝説II"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1990/12/22"}</td><td className="text-sm">{"1,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"天外魔境 ZIRIA"}</td><td className="text-sm">{"CD-ROM2"}</td><td className="text-sm">{"1989/06/30"}</td><td className="text-sm">{"1,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"イースI・II"}</td><td className="text-sm">{"CD-ROM2"}</td><td className="text-sm">{"1989/12/21"}</td><td className="text-sm">{"1,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"天外魔境II 卍MARU"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1992/03/26"}</td><td className="text-sm">{"900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ネクタリス"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1989/02/09"}</td><td className="text-sm">{"900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ときめきメモリアル"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1994/05/27"}</td><td className="text-sm">{"700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"邪聖剣ネクロマンサー"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1988/01/22"}</td><td className="text-sm">{"700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SUPER桃太郎電鉄"}</td><td className="text-sm">{"HuCARD"}</td><td className="text-sm">{"1989/09/15"}</td><td className="text-sm">{"300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SNATCHER(スナッチャー)"}</td><td className="text-sm">{"SUPER CD-ROM2"}</td><td className="text-sm">{"1992/10/23"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PC%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%B3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。箱・説明書などの付属品がそろった状態の減額前の価格です。</p>
          <p className="text-sm mt-4" style={muted}>
            「悪魔城ドラキュラX 血の輪廻」は14,000円、「天外魔境II 卍MARU」は900円でした。SNATCHERは「メールにてお見積」で、価格の掲載がありません。
          </p>
        </section>
        <section className="mb-12" id="year">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />発売年別の買取価格の中央値（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>発売年</th><th>件数（価格の掲載あり）</th><th>中央値</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1987〜1989年"}</td><td className="text-sm">{"85件"}</td><td className="text-sm">{"1,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1990年"}</td><td className="text-sm">{"117件"}</td><td className="text-sm">{"2,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1991年"}</td><td className="text-sm">{"101件"}</td><td className="text-sm">{"2,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1992年"}</td><td className="text-sm">{"113件"}</td><td className="text-sm">{"2,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1993年"}</td><td className="text-sm">{"87件"}</td><td className="text-sm">{"3,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1994年"}</td><td className="text-sm">{"80件"}</td><td className="text-sm">{"2,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"1995〜1999年"}</td><td className="text-sm">{"41件"}</td><td className="text-sm">{"9,600円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：同上（2026年12月17日確認）。発売日の記載がある国内版を集計しています。</p>
          <p className="text-sm mt-4" style={muted}>
            1995年以降に発売されたソフトは41件と少なく、中央値は9,600円でした。1994年までの各年の中央値（1,400〜3,100円）を大きく上回っています。
          </p>
        </section>
        <section className="mb-12" id="check">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に確認すること</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>箱・説明書・ケース：</span>必須付属品がない場合は、大幅な減額対象です。</li>
            <li>・<span className="font-bold" style={strong}>CD-ROMの傷：</span>ディスクタイプのゲームは、修復不可能な傷があると買取不可になります。</li>
            <li>・<span className="font-bold" style={strong}>帯：</span>駿河屋の減額基準リストには、ゲームの帯の扱いが記載されていません。買取検索には「帯のみ」の登録もあるため、残っている場合は一緒に送ることをおすすめします。</li>
            <li>・<span className="font-bold" style={strong}>美品・未開封：</span>美品の価格がある172件では通常の約1.09倍、未開封の価格がある113件では約1.20倍（いずれも中央値）でした。</li>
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
            <Link href="/hardware/pc-engine/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PCエンジン本体の買取</p>
              <p className="text-xs" style={muted}>GT・DUO・miniを含む本体の買取価格</p>
            </Link>
            <Link href="/software/retro-price-trend/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>レトロゲームの高騰</p>
              <p className="text-xs" style={muted}>約10年前と今の価格を比較</p>
            </Link>
            <Link href="/software/famicom-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ファミコンソフトの買取</p>
              <p className="text-xs" style={muted}>国内版1,266件の価格分布</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
