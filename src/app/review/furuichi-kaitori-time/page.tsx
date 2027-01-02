import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "古本市場の買取時間は何時まで？179店舗の営業時間と年末年始・受付が早く終わる店舗【2026年12月】";
const DESCRIPTION = "古本市場（ふるいち）の買取時間を、公式の店舗ページで2026年12月15日に確認しました。ゲームを買い取る179店舗の閉店時刻、受付が18時で終わる店舗、12月31日・元日の営業時間、持ち物と年齢の条件を整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["古本市場 買取 時間", "古本市場 営業時間", "ふるいち 買取 何時まで", "古本市場 買取 年齢", "古本市場 年末年始 営業時間"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/review/furuichi-kaitori-time/' },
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

// 古本市場公式 店舗一覧と183店舗の個別ページ（営業時間・特別営業時間・取扱商材・特記事項）を 2026-12-15 20時台に取得して集計

const faqs = [
  { q: "古本市場の買取は何時まで受け付けていますか？", a: "公式サイトに全店共通の締切時刻の記載はありません。ゲームを買い取る179店舗の平日の閉店時刻は、22時が102店舗、21時が64店舗、20時が11店舗、22時30分が2店舗でした（2026年12月15日確認。ふるいちイオンモール福津店のみ2026年12月31日確認）。伊丹店は買取受付が18時までと案内されています。" },
  { q: "古本市場の買取に予約は必要ですか？", a: "店頭買取は予約不要で、査定も無料と案内されています。商品と本人確認書類を持ち込むと番号札を渡され、査定が終わるまで店内で待つ流れです。" },
  { q: "大晦日や元日も買い取ってもらえますか？", a: "2026年12月31日に営業した店舗の多くは19時または20時までの営業で、2027年1月1日は12時開店の店舗が86店舗でした（店舗ページの特別営業時間・2026年12月31日再確認）。この特別営業は終了しています。次の年末年始の営業時間は、時期が近づいてから持ち込む店舗の店舗ページでご確認ください。" },
  { q: "高校生だけで売りに行けますか？", a: "高校在学中の方は、本人確認書類と保護者の買取同意書を持参し、保護者への電話確認ができれば売れると案内されています。中学生以下の方は保護者の同伴が必要です。" },
  { q: "宅配買取は年末年始も利用できますか？", a: "商品の発送は期間中も可能ですが、査定・電話受付・振込は2026年12月31日から2027年1月3日まで休止し、1月4日から順次再開すると案内されています。" },
];

export default function FuruichiKaitoriTimePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "古本市場の買取時間は何時まで？179店舗の営業時間と年末年始", datePublished: '2026-12-15', dateModified: '2026-12-15', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "レビュー", href: '/' }, { name: "古本市場の買取時間" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>店舗情報</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            古本市場の買取時間は何時まで？<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>179店舗の閉店時刻・年末年始の営業時間・持ち物【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            古本市場（ふるいち）の店頭買取は予約不要で、営業時間内に持ち込みます。ゲームを買い取る179店舗のうち102店舗は22時、64店舗は21時に閉店します。ただし、伊丹店のように買取の受付が18時で終わる店舗もあります。本ページでは公式の店舗ページを集計し、閉店時刻と年末年始の営業時間を整理しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（古本市場公式の店舗一覧・各店舗ページ・買取システムのご案内で同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：22時または21時までの店舗が9割以上ですが、受付が早く終わる店舗もあります</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>閉店時刻：</span>22時が102店舗、21時が64店舗、20時が11店舗、22時30分が2店舗です（平日）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>受付が早い店舗：</span>伊丹店は買取受付が10時〜18時までと案内されています。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>年末年始：</span>2026年12月31日は19時または20時に閉店した店舗が大半で、2027年1月1日は86店舗が12時開店でした（特別営業は終了）。宅配買取の査定・振込は1月4日から順次再開と案内されています。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>注意点：</span>買取受付の締切時刻について、全店共通の記載は確認できませんでした。点数が多い場合は事前の電話確認をおすすめします。</li>
          </ul>
        </section>

        <section className="mb-12" id="close">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />古本市場の閉店時刻と買取時間（店舗数の集計）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>平日の閉店時刻</th><th>店舗数</th><th>該当する店舗の例</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">22時30分</td><td className="text-sm">2店舗</td><td className="text-sm">ふるいちトップブックスMORIOKA店、ふるいちトレカパーク四条河原町店</td></tr>
                <tr><td className="text-sm font-bold">22時</td><td className="text-sm">102店舗</td><td className="text-sm">古本市場新琴似店、古本市場門真店など</td></tr>
                <tr><td className="text-sm font-bold">21時</td><td className="text-sm">64店舗</td><td className="text-sm">ふるいちのショッピングモール内の店舗など</td></tr>
                <tr><td className="text-sm font-bold">20時</td><td className="text-sm">11店舗</td><td className="text-sm">ふるいち千歳信濃店、ふるいちトップブックス諏訪中洲店など</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>公式の店舗一覧に掲載されている183店舗のうち、店舗ページでゲームの「買取」が取扱ありになっていた179店舗を集計しました。ふるいちイオンモール福津店は、12月15日の時点では営業時間の記載がありませんでしたが、12月31日の再確認で毎日10時〜21時と記載されていたため、21時に含めています。開店時刻は10時が144店舗、9時が34店舗、11時が1店舗です。</p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>店頭買取は予約不要と案内されていますが、買取の受付を閉店の何分前に締め切るかという全店共通の記載は、公式サイトでは確認できませんでした。公式の流れでは、持ち込んだ商品を預けて番号札を受け取り、査定が終わるまで店内で待ちます。点数が多いときは、閉店間際を避けるか、店舗に電話で受付時間を確認すると確実です。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.furu1.net/shop.html", "古本市場「店舗一覧」")}と各店舗ページ（{CHECKED}確認・集計は当サイト）、{ext("https://www.furu1.net/kaitori/sell.html", "古本市場「買取システムのご案内」")}。</p>
        </section>

        <section className="mb-12" id="limited">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />営業時間と買取の受付時間が違う店舗</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>店舗</th><th>営業時間</th><th>買取受付の記載</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">古本市場伊丹店（兵庫県）</td><td className="text-sm">10時〜22時</td><td className="text-sm">買取受付時間は10時〜18時まで（2026年7月13日付の記載）</td></tr>
                <tr><td className="text-sm font-bold">古本市場門真店（大阪府）</td><td className="text-sm">10時〜22時</td><td className="text-sm">金券は10時〜20時、ウイスキー・ブランデーは10時〜17時30分まで（ゲームについての時間の記載はなし）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>183店舗の特記事項を確認したところ、買取の受付時間について記載があったのはこの2店舗でした。伊丹店は閉店の4時間前に受付が終わるため、夕方以降に持ち込む場合は注意が必要です。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.furu1.net/shop/shop0014.html", "古本市場伊丹店")}、{ext("https://www.furu1.net/shop/shop0041.html", "古本市場門真店")}（いずれも{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="weekend">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />土日・祝日で営業時間が変わる店舗</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>開店が早くなる：</span>「ふるいちトップブックス」のうち16店舗は、平日が9時開店、土曜・日曜が8時開店です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>閉店が遅くなる：</span>ふるいちららぽーと富士見店は土曜・日曜、ふるいちイオンモール土岐店は金曜〜日曜の閉店が21時です（ほかの曜日は20時）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>曜日で変わらない：</span>残りの160店舗は、店舗一覧の営業時間が全曜日で同じでした。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.furu1.net/shop.html", "古本市場「店舗一覧」")}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="newyear">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />2026年12月31日・2027年1月1日の営業時間（終了した特別営業の記録）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>日付</th><th>営業時間</th><th>店舗数</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">12月31日</td><td className="text-sm">19時まで（10時開店）</td><td className="text-sm">96店舗</td></tr>
                <tr><td className="text-sm font-bold">12月31日</td><td className="text-sm">20時まで（10時または9時開店）</td><td className="text-sm">69店舗</td></tr>
                <tr><td className="text-sm font-bold">12月31日</td><td className="text-sm">18時または19時30分まで</td><td className="text-sm">5店舗</td></tr>
                <tr><td className="text-sm font-bold">12月31日</td><td className="text-sm">臨時休業</td><td className="text-sm">4店舗（千歳信濃・旭川宮前・稚内潮見・苫小牧桜木）</td></tr>
                <tr><td className="text-sm font-bold">1月1日</td><td className="text-sm">12時開店</td><td className="text-sm">86店舗（うち81店舗は22時まで）</td></tr>
                <tr><td className="text-sm font-bold">1月1日</td><td className="text-sm">8時〜10時開店</td><td className="text-sm">80店舗（うち38店舗は9時〜21時）</td></tr>
                <tr><td className="text-sm font-bold">1月1日</td><td className="text-sm">臨時休業</td><td className="text-sm">6店舗（千歳信濃・旭川宮前・稚内潮見・苫小牧桜木・トレカパーク三宮・ベクトル潮芦屋）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>ゲームを買い取る179店舗の「特別営業時間」を、2026年12月31日に店舗ページで再確認して集計したものです。店舗ページに記載がなかったのは、12月31日が5店舗、1月1日が7店舗で、通常どおりの営業かどうかは公式の記載からは判断できません。この特別営業は終了しています。1月2日以降に持ち込む場合の営業時間は、各店舗の店舗ページでご確認ください。</p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>宅配買取は12月31日から1月3日まで査定・電話受付・振込を休止し、1月4日から順次再開すると案内されています。商品の発送は期間中も可能で、年内の振込手続きは12月30日までです。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.furu1.net/shop.html", "古本市場 各店舗ページの「特別営業時間」")}、{ext("https://www.furu1.net/news/news_information/2026-2027-mail-in-hours", "「ふるいち宅配買取 年末年始の営業について」")}（特別営業時間は2026年12月31日、宅配買取の案内は{CHECKED}確認・店舗数の集計は当サイト）。</p>
        </section>

        <section className="mb-12" id="pref">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />都道府県別の店舗数（ゲームの買取に対応する179店舗）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>都道府県</th><th>店舗数</th><th>閉店時刻の内訳</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">大阪府</td><td className="text-sm">32店舗</td><td className="text-sm">22時29店舗・21時3店舗</td></tr>
                <tr><td className="text-sm font-bold">埼玉県</td><td className="text-sm">25店舗</td><td className="text-sm">22時16店舗・21時8店舗・20時1店舗</td></tr>
                <tr><td className="text-sm font-bold">兵庫県</td><td className="text-sm">16店舗</td><td className="text-sm">22時12店舗・21時3店舗・20時1店舗</td></tr>
                <tr><td className="text-sm font-bold">新潟県</td><td className="text-sm">11店舗</td><td className="text-sm">22時6店舗・21時4店舗・20時1店舗</td></tr>
                <tr><td className="text-sm font-bold">東京都</td><td className="text-sm">10店舗</td><td className="text-sm">22時6店舗・21時3店舗・20時1店舗</td></tr>
                <tr><td className="text-sm font-bold">岡山県</td><td className="text-sm">10店舗</td><td className="text-sm">22時8店舗・21時2店舗</td></tr>
                <tr><td className="text-sm font-bold">京都府</td><td className="text-sm">8店舗</td><td className="text-sm">22時30分1店舗・22時5店舗・21時2店舗</td></tr>
                <tr><td className="text-sm font-bold">愛知県</td><td className="text-sm">7店舗</td><td className="text-sm">22時1店舗・21時6店舗</td></tr>
                <tr><td className="text-sm font-bold">その他の22道県</td><td className="text-sm">60店舗</td><td className="text-sm">1〜6店舗ずつ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>トキワ荘通り店・同「蔵」・トレカパーク横浜西口店の3店舗は、店舗ページでゲームの買取が「取扱なし」と表示されていました。BRAND OFF 買取専門の鶴見店は取扱商材の表がなく、集計に含めていません。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.furu1.net/shop.html", "古本市場「店舗一覧」")}と各店舗ページ（{CHECKED}確認・平日の閉店時刻で集計）。</p>
        </section>

        <section className="mb-12" id="bring">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />持ち物と年齢の条件</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>売る人</th><th>必要なもの</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">18歳以上（高校在学中を除く）</td><td className="text-sm">本人確認書類の原本（運転免許証・マイナンバーカード・健康保険資格確認書・学生証など。氏名・生年月日・現住所の記載があり有効期限内のもの）</td></tr>
                <tr><td className="text-sm font-bold">18歳未満・高校在学中</td><td className="text-sm">本人確認書類、保護者の直筆と押印（シャチハタ以外）のある買取同意書、保護者への電話確認</td></tr>
                <tr><td className="text-sm font-bold">中学生以下</td><td className="text-sm">保護者の同伴と、保護者の本人確認書類</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>保護者への電話がつながらない場合は買い取れないと案内されています。マイナンバーの通知カードは本人確認書類として使えません。ほかの買取店の年齢条件は<Link href="/knowledge/age-restriction/" style={linkStyle}>ゲーム買取の年齢制限</Link>で整理しています。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.furu1.net/kaitori/sell.html", "古本市場「買取システムのご案内」")}、{ext("https://www.furu1.net/faq.html", "古本市場「よくあるご質問」")}（いずれも{CHECKED}確認）。</p>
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
            <Link href="/review/furuichi-campaign/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>古本市場の買取キャンペーン</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>まとめ売りの上乗せ額</p>
            </Link>
            <Link href="/compare/furuichi-vs-bookoff/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>古本市場とブックオフの比較</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>Switchソフト20本の価格と条件</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
