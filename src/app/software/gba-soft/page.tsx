import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "ゲームボーイアドバンスソフトの買取価格｜駿河屋988件の分布と廉価版が高い例【2026年12月】";
const DESCRIPTION = "ゲームボーイアドバンス（GBA）ソフトの買取価格を駿河屋の公式買取検索で国内版988件確認しました。中央値は3,200円です。ポケモンなど20本の価格と、廉価版と元の版39組の比較を掲載しています（2026年12月17日確認）。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ゲームボーイアドバンス ソフト 買取", "GBA ソフト 買取", "アドバンス ソフト 買取価格", "ゲームボーイアドバンス ソフト 高く売れる", "GBA プレミアソフト"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/gba-soft/' },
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
  { q: "ゲームボーイアドバンスのソフトはいくらで売れますか？", a: "2026年12月17日に駿河屋の公式買取検索で確認した国内版988件のうち、価格が掲載されていた942件の中央値は3,200円でした。最も低い掲載価格は300円です。" },
  { q: "ポケモン エメラルドやルビー・サファイアの買取価格はいくらですか？", a: "同日の駿河屋の掲載価格は、エメラルド（ワイヤレスアダプタ同梱）が12,000円、エメラルドの廉価版が10,000円、ルビーが4,700円、サファイアが4,300円でした。" },
  { q: "廉価版は元の版より安いですか？", a: "安いとは限りません。両方に価格があった39組では、廉価版のほうが高いものが18組、元の版のほうが高いものが18組でした。" },
  { q: "箱や説明書がないカセットだけでも売れますか？", a: "駿河屋の減額基準リストでは、箱・説明書など必須付属品の欠品は大幅な減額対象とされています。減額後の金額は公開されていないため、査定で確認してください。" },
  { q: "ゲームボーイのソフトも同じページで調べられますか？", a: "ゲームボーイとゲームボーイカラー用のソフトは別に集計し、ゲームボーイソフトの買取価格のページに掲載しています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ゲームボーイアドバンスソフトの買取価格｜駿河屋の価格分布と廉価版の比較", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "ゲームボーイアドバンスソフト 買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲームボーイアドバンスソフトの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の国内版988件を集計し、有名20本と廉価版39組を比較【2026年12月17日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲームボーイアドバンス（GBA）ソフトの買取価格は、2026年12月17日の駿河屋の公式買取検索で、価格が掲載されていた国内版942件の中央値が3,200円でした。ポケットモンスター エメラルド（ワイヤレスアダプタ同梱）は12,000円、マリオカートアドバンスは1,100円です。廉価版のほうが高いタイトルもあります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月17日（価格は同日に駿河屋の公式買取検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>中央値は3,200円で、廉価版のほうが高いソフトもあります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の分布：</span>国内版988件のうち、価格の掲載は942件（中央値3,200円・最低300円）でした。</li>
            <li>・<span className="font-bold" style={strong}>ポケモン：</span>エメラルドは12,000円、ファイアレッドは7,000円（いずれもアダプタ同梱）、ルビーは4,700円、サファイアは4,300円です。</li>
            <li>・<span className="font-bold" style={strong}>廉価版：</span>比較できた39組のうち、18組は廉価版のほうが高い価格でした。</li>
            <li>・<span className="font-bold" style={strong}>1万円を超えるソフト：</span>159件（16.9%）です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="titles">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />有名タイトル20本の買取価格（駿河屋・2026年12月17日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル（駿河屋の記載）</th><th>発売日</th><th>買取価格</th><th>美品の価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ポケットモンスター エメラルド[ワイヤレスアダプタ同梱]"}</td><td className="text-sm">{"2004/09/16"}</td><td className="text-sm">{"12,000円"}</td><td className="text-sm">{"14,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"キャッスルヴァニア～暁月の円舞曲～"}</td><td className="text-sm">{"2003/05/08"}</td><td className="text-sm">{"10,000円"}</td><td className="text-sm">{"13,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゼルダの伝説 ふしぎのぼうし"}</td><td className="text-sm">{"2004/11/04"}</td><td className="text-sm">{"7,300円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"リズム天国"}</td><td className="text-sm">{"2006/08/03"}</td><td className="text-sm">{"7,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター ファイアレッド[ワイヤレスアダプタ同梱]"}</td><td className="text-sm">{"2004/01/29"}</td><td className="text-sm">{"7,000円"}</td><td className="text-sm">{"8,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"メトロイドフュージョン"}</td><td className="text-sm">{"2003/02/14"}</td><td className="text-sm">{"6,700円"}</td><td className="text-sm">{"7,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ボクらの太陽"}</td><td className="text-sm">{"2003/07/17"}</td><td className="text-sm">{"5,900円"}</td><td className="text-sm">{"6,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター リーフグリーン[ワイヤレスアダプタ同梱]"}</td><td className="text-sm">{"2004/01/29"}</td><td className="text-sm">{"5,800円"}</td><td className="text-sm">{"7,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター ルビー"}</td><td className="text-sm">{"2002/11/21"}</td><td className="text-sm">{"4,700円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター サファイア"}</td><td className="text-sm">{"2002/11/21"}</td><td className="text-sm">{"4,300円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファイナルファンタジーVI"}</td><td className="text-sm">{"2006/11/30"}</td><td className="text-sm">{"3,500円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファイアーエムブレム 烈火の剣"}</td><td className="text-sm">{"2003/04/25"}</td><td className="text-sm">{"2,700円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパーマリオアドバンス4"}</td><td className="text-sm">{"2003/07/11"}</td><td className="text-sm">{"2,100円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"星のカービィ 鏡の大迷宮"}</td><td className="text-sm">{"2004/04/15"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"逆転裁判"}</td><td className="text-sm">{"2001/10/12"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"マリオカートアドバンス"}</td><td className="text-sm">{"2001/07/21"}</td><td className="text-sm">{"1,100円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ロックマンエグゼ6 電脳獣グレイガ"}</td><td className="text-sm">{"2005/11/23"}</td><td className="text-sm">{"1,100円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"MOTHER3"}</td><td className="text-sm">{"2006/04/20"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"MOTHER1+2"}</td><td className="text-sm">{"2003/06/20"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"メトロイド ゼロミッション"}</td><td className="text-sm">{"2004/05/27"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%83%9C%E3%83%BC%E3%82%A4%E3%82%A2%E3%83%89%E3%83%90%E3%83%B3%E3%82%B9&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。箱・説明書などの付属品がそろった状態の減額前の価格です。「－」は美品の価格の掲載がないものです。</p>
          <p className="text-sm mt-4" style={muted}>
            ポケットモンスターでは、ワイヤレスアダプタを同梱したエメラルドが12,000円で最も高く、ルビーは4,700円、サファイアは4,300円でした。MOTHER3、MOTHER1+2、メトロイド ゼロミッションは「メールにてお見積」と表示され、価格の掲載はありません。ほかのシリーズ作品は<Link href="/software/pokemon/" style={linkStyle}>ポケモンソフトの買取価格</Link>をご覧ください。
          </p>
        </section>
        <section className="mb-12" id="budget">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />廉価版と元の版の買取価格の比較</h2>
          <p className="text-sm mt-4" style={muted}>
            ゲームボーイアドバンスのソフトには、「バリューセレクション」「コナミ ザ ベスト」などの廉価版があります。同じタイトルで元の版と廉価版の両方に価格が掲載されていた39組を比べると、廉価版のほうが高いものが18組、同額が3組、元の版のほうが高いものが18組でした。廉価版だから安いとは限りません。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル</th><th>元の版</th><th>廉価版</th><th>廉価版の差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ボクらの太陽"}</td><td className="text-sm">{"5,900円"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"＋5,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"魂斗羅ハードスピリッツ"}</td><td className="text-sm">{"7,100円"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"＋3,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"スライムもりもりドラゴンクエスト～衝撃のしっぽ団～"}</td><td className="text-sm">{"2,200円"}</td><td className="text-sm">{"3,700円"}</td><td className="text-sm">{"＋1,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"黄金の太陽～開かれし封印～"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"3,300円"}</td><td className="text-sm">{"＋1,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"タクティクスオウガ外伝 The Knight of Lodis"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"＋1,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"マジカルバケーション"}</td><td className="text-sm">{"2,300円"}</td><td className="text-sm">{"3,300円"}</td><td className="text-sm">{"＋1,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"逆転裁判"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"1,100円"}</td><td className="text-sm">{"−700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"悪魔城ドラキュラ -Circle of the Moon-"}</td><td className="text-sm">{"6,300円"}</td><td className="text-sm">{"4,800円"}</td><td className="text-sm">{"−1,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドラゴンボールアドバンスアドベンチャー"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"8,400円"}</td><td className="text-sm">{"−2,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"キャッスルヴァニア～暁月の円舞曲～"}</td><td className="text-sm">{"10,000円"}</td><td className="text-sm">{"6,900円"}</td><td className="text-sm">{"−3,100円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%83%9C%E3%83%BC%E3%82%A4%E3%82%A2%E3%83%89%E3%83%90%E3%83%B3%E3%82%B9&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。39組のうち10組を抜粋しました。タイトルの表記を照合し、当サイトで組にしています。</p>
          <p className="text-sm mt-4" style={muted}>
            箱の表面や背面に廉価版の名称が印刷されているかを確かめ、該当する版で検索してください。
          </p>
        </section>
        <section className="mb-12" id="distribution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームボーイアドバンスソフトの買取価格の分布（駿河屋・2026年12月17日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している942件に占める割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"300〜500円"}</td><td className="text-sm">{"34件"}</td><td className="text-sm">{"3.6%"}</td></tr>
                <tr><td className="font-bold text-sm">{"501〜1,000円"}</td><td className="text-sm">{"87件"}</td><td className="text-sm">{"9.2%"}</td></tr>
                <tr><td className="font-bold text-sm">{"1,001〜3,000円"}</td><td className="text-sm">{"342件"}</td><td className="text-sm">{"36.3%"}</td></tr>
                <tr><td className="font-bold text-sm">{"3,001〜10,000円"}</td><td className="text-sm">{"320件"}</td><td className="text-sm">{"34.0%"}</td></tr>
                <tr><td className="font-bold text-sm">{"10,001円以上"}</td><td className="text-sm">{"159件"}</td><td className="text-sm">{"16.9%"}</td></tr>
                <tr><td className="font-bold text-sm">{"メールにてお見積（価格の掲載なし）"}</td><td className="text-sm">{"46件"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%83%9C%E3%83%BC%E3%82%A4%E3%82%A2%E3%83%89%E3%83%90%E3%83%B3%E3%82%B9&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日に全ページを取得）。商品の種類が「GBAソフト」の1,984件から、北米版などの海外版681件、体験版・本体同梱版などの登録8件、ロックマンエグゼのチップ類307件を除いた988件を集計しています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>1万円を超えるソフト：</span>159件（16.9%）が10,001円以上でした。</li>
            <li>・<span className="font-bold" style={strong}>美品の上乗せ：</span>美品の価格がある220件では、美品の価格は通常の約1.19倍（中央値）でした。</li>
          </ul>
        </section>
        <section className="mb-12" id="year">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />発売年別の買取価格の中央値（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>発売年</th><th>件数（価格の掲載あり）</th><th>中央値</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"2001年"}</td><td className="text-sm">{"143件"}</td><td className="text-sm">{"2,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2002年"}</td><td className="text-sm">{"214件"}</td><td className="text-sm">{"4,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2003年"}</td><td className="text-sm">{"172件"}</td><td className="text-sm">{"3,150円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2004年"}</td><td className="text-sm">{"212件"}</td><td className="text-sm">{"2,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2005年"}</td><td className="text-sm">{"124件"}</td><td className="text-sm">{"3,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2006年"}</td><td className="text-sm">{"64件"}</td><td className="text-sm">{"3,300円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：同上（2026年12月17日確認）。発売日の記載があるソフトを集計しています。</p>
        </section>
        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格が高いゲームボーイアドバンスソフト（駿河屋の上位10件）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>ソフト名（駿河屋の記載）</th><th>発売日</th><th>買取価格</th><th>美品の価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1"}</td><td className="text-sm">{"第2次スーパーロボット大戦 ファミコンミニ"}</td><td className="text-sm">{"2005/01/01"}</td><td className="text-sm">{"170,000円"}</td><td className="text-sm">{"204,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2"}</td><td className="text-sm">{"アクロバットキッズ"}</td><td className="text-sm">{"2002/12/20"}</td><td className="text-sm">{"150,000円"}</td><td className="text-sm">{"178,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"3"}</td><td className="text-sm">{"バス釣りしようぜ!トーナメントは戦略だ!"}</td><td className="text-sm">{"2002/12/05"}</td><td className="text-sm">{"130,000円"}</td><td className="text-sm">{"156,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"4"}</td><td className="text-sm">{"Spiderman～ミステリオの脅威～"}</td><td className="text-sm">{"2002/04/26"}</td><td className="text-sm">{"120,000円"}</td><td className="text-sm">{"144,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"5"}</td><td className="text-sm">{"K-1ポケットグランプリ2"}</td><td className="text-sm">{"2002/11/28"}</td><td className="text-sm">{"112,000円"}</td><td className="text-sm">{"133,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"6"}</td><td className="text-sm">{"ゴエモンニューエイジ出動!"}</td><td className="text-sm">{"2002/02/28"}</td><td className="text-sm">{"97,000円"}</td><td className="text-sm">{"116,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"7"}</td><td className="text-sm">{"メールでキュート"}</td><td className="text-sm">{"2002/02/14"}</td><td className="text-sm">{"95,000円"}</td><td className="text-sm">{"114,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"8"}</td><td className="text-sm">{"真・女神転生デビルチルドレン パズルdeコール!"}</td><td className="text-sm">{"2003/07/25"}</td><td className="text-sm">{"95,000円"}</td><td className="text-sm">{"108,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"9"}</td><td className="text-sm">{"エキサイティングバス"}</td><td className="text-sm">{"2001/12/20"}</td><td className="text-sm">{"88,000円"}</td><td className="text-sm">{"105,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"10"}</td><td className="text-sm">{"SILENT SCOPE"}</td><td className="text-sm">{"2002/10/17"}</td><td className="text-sm">{"88,000円"}</td><td className="text-sm">{"105,600円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%83%9C%E3%83%BC%E3%82%A4%E3%82%A2%E3%83%89%E3%83%90%E3%83%B3%E3%82%B9&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。発売日の記載がある国内版を対象とし、株主優待版などの発売日の記載がない登録は除いています。</p>
        </section>
        <section className="mb-12" id="chip">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />チップ・ムービーカードなど、ソフト以外の品物の価格</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ロックマンエグゼのチップ類：</span>別売の「バトルチップ」「ナビチップ」などが307件登録され、価格の掲載は37件でした。多くは「メールにてお見積」ですが、「219 ガンデルソルEX」は17,000円、「333 フォルテ」は5,500円です。</li>
            <li>・<span className="font-bold" style={strong}>アドバンスムービー：</span>アニメなどを収録した「アドバンスムービー」は29件に価格の掲載があり、650円〜19,000円でした。カード単体版も登録されています。</li>
            <li>・<span className="font-bold" style={strong}>ファミコンミニ：</span>単品のソフトは500円〜2,800円でした。10本セットで専用BOXが付いたものは26,000〜33,000円です。「第2次スーパーロボット大戦 ファミコンミニ」は170,000円と大きく異なります。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%83%9C%E3%83%BC%E3%82%A4%E3%82%A2%E3%83%89%E3%83%90%E3%83%B3%E3%82%B9&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。</p>
        </section>
        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオで売る場合</h2>
          <p className="text-sm mt-4" style={muted}>
            {ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%83%9C%E3%83%BC%E3%82%A4%E3%82%A2%E3%83%89%E3%83%90%E3%83%B3%E3%82%B9', 'ゲオ宅配買取の買取価格検索')}で2026年12月17日に「ゲームボーイアドバンス」を検索すると47件が表示され、確認した上位40件はすべて本体でした。「ポケットモンスター エメラルド」「マリオカートアドバンス」の検索結果は0件で、「リズム天国」ではほかの機種のソフトだけが表示されました。本体の価格は<Link href="/hardware/gameboy/" style={linkStyle}>ゲームボーイ本体の買取</Link>に掲載しています。
          </p>
        </section>
        <section className="mb-12" id="check">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に確認すること</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>箱・説明書：</span>箱・説明書などの必須付属品がない場合は、大幅な減額対象です。このページの価格はそろった状態のもので、カセットだけの価格は確認できませんでした。</li>
            <li>・<span className="font-bold" style={strong}>同梱品：</span>エメラルド・ファイアレッド・リーフグリーンには、ワイヤレスアダプタを同梱した版と廉価版があります。アダプタが残っているかを確認してください。</li>
            <li>・<span className="font-bold" style={strong}>はがき・チラシ：</span>カセットタイプのゲームでは、有無は減額対象になりません（一部対象外の商品があります）。</li>
            <li>・<span className="font-bold" style={strong}>海外版：</span>海外版は国内版とは別の商品として681件登録されています。箱の表記を確認してください。</li>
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
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>駿河屋で売るときの送料・通信買取手数料・入金までの日数と、口コミの傾向は<Link href="/review/surugaya/" style={linkStyle}>駿河屋のゲーム買取の評判と手数料</Link>で、公式の記載をもとにまとめています。</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/software/gameboy-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲームボーイソフトの買取</p>
              <p className="text-xs" style={muted}>価格分布とポケモンなど20本</p>
            </Link>
            <Link href="/software/ds-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>DSソフトの買取</p>
              <p className="text-xs" style={muted}>駿河屋の価格分布とゲオとの比較</p>
            </Link>
            <Link href="/hardware/gameboy/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲームボーイ本体の買取</p>
              <p className="text-xs" style={muted}>初代からミクロまで3社で比較</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
