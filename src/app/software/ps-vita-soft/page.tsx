import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "PS Vitaソフトの買取価格｜限定版と通常版256組の差と駿河屋・ゲオ比較【2026年12月】";
const DESCRIPTION = "PS Vitaソフトの買取価格を駿河屋の公式買取検索で国内版1,460件確認しました。中央値は1,600円です。限定版と通常版256組の価格差、ゲオとの比較14本、高額ソフト10本を掲載しています（2026年12月17日確認）。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps vita ソフト 買取", "PS Vita ソフト 買取価格", "ヴィータ ソフト 買取", "vita ソフト 高く売れる", "PS Vita 限定版 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/ps-vita-soft/' },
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
  { q: "PS Vitaのソフトはいくらで売れますか？", a: "2026年12月17日に駿河屋の公式買取検索で確認した国内版1,460件のうち、価格が掲載されていた1,222件の中央値は1,600円でした。1,000円以下のソフトは391件、10,001円以上は37件です。" },
  { q: "限定版は通常版より高く売れますか？", a: "駿河屋で両方に価格が掲載されていた256組のうち、237組は限定版のほうが高い価格でした。一方で、通常版のほうが高いものも11組あります。" },
  { q: "駿河屋とゲオはどちらが高いですか？", a: "12月17日に版を照合した14本では、すべて駿河屋の掲載価格が上回りました。ただし、駿河屋で価格が掲載されていないソフトもあります。" },
  { q: "本体とソフトは一緒に売れますか？", a: "駿河屋・ゲオとも、本体とソフトの両方を買取価格検索に掲載しています。本体の価格は「PS Vitaの買取価格」のページをご覧ください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS Vitaソフトの買取価格｜限定版と通常版の差と駿河屋・ゲオの比較", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "PS Vitaソフト 買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS Vitaソフトの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の国内版1,460件を集計し、限定版と通常版の差とゲオとの差を確認【2026年12月17日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS Vitaソフトの買取価格は、2026年12月17日の駿河屋の公式買取検索で、価格が掲載されていた国内版1,222件の中央値が1,600円でした。限定版の価格は通常版の約1.6倍（256組の中央値）です。ゲオと版を照合した14本は、すべて駿河屋の掲載価格が上回りました。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月17日（価格は同日に駿河屋の公式買取検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>結論：中央値は1,600円、限定版は通常版の約1.6倍です</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の分布：</span>国内版1,460件のうち、価格の掲載は1,222件（中央値1,600円・最低300円）でした。</li>
            <li>・<span className="font-bold" style={strong}>限定版と通常版：</span>両方に価格がある256組のうち、237組で限定版が高い結果でした。</li>
            <li>・<span className="font-bold" style={strong}>ゲオとの比較：</span>照合した14本は、すべて駿河屋が高い結果でした。</li>
            <li>・<span className="font-bold" style={strong}>発売年：</span>2019〜2020年発売の中央値は3,000円で、最も高い結果でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="limited">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />限定版と通常版の買取価格の差（駿河屋）</h2>
          <p className="text-sm mt-4" style={muted}>
            駿河屋で「限定版」と「通常版」の両方に価格が掲載されていたPS Vitaソフトは256組ありました。限定版のほうが高いものが237組、同額が8組、通常版のほうが高いものが11組です。限定版の価格は通常版の約1.6倍（中央値）で、差額の中央値は750円でした。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル（差額の大きい10組）</th><th>限定版</th><th>通常版</th><th>差額</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"シルヴァリオ トリニティ -Beyond the Horizon-"}</td><td className="text-sm">{"21,000円"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"13,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"シュタインズ・ゲート ダブルパック"}</td><td className="text-sm">{"14,000円"}</td><td className="text-sm">{"3,200円"}</td><td className="text-sm">{"10,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"終わる世界とバースデイ"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"6,700円"}</td><td className="text-sm">{"8,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"フレラバ ～Friend to Lover～"}</td><td className="text-sm">{"9,600円"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"7,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"新装版 魔法使いとご主人様"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"8,900円"}</td><td className="text-sm">{"6,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"萌え萌え大戦争☆げんだいばーん++(ぷらすぷらす)"}</td><td className="text-sm">{"10,000円"}</td><td className="text-sm">{"4,000円"}</td><td className="text-sm">{"6,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"なないろリンカネーション"}</td><td className="text-sm">{"8,700円"}</td><td className="text-sm">{"2,800円"}</td><td className="text-sm">{"5,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"源氏恋絵巻"}</td><td className="text-sm">{"10,000円"}</td><td className="text-sm">{"4,800円"}</td><td className="text-sm">{"5,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"もっと姉、ちゃんとしようよっ! +PLUS"}</td><td className="text-sm">{"8,500円"}</td><td className="text-sm">{"3,400円"}</td><td className="text-sm">{"5,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"IA・VT -COLORFUL-"}</td><td className="text-sm">{"5,800円"}</td><td className="text-sm">{"700円"}</td><td className="text-sm">{"5,100円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSVita&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。題名が同じで、末尾の版の表記（限定版・初回限定版・初回生産限定版／通常版）だけが異なる登録を組み合わせています。</p>
        </section>
        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />駿河屋とゲオの買取価格の比較（2026年12月17日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル</th><th>駿河屋</th><th>ゲオ（宅配）</th><th>差額</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"英雄伝説 空の軌跡 the 3rd Evolution（限定版）"}</td><td className="text-sm">{"7,600円"}</td><td className="text-sm">{"3,500円"}</td><td className="text-sm">{"4,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"英雄伝説 空の軌跡 the 3rd Evolution（通常版）"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"2,500円"}</td><td className="text-sm">{"2,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"英雄伝説 空の軌跡SC Evolution（限定版）"}</td><td className="text-sm">{"3,600円"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"2,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"英雄伝説 空の軌跡SC Evolution（通常版）"}</td><td className="text-sm">{"2,400円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"1,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"英雄伝説 空の軌跡FC Evolution（限定版）"}</td><td className="text-sm">{"2,200円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"1,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アンジェリーク ルトゥール 20thアニバーサリーBOX"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"4,000円"}</td><td className="text-sm">{"9,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アンジェリーク ルトゥール（通常版）"}</td><td className="text-sm">{"1,900円"}</td><td className="text-sm">{"100円"}</td><td className="text-sm">{"1,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"リディー＆スールのアトリエ アトリエ20周年ボックス"}</td><td className="text-sm">{"14,000円"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"12,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ネルケと伝説の錬金術士たち 20周年記念ボックス"}</td><td className="text-sm">{"5,900円"}</td><td className="text-sm">{"4,000円"}</td><td className="text-sm">{"1,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"STEINS;GATE ELITE（完全受注生産限定版）"}</td><td className="text-sm">{"3,400円"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"1,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SOUL SACRIFICE DELTA"}</td><td className="text-sm">{"1,700円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"1,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"朧村正"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"討鬼伝2 トレジャーBOX"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"1,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ダンガンロンパV3 超高校級の限定BOX"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"100円"}</td><td className="text-sm">{"1,900円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSVita&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}、{ext('https://buy.geo-online.co.jp/search/', 'ゲオ宅配買取の買取価格検索')}（いずれも2026年12月17日確認）。版の表記を照合できたソフトのうち14本を掲載しています。</p>
          <p className="text-sm mt-4" style={muted}>
            比較した14本は、すべて駿河屋の掲載価格が上回りました。ただし、駿河屋では「メールにてお見積」と表示され価格が掲載されていないソフトもあります。たとえば「ペルソナ4 ザ・ゴールデン」と「絶対絶望少女 ダンガンロンパ Another Episode」は、ゲオでは50円と掲載されていますが、駿河屋では価格の掲載がありませんでした。送料や振込の条件は店ごとに異なるため、合計額で比べることをおすすめします。
          </p>
        </section>
        <section className="mb-12" id="distribution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS Vitaソフトの買取価格の分布（駿河屋・2026年12月17日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している1,222件に占める割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"300〜500円"}</td><td className="text-sm">{"129件"}</td><td className="text-sm">{"10.6%"}</td></tr>
                <tr><td className="font-bold text-sm">{"501〜1,000円"}</td><td className="text-sm">{"262件"}</td><td className="text-sm">{"21.4%"}</td></tr>
                <tr><td className="font-bold text-sm">{"1,001〜3,000円"}</td><td className="text-sm">{"564件"}</td><td className="text-sm">{"46.2%"}</td></tr>
                <tr><td className="font-bold text-sm">{"3,001〜10,000円"}</td><td className="text-sm">{"230件"}</td><td className="text-sm">{"18.8%"}</td></tr>
                <tr><td className="font-bold text-sm">{"10,001円以上"}</td><td className="text-sm">{"37件"}</td><td className="text-sm">{"3.0%"}</td></tr>
                <tr><td className="font-bold text-sm">{"メールにてお見積（価格の掲載なし）"}</td><td className="text-sm">{"238件"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSVita&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日に全ページを取得）。商品の種類が「PSVITAソフト」の1,868件から、アジア版・北米版などの海外版404件と、本体同梱品・体験版などの登録4件を除いた1,460件を集計しています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>3,000円以下が約8割：</span>価格を掲載している1,222件のうち955件（78.2%）が3,000円以下でした。</li>
            <li>・<span className="font-bold" style={strong}>廉価版：</span>題名に「Best」「廉価」「お買い得版」などの表記があるソフトは、価格を掲載している72件の中央値が800円でした。</li>
          </ul>
        </section>
        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格が高いPS Vitaソフト（駿河屋の上位10件）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>ソフト名（駿河屋の記載）</th><th>発売日</th><th>買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1"}</td><td className="text-sm">{"デモンゲイズ2 Global Edition"}</td><td className="text-sm">{"2017/12/14"}</td><td className="text-sm">{"33,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2"}</td><td className="text-sm">{"金色のコルダ3 あの夏の僕たちのすべてBOX"}</td><td className="text-sm">{"2018/09/20"}</td><td className="text-sm">{"28,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"3"}</td><td className="text-sm">{"ハローキティといっしょ!ブロッククラッシュV"}</td><td className="text-sm">{"2012/06/07"}</td><td className="text-sm">{"23,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"4"}</td><td className="text-sm">{"アドベンチャー・タイム ネームレス王国の3人のプリンセス"}</td><td className="text-sm">{"2016/12/15"}</td><td className="text-sm">{"23,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"5"}</td><td className="text-sm">{"ロミオ VS ジュリエット 全巻パック[通常版]"}</td><td className="text-sm">{"2015/08/20"}</td><td className="text-sm">{"22,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"6"}</td><td className="text-sm">{"シルヴァリオ トリニティ -Beyond the Horizon- [初回限定版]"}</td><td className="text-sm">{"2019/03/28"}</td><td className="text-sm">{"21,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"7"}</td><td className="text-sm">{"ロミオ VS ジュリエット 全巻パック[限定版]"}</td><td className="text-sm">{"2015/08/20"}</td><td className="text-sm">{"21,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"8"}</td><td className="text-sm">{"雷子 応援セット"}</td><td className="text-sm">{"2016/04/21"}</td><td className="text-sm">{"19,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"9"}</td><td className="text-sm">{"うたわれるもの 散りゆく者への子守唄 アクアプラスリミテッドボックス"}</td><td className="text-sm">{"2018/04/26"}</td><td className="text-sm">{"19,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"10"}</td><td className="text-sm">{"新装版ハートの国のアリス [限定版]"}</td><td className="text-sm">{"2015/07/30"}</td><td className="text-sm">{"19,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSVita&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月17日確認）。発売日の記載がある国内版を対象とし、本体を含む商品は除いています。</p>
        </section>
        <section className="mb-12" id="year">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />発売年別の買取価格の中央値（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>発売年</th><th>件数（価格の掲載あり）</th><th>中央値</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"2011〜2012年"}</td><td className="text-sm">{"75件"}</td><td className="text-sm">{"1,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2013〜2014年"}</td><td className="text-sm">{"282件"}</td><td className="text-sm">{"1,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2015〜2016年"}</td><td className="text-sm">{"474件"}</td><td className="text-sm">{"1,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2017〜2018年"}</td><td className="text-sm">{"318件"}</td><td className="text-sm">{"1,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2019〜2020年"}</td><td className="text-sm">{"69件"}</td><td className="text-sm">{"3,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：同上（2026年12月17日確認）。発売日の記載があるソフトを集計しています。</p>
          <p className="text-sm mt-4" style={muted}>
            発売年が新しいほど中央値が高く、2019〜2020年は3,000円でした。2011〜2012年の1,100円の約2.7倍です。
          </p>
        </section>
        <section className="mb-12" id="check">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に確認すること</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>限定版の同梱物：</span>同梱特典品がないものは減額対象です。限定版は、外箱・ドラマCD・冊子などがそろっているかを確認してください。</li>
            <li>・<span className="font-bold" style={strong}>ケース・説明書：</span>必須付属品がない場合は、大幅な減額対象です。ゲームカードだけの価格は確認できませんでした。</li>
            <li>・<span className="font-bold" style={strong}>海外版：</span>駿河屋には海外版が404件登録され、国内版とは別の価格が付いています。</li>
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
            <Link href="/hardware/ps-vita/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS Vita本体の買取</p>
              <p className="text-xs" style={muted}>カラー別の買取価格と2店の比較</p>
            </Link>
            <Link href="/software/psp-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPソフトの買取</p>
              <p className="text-xs" style={muted}>駿河屋の価格分布と上位10本</p>
            </Link>
            <Link href="/software/ps3-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3ソフトの買取</p>
              <p className="text-xs" style={muted}>価格分布とゲオとの比較</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
