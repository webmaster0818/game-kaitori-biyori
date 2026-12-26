import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "ドリームキャストの買取価格｜本体13,000円・駿河屋・古本市場・ゲオの3社比較とソフト相場【2026年12月】";
const DESCRIPTION = "ドリームキャストの買取価格を駿河屋・古本市場・ゲオの公式検索で確認しました。通常の本体は駿河屋13,000円、古本市場5,000円、ゲオ3,500円です。限定モデル、ジャンク品、周辺機器、ソフト897件の価格分布もまとめています（2026年12月16日確認）。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ドリームキャスト 買取", "ドリームキャスト 本体 買取", "ドリームキャスト 買取価格", "ドリームキャスト ソフト 買取", "ドリキャス 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/dreamcast/' },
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
  { q: "ドリームキャスト本体の買取価格はいくらですか？", a: "2026年12月16日時点の掲載価格は、通常の本体（HKT-3000）が駿河屋13,000円、古本市場5,000円、ゲオの宅配買取3,500円でした。付属品や状態による減額前の価格です。" },
  { q: "動かないドリームキャストも売れますか？", a: "駿河屋には「ジャンク品」の本体が登録されており、同日の価格は600円でした。ハローキティーVerのジャンク品は5,400円です。" },
  { q: "高く売れるモデルはどれですか？", a: "確認した国内版の主なモデルでは、ベロニカモデル S.T.A.R.S.verが765,600円、マジョーラカラーモデルが660,000円、SEAMANモデルが184,800円、LIMITED EDITION ブラックが100,000円でした。" },
  { q: "ソフトだけでも売れますか？", a: "売れます。駿河屋では国内版のソフト897件のうち651件に価格の掲載があり、中央値は2,000円でした。1,000円以下のソフトも190件あります。" },
  { q: "箱や説明書がないと買い取ってもらえませんか？", a: "駿河屋の減額基準リストでは、箱・説明書・動作に必要な付属品の欠品は大幅な減額対象とされています。減額後の金額は公開されていないため、査定で確認してください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ドリームキャストの買取価格｜本体のモデル別価格とソフトの価格分布", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: "ドリームキャスト 買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ハード別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ドリームキャストの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>本体のモデル別価格、3社の比較、ソフト897件の価格分布【2026年12月16日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ドリームキャストの買取価格は、2026年12月16日の駿河屋の公式買取検索で、通常の本体（HKT-3000）が13,000円、古本市場で5,000円、ゲオの宅配買取で3,500円でした。限定モデルには10万円を超えるものもあります。ソフトは価格の掲載があった国内版651件の中央値が2,000円です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月16日（価格は同日に駿河屋・古本市場・ゲオの公式買取価格検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>結論：通常の本体は駿河屋で13,000円、型番と限定モデルで大きく変わります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>通常の本体：</span>HKT-3000は駿河屋13,000円、古本市場5,000円、ゲオ3,500円です。HKT-6000は駿河屋で28,000円でした。</li>
            <li>・<span className="font-bold" style={strong}>限定モデル：</span>サクラ大戦VerとR7が32,000円、ベロニカモデル S.T.A.R.S.verが765,600円です。</li>
            <li>・<span className="font-bold" style={strong}>ジャンク品：</span>通常の本体のジャンク品は600円でした。</li>
            <li>・<span className="font-bold" style={strong}>ソフト：</span>国内版897件のうち価格の掲載は651件で、中央値は2,000円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="models">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />本体のモデル別買取価格（駿河屋・2026年12月16日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体（駿河屋の記載をもとに表記）</th><th>発売日</th><th>買取価格</th><th>美品の価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"本体 ベロニカモデル S.T.A.R.S.ver"}</td><td className="text-sm">{"2000/02/03"}</td><td className="text-sm">{"765,600円"}</td><td className="text-sm">{"1,000,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体 マジョーラカラーモデル（HKT-6400）"}</td><td className="text-sm">{"1999/08/01"}</td><td className="text-sm">{"660,000円"}</td><td className="text-sm">{"792,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体 ベロニカモデル クレアバージョン"}</td><td className="text-sm">{"2000/02/03"}</td><td className="text-sm">{"264,000円"}</td><td className="text-sm">{"316,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体 Model：SEAMAN（HKT-6300）"}</td><td className="text-sm">{"1999/07/29"}</td><td className="text-sm">{"184,800円"}</td><td className="text-sm">{"221,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体 LIMITED EDITION ブラック（HKT-5100）"}</td><td className="text-sm">{"記載なし"}</td><td className="text-sm">{"100,000円"}</td><td className="text-sm">{"130,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体 ハローキティーVer（HKT-6500P）"}</td><td className="text-sm">{"1999/11/25"}</td><td className="text-sm">{"57,000円"}</td><td className="text-sm">{"68,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ハローキティ 本体セット スケルトンブルー（HKT-6500B）"}</td><td className="text-sm">{"1999/11/25"}</td><td className="text-sm">{"45,000円"}</td><td className="text-sm">{"58,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体 サクラ大戦Ver（HKT-6800）"}</td><td className="text-sm">{"2000/12/28"}</td><td className="text-sm">{"32,000円"}</td><td className="text-sm">{"38,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体 R7（Regulation#7）"}</td><td className="text-sm">{"2001/09/06"}</td><td className="text-sm">{"32,000円"}</td><td className="text-sm">{"41,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体（HKT-6000）"}</td><td className="text-sm">{"1999/06/24"}</td><td className="text-sm">{"28,000円"}</td><td className="text-sm">{"36,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体 スペシャルモデル"}</td><td className="text-sm">{"1998/11/27"}</td><td className="text-sm">{"25,000円"}</td><td className="text-sm">{"30,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体 再生品（HKT-5100）"}</td><td className="text-sm">{"1999/06/24"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"20,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体（HKT-3000）"}</td><td className="text-sm">{"1999/06/24"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"14,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"［ジャンク品］本体 ハローキティーVer"}</td><td className="text-sm">{"1999/11/25"}</td><td className="text-sm">{"5,400円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"［ジャンク品］本体"}</td><td className="text-sm">{"1999/06/24"}</td><td className="text-sm">{"600円"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%89%E3%83%AA%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A3%E3%82%B9%E3%83%88%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索（ドリームキャスト本体）')}（2026年12月16日確認）。国内版から主なモデルを選んで掲載しています。付属品がそろった状態の減額前の価格です。</p>
          <p className="text-sm mt-4" style={muted}>
            通常の本体（HKT-3000）は13,000円で、型番がHKT-6000のものは28,000円でした。限定色や作品とのコラボモデルはさらに高く、ベロニカモデル S.T.A.R.S.verは765,600円です。売る前に、本体や外箱の型番を確認してください。
          </p>
        </section>
        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />3社の本体価格の比較（2026年12月16日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>駿河屋</th><th>古本市場</th><th>ゲオ宅配買取</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"本体（HKT-3000）"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"3,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体 R7"}</td><td className="text-sm">{"32,000円"}</td><td className="text-sm">{"9,000円"}</td><td className="text-sm">{"4,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ハローキティ セット スケルトンブルー"}</td><td className="text-sm">{"45,000円"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"3,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"サクラ大戦 Dreamcast for Internet"}</td><td className="text-sm">{"32,000円"}</td><td className="text-sm">{"掲載なし"}</td><td className="text-sm">{"4,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%89%E3%83%AA%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A3%E3%82%B9%E3%83%88%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索（ドリームキャスト本体）')}、{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=%E3%83%89%E3%83%AA%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A3%E3%82%B9%E3%83%88', 'ゲオ宅配買取 買取価格検索')}、{ext('https://www.furu1.net/kaitori/sell_game.html?keyword=%E3%83%89%E3%83%AA%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A3%E3%82%B9%E3%83%88', '古本市場 買取価格検索')}（2026年12月16日確認）。R7とハローキティは、駿河屋と古本市場でJANコードが一致しています。古本市場の通常の本体（「ドリームキャスト（Ｄｒｅａｍｃａｓｔ）」）は型番の記載がなく、駿河屋のHKT-3000とはJANコードが異なるため、参考として並べています。ゲオは商品名と型番で照合しました。ゲオの表示は、状態が最も良い場合の上限の価格です。</p>
          <p className="text-sm mt-4" style={muted}>
            確認した4件は、すべて駿河屋の掲載価格が最も高く、古本市場に掲載がある3件は古本市場がゲオを上回りました。ただし、減額の基準や送料、手数料の条件は店舗によって異なるため、掲載価格の差がそのまま受取額の差になるとは限りません。
          </p>
        </section>
        <section className="mb-12" id="parts">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />周辺機器の買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>周辺機器</th><th>買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"コントローラー（シルバー）"}</td><td className="text-sm">{"9,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"カラーコントローラー（パールピンク）"}</td><td className="text-sm">{"8,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"R7 コントローラー ブラック（単品）"}</td><td className="text-sm">{"6,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"カラービジュアルメモリー（ピュアブラック）"}</td><td className="text-sm">{"7,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"カラービジュアルメモリー（パールブルー）"}</td><td className="text-sm">{"13,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドリームキャスト・カラオケ"}</td><td className="text-sm">{"9,200円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：駿河屋 公式買取検索（2026年12月16日確認）。</p>
        </section>
        <section className="mb-12" id="distribution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ドリームキャストソフトの買取価格の分布（駿河屋・2026年12月16日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している651件に占める割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"300〜500円"}</td><td className="text-sm">{"88件"}</td><td className="text-sm">{"13.5%"}</td></tr>
                <tr><td className="font-bold text-sm">{"501〜1,000円"}</td><td className="text-sm">{"102件"}</td><td className="text-sm">{"15.7%"}</td></tr>
                <tr><td className="font-bold text-sm">{"1,001〜3,000円"}</td><td className="text-sm">{"231件"}</td><td className="text-sm">{"35.5%"}</td></tr>
                <tr><td className="font-bold text-sm">{"3,001〜10,000円"}</td><td className="text-sm">{"165件"}</td><td className="text-sm">{"25.3%"}</td></tr>
                <tr><td className="font-bold text-sm">{"10,001円以上"}</td><td className="text-sm">{"65件"}</td><td className="text-sm">{"10.0%"}</td></tr>
                <tr><td className="font-bold text-sm">{"メールにてお見積（価格の掲載なし）"}</td><td className="text-sm">{"246件"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%89%E3%83%AA%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A3%E3%82%B9%E3%83%88&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索（ゲーム・ソフト・価格の高い順）')}（2026年12月16日に全ページを取得）。商品の種類が「ドリームキャストソフト」の1,141件から、北米版・アジア版などの海外版244件を除いた897件を集計しています。成年向け商品は検索の初期設定で除かれています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>本体と比べると低めの価格帯：</span>中央値は2,000円で、1,000円以下が190件（29.2%）、10,001円以上が65件（10.0%）でした。</li>
            <li>・<span className="font-bold" style={strong}>価格の掲載は約7割：</span>国内版897件のうち651件（72.6%）に価格の掲載があります。残りの246件は「メールにてお見積」です。</li>
          </ul>
        </section>
        <section className="mb-12" id="titles">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />有名ソフトの買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル（駿河屋の記載）</th><th>発売日</th><th>買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"デ・ラ・ジェットセットラジオ[ドリームキャストコレクション]"}</td><td className="text-sm">{"2003/03/06"}</td><td className="text-sm">{"14,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"シェンムー II[ドリームキャストコレクション]"}</td><td className="text-sm">{"2003/03/06"}</td><td className="text-sm">{"7,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"斑鳩～IKARUGA～"}</td><td className="text-sm">{"2002/09/05"}</td><td className="text-sm">{"4,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"スペースチャンネル 5 Part2 [通常版] (DC ダイレクト )"}</td><td className="text-sm">{"2002/02/14"}</td><td className="text-sm">{"4,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"バイオハザード3 LAST ESCAPE"}</td><td className="text-sm">{"2000/11/16"}</td><td className="text-sm">{"4,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ソニックアドベンチャー2"}</td><td className="text-sm">{"2001/06/23"}</td><td className="text-sm">{"4,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ジェットセットラジオ"}</td><td className="text-sm">{"2000/06/29"}</td><td className="text-sm">{"2,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"パワーストーン2"}</td><td className="text-sm">{"2000/04/27"}</td><td className="text-sm">{"2,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファンタシースターオンライン(リピート版)"}</td><td className="text-sm">{"2000/12/21"}</td><td className="text-sm">{"1,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"シェンムー II [通常版]"}</td><td className="text-sm">{"2001/09/06"}</td><td className="text-sm">{"1,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"パワーストーン"}</td><td className="text-sm">{"1999/02/25"}</td><td className="text-sm">{"700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"レンタヒーローNO1"}</td><td className="text-sm">{"2000/05/25"}</td><td className="text-sm">{"800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"バーチャファイター3tb"}</td><td className="text-sm">{"1998/11/27"}</td><td className="text-sm">{"400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"シェンムー 一章 横須賀[通常版]"}</td><td className="text-sm">{"1999/12/29"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"ソウルキャリバー"}</td><td className="text-sm">{"1999/08/05"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%89%E3%83%AA%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A3%E3%82%B9%E3%83%88&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索（ドリームキャスト・ソフト）')}（2026年12月16日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            同じ作品でも版によって価格が変わります。シェンムーIIは、通常版が1,200円、後から発売されたドリームキャストコレクション版が7,300円でした。廉価版でも高い場合があるため、パッケージの表記まで確認してください。
          </p>
        </section>
        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />査定で減額される条件（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・箱（ケース）・説明書・動作に必要な付属品が欠品している場合は、大幅な減額対象です。</li>
            <li>・ディスクに修復不可能なキズがあるものは買取不可です。</li>
            <li>・本体・付属品・パッケージの傷み・汚れ・日焼けは減額対象で、程度によっては買取不可となります。</li>
            <li>・古い商品の経年劣化は、減額対象とはなりません。</li>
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
            <Link href="/hardware/saturn/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>セガサターンの買取価格</p>
              <p className="text-xs" style={muted}>本体のモデル別・ジャンク品の価格</p>
            </Link>
            <Link href="/hardware/megadrive/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>メガドライブの買取価格</p>
              <p className="text-xs" style={muted}>本体・周辺機器の価格</p>
            </Link>
            <Link href="/hardware/retro/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>レトロゲーム機の買取</p>
              <p className="text-xs" style={muted}>機種ごとの買取相場</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
