import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "Wiiソフトの買取価格｜駿河屋611件の価格分布と周辺機器つきソフトの差【2026年12月】";
const DESCRIPTION = "Wiiソフトの買取価格を駿河屋の公式買取検索で国内版611件確認し、価格帯ごとの件数、上位10本、太鼓やマイクが付いた同梱版と単品の差をまとめました。人気17本はゲオとも比較しています（2026年12月16日確認）。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["wii ソフト 買取", "wii ソフト 買取価格", "wii ソフト 高く売れる", "wii ソフト 売る", "wii ソフト 買取 ゲオ"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/wii-soft/' },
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
  { q: "Wiiソフトの買取価格はいくらですか？", a: "2026年12月16日に駿河屋の公式買取検索で確認した国内版のWiiソフト611件のうち、価格が掲載されていた322件の中央値は1,100円でした。1,001〜3,000円が129件で最も多く、1,000円以下は160件です。" },
  { q: "一番高く売れるWiiソフトは何ですか？", a: "同日の駿河屋の掲載価格で最も高い国内版は「女番社長レナWii」の42,400円でした。2番目は「信長の野望 革新」の2本セットで12,000円です。" },
  { q: "スマブラXやマリオカートWiiはいくらで売れますか？", a: "12月16日時点では、どちらも駿河屋の買取検索で「メールにてお見積」と表示され、価格は掲載されていませんでした。ゲオの宅配買取では、どちらも100円でした。" },
  { q: "太鼓の達人Wiiは太鼓がなくても売れますか？", a: "駿河屋では、太鼓とバチの同梱版と通常版が別の商品として登録されています。同日の価格は、決定版の同梱版が2,600円、通常版は「メールにてお見積」でした。" },
  { q: "Wii UのソフトもこのページのWiiソフトに含まれますか？", a: "含まれていません。駿河屋ではWii Uソフトは別の種類として登録されているため、集計から除いています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Wiiソフトの買取価格｜駿河屋の価格分布と同梱版・単品の差", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "Wiiソフト 買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Wiiソフトの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の国内版611件を価格帯別に集計し、同梱版と単品の差・ゲオとの差を確認【2026年12月16日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Wiiソフトの買取価格は、2026年12月16日の駿河屋の公式買取検索で、価格が掲載されていた国内版322件の中央値が1,100円でした。太鼓・マイク・Wiiリモコンなどが付いた同梱版は、ソフト単品より高い価格が掲載されています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月16日（価格は同日に駿河屋・ゲオの公式買取価格検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>結論：中央値は1,100円、付属の周辺機器がそろっているかを先に確認してください</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の分布：</span>国内版611件のうち、価格の掲載は322件（中央値1,100円・最低300円）、「メールにてお見積」は289件でした。</li>
            <li>・<span className="font-bold" style={strong}>同梱版：</span>太鼓の達人Wii 決定版は、太鼓とバチの同梱版が2,600円で、通常版は価格の掲載がありませんでした。</li>
            <li>・<span className="font-bold" style={strong}>店舗の差：</span>両社に価格があった12本は、すべて駿河屋のほうが高い掲載価格でした。</li>
            <li>・<span className="font-bold" style={strong}>人気タイトル：</span>大乱闘スマッシュブラザーズX・New スーパーマリオブラザーズ Wii・Wii Sportsは、駿河屋では価格の掲載がなく、ゲオでは50〜100円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="distribution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Wiiソフトの買取価格の分布（駿河屋・2026年12月16日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している322件に占める割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"300〜500円"}</td><td className="text-sm">{"80件"}</td><td className="text-sm">{"24.8%"}</td></tr>
                <tr><td className="font-bold text-sm">{"501〜1,000円"}</td><td className="text-sm">{"80件"}</td><td className="text-sm">{"24.8%"}</td></tr>
                <tr><td className="font-bold text-sm">{"1,001〜3,000円"}</td><td className="text-sm">{"129件"}</td><td className="text-sm">{"40.1%"}</td></tr>
                <tr><td className="font-bold text-sm">{"3,001〜10,000円"}</td><td className="text-sm">{"31件"}</td><td className="text-sm">{"9.6%"}</td></tr>
                <tr><td className="font-bold text-sm">{"10,001円以上"}</td><td className="text-sm">{"2件"}</td><td className="text-sm">{"0.6%"}</td></tr>
                <tr><td className="font-bold text-sm">{"メールにてお見積（価格の掲載なし）"}</td><td className="text-sm">{"289件"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=Wii&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索（ゲーム・ソフト・価格の高い順）')}（2026年12月16日に全ページを取得）。商品の種類が「Wiiソフト」の931件から、北米版・アジア版などの海外版320件を除いた611件を集計しています。成年向け商品は検索の初期設定で除かれています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>1万円を超えるソフトは2件：</span>10,001円以上は「女番社長レナWii」と「信長の野望 革新」の2本セットのみです。</li>
            <li>・<span className="font-bold" style={strong}>発売年による差：</span>発売年別の中央値は、2007年発売（52件）が725円、2010年発売（61件）が1,300円でした。</li>
            <li>・<span className="font-bold" style={strong}>海外版：</span>北米版・EU版など320件は集計から除いています。駿河屋の商品名には「国内版本体動作不可」と記載されたものがあります。</li>
          </ul>
        </section>
        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格が高いWiiソフト（駿河屋の上位10件）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>ソフト名（駿河屋の記載）</th><th>発売日</th><th>買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1"}</td><td className="text-sm">{"女番社長レナWii"}</td><td className="text-sm">{"2009/10/22"}</td><td className="text-sm">{"42,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2"}</td><td className="text-sm">{"信長の野望 革新 パワーアップ＆11パワーアップキット (2本セット)"}</td><td className="text-sm">{"2008/03/06"}</td><td className="text-sm">{"12,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"3"}</td><td className="text-sm">{"電車でGO!新幹線EX 山陽新幹線編 [専用コントローラー同梱パック]"}</td><td className="text-sm">{"2007/03/01"}</td><td className="text-sm">{"8,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"4"}</td><td className="text-sm">{"THE LAST STORY(ラストストーリー) スペシャルパック(Wii本体同梱)"}</td><td className="text-sm">{"2011/01/27"}</td><td className="text-sm">{"7,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"5"}</td><td className="text-sm">{"お掃除戦隊くりーんきーぱー [限定版]"}</td><td className="text-sm">{"2008/04/24"}</td><td className="text-sm">{"7,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"6"}</td><td className="text-sm">{"ダンスダンスレボリューション ミュージックフィット[マット同梱版]"}</td><td className="text-sm">{"2010/01/28"}</td><td className="text-sm">{"7,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"7"}</td><td className="text-sm">{"カラオケJOYSOUND Wii ～演歌・歌謡曲編～[専用USBマイクDX1本同梱]"}</td><td className="text-sm">{"2010/06/10"}</td><td className="text-sm">{"7,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"8"}</td><td className="text-sm">{"SDガンダム ガシャポンウォーズ クラシックコントローラPROパック[限定版]"}</td><td className="text-sm">{"2010/06/24"}</td><td className="text-sm">{"6,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"9"}</td><td className="text-sm">{"[Wiiであそぶ] メトロイドプライム2 ダークエコーズ"}</td><td className="text-sm">{"2009/06/11"}</td><td className="text-sm">{"6,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"10"}</td><td className="text-sm">{"サイレントヒル シャッタードメモリーズ"}</td><td className="text-sm">{"2010/03/25"}</td><td className="text-sm">{"6,300円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=Wii&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月16日確認）。発売日の記載がある国内版の市販品を対象とし、体験版・懸賞品・非売品は除いています。上位10件のうち7件が、限定版・複数本のセット・周辺機器の同梱版です。</p>
        </section>
        <section className="mb-12" id="bundle">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />周辺機器の同梱版とソフト単品の価格差</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ソフト名</th><th>同梱品</th><th>同梱版の価格</th><th>単品・通常版の価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"カラオケJOYSOUND Wii 演歌・歌謡曲編"}</td><td className="text-sm">{"専用USBマイク同梱"}</td><td className="text-sm">{"7,200円"}</td><td className="text-sm">{"4,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"カラオケJOYSOUND Wii デュエット曲編"}</td><td className="text-sm">{"専用USBマイク2本同梱"}</td><td className="text-sm">{"3,300円"}</td><td className="text-sm">{"1,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ザ ハウス オブ ザ デッド：オーバーキル"}</td><td className="text-sm">{"Wiiザッパー同梱 限定版"}</td><td className="text-sm">{"5,500円"}</td><td className="text-sm">{"2,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"太鼓の達人Wii 決定版"}</td><td className="text-sm">{"太鼓とバチ同梱"}</td><td className="text-sm">{"2,600円"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"太鼓の達人Wii 超ごうか版"}</td><td className="text-sm">{"太鼓とバチ同梱"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゼルダの伝説 スカイウォードソード"}</td><td className="text-sm">{"Wiiリモコン同梱版"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii Fit Plus"}</td><td className="text-sm">{"バランスWiiボードセット"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii Sports Resort"}</td><td className="text-sm">{"Wiiモーションプラス同梱"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={muted}>
            単品・通常版は、8本のうち5本で価格の掲載がありませんでした。太鼓やバランスWiiボードなどの周辺機器が残っている場合は、ソフトだけを先に売らず、同梱版としてそろえて申し込めるかをご確認ください。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=Wii&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月16日確認）。</p>
        </section>
        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />人気17本の買取価格（駿河屋とゲオの比較）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ソフト名</th><th>駿河屋</th><th>ゲオ（宅配買取）</th><th>高いほう</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Wiiであそぶ メトロイドプライム2"}</td><td className="text-sm">{"6,300円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"太鼓の達人Wii 決定版（太鼓とバチ同梱）"}</td><td className="text-sm">{"2,600円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"罪と罰 宇宙の後継者"}</td><td className="text-sm">{"2,500円"}</td><td className="text-sm">{"100円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii Party リモコンセット ピンク"}</td><td className="text-sm">{"2,500円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファイアーエムブレム 暁の女神"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"200円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii Sports Resort リモコンプラスパック"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"50円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"パンドラの塔 君のもとへ帰るまで"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"100円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"星のカービィ 20周年スペシャルコレクション"}</td><td className="text-sm">{"1,600円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"METROID Other M"}</td><td className="text-sm">{"1,300円"}</td><td className="text-sm">{"100円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"斬撃のREGINLEIV"}</td><td className="text-sm">{"1,200円"}</td><td className="text-sm">{"50円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"星のカービィWii"}</td><td className="text-sm">{"300円"}</td><td className="text-sm">{"50円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"朧村正"}</td><td className="text-sm">{"300円"}</td><td className="text-sm">{"50円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"マリオパーティ9"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"300円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"マリオパーティ8"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"100円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"大乱闘スマッシュブラザーズX"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"100円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"New スーパーマリオブラザーズ Wii"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"50円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii Sports"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"50円"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={muted}>
            両社に価格がある12本の合計は、駿河屋が24,400円、ゲオが3,200円でした。残りの5本は駿河屋に価格の掲載がないため、事前に金額を確かめられるのはゲオのみです。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=Wii&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}、{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=Wii', 'ゲオ宅配買取 買取価格検索')}（いずれも2026年12月16日確認）。同じ版どうしを比べています。</p>
        </section>
        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />査定で減額される条件（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・箱（ケース）・説明書など必須付属品が欠品している場合は、大幅な減額対象です。</li>
            <li>・同梱特典品のないものは減額対象です（限定版・同梱版で特に注意が必要です）。</li>
            <li>・ディスクに修復不可能なキズがあるものは買取不可、中箱の破れ・傷み・日焼け・染み・潰れは減額対象です（ディスクタイプのゲーム）。</li>
            <li>・説明書を取り出す際につくケース爪の跡など、通常の使用で自然につく傷みは減額対象外です（高額商品は少しの傷みでも減額される場合があります）。</li>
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
            <Link href="/hardware/wii/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiの買取価格</p>
              <p className="text-xs" style={muted}>本体の買取価格</p>
            </Link>
            <Link href="/knowledge/wii-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiの付属品</p>
              <p className="text-xs" style={muted}>売る前にそろえるもの</p>
            </Link>
            <Link href="/software/ds-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>DSソフトの買取価格</p>
              <p className="text-xs" style={muted}>ポケモンなど17本のゲオ比較</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
