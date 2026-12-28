import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "DSソフトの買取価格｜駿河屋2,280件の価格分布とポケモンなど17本のゲオ比較【2026年12月】";
const DESCRIPTION = "DS（ニンテンドーDS）ソフトの買取価格を駿河屋の公式買取検索で国内版2,280件確認し、価格帯ごとの件数と上位10本をまとめました。ポケモン、ドラクエなど17本はゲオとも比較しています（2026年12月16日確認）。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ds ソフト 買取", "ds ソフト 買取価格", "ニンテンドーds ソフト 買取", "ds ソフト 高く売れる", "ds ポケモン 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/ds-soft/' },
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
  { q: "DSソフトの買取価格はいくらですか？", a: "2026年12月16日に駿河屋の公式買取検索で確認した国内版のDSソフト2,280件のうち、価格が掲載されていた1,256件の中央値は1,200円でした。価格帯は1,001〜3,000円が448件で最も多く、最も低い掲載価格は300円です。" },
  { q: "DSのポケモンで高く売れるのはどれですか？", a: "同日に確認した通常の市販ソフトでは、ハートゴールド（ポケウォーカー同梱）が駿河屋8,000円・ゲオ6,000円、ソウルシルバー（同）が駿河屋7,500円・ゲオ6,000円でした。ブラック2・ホワイト2・プラチナは駿河屋で各2,000円です。" },
  { q: "ポケウォーカーがなくても売れますか？", a: "ゲオの宅配買取では「ソフトのみ」の価格が別に掲載されており、12月16日時点でハートゴールドが2,000円、ソウルシルバーが2,500円でした。同梱版の6,000円より低くなります。" },
  { q: "マリオカートDSやおいでよ どうぶつの森はいくらですか？", a: "12月16日時点では、どちらも駿河屋の買取検索で「メールにてお見積」と表示され、価格は掲載されていませんでした。" },
  { q: "箱や説明書がないと減額されますか？", a: "駿河屋の減額基準リストでは、箱（ケース）・説明書など必須付属品の欠品は大幅な減額対象とされています。はがき・チラシの有無は、カセットタイプのゲームでは減額対象になりません（一部対象外の商品があります）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "DSソフトの買取価格｜駿河屋の価格分布とゲオとの比較", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "DSソフト 買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            DS（ニンテンドーDS）ソフトの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の国内版2,280件を価格帯別に集計し、ポケモンなど17本をゲオと比較【2026年12月16日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            DSソフトの買取価格は、2026年12月16日の駿河屋の公式買取検索で、価格が掲載されていた国内版1,256件の中央値が1,200円でした。ポケットモンスターのハートゴールド・ソウルシルバーは、ポケウォーカーがそろっているかどうかで価格が大きく変わります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月16日（価格は同日に駿河屋・ゲオの公式買取価格検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>結論：中央値は1,200円、ポケモンHG・SSはポケウォーカー付きで6,000円以上です</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の分布：</span>国内版2,280件のうち、価格の掲載は1,256件（中央値1,200円・最低300円）、「メールにてお見積」は1,024件でした。</li>
            <li>・<span className="font-bold" style={strong}>ポケモン：</span>ハートゴールド（ポケウォーカー同梱）は駿河屋8,000円・ゲオ6,000円、ソウルシルバー（同）は駿河屋7,500円・ゲオ6,000円です。ゲオではソフトのみの場合、2,000円と2,500円に下がります。</li>
            <li>・<span className="font-bold" style={strong}>店舗の差：</span>両社に価格があった15本では、駿河屋が高いものが13本、ゲオが高いものが2本（ドラゴンクエストIV・V）でした。</li>
            <li>・<span className="font-bold" style={strong}>高く売れるソフト：</span>10,001円以上は51件で、市販品の最高は本体同梱のスペシャルセット（150,000円）です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ポケモンなど人気17本の買取価格（駿河屋とゲオの比較）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ソフト名</th><th>駿河屋</th><th>ゲオ（宅配買取）</th><th>高いほう</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ポケットモンスター ハートゴールド（ポケウォーカー同梱）"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター ソウルシルバー（ポケウォーカー同梱）"}</td><td className="text-sm">{"7,500円"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター ブラック2"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター ホワイト2"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"1,300円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター プラチナ"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター ブラック"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケットモンスター ホワイト"}</td><td className="text-sm">{"1,300円"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"悪魔城ドラキュラ 奪われた刻印"}</td><td className="text-sm">{"5,700円"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"悪魔城ドラキュラ 蒼月の十字架"}</td><td className="text-sm">{"4,200円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"悪魔城ドラキュラ ギャラリー オブ ラビリンス"}</td><td className="text-sm">{"3,800円"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"クロノ・トリガー"}</td><td className="text-sm">{"3,000円"}</td><td className="text-sm">{"2,500円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファイアーエムブレム 新・紋章の謎"}</td><td className="text-sm">{"2,400円"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドラゴンクエストV 天空の花嫁"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"ゲオ"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドラゴンクエストIV 導かれし者たち"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"ゲオ"}</td></tr>
                <tr><td className="font-bold text-sm">{"リズム天国ゴールド"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"New スーパーマリオブラザーズ"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"50円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゼルダの伝説 大地の汽笛"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"50円"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={muted}>
            両社に価格がある15本を1本ずつ売った場合の掲載価格の合計は、駿河屋が47,500円、ゲオが29,500円です。一方、New スーパーマリオブラザーズとゼルダの伝説 大地の汽笛は、駿河屋では価格の掲載がなく、ゲオでは50円でした。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=DS&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}、{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=%E3%83%9D%E3%82%B1%E3%83%83%E3%83%88%E3%83%A2%E3%83%B3%E3%82%B9%E3%82%BF%E3%83%BC', 'ゲオ宅配買取 買取価格検索')}（いずれも2026年12月16日確認）。同じ版どうしを比べています。「メールにてお見積」は、駿河屋の検索結果に価格が掲載されていない商品です。</p>
        </section>
        <section className="mb-12" id="pokewalker">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ポケモン ハートゴールド・ソウルシルバーは付属品で価格が変わります</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ソフト</th><th>ゲオ：同梱版</th><th>ゲオ：ソフトのみ</th><th>差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ハートゴールド"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"4,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ソウルシルバー"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"2,500円"}</td><td className="text-sm">{"3,500円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={muted}>
            駿河屋の商品名にも「ポケウォーカー同梱」と記載されています。売却の前に、ポケウォーカー（万歩計型の付属品）が手元にあるかをご確認ください。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=%E3%83%9D%E3%82%B1%E3%83%83%E3%83%88%E3%83%A2%E3%83%B3%E3%82%B9%E3%82%BF%E3%83%BC', 'ゲオ宅配買取 買取価格検索')}（2026年12月16日確認）。</p>
        </section>
        <section className="mb-12" id="distribution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />DSソフトの買取価格の分布（駿河屋・2026年12月16日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している1,256件に占める割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"300〜500円"}</td><td className="text-sm">{"264件"}</td><td className="text-sm">{"21.0%"}</td></tr>
                <tr><td className="font-bold text-sm">{"501〜1,000円"}</td><td className="text-sm">{"298件"}</td><td className="text-sm">{"23.7%"}</td></tr>
                <tr><td className="font-bold text-sm">{"1,001〜3,000円"}</td><td className="text-sm">{"448件"}</td><td className="text-sm">{"35.7%"}</td></tr>
                <tr><td className="font-bold text-sm">{"3,001〜10,000円"}</td><td className="text-sm">{"195件"}</td><td className="text-sm">{"15.5%"}</td></tr>
                <tr><td className="font-bold text-sm">{"10,001円以上"}</td><td className="text-sm">{"51件"}</td><td className="text-sm">{"4.1%"}</td></tr>
                <tr><td className="font-bold text-sm">{"メールにてお見積（価格の掲載なし）"}</td><td className="text-sm">{"1,024件"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=DS&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索（ゲーム・ソフト・価格の高い順）')}（2026年12月16日に全ページを取得）。商品の種類が「ニンテンドーDSソフト」の3,427件から、北米版・アジア版などの海外版1,147件を除いた2,280件を集計しています。成年向け商品は検索の初期設定で除かれています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の掲載率：</span>2,280件のうち価格が掲載されていたのは55.1%でした。残りは個別の見積もりになります。</li>
            <li>・<span className="font-bold" style={strong}>発売年による差：</span>発売年別の中央値は、2007年発売（207件）が1,000円、2009年発売（232件）が1,600円でした。</li>
            <li>・<span className="font-bold" style={strong}>海外版は別の商品：</span>北米版・EU版・韓国版など1,147件は別の商品として登録されており、上の集計には含めていません。</li>
          </ul>
        </section>
        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格が高いDSソフト（駿河屋の上位10件）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>ソフト名（駿河屋の記載）</th><th>発売日</th><th>買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1"}</td><td className="text-sm">{"ポケットモンスタープラチナ+ポケモンセンターオリジナルDS Lite ギラティナエディション スペシャルセット"}</td><td className="text-sm">{"2008/09/13"}</td><td className="text-sm">{"150,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2"}</td><td className="text-sm">{"ウィザードリィ アスタリスク ～緋色の封印～[修正版]"}</td><td className="text-sm">{"2005/12/29"}</td><td className="text-sm">{"41,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"3"}</td><td className="text-sm">{"イースDS/イースII DS SPECIAL BOX"}</td><td className="text-sm">{"2008/04/18"}</td><td className="text-sm">{"39,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"4"}</td><td className="text-sm">{"コロぱた"}</td><td className="text-sm">{"2009/12/24"}</td><td className="text-sm">{"35,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"5"}</td><td className="text-sm">{"弾爵 -ダンシャク-"}</td><td className="text-sm">{"2006/01/26"}</td><td className="text-sm">{"26,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"6"}</td><td className="text-sm">{"ポケットモンスター「ハートゴールド＆ソウルシルバー」エキスパートセット"}</td><td className="text-sm">{"2010/07/23"}</td><td className="text-sm">{"25,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"7"}</td><td className="text-sm">{"降魔霊符伝イヅナ弐"}</td><td className="text-sm">{"2007/11/29"}</td><td className="text-sm">{"22,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"8"}</td><td className="text-sm">{"八つ墓村"}</td><td className="text-sm">{"2009/04/23"}</td><td className="text-sm">{"21,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"9"}</td><td className="text-sm">{"どき魔女ぷらす"}</td><td className="text-sm">{"2009/07/30"}</td><td className="text-sm">{"20,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"10"}</td><td className="text-sm">{"キモかわE! [スペシャルパック]"}</td><td className="text-sm">{"2009/03/05"}</td><td className="text-sm">{"20,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=DS&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月16日確認）。発売日の記載がある国内版の市販品を対象とし、体験版・懸賞品・非売品は除いています。1位は「ニンテンドーDS Lite」本体が付いたセットです。</p>
        </section>
        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />査定で減額される条件（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・箱（ケース）・説明書など必須付属品が欠品している場合は、大幅な減額対象です。</li>
            <li>・同梱特典品のないものは減額対象です（限定版・同梱版で特に注意が必要です）。</li>
            <li>・カセットタイプのゲームは、はがき・チラシの有無は減額対象になりません（一部対象外の商品があります）。</li>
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
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>駿河屋で売るときの送料・通信買取手数料・入金までの日数と、口コミの傾向は<Link href="/review/surugaya/" style={linkStyle}>駿河屋のゲーム買取の評判と手数料</Link>で、公式の記載をもとにまとめています。</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/software/3ds-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSソフトの買取価格</p>
              <p className="text-xs" style={muted}>駿河屋とゲオの比較</p>
            </Link>
            <Link href="/software/wii-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiソフトの買取価格</p>
              <p className="text-xs" style={muted}>同梱版と単品の差</p>
            </Link>
            <Link href="/software/pokemon/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ポケモンソフトの買取</p>
              <p className="text-xs" style={muted}>シリーズ別の買取価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
