import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "古本市場の買取キャンペーン｜ソフト3本700円〜15本6,000円UP・PS4買取で5,000円クーポン【2026年12月15日確認】";
const DESCRIPTION = "古本市場（ふるいち）のゲーム買取キャンペーンを公式ページで2026年12月15日に確認しました。まとめ売りの本数別の上乗せ額と1本あたりの金額、PS5乗り換え応援キャンペーンの条件、特選タイトルの価格をゲオと比べて整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["古本市場 買取 キャンペーン", "ふるいち 買取 キャンペーン", "古本市場 まとめ売り キャンペーン", "古本市場 ゲーム 買取 アップ", "古本市場 PS4 買取 クーポン"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/review/furuichi-campaign/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月15日';
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 古本市場公式 game-campaign ページ（本文・キャンペーン画像）・news_campaign 一覧・ps5cp202612・kaitori/post を 2026-12-15 3時台に確認。ゲオは同時刻に価格検索

const faqs = [
  { q: "古本市場のゲーム買取キャンペーンはいつまでですか？", a: "ゲームソフト・まとめ売りキャンペーンは、2026年12月15日時点のキャンペーンページに終了日の記載がなく、予告なく変更となる場合があると案内されています。PS5乗り換え応援キャンペーンは2027年1月11日までで、クーポンの配布数に達すると期間中でも終了します。" },
  { q: "まとめ売りキャンペーンは何本から対象ですか？", a: "3本以上から対象です。3本以上で700円、6本以上で1,700円、10本以上で3,500円、15本以上で6,000円が上乗せされます。対象はSwitch 2・Switch・PS5・PS4のソフトで、店頭査定金額51円以上のものです。" },
  { q: "ふるいち宅配買取でもキャンペーンは使えますか？", a: "まとめ売りキャンペーンのページに「ふるいち宅配買取は対象外です」と記載されています。2026年12月15日時点で、宅配買取の案内ページにも宅配向けの買取キャンペーンの掲載はありませんでした。" },
  { q: "PS4を売るとPS5が安くなりますか？", a: "PS5乗り換え応援キャンペーンでは、PS4の買取が成立すると、対象の新品PS5本体（デジタル・エディション3種類）が5,000円（税込）引きになるクーポンが配布されます。PS4の買取とPS5の購入を同じ店舗で行う場合に限り有効です。" },
  { q: "ゲオのキャンペーンと比べてどちらが上乗せが大きいですか？", a: "15本ちょうどで比べると、古本市場は6,000円、ゲオ宅配買取（2027年1月3日まで）は6,500円です。10本では古本市場3,500円・ゲオ4,000円でした。ただし古本市場は店頭、ゲオは宅配買取のキャンペーンで、ソフトごとの買取価格も異なるため、合計額で比べることをおすすめします。" },
];

