import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "PS3ソフトの買取価格｜駿河屋1,562件の価格分布とゲオとの比較14本【2026年12月】";
const DESCRIPTION = "PS3ソフトの買取価格を駿河屋の公式買取検索で国内版1,562件確認し、価格帯ごとの件数、上位10本、限定版と通常版の差をまとめました。同じ版で価格を確認できた14本はゲオとも比較しています（2026年12月16日確認）。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps3 ソフト 買取", "ps3 ソフト 買取価格", "ps3 ソフト 高く売れる", "ps3 ソフト プレミア", "プレステ3 ソフト 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/ps3-soft/' },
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
  { q: "PS3ソフトの買取価格はいくらですか？", a: "2026年12月16日に駿河屋の公式買取検索で確認した国内版のPS3ソフト1,562件のうち、価格が掲載されていた803件の中央値は1,200円でした。1,001〜3,000円が309件で最も多く、1,000円以下は361件です。" },
  { q: "一番高く売れるPS3ソフトは何ですか？", a: "同日の駿河屋の掲載価格で最も高い国内版は「ファイナルファンタジー 25th ANNIVERSARY ULTIMATE BOX」の43,000円でした。「メタルギアソリッド5 ファントム・ペイン プレミアムパッケージ」35,000円が続きます。" },
  { q: "駿河屋とゲオではどちらが高く売れますか？", a: "同じ版で両社の価格を確認できた14本では、すべて駿河屋のほうが高い掲載価格でした。実際の査定額は、付属品の有無や状態によって変わります。" },
  { q: "グランツーリスモ5や龍が如くの通常版はいくらですか？", a: "12月16日時点では、グランツーリスモ5の通常版、龍が如く3・4・5の通常版は、駿河屋の買取検索で「メールにてお見積」と表示され、価格は掲載されていませんでした。グランツーリスモ6の通常版は、駿河屋1,300円・ゲオ50円です。" },
  { q: "ディスクに傷があっても売れますか？", a: "駿河屋の減額基準リストでは、ディスクタイプのゲームについて、ディスクに修復不可能なキズがあるものは買取不可とされています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS3ソフトの買取価格｜駿河屋の価格分布とゲオとの比較", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "PS3ソフト 買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS3（プレイステーション3）ソフトの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の国内版1,562件を価格帯別に集計し、限定版と通常版の差・ゲオとの差を確認【2026年12月16日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS3ソフトの買取価格は、2026年12月16日の駿河屋の公式買取検索で、価格が掲載されていた国内版803件の中央値が1,200円でした。上位は限定版・記念ボックスが中心です。同じ版を比べると、駿河屋とゲオの掲載価格には大きな差がありました。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月16日（価格は同日に駿河屋・ゲオの公式買取価格検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>結論：中央値は1,200円、限定版は店舗による差が特に大きくなります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の分布：</span>国内版1,562件のうち、価格の掲載は803件（中央値1,200円・最低300円）、「メールにてお見積」は759件でした。</li>
            <li>・<span className="font-bold" style={strong}>店舗の差：</span>両社に同じ版の価格があった14本は、すべて駿河屋のほうが高い掲載価格でした。</li>
            <li>・<span className="font-bold" style={strong}>最も差が大きい例：</span>ファイナルファンタジー 25th ANNIVERSARY ULTIMATE BOXは、駿河屋43,000円・ゲオ5,000円です。</li>
            <li>・<span className="font-bold" style={strong}>通常版：</span>メタルギア ソリッド5 ファントム・ペインや龍が如く5などの通常版は、駿河屋に価格の掲載がありませんでした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />駿河屋とゲオの買取価格の比較（14本）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ソフト名</th><th>駿河屋</th><th>ゲオ（宅配買取）</th><th>高いほう</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ファイナルファンタジー 25th ANNIVERSARY ULTIMATE BOX"}</td><td className="text-sm">{"43,000円"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"バイオハザード 15th Anniversary BOX"}</td><td className="text-sm">{"18,000円"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"アンチャーテッド 砂漠に眠るアトランティス（DUALSHOCK3同梱版）"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"テイルズ オブ グレイセス エフ ウィンドル国王親書パッケージ"}</td><td className="text-sm">{"7,900円"}</td><td className="text-sm">{"300円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"テイルズ オブ ベルセリア ララビットマーケット特装版"}</td><td className="text-sm">{"3,300円"}</td><td className="text-sm">{"1,500円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"バイオハザード クロニクルズ HDセレクション"}</td><td className="text-sm">{"3,200円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"テイルズ オブ エクシリア2 きゅんキャラパック"}</td><td className="text-sm">{"2,500円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"メタルギア ソリッド レガシーコレクション"}</td><td className="text-sm">{"2,300円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"キングダム ハーツ スターターパック HD 1.5+2.5 リミックス"}</td><td className="text-sm">{"1,900円"}</td><td className="text-sm">{"50円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"ICO/ワンダと巨像 Limited Box"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"100円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"グランツーリスモ6"}</td><td className="text-sm">{"1,300円"}</td><td className="text-sm">{"50円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"メタルギア ソリッド ピースウォーカー HD（the Best）"}</td><td className="text-sm">{"1,200円"}</td><td className="text-sm">{"50円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"メタルギア ソリッド HDエディション（the Best）"}</td><td className="text-sm">{"900円"}</td><td className="text-sm">{"50円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
                <tr><td className="font-bold text-sm">{"戦国BASARA4 皇 衣装21式道楽箱"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"50円"}</td><td className="text-sm">{"駿河屋"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={muted}>
            14本の合計は、駿河屋が104,100円、ゲオが10,950円です。限定版や記念ボックスは、1店舗の価格だけで決めず、複数の店舗の掲載価格を見比べることをおすすめします。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PS3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}、{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=PS3', 'ゲオ宅配買取 買取価格検索')}（いずれも2026年12月16日確認）。両社で同じ版と確認できたソフトのみを掲載しています。</p>
        </section>
        <section className="mb-12" id="distribution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS3ソフトの買取価格の分布（駿河屋・2026年12月16日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している803件に占める割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"300〜500円"}</td><td className="text-sm">{"180件"}</td><td className="text-sm">{"22.4%"}</td></tr>
                <tr><td className="font-bold text-sm">{"501〜1,000円"}</td><td className="text-sm">{"181件"}</td><td className="text-sm">{"22.5%"}</td></tr>
                <tr><td className="font-bold text-sm">{"1,001〜3,000円"}</td><td className="text-sm">{"309件"}</td><td className="text-sm">{"38.5%"}</td></tr>
                <tr><td className="font-bold text-sm">{"3,001〜10,000円"}</td><td className="text-sm">{"113件"}</td><td className="text-sm">{"14.1%"}</td></tr>
                <tr><td className="font-bold text-sm">{"10,001円以上"}</td><td className="text-sm">{"20件"}</td><td className="text-sm">{"2.5%"}</td></tr>
                <tr><td className="font-bold text-sm">{"メールにてお見積（価格の掲載なし）"}</td><td className="text-sm">{"759件"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PS3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索（ゲーム・ソフト・価格の高い順）')}（2026年12月16日に全ページを取得）。商品の種類が「PS3ソフト」の3,459件から、北米版・アジア版などの海外版1,897件を除いた1,562件を集計しています。成年向け商品は検索の初期設定で除かれています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の掲載率：</span>1,562件のうち価格が掲載されていたのは51.4%で、ほぼ半数が個別の見積もりでした。</li>
            <li>・<span className="font-bold" style={strong}>発売年による差：</span>発売年別の中央値は、2009年発売（50件）が775円、2014年発売（97件）が1,700円でした。</li>
            <li>・<span className="font-bold" style={strong}>海外版が多い：</span>PS3ソフトとして登録されている3,459件のうち、1,897件は北米版・アジア版などの海外版で、上の集計には含めていません。</li>
          </ul>
        </section>
        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格が高いPS3ソフト（駿河屋の上位10件）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>ソフト名（駿河屋の記載）</th><th>発売日</th><th>買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1"}</td><td className="text-sm">{"ファイナルファンタジー 25th ANNIVERSARY ULTIMATE BOX"}</td><td className="text-sm">{"2012/12/20"}</td><td className="text-sm">{"43,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2"}</td><td className="text-sm">{"メタルギアソリッド5 ファントム・ペイン プレミアムパッケージ"}</td><td className="text-sm">{"2015/09/02"}</td><td className="text-sm">{"35,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"3"}</td><td className="text-sm">{"DEAD OR ALIVE5 ULTIMATE かすみちゃんブルー＆紅葉レッド 最強パッケージ"}</td><td className="text-sm">{"2013/09/05"}</td><td className="text-sm">{"33,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"4"}</td><td className="text-sm">{"ストライダー飛竜 特A級 LIMITED EDITION"}</td><td className="text-sm">{"2014/02/22"}</td><td className="text-sm">{"25,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"5"}</td><td className="text-sm">{"ダンジョンズ＆ドラゴンズ -ミスタラ英雄戦記- [e-CAPCON限定版]"}</td><td className="text-sm">{"2013/08/22"}</td><td className="text-sm">{"24,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"6"}</td><td className="text-sm">{"アドベンチャー・タイム ネームレス王国の3人のプリンセス"}</td><td className="text-sm">{"2016/12/15"}</td><td className="text-sm">{"23,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"7"}</td><td className="text-sm">{"ファイナルファンタジー XIII -LIGHTNING ULTIMATE BOX-"}</td><td className="text-sm">{"2013/11/21"}</td><td className="text-sm">{"22,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"8"}</td><td className="text-sm">{"BIOHAZARD(バイオハザード)15th Anniversary BOX"}</td><td className="text-sm">{"2011/09/09"}</td><td className="text-sm">{"18,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"9"}</td><td className="text-sm">{"ドラゴンズドグマ LIMITED EDITION"}</td><td className="text-sm">{"2012/05/24"}</td><td className="text-sm">{"17,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"10"}</td><td className="text-sm">{"アンチャーテッド 砂漠に眠るアトランティス -オリジナル DUALSHOCK3 同梱版-"}</td><td className="text-sm">{"2011/11/02"}</td><td className="text-sm">{"16,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PS3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月16日確認）。発売日の記載がある国内版の市販品を対象とし、体験版・懸賞品・非売品は除いています。</p>
        </section>
        <section className="mb-12" id="editions">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />限定版と通常版の価格差（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル</th><th>限定版の名称</th><th>限定版の価格</th><th>通常版の価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"メタルギア ソリッド5 ファントム・ペイン"}</td><td className="text-sm">{"プレミアムパッケージ"}</td><td className="text-sm">{"35,000円"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"ダンジョンズ＆ドラゴンズ ミスタラ英雄戦記"}</td><td className="text-sm">{"e-CAPCON限定版"}</td><td className="text-sm">{"24,000円"}</td><td className="text-sm">{"9,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ストライダー飛竜"}</td><td className="text-sm">{"特A級 LIMITED EDITION"}</td><td className="text-sm">{"25,000円"}</td><td className="text-sm">{"6,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"バイオハザード HDリマスター"}</td><td className="text-sm">{"COMPLETE EDITION（イーカプコン限定）"}</td><td className="text-sm">{"14,000円"}</td><td className="text-sm">{"1,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"バイオハザード5"}</td><td className="text-sm">{"LIMITED EDITION"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"DARK SOULS II"}</td><td className="text-sm">{"コレクターズエディション"}</td><td className="text-sm">{"6,700円"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"グランツーリスモ6"}</td><td className="text-sm">{"15周年アニバーサリーボックス"}</td><td className="text-sm">{"1,300円"}</td><td className="text-sm">{"1,300円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={muted}>
            限定版が必ず高いとは限りません。グランツーリスモ6は、15周年アニバーサリーボックスも通常版も1,300円でした。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PS3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月16日確認）。</p>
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
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>駿河屋で売るときの送料・通信買取手数料・入金までの日数と、口コミの傾向は<Link href="/review/surugaya/" style={linkStyle}>駿河屋のゲーム買取の評判と手数料</Link>で、公式の記載をもとにまとめています。</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/hardware/ps3/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の買取価格</p>
              <p className="text-xs" style={muted}>本体の買取価格</p>
            </Link>
            <Link href="/software/ps2-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS2ソフトの買取価格</p>
              <p className="text-xs" style={muted}>駿河屋6,284件の価格分布</p>
            </Link>
            <Link href="/software/psp-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPソフトの買取価格</p>
              <p className="text-xs" style={muted}>駿河屋の価格分布と上位10本</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
