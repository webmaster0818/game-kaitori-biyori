import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox'
import GameBrotherCta from '@/components/GameBrotherCta';

// 2026年12月2日にゲーム買取ブラザーズ公式（トップ・運営会社/特定商取引記載・よくある質問・宅配買取の流れ・選ばれる9の理由）を開いて確認した内容のみを掲載
const CHECKED = '2026年12月30日';
const OFFICIAL = 'https://game-brother.com/';
const COMPANY_URL = 'https://game-brother.com/%E9%81%8B%E5%96%B6%E4%BC%9A%E7%A4%BE-%E7%89%B9%E5%AE%9A%E5%95%86%E5%8F%96%E5%BC%95%E8%A8%98%E8%BC%89';
const FAQ_URL = 'https://game-brother.com/%E3%82%88%E3%81%8F%E3%81%82%E3%82%8B%E8%B3%AA%E5%95%8F';
const TERMS_URL = 'https://game-brother.com/%E5%88%A9%E7%94%A8%E8%A6%8F%E7%B4%84';
const FLOW_URL = 'https://game-brother.com/%E5%AE%85%E9%85%8D%E8%B2%B7%E5%8F%96%E6%B5%81%E3%82%8C';

export const metadata: Metadata = {
  title: 'ゲーム買取ブラザーズは大丈夫？キャンセル条件・返送料・運営会社を公式情報で確認',
  description:
    'ゲーム買取ブラザーズの運営会社（株式会社GlobalArrows・兵庫県公安委員会 第631531400002号）、送料・振込手数料、査定結果から48時間以内のキャンセル条件と返送料を、公式サイト（2026年12月30日確認）で整理しています。Switch 2の買取上限価格を当サイトの実測値と並べて比較しています。',
  keywords: ['ゲーム買取ブラザーズ', 'ゲーム買取ブラザーズ 評判', 'ゲーム買取ブラザーズ キャンセル', 'ゲーム買取ブラザーズ 返送料', 'ゲーム買取ブラザーズ 運営会社'],
  openGraph: {
    images: ['/og.png'],
    title: 'ゲーム買取ブラザーズは大丈夫？キャンセル条件・返送料・運営会社を公式情報で確認',
    description: 'ゲーム買取ブラザーズの運営会社・古物商許可・手数料・キャンセル条件を公式サイトで確認し、Switch 2の買取上限価格を当サイトの実測値と比較しています。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const conditions = [
  { item: '送料・査定料・手数料', detail: '無料。1点から100点まで送料無料で集荷（よくある質問）。ただし利用規約では、送った商品の7割以上が買取不可の場合、段ボール1箱につき1,000円の引取料がかかると定められています（2026年12月30日確認）' },
  { item: '振込手数料', detail: '同社負担（特定商取引法に基づく表記）' },
  { item: '梱包キット', detail: '段ボール・申込書・買取マニュアルの宅配キットを無料で送付（宅配買取の流れでは2〜3営業日後に届くと案内）。手持ちの段ボールでも発送可' },
  { item: '集荷', detail: '無料集荷。12:30までの申込に限り当日集荷が可能（選ばれる9の理由）' },
  { item: '査定', detail: '到着当日、遅くても48時間以内に査定金額を連絡（宅配買取の流れ）' },
  { item: '入金', detail: '査定金額に納得した後、1営業日以内に入金（宅配買取の流れ）' },
  { item: '本人確認', detail: '運転免許証・マイナンバーカード・住民票・印鑑登録証明書のいずれかのコピーを商品に同封（宅配買取の流れ）。振込先の口座は本人名義に限られます（利用規約）' },
  { item: '年末年始', detail: '2026年12月30日〜2027年1月3日は休み。申込は随時受け付けています（公式トップ、2026年12月30日確認）' },
  { item: '利用できない方', detail: '18歳未満（保護者が申し込む）。沖縄・離島からの申込は不可' },
];

const cancelPoints = [
  { title: 'キャンセルの期限は「査定結果の連絡から48時間以内」', body: '期限内に連絡すればキャンセル料はかかりません。また、公式の「宅配買取の流れ」には、査定金額の連絡後、一定期間返答がない場合は買取金額を了承したものとして自動的に入金すると記載されています。査定結果のメールは早めにご確認ください。' },
  { title: '返答がない場合の扱いは、利用規約に別の時間が書かれている', body: '利用規約（第7条）では、査定結果を伝えてから72時間以内に返答がない場合は再度メールまたは電話で連絡し、2回目の連絡から48時間以内に返答がなければ承諾したものとして扱うと定められています。よくある質問の「48時間以内」とは時間の書き方が異なるため、返却を希望する場合は、短い方の48時間以内に連絡することをおすすめします（いずれも2026年12月30日確認）。' },
  { title: 'キャンセル時の返送料はお客様負担', body: 'キャンセル料は無料ですが、返送料はお客様負担です（よくある質問・特定商取引法に基づく表記）。返送料の金額は公式ページに記載がないため、申込前に問い合わせて確認することをおすすめします。' },
  { title: '「自動承認」を選ぶと返却できない', body: '申込時に自動承認を選んだ場合は、査定結果にかかわらず返却できないと記載されています。査定額を見てから決めたい場合は、自動承認を選ばないでください。利用規約には、自動承認の場合は買取不可の商品を同社で処分すること、入金額を同社から連絡しないこと（振込先の口座で確認）も記載されています。' },
  { title: '査定額の明細は出ない', body: '利用規約（第7条）に「査定内容の個々の明細や詳細はお出ししておりません」と記載されています。まとめて送る場合は1点ごとの金額が分からないため、価格を確かめたい商品は、事前に他社の買取価格を調べておくことをおすすめします。' },
];

// 他社の値は当サイトの各レビューに記載の公式確認値（確認日は各行に記載）
const cancelCompare = [
  { name: 'ゲーム買取ブラザーズ', href: null, deadline: '査定結果の連絡から48時間以内', ret: 'お客様負担', auto: '自動承認を選ぶと返却不可', date: CHECKED },
  { name: 'PRICE BASE', href: '/review/price-base/', deadline: '案内から7日以内に連絡がなければ承諾扱い', ret: 'お客様負担', auto: 'かんたん承認を選ぶと返送不可', date: '2026年12月2日' },
  { name: 'ゲーム王国', href: '/review/game-oukoku/', deadline: '連絡から2週間返答がなければ自動キャンセル', ret: '無料（一部返送も可）', auto: '—', date: '2026年11月21日' },
  { name: '買取王子', href: '/review/kaitori-ouji/', deadline: '—', ret: '無料（全品返送のみ）', auto: '自動承認を選ぶと返却不可', date: '2026年11月17日' },
  { name: 'ブックオフ', href: '/review/bookoff/', deadline: '査定終了メールから3日以内に回答がなければ承認扱い', ret: 'お客様負担', auto: 'かんたん承認は返却不可', date: '2026年11月13日ほか' },
];

// ゲーム買取ブラザーズ公式トップの「買取上限価格」（2026年12月30日確認）と、
// 当サイトが2026年11月15日に各社公式で実測した Switch 2 の買取価格（/hardware/switch2/ 掲載値）
const switch2 = [
  { model: '日本語・国内専用', brother: 42000, surugaya: 37000, rudeya: 51500 },
  { model: '多言語対応', brother: 60000, surugaya: 60000, rudeya: 83200 },
  { model: 'マリオカート ワールド セット', brother: 46000, surugaya: 38000, rudeya: 58500 },
  { model: 'Pokémon LEGENDS Z-A セット', brother: 46000, surugaya: 39000, rudeya: 56200 },
];
const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;

const faqs = [
  { q: 'ゲーム買取ブラザーズの運営会社はどこですか？', a: '兵庫県加古川市の株式会社GlobalArrowsが運営しています。古物商許可は兵庫県公安委員会 第631531400002号で、運営統括責任者・所在地・電話番号とあわせて公式の「運営会社・特定商取引法に基づく表記」に掲載されています（2026年12月30日確認）。' },
  { q: '査定後にキャンセルできますか？費用はかかりますか？', a: '査定結果の連絡から48時間以内にキャンセルを連絡すれば、キャンセル料はかかりません。ただし返送料はお客様負担です。申込時に自動承認を選んだ場合は、査定結果にかかわらず返却できません（公式よくある質問、2026年12月30日確認）。' },
  { q: '1点だけでも送料無料ですか？', a: '公式のよくある質問では、1点でも100点でも送料無料で集荷すると案内されています。振込手数料も同社負担です。' },
  { q: '入金までどのくらいかかりますか？', a: '公式の「宅配買取の流れ」では、商品到着から2日以内に査定金額を連絡し、金額に納得した後は1営業日以内に入金すると案内されています。' },
  { q: '年末年始も買い取ってもらえますか？', a: '公式トップでは、2026年12月30日〜2027年1月3日は年末年始の休みで、申込は随時受け付けると案内されています。休みの間の査定・入金の日程は記載がないため、急ぐ場合は申込時にご確認ください（2026年12月30日確認）。' },
  { q: '必要な書類は何ですか？', a: '本人確認書類（運転免許証・マイナンバーカード・住民票・印鑑登録証明書のいずれか）のコピーと、記入した宅配買取申込書を商品と一緒に段ボールへ入れます。申込書は無料の宅配キットに含まれています（公式「宅配買取の流れ」、2026年12月30日確認）。' },
  { q: '17歳ですが利用できますか？', a: '18歳未満の方は利用できません。保護者の方から申し込むよう案内されています（公式よくある質問）。年齢制限は買取店ごとに異なるため、当サイトの「年齢制限」の解説もご参照ください。' },
  { q: '電話での問い合わせはできますか？', a: 'フリーダイヤル0120-969-949で、受付時間は10:00〜14:00（水曜・日曜定休）です。土曜・祝日はメール対応のみと記載されています。Web申込は24時間受け付けています。' },
];

export default function GameBrotherReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "ゲーム買取ブラザーズは大丈夫？キャンセル条件・返送料・運営会社を公式情報で確認", "datePublished": "2026-12-02", "dateModified": "2026-12-30", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map((f) => ({"@type": "Question", "name": f.q, "acceptedAnswer": {"@type": "Answer", "text": f.a}}))}) }} />
      <Breadcrumb items={[{ name: 'レビュー', href: '/' }, { name: 'ゲーム買取ブラザーズ' }]} />

      {/* Hero */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲーム買取ブラザーズは大丈夫？<span className="text-base md:text-lg font-normal ml-2" style={{ color: '#CBD5E1' }}>キャンセル条件・返送料・運営会社を検証</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲーム買取ブラザーズは、実店舗を持たないゲーム専門の宅配買取サービスです。送料・振込手数料は無料で、1点から集荷を依頼できます。一方、キャンセルは査定結果の連絡から48時間以内に限られ、返送料はお客様負担です。運営会社と利用条件を、{CHECKED}に公式サイトで確認した内容で整理しました。
          </p>
          <div className="flex flex-wrap gap-3">
            {/* ASP: レントラックス 5226 承認後に設置（承認までは afb 8379） */}
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer nofollow" className="btn-accent py-2.5 px-6">
              公式サイトで無料査定の条件を見る
            </a>
            <Link href="/" className="btn-outline py-2.5 px-6" style={{ borderColor: 'rgba(255,255,255,0.3)', color: '#FFFFFF' }}>
              ランキングに戻る
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Conclusion */}
        <section className="mb-12">
          <div className="glass-card p-6" style={{ borderLeft: '4px solid var(--color-accent-orange)' }}>
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>少量から送料・振込手数料なしで売りたい方に適した、古物商許可を持つゲーム専門の宅配買取です</h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              運営は株式会社GlobalArrows（兵庫県加古川市・兵庫県公安委員会 古物商許可 第631531400002号）で、会社情報は公式の特定商取引法に基づく表記に掲載されています。送料・査定料・振込手数料は無料で、1点からでも集荷を依頼できます。注意が必要なのは<strong>キャンセルの期限が査定結果の連絡から48時間以内</strong>である点と、<strong>キャンセル時の返送料がお客様負担</strong>である点です。査定額に納得できない場合に費用をかけず返却してほしい方は、返送料が無料の他社と比べてから申し込むことをおすすめします。
            </p>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              関連：<Link href="/hardware/switch2/" style={{ color: 'var(--color-electric-green)' }}>Switch 2の買取価格（当サイト実測）</Link>／<Link href="/review/game-oukoku/" style={{ color: 'var(--color-electric-green)' }}>キャンセル時の返送料も無料のゲーム王国</Link>
            </p>
          </div>
        </section>

        <section className="mb-12">
          <GameBrotherCta />
        </section>

        {/* Company Info */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />運営会社情報（公式サイトより）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>運営会社</th><td className="py-2">株式会社GlobalArrows（運営統括責任者 阿江 祐司）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>所在地・商品送り先</th><td className="py-2">兵庫県加古川市平岡町新在家305-2</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>古物商許可</th><td className="py-2">兵庫県公安委員会 第631531400002号</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>電話</th><td className="py-2">0120-969-949（10:00〜14:00・水曜・日曜定休。土曜・祝日はメール対応のみ）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>買取方法</th><td className="py-2">宅配買取（実店舗はなく、Web上のみで受付と記載）</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>主な買取対象</th><td className="py-2">Switch 2・Switch・PS5・PS4・PS3・3DS・Wii U・PS Vita・PS VR・Xbox One等の本体とソフト、ファミコン・スーパーファミコン・メガドライブ等のレトロゲーム、ゲーミングPC・周辺機器、グラフィックボード</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：<a href={COMPANY_URL} target="_blank" rel="noopener noreferrer nofollow" className="underline">ゲーム買取ブラザーズ「運営会社・特定商取引法に基づく表記」</a>・<a href={FAQ_URL} target="_blank" rel="noopener noreferrer nofollow" className="underline">よくある質問</a>（{CHECKED}確認）</p>
          </div>
        </section>

        {/* Conditions */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />手数料・集荷・査定・入金の条件</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                {conditions.map((c, i) => (
                  <tr key={c.item} className={i < conditions.length - 1 ? 'border-b' : ''} style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                    <th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>{c.item}</th>
                    <td className="py-2">{c.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ゲーム買取ブラザーズ公式（<a href={FAQ_URL} target="_blank" rel="noopener noreferrer nofollow" className="underline">よくある質問</a>・<a href={FLOW_URL} target="_blank" rel="noopener noreferrer nofollow" className="underline">宅配買取の流れ</a>・選ばれる9の理由・<a href={TERMS_URL} target="_blank" rel="noopener noreferrer nofollow" className="underline">利用規約</a>・特定商取引法に基づく表記、{CHECKED}確認）。集荷を使わず自分で発送する場合、宅配買取の流れではヤマト運輸の着払いを指定しています。</p>
          </div>
        </section>

        {/* Cancel */}
        <section className="mb-12" id="cancel">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />キャンセル条件と返送料：「悪い」と感じやすい点の確認</h2>
          <div className="space-y-4">
            {cancelPoints.map((c) => (
              <div key={c.title} className="glass-card p-5">
                <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>{c.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>{c.body}</p>
              </div>
            ))}
          </div>
          <div className="glass-card p-6 overflow-x-auto mt-4">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>宅配買取5社のキャンセル条件の比較</h3>
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <thead>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.1)' }}>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>サービス</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>回答期限</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>返送料</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>自動承認時</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>公式確認日</th>
                </tr>
              </thead>
              <tbody>
                {cancelCompare.map((r) => (
                  <tr key={r.name} className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                    <td className="p-2 font-bold whitespace-nowrap">{r.href ? <Link href={r.href} style={{ color: 'var(--color-electric-green)' }}>{r.name}</Link> : r.name}</td>
                    <td className="p-2">{r.deadline}</td>
                    <td className="p-2">{r.ret}</td>
                    <td className="p-2">{r.auto}</td>
                    <td className="p-2 whitespace-nowrap">{r.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>ゲーム買取ブラザーズは{CHECKED}に公式で確認した値、その他は当サイトの各社レビューで公式を確認した日付の値です。「—」は各レビューで該当する記載を確認していない項目です。</p>
          </div>
          {/* ASP: レントラックス 5226 承認後に設置（承認までは afb 8379） */}
          <div className="mt-4 text-center">
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer nofollow" className="btn-accent py-2.5 px-6 inline-block">
              公式サイトでキャンセル条件を確認する
            </a>
          </div>
        </section>

        {/* Switch 2 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Switch 2の買取上限価格と当サイト実測値の比較</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <thead>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.1)' }}>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>モデル</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>ゲーム買取ブラザーズ<br />買取上限価格（12/30）</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>駿河屋<br />（11/15実測）</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>買取ルデヤ・新品<br />（11/15実測）</th>
                </tr>
              </thead>
              <tbody>
                {switch2.map((r) => (
                  <tr key={r.model} className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                    <td className="p-2 font-bold">{r.model}</td>
                    <td className="p-2">{yen(r.brother)}</td>
                    <td className="p-2">{yen(r.surugaya)}</td>
                    <td className="p-2">{yen(r.rudeya)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ゲーム買取ブラザーズ公式トップの「買取上限価格」（{CHECKED}確認）。駿河屋・買取ルデヤは当サイトが2026年11月15日に各社公式の買取ページで確認した値（<Link href="/hardware/switch2/" style={{ color: 'var(--color-electric-green)' }}>Switch 2の買取価格</Link>に掲載）です。ゲーム買取ブラザーズの値は公式に「新品の場合の買取上限価格」と記載されており、状態・付属品により査定額は下がります。確認日と価格の条件（上限・新品・状態区分なし）が異なるため、目安としてご覧ください。</p>
          </div>
          <p className="text-sm leading-relaxed mt-4" style={{ color: 'var(--color-text-light)' }}>日本語・国内専用版では、ゲーム買取ブラザーズの上限価格42,000円は、当サイトが11月15日に確認した駿河屋の37,000円を上回り、新品のみを対象とする買取ルデヤの51,500円を下回ります。上限価格は満額で買い取られることを保証するものではないため、送る前に各社の条件をそろえて比較することをおすすめします。</p>
        </section>

        {/* Campaigns */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />公式トップに掲載のキャンペーン</h2>
          <div className="glass-card p-6 text-sm leading-relaxed space-y-2" style={{ color: 'var(--color-text-light)' }}>
            <p>・<strong>新作高価買取保証</strong>：公式トップでは「3か月以内の商品を定価の20〜40%」、専用ページでは「発売から1か月以内は定価の40%以上、3か月以内は20%以上」と案内されています。申込から2週間以内の到着が条件で、転売目的の場合や同一商品が複数ある場合は対象外です。</p>
            <p>・<strong>大口査定</strong>：5点以上のまとめ売りで買取金額を上乗せします（5点で+600円、10点で+1,200円、40点で+15,000円、100点以上で最大+60,000円）。買取価格300円以上の商品が対象で、他のキャンペーンとは併用できません。申込点数の上限はないと記載されています。1,000点以上の場合は出張買取も案内されており、関西圏は無料、ほかの地域は電話での相談です。</p>
            <p className="text-xs">出典：ゲーム買取ブラザーズ公式トップ・「新作高価買取保証」ページ・「大口査定」ページ（{CHECKED}確認）。条件は変更される場合があるため、申込前に公式サイトでご確認ください。まとめ売りの上乗せは他社でも実施されており、<Link href="/knowledge/bulk/" style={{ color: 'var(--color-electric-green)' }}>まとめ売りの解説</Link>で比較の考え方を紹介しています。</p>
          </div>
        </section>

        {/* Pros/Cons */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />メリット・注意点</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-electric-green)' }}>メリット</h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
                <li>+ 送料・査定料・振込手数料が無料</li>
                <li>+ 1点から100点まで送料無料で集荷</li>
                <li>+ 12:30までの申込で当日集荷が可能</li>
                <li>+ 到着から48時間以内に査定連絡、納得後1営業日以内に入金</li>
                <li>+ レトロゲーム・グラフィックボードも対象</li>
              </ul>
            </div>
            <div className="glass-card p-6">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-accent-orange)' }}>注意点</h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
                <li>- キャンセルは査定結果の連絡から48時間以内</li>
                <li>- キャンセル時の返送料はお客様負担</li>
                <li>- 自動承認を選ぶと返却できない</li>
                <li>- 査定額の1点ごとの明細は出ない</li>
                <li>- 18歳未満は利用不可、沖縄・離島は申込不可</li>
                <li>- 電話受付は10:00〜14:00（水曜・日曜定休）</li>
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="glass-card p-5">
                <summary className="font-bold cursor-pointer" style={{ color: 'var(--color-deep-blue)' }}>{f.q}</summary>
                <p className="text-sm leading-relaxed mt-3" style={{ color: 'var(--color-text-light)' }}>{f.a}</p>
              </details>
            ))}
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>18歳未満の扱いは<Link href="/knowledge/age-restriction/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取の年齢制限</Link>、発送前の準備は<Link href="/knowledge/data-delete/" style={{ color: 'var(--color-electric-green)' }}>データ消去</Link>・<Link href="/knowledge/shipping/" style={{ color: 'var(--color-electric-green)' }}>梱包・発送</Link>の解説をご参照ください。</p>
        </section>

        {/* CTA */}
        <section className="mb-8 text-center">
          {/* ASP: レントラックス 5226 承認後に設置（承認までは afb 8379） */}
          <a href={OFFICIAL} target="_blank" rel="noopener noreferrer nofollow" className="btn-accent py-3 px-8 inline-block">
            ゲーム買取ブラザーズの公式サイトを見る
          </a>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>※料金・条件は変更される場合があります。申込前に公式サイトで最新情報をご確認ください。当サイトはゲーム買取ブラザーズの買取を利用・実測しておらず、本ページは公式サイトの記載にもとづいています。</p>
        </section>

        {/* 関連記事 */}
        <section style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--color-accent-soft-weak)', borderRadius: '12px', borderLeft: '3px solid var(--color-electric-green)' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>関連記事</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取価格インデックス（最も高い買取店の確認）</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/review/price-base/" style={{ color: 'var(--color-electric-green)' }}>プライスベース（PRICE BASE）のゲーム買取の手数料</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/review/hobby-collect/" style={{ color: 'var(--color-electric-green)' }}>ホビーコレクトのゲーム買取</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/hardware/retro/" style={{ color: 'var(--color-electric-green)' }}>レトロゲーム機の買取</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/compare/kaitori-ranking/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取おすすめランキング15選</Link></li>
          </ul>
        </section>

        <AuthorBox />
      </div>
    </>
  );
}
