import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "ゲームキューブソフトの買取価格｜駿河屋344件の価格分布と有名20本【2026年12月】";
const DESCRIPTION = "ゲームキューブソフトの買取価格を駿河屋の公式買取検索で国内版344件確認しました。中央値は2,000円です。ポケモンXDやスマブラDXなど20本の価格と、メモリーカードなど付属品の有無による差額を掲載しています（2026年12月17日確認）。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ゲームキューブ ソフト 買取", "ゲームキューブ ソフト 買取価格", "ゲームキューブ ソフト 高く売れる", "ゲームキューブ ソフト プレミア"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/gamecube-soft/' },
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
  { q: "ゲームキューブソフトの買取価格はいくらですか？", a: "2026年12月17日に駿河屋の公式買取検索で確認した国内版344件のうち、価格が掲載されていた305件の中央値は2,000円でした。最も低い掲載価格は300円です。" },
  { q: "スマブラDXやマリオカートはいくらで売れますか？", a: "同日の駿河屋の掲載価格は、大乱闘スマッシュブラザーズDXが800円、マリオカート ダブルダッシュ!!が1,500円、スーパーマリオサンシャインが800円でした。" },
  { q: "付属のメモリーカードがなくても売れますか？", a: "駿河屋には「メモリーカード欠」の登録があるタイトルがあります。ポケモンコロシアムは、メモリーカード付が2,800円、欠が1,800円でした。" },
  { q: "ゲームキューブのソフトはゲオでも売れますか？", a: "12月17日にゲオ宅配買取の買取価格検索で代表的な13語を確認しましたが、ゲームキューブ用ソフトの価格は見つかりませんでした。店頭での取り扱いは、店舗へご確認ください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ゲームキューブソフトの買取価格｜駿河屋の価格分布と有名20本", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "ゲームキューブソフト 買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲームキューブソフトの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の国内版344件を集計し、有名20本と付属品の有無による差を確認【2026年12月17日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲームキューブソフトの買取価格は、2026年12月17日の駿河屋の公式買取検索で、価格が掲載されていた国内版305件の中央値が2,000円でした。大乱闘スマッシュブラザーズDXは800円、ポケモンXDは6,000円です。メモリーカードなどの付属品がそろっているかどうかで、価格が変わるタイトルもあります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月17日（価格は同日に駿河屋の公式買取検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>結論：中央値は2,000円、付属品の有無で価格が変わるソフトもあります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の分布：</span>国内版344件のうち、価格の掲載は305件（中央値2,000円・最低300円）でした。</li>
            <li>・<span className="font-bold" style={strong}>1万円を超えるソフト：</span>24件（7.9%）です。</li>
            <li>・<span className="font-bold" style={strong}>付属品の差：</span>どうぶつの森e+は3,700円、ソフト単品の登録は600円でした。</li>
            <li>・<span className="font-bold" style={strong}>発売年：</span>2006年発売のソフトの中央値が5,450円で最も高い結果でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="titles">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />有名タイトル20本の買取価格（駿河屋・2026年12月17日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル（駿河屋の記載）</th><th>発売日</th><th>買取価格</th><th>美品の価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ゼルダの伝説 トワイライトプリンセス"}</td><td className="text-sm">{"2006/12/02"}</td><td className="text-sm">{"6,600円"}</td><td className="text-sm">{"7,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケモンXD 闇の旋風ダーク・ルギア"}</td><td className="text-sm">{"2005/08/04"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"メトロイドプライム2 ダークエコーズ"}</td><td className="text-sm">{"2005/05/26"}</td><td className="text-sm">{"4,400円"}</td><td className="text-sm">{"4,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"どうぶつの森e+"}</td><td className="text-sm">{"2003/06/27"}</td><td className="text-sm">{"3,700円"}</td><td className="text-sm">{"4,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ギフトピア"}</td><td className="text-sm">{"2003/04/25"}</td><td className="text-sm">{"3,100円"}</td><td className="text-sm">{"3,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケモンコロシアム(メモリーカード付)"}</td><td className="text-sm">{"2003/11/21"}</td><td className="text-sm">{"2,800円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファイアーエムブレム -蒼炎の軌跡-"}</td><td className="text-sm">{"2005/04/20"}</td><td className="text-sm">{"2,700円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"カービィのエアライド"}</td><td className="text-sm">{"2003/07/11"}</td><td className="text-sm">{"2,100円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"メトロイドプライム"}</td><td className="text-sm">{"2003/02/28"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"F-ZERO GX"}</td><td className="text-sm">{"2003/07/25"}</td><td className="text-sm">{"1,900円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"スターフォックスアサルト"}</td><td className="text-sm">{"2005/02/24"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゼルダの伝説 風のタクト"}</td><td className="text-sm">{"2002/12/13"}</td><td className="text-sm">{"1,600円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"マリオカート ダブルダッシュ!!"}</td><td className="text-sm">{"2003/11/07"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ちびロボ!"}</td><td className="text-sm">{"2005/06/23"}</td><td className="text-sm">{"1,400円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"どうぶつの森+"}</td><td className="text-sm">{"2001/12/14"}</td><td className="text-sm">{"1,300円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"大乱闘スマッシュブラザーズDX"}</td><td className="text-sm">{"2001/11/21"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパーマリオサンシャイン"}</td><td className="text-sm">{"2002/07/19"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ルイージマンション"}</td><td className="text-sm">{"2001/09/14"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ペーパーマリオRPG"}</td><td className="text-sm">{"2004/07/22"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"テイルズ オブ シンフォニア"}</td><td className="text-sm">{"2003/08/29"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A5%E3%83%BC%E3%83%96&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。箱・説明書などの付属品がそろった状態の減額前の価格です。「－」は美品の価格の掲載がないものです。</p>
          <p className="text-sm mt-4" style={muted}>
            スマブラDX・マリオサンシャイン・ルイージマンションはいずれも800円でした。一方で、ポケモンXDは6,000円、メトロイドプライム2は4,400円と、後期に発売された続編に高い価格が付いていました。
          </p>
        </section>
        <section className="mb-12" id="set">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />付属品の有無による価格の差</h2>
          <p className="text-sm mt-4" style={muted}>
            ゲームキューブには、メモリーカードや専用の機器を同梱して発売されたソフトがあります。駿河屋では付属品の有無で別の商品として登録されているタイトルがあり、次のように価格が異なりました。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル</th><th>付属品あり</th><th>付属品なし・ソフト単品</th><th>差額</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"どうぶつの森e+"}</td><td className="text-sm">{"3,700円"}</td><td className="text-sm">{"600円"}</td><td className="text-sm">{"3,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケモンコロシアム"}</td><td className="text-sm">{"2,800円"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"1,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"巨人のドシン"}</td><td className="text-sm">{"2,500円"}</td><td className="text-sm">{"1,700円"}</td><td className="text-sm">{"800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"マリオパーティ6"}</td><td className="text-sm">{"1,200円"}</td><td className="text-sm">{"430円"}</td><td className="text-sm">{"770円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A5%E3%83%BC%E3%83%96&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。付属品はポケモンコロシアムと巨人のドシンがメモリーカード、マリオパーティ6がマイクです。どうぶつの森e+は、単品と明記された登録と、明記のない登録を比べています。</p>
          <p className="text-sm mt-4" style={muted}>
            本体とソフトをまとめて保管している場合は、本体側に差したままのメモリーカードや、別の箱に入れたマイクがないかを確認してから売ることをおすすめします。
          </p>
        </section>
        <section className="mb-12" id="distribution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームキューブソフトの買取価格の分布（駿河屋・2026年12月17日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している305件に占める割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"300〜500円"}</td><td className="text-sm">{"31件"}</td><td className="text-sm">{"10.2%"}</td></tr>
                <tr><td className="font-bold text-sm">{"501〜1,000円"}</td><td className="text-sm">{"55件"}</td><td className="text-sm">{"18.0%"}</td></tr>
                <tr><td className="font-bold text-sm">{"1,001〜3,000円"}</td><td className="text-sm">{"116件"}</td><td className="text-sm">{"38.0%"}</td></tr>
                <tr><td className="font-bold text-sm">{"3,001〜10,000円"}</td><td className="text-sm">{"79件"}</td><td className="text-sm">{"25.9%"}</td></tr>
                <tr><td className="font-bold text-sm">{"10,001円以上"}</td><td className="text-sm">{"24件"}</td><td className="text-sm">{"7.9%"}</td></tr>
                <tr><td className="font-bold text-sm">{"メールにてお見積（価格の掲載なし）"}</td><td className="text-sm">{"39件"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A5%E3%83%BC%E3%83%96&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日に全ページを取得）。商品の種類が「NGCソフト」の662件から、北米版などの海外版243件と、体験版・店頭デモ・付属物のみなどの登録75件を除いた344件を集計しています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>3,000円以下が約3分の2：</span>価格を掲載している305件のうち202件（66.2%）が3,000円以下でした。</li>
            <li>・<span className="font-bold" style={strong}>美品・未開封の上乗せ：</span>美品の価格がある60件では通常の約1.08倍、未開封の価格がある64件では約1.18倍（いずれも中央値）でした。</li>
          </ul>
        </section>
        <section className="mb-12" id="year">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />発売年別の買取価格の中央値（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>発売年</th><th>件数（価格の掲載あり）</th><th>中央値</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"2001年"}</td><td className="text-sm">{"9件"}</td><td className="text-sm">{"1,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2002年"}</td><td className="text-sm">{"67件"}</td><td className="text-sm">{"1,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2003年"}</td><td className="text-sm">{"110件"}</td><td className="text-sm">{"2,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2004年"}</td><td className="text-sm">{"54件"}</td><td className="text-sm">{"2,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2005年"}</td><td className="text-sm">{"46件"}</td><td className="text-sm">{"1,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2006年"}</td><td className="text-sm">{"10件"}</td><td className="text-sm">{"5,450円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：同上（2026年12月17日確認）。発売日の記載があるソフトを集計しています。</p>
          <p className="text-sm mt-4" style={muted}>
            2006年に発売されたソフトは10件と少なく、中央値は5,450円で最も高い結果でした。ゲームキューブの末期に発売されたソフトは、題名に覚えがなくても個別に検索することをおすすめします。
          </p>
        </section>
        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格が高いゲームキューブソフト（駿河屋の上位10件）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>ソフト名（駿河屋の記載）</th><th>発売日</th><th>買取価格</th><th>美品の価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1"}</td><td className="text-sm">{"お遍路さん～発心の道場(阿波国)編～3点セット"}</td><td className="text-sm">{"2003/04/24"}</td><td className="text-sm">{"41,000円"}</td><td className="text-sm">{"48,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2"}</td><td className="text-sm">{"バイオハザードコレクターズボックス"}</td><td className="text-sm">{"2003/08/07"}</td><td className="text-sm">{"33,000円"}</td><td className="text-sm">{"38,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"3"}</td><td className="text-sm">{"メタルギア スペシャルディスク"}</td><td className="text-sm">{"2004/03/11"}</td><td className="text-sm">{"29,000円"}</td><td className="text-sm">{"31,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"4"}</td><td className="text-sm">{"お遍路さん ～発心の道場(阿波国)編～"}</td><td className="text-sm">{"2003/04/24"}</td><td className="text-sm">{"28,000円"}</td><td className="text-sm">{"30,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"5"}</td><td className="text-sm">{"どうぶつの森+  メモリーカード59同梱版 [DXパック]"}</td><td className="text-sm">{"2001/12/14"}</td><td className="text-sm">{"24,000円"}</td><td className="text-sm">{"28,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"6"}</td><td className="text-sm">{"お遍路さん ～発心の道場(阿波国)編～基本セット"}</td><td className="text-sm">{"2003/04/24"}</td><td className="text-sm">{"23,000円"}</td><td className="text-sm">{"26,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"7"}</td><td className="text-sm">{"アウトモデリスタ ユーエスチューンド"}</td><td className="text-sm">{"2003/07/03"}</td><td className="text-sm">{"22,000円"}</td><td className="text-sm">{"24,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"8"}</td><td className="text-sm">{"PC原人 ハドソンセレクション Vol.3"}</td><td className="text-sm">{"2003/12/04"}</td><td className="text-sm">{"17,000円"}</td><td className="text-sm">{"18,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"9"}</td><td className="text-sm">{"ピクミン 1+2パック"}</td><td className="text-sm">{"2004/07/23"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"17,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"10"}</td><td className="text-sm">{"ホームランド ブロードバンドアダブター同梱版"}</td><td className="text-sm">{"2005/04/29"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"19,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A5%E3%83%BC%E3%83%96&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。発売日の記載がある国内版を対象とし、体験版・店頭デモ・コントローラーは除いています。</p>
        </section>
        <section className="mb-12" id="demo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />店頭デモディスクの買取価格</h2>
          <p className="text-sm mt-4" style={muted}>
            市販品ではありませんが、販売店向けの「月刊 任天堂 店頭デモ」にも価格が付いています。駿河屋には51件の登録があり、価格を掲載している43件の中央値は7,300円、最も低いものが2,400円、最も高いものが21,000円（2005年10月号）でした。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A5%E3%83%BC%E3%83%96&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。「店頭デモ」「店頭体験版」と記載された登録を集計しています。</p>
        </section>
        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオで売る場合</h2>
          <p className="text-sm mt-4" style={muted}>
            {ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A5%E3%83%BC%E3%83%96', 'ゲオ宅配買取の買取価格検索')}で2026年12月17日に「ゲームキューブ」と代表的なソフト13語を検索したところ、本体の価格は表示されましたが、ゲームキューブ用ソフトの価格は見つかりませんでした。本体の価格は<Link href="/hardware/gamecube/" style={linkStyle}>ゲームキューブの買取価格</Link>に掲載しています。
          </p>
        </section>
        <section className="mb-12" id="check">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に確認すること</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>箱・説明書：</span>箱（ケース）・説明書などの必須付属品がない場合は、大幅な減額対象です。</li>
            <li>・<span className="font-bold" style={strong}>ディスクの傷：</span>ディスクタイプのゲームは、修復不可能な傷があると買取不可になります。</li>
            <li>・<span className="font-bold" style={strong}>はがき・チラシ：</span>有無は減額対象になりません（一部対象外の商品があります）。</li>
            <li>・<span className="font-bold" style={strong}>海外版：</span>「国内版本体動作不可」と記載された海外版は、国内版とは別の商品として登録されています。</li>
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
            <Link href="/hardware/gamecube/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲームキューブ本体の買取</p>
              <p className="text-xs" style={muted}>本体のカラー別の買取価格</p>
            </Link>
            <Link href="/hardware/gamecube-controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲームキューブコントローラーの買取</p>
              <p className="text-xs" style={muted}>コントローラーの買取価格</p>
            </Link>
            <Link href="/software/wii-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiソフトの買取</p>
              <p className="text-xs" style={muted}>駿河屋の価格分布とゲオとの比較</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