export default function FuruichiCampaignPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "古本市場の買取キャンペーン｜まとめ売りの上乗せ額とPS5乗り換え応援キャンペーン", datePublished: '2026-12-15', dateModified: '2026-12-15', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "レビュー", href: '/' }, { name: "古本市場の買取キャンペーン" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>キャンペーン情報</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            古本市場の買取キャンペーン<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>ソフトのまとめ売りは3本から上乗せ・PS4買取で5,000円クーポン【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            古本市場（ふるいち）の店頭では、Switch 2・Switch・PS5・PS4のゲームソフトをまとめて売ると、3本以上で700円、15本以上で6,000円が上乗せされるキャンペーンを案内しています。あわせて、2027年1月11日まではPS4本体の買取とPS5の購入を組み合わせたクーポンのキャンペーンも実施中です。本ページでは公式ページの条件を整理し、1本あたりの金額を当サイトで計算しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（古本市場公式のゲーム買取ページ・キャンペーン画像・セール・キャンペーン一覧・PS5乗り換え応援キャンペーンのお知らせで同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <GeoTakuhaiNotice />
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：ソフトは15本以上まとめると1本あたりの上乗せが最も大きくなります</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>まとめ売り：</span>3本以上700円・6本以上1,700円・10本以上3,500円・15本以上6,000円UP。1本あたりに直すと233円から400円です。店頭限定で、ふるいち宅配買取は対象外です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>対象：</span>Switch 2・Switch・PS5・PS4のソフトで、店頭査定金額51円以上のものです。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS5乗り換え応援：</span>2027年1月11日まで。PS4の買取成立で対象の新品PS5が5,000円引きになるクーポン、または新品PS5購入でPS4買取に使える5,000円UPクーポンが配布されます（同じ店舗での利用に限る）。</li>
          </ul>
        </section>

        <section className="mb-12" id="matome">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームソフト・まとめ売りキャンペーンの本数別の上乗せ額</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本数</th><th>古本市場の上乗せ額</th><th>1本あたり（当サイト計算）</th><th>参考：ゲオ宅配買取（2027年1月3日まで）</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">3本以上</td><td className="text-sm">700円</td><td className="text-sm">233円</td><td className="text-sm">—</td></tr>
                <tr><td className="text-sm font-bold">6本以上</td><td className="text-sm">1,700円</td><td className="text-sm">283円</td><td className="text-sm">5本で1,800円</td></tr>
                <tr><td className="text-sm font-bold">10本以上</td><td className="text-sm">3,500円</td><td className="text-sm">350円</td><td className="text-sm">10本で4,000円</td></tr>
                <tr><td className="text-sm font-bold">15本以上</td><td className="text-sm">6,000円</td><td className="text-sm">400円</td><td className="text-sm">15本で6,500円</td></tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>対象機種：</span>Nintendo Switch 2・Nintendo Switch・PS5・PS4のゲームソフトです。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>対象になるソフト：</span>店頭査定金額51円以上の商品が対象です。商品状態によっては対象外になる場合があります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>対象外：</span>ふるいち宅配買取は対象外です。一部店舗もキャンペーン対象外・買取取扱い対象外になります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>期間：</span>キャンペーンページに終了日の記載はなく、「予告なく変更となる場合がございます」と案内されています。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>本数別の金額は、キャンペーンページの画像（「15点以上まとめ売りで最大6000円買取金額UP」）に記載されている内容です。1本あたりの金額は上乗せ額を本数の下限で割った当サイトの計算で、ちょうどその本数で売った場合の値です。ゲオの金額は<Link href="/review/geo-campaign/" style={linkStyle}>ゲオ買取キャンペーン</Link>で12月9日に確認した宅配買取の条件で、区切りの本数が異なるため参考として並べています。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.furu1.net/kaitori/sell_game/game-campaign", "古本市場「高価買取情報（Switch2・Switch・PS5・PS4ソフト・まとめ売りキャンペーン）」")}、{ext("https://www.furu1.net/storage/kaitori/sell_game/game-campaign/%E8%B2%B7%E5%8F%96%E9%87%91%E9%A1%8DUP%E3%82%AD%E3%83%A3%E3%83%B3%E3%83%9A%E3%83%BC%E3%83%B32.jpg", "同ページのキャンペーン画像")}（いずれも{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="tokusen">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />キャンペーンページの「特選タイトル」の買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル</th><th>古本市場の掲載価格</th><th>ゲオ宅配（同名のSwitch版）</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">大乱闘スマッシュブラザーズ SPECIAL</td><td className="text-sm">3,800円</td><td className="text-sm">3,000円</td></tr>
                <tr><td className="text-sm font-bold">スーパーマリオパーティ ジャンボリー</td><td className="text-sm">3,300円</td><td className="text-sm">3,000円</td></tr>
                <tr><td className="text-sm font-bold">スーパーマリオブラザーズ ワンダー</td><td className="text-sm">2,100円</td><td className="text-sm">2,000円</td></tr>
                <tr><td className="text-sm font-bold">マリオパーティ スーパースターズ</td><td className="text-sm">1,100円</td><td className="text-sm">1,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>古本市場の特選タイトルには機種の表記がないため、ゲオは同名のNintendo Switch版の価格を並べています。4本とも古本市場の掲載価格がゲオより100〜800円高い結果でした。ただし古本市場の掲載価格は「買取上限金額」で、お支払い金額は店頭の査定で決まります。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.furu1.net/kaitori/sell_game/game-campaign", "古本市場 ゲーム買取ページ")}、ゲオ宅配買取「買取価格検索」（いずれも{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="ps5">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS5乗り換え応援キャンペーン（2027年1月11日まで）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>内容1：</span>対象の新品PS5を購入すると、PS4本体の買取時に使える5,000円の買取金額UPクーポンが配布されます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>内容2：</span>PS4の買取が成立すると、対象の新品PS5本体が5,000円（税込）引きになるクーポンが配布されます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>対象のPS5：</span>PlayStation 5 デジタル・エディション 日本語専用（CFI-2200B01）、同 DualSense ダブルパック（CFIJ-10032）、同 ミッドナイト ブラック（CFI-2200B02S）です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>条件：</span>PS4の買取とPS5の購入を同じ店舗で行う場合に限り有効です。配布数に達すると期間中でも終了し、複数枚の配布・使用はできません。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>PS4本体の各社の買取価格は<Link href="/hardware/ps4/" style={linkStyle}>PS4の買取価格</Link>で比較しています。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.furu1.net/news/news_campaign/ps5cp202612", "古本市場「PS5乗り換え応援キャンペーン開催中」")}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="list">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />12月15日時点の古本市場のキャンペーン一覧</h2>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>古本市場の「セール・キャンペーン」一覧に{CHECKED}時点で掲載されていたもののうち、ゲームの買取に関係するのは上の2つです。ほかはクリスマスセール（12月25日まで）、新店のオープンセール、PlayStationのブラックフライデーセール（12月2日で終了）、Switch 2・Switchの新品ソフトの購入促進キャンペーン（2027年1月11日まで）など、購入向けのキャンペーンでした。また、ふるいち宅配買取の案内ページに宅配向けの買取キャンペーンの掲載はありませんでした。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.furu1.net/news/news_campaign.html", "古本市場「セール・キャンペーン」一覧")}、{ext("https://www.furu1.net/kaitori/post", "ふるいち宅配買取のご案内")}（いずれも{CHECKED}確認）。</p>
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
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>関連記事</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/review/furuichi/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>古本市場のゲーム買取の評判</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>店頭と宅配買取の条件</p>
            </Link>
            <Link href="/review/geo-campaign/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲオ買取キャンペーン</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体10%UP・ソフトの本数別UP</p>
            </Link>
            <Link href="/compare/furuichi-vs-bookoff/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>古本市場とブックオフの比較</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>Switchソフト20本の価格差</p>
            </Link>
            <Link href="/review/furuichi-kaitori-time/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>古本市場の買取時間</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>179店舗の閉店時刻と年末年始</p>
            </Link>
            <Link href="/knowledge/bulk/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲームの大量売却</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>まとめて売る方法</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
