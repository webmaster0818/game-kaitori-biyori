import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox'
import NetoffCta from '@/components/NetoffCta';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

export const metadata: Metadata = {
  title: 'ネットオフの買取の評判・口コミは？ゲーム・本の一括査定の入金日数・デメリットを検証',
  description:
    'ネットオフのゲーム買取をレビューしています。ゲーム・本・CD・DVDをまとめて売却できる宅配買取サービスの特徴・メリット・デメリット・利用手順について解説します。集荷・送料・手数料が無料で、最短2日で入金される点が特徴です（2026年10月26日 公式確認）。',
  keywords: ['ネットオフ 買取', 'ネットオフ 口コミ', 'ネットオフ ゲーム買取', 'ゲーム 本 まとめ売り', 'ネットオフ 評判'],
  openGraph: {
    images: ['/og.png'],
    title: 'ネットオフの買取の評判・口コミは？ゲーム・本の一括査定の入金日数・デメリットを検証',
    description: 'ネットオフのゲーム買取をレビューしています。まとめ買取の特徴と、送料・入金・申込条件を公式情報で解説します。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const features = [
  { title: 'ゲーム・本・CD・DVDまとめ買取', description: 'ゲームソフト・ゲーム機だけでなく、本・CD・DVD・ブルーレイなど幅広いジャンルをまとめて買い取っています。引っ越しや大掃除で大量の不用品を処分したい方に適したサービスです。' },
  { title: '集荷・送料・手数料が無料', description: '本&ゲーム買取コースは、自宅集荷・コンビニ持込とも無料で、手数料もかかりません。買取用ダンボールは6箱まで無料で届けてもらえます（公式・2026年10月26日確認）。' },
  { title: '最短2日で入金', description: '公式サイトでは、査定後最短2日での振込と案内されています。' },
  { title: '申込時の価格で査定', description: '本&ゲーム買取コースでは、申込日から14日以内に発送すると、申込時から査定時までの最高額で買い取ると案内されています（公式の買取Q&A）。ゲーム買取ページでは、会員限定でSwitch 2・Switchのソフトが全品35%UP、PS5・PS4のソフトが全品30%UPと案内されています（会員登録なし・電話申込みは対象外。2026年12月8日確認）。' },
];

const steps = [
  { step: 1, title: '買取申込み', description: 'ネットオフ公式サイトから買取を申し込み、売りたい商品のジャンルや点数を入力します。初めての方は会員登録（無料）も同時に行えます。' },
  { step: 2, title: '梱包・集荷', description: '売りたい商品を段ボールに梱包します。集荷日を指定すると、自宅まで集荷に来ます。段ボールが必要な場合は、無料で送付を依頼できます。' },
  { step: 3, title: '査定', description: '商品の到着後、スタッフが1点ずつ査定します。査定結果はメールで通知されます。' },
  { step: 4, title: '入金', description: '査定額に同意すると、銀行口座へ振り込まれます。公式サイトでは最短2日での入金と案内されています。' },
];

const faqs = [
  { q: 'ネットオフの送料は無料ですか？', a: 'はい、本&ゲーム買取コースは送料・集荷・手数料とも無料です。ゲームソフトやDVD等のソフト類は3点以上、本のみの場合は30点以上でお送りください（公式・2026年10月26日確認）。段ボールも6箱まで無料で依頼できます。' },
  { q: 'キャンペーンはありますか？', a: 'ゲーム買取ページでは、会員限定でSwitch 2・Switchのソフトが全品35%UP、PS5・PS4のソフトが全品30%UPと案内されています（会員登録なし・電話での申込みは対象外・終了日の記載なし）。これとは別に、2026年12月18日〜2027年1月12日の申込み分は「買取価格 最大45%UPキャンペーン」が実施されており、クーポン「NOI-261218」を入力して申し込むと、ゲームソフト40%UP・書籍45%UP・CD/DVD/Blu-ray 30%UPになります。ゲーム機本体・39円以下の商品などは対象外で、ほかのクーポン・キャンペーンとは併用できません。期間中は本&ゲーム買取コースが10点から（ソフト類は3点から、ゲーム機は1点から）申し込めます（公式キャンペーンページ・2026年12月29日確認）。' },
  { q: '年末年始も申し込めますか？', a: 'サイトからの申込みは年中無休です。公式のお知らせでは、12月30日以降に届いた商品は受付登録の完了まで数日かかる場合があること、フリーダイヤルの申込みは12月31日〜1月4日が休みであること、12月30日〜1月3日に査定結果を承認した分の支払い手続きは1月4日以降になること、12月28日以降の返送依頼は1月4日から順次返送されることが案内されています（2026年12月23日付のお知らせ・2026年12月29日確認）。' },
  { q: 'レトロゲームも買取対象ですか？', a: 'ソフトは対象です。ゲーム買取ページの「お売りいただける商品」に、ファミコン・スーパーファミコン・NINTENDO64・ゲームボーイ等の古いハードのソフトが「ソフトのみ」として載っています。本体はSwitch 2・Switch・WiiU・3DS、PS5〜PS2・Vita・PSP、Xbox Oneが対象で、レトロ機の本体は対象に含まれていません（2026年12月8日確認）。希少なレトロソフトは、駿河屋などの専門店の掲載価格とも比べることをおすすめします。' },
  { q: '査定にどのくらいかかりますか？', a: '公式の買取Q&A（2026年12月29日確認）には、査定にかかる日数の目安は記載されていません。支払いは、「自動承認」を選んだ場合は査定結果の案内の翌営業日に手続きされ、支払い完了メールから3営業日以内に入金されます（楽天銀行は当日）。本人確認が終わっていない場合は、完了後に支払い手続きが進みます。' },
  { q: '査定に納得できない場合はキャンセルできますか？', a: '申込時に「査定結果通知メールを受け取り、金額を確認して承認」を選んだ場合は、査定結果の連絡から5日以内に連絡するかマイページで返送を選ぶと返却されます。返却は送った商品すべてで、一部だけの返却はできません。返送料はお客様負担で、1箱800円〜2,400円程度です。「自動承認」を選んだ場合は返却できません（公式の買取Q&A・2026年12月8日確認）。' },
  { q: 'セーブデータは消してから送るべきですか？', a: '公式は、セーブデータはできるだけご自身で削除するよう案内しています。残っていても減額はしないと明記されています（ゲーム買取ページ・2026年12月29日確認）。' },
];

export default function NetoffReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "ネットオフの買取の評判・口コミは？ゲーム・本の一括査定の入金日数・デメリットを検証", "datePublished": "2026-03-15", "dateModified": "2026-12-08", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較している編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <Breadcrumb items={[{ name: 'レビュー', href: '/' }, { name: 'ネットオフ' }]} />

      {/* Hero */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="tag-pill text-xs" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>まとめ売り</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ネットオフ<span className="text-base md:text-lg font-normal ml-2" style={{ color: '#CBD5E1' }}>レビュー</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ネットオフは、ゲーム・本・CD・DVDなど幅広い品目をまとめて売却できる宅配買取サービスです。集荷・送料・手数料が無料で、公式サイトでは最短2日での入金と案内されています（2026年10月26日確認）。大量の不用品を一度に処分したい方に適しています。
          </p>
          <p className="text-xs mb-4" style={{ color: '#94A3B8' }}>更新日：2026年12月29日</p>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.netoff.co.jp/" target="_blank" rel="noopener noreferrer nofollow" className="btn-primary py-2.5 px-6">
              公式サイトで買取申込み
            </a>
            <Link href="/" className="btn-outline py-2.5 px-6" style={{ borderColor: 'rgba(255,255,255,0.3)', color: '#FFFFFF' }}>
              ランキングに戻る
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="mb-12">
          <NetoffCta />
        </section>

        {/* Features */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ネットオフの4つの特徴</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((f) => (
              <div key={f.title} className="glass-card p-5">
                <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>{f.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pros/Cons */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />メリット・デメリット</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-electric-green)' }}>メリット</h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
                <li>+ ゲーム・本・CD・DVDなどをまとめ売り可能</li>
                <li>+ 申込日から14日以内の発送で、申込時から査定時までの最高額で買取</li>
                <li>+ 最短2日で入金（公式の案内）</li>
                <li>+ 段ボール無料・集荷対応</li>
              </ul>
            </div>
            <div className="glass-card p-6">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-accent-orange)' }}>デメリット</h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
                <li>- 個別のゲーム査定額は専門店より低め</li>
                <li>- 旧機種・レトロゲームは本体を売れず、ソフトのみ対象</li>
                <li>- キャンセル時の返送料は自己負担</li>
                <li>- オンライン専用ソフト・輸入版・同一商品の複数・新品未開封品は買取不可</li>
              </ul>
            </div>
          </div>
        </section>

        {/* How to Use */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />利用手順（4ステップ）</h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step} className="glass-card p-5 flex items-start gap-4">
                <div className="text-2xl font-black shrink-0" style={{ color: 'var(--color-electric-green)', opacity: 0.3 }}>
                  {String(s.step).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>{s.title}</h3>
                  <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recommended */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />おすすめできる方</h2>
          <div className="glass-card p-6">
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・ゲーム以外にも本・CD・DVDを大量に処分したい方</li>
              <li>・引っ越しや大掃除でまとめて売りたい方</li>
              <li>・送料や手数料をかけずに宅配で売りたい方</li>
              <li>・実績のある大手のサービスを利用したい方</li>
            </ul>
          </div>
        </section>

        {/* 公式仕様・会社情報 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ネットオフ宅配買取の公式仕様・会社情報（2026年6月18日確認・10月26日再確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <tbody>
                <tr><th>運営会社</th><td className="text-sm">ネットオフ株式会社（リネットジャパングループ）</td></tr>
                <tr><th>古物商許可</th><td className="text-sm">愛知県公安委員会 第542782100600号</td></tr>
                <tr><th>所在地</th><td className="text-sm">愛知県大府市柊山町三丁目33番地</td></tr>
                <tr><th>送料・集荷</th><td className="text-sm">本＆ゲーム買取コースは送料無料。自宅集荷・コンビニ持込とも無料</td></tr>
                <tr><th>梱包キット</th><td className="text-sm">本・ゲーム・DVD買取用段ボール 6箱まで無料</td></tr>
                <tr><th>申込点数の条件</th><td className="text-sm">ソフト類だけなら3点から（本のみの場合は30点から）</td></tr>
                <tr><th>入金</th><td className="text-sm">最短2日。自動承認は査定案内後の翌営業日に支払手続→3営業日以内（楽天銀行は当日）</td></tr>
                <tr><th>キャンセル返送料</th><td className="text-sm">自己負担（着払い・1箱800〜2,400円。北海道1,200円・沖縄2,400円／公式Q&A 2026年12月29日確認）。「自動承認」を選ぶと返送不可</td></tr>
                <tr><th>対応ハード</th><td className="text-sm">ソフト・本体：Switch 2/Switch/WiiU/3DS、PS5/PS4/PS3/PS2/Vita/PSP、Xbox One。ソフトのみ：Wii/DS/GBA/ゲームキューブ、Xbox 360/Xbox、ファミコン・スーパーファミコン・NINTENDO64・ゲームボーイ等（2026年12月29日確認）</td></tr>
                <tr><th>買取不可のゲーム</th><td className="text-sm">ネット環境必須・オンライン専用のソフト、輸入版、バーコードのない商品、複数の同一商品、新品未開封品</td></tr>
                <tr><th>年齢</th><td className="text-sm">18歳以上（18歳未満・高校生は保護者の申込み）</td></tr>
                <tr><th>本人確認</th><td className="text-sm">運転免許証・マイナンバーカード等の画像アップロード、またはオンライン本人確認</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ネットオフ公式（買取案内・「ダンボールプレゼント」・買取Q&A・本人確認案内、2026年6月18日閲覧）。本＆ゲーム買取コースの内容です。</p>
        </section>

        {/* ヒカカク!の口コミ（出典つき・2026年11月17日取得） */}
        <section className="mb-12" id="reviews">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ヒカカク!に掲載されているネットオフ（家電）の口コミ</h2>
          <div className="glass-card p-6 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <p className="mb-3">買取比較サイト「ヒカカク!」の「ネットオフ（家電）」のページでは、<strong>総合評価2.53点（5点満点）・口コミ393件</strong>、最新の投稿日は2025年11月2日です（2026年11月17日取得。2026年12月8日・12月29日に再確認し、件数・評価・比率に変化はありませんでした）。</p>
            <div className="overflow-x-auto mb-3">
              <table className="w-full text-sm">
                <thead><tr><th className="text-left p-2">★5</th><th className="text-left p-2">★4</th><th className="text-left p-2">★3</th><th className="text-left p-2">★2</th><th className="text-left p-2">★1</th><th className="text-left p-2">「悪い・ひどい・買取が安い」の比率（ヒカカク!表示）</th></tr></thead>
                <tbody><tr><td className="p-2">69件</td><td className="p-2">72件</td><td className="p-2">44件</td><td className="p-2">22件</td><td className="p-2">186件</td><td className="p-2">52.9%</td></tr></tbody>
              </table>
            </div>
            <p className="mb-3">ヒカカク!上の掲載名は「ネットオフ（家電）」ですが、投稿の多くは本・CD・DVD・ゲームの宅配買取に関するものです。393件のうち、ゲームに触れた投稿は100件でした。本やCDと一緒にまとめて送った投稿が多く、ゲーム単独の評価ではありません。1点あたりの査定額が低かったという投稿が多い一方で、集荷・段ボールが無料で処分しやすいという投稿もあります。</p>
            <p className="mb-3">なお、ネットオフのゲーム買取ページは、2025年のゲーム買取平均額を14,242円（2025年1月1日〜12月31日）、年間査定点数を1,350万点以上（2025年度）と表示しています（2026年12月29日確認）。どちらも同社の発表値で、算出方法（1申込あたりか、本などを含むか）は示されていません。</p>
            <p className="mb-3">ゲームだけを高く売りたい場合は、<Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>公式価格を実測した買取価格インデックス</Link>でゲーム専門店の価格と比べてから判断することをおすすめします。</p>
            <p className="text-xs">出典：<a href="https://hikakaku.com/company/4/reviews/" target="_blank" rel="noopener noreferrer nofollow" className="underline">ヒカカク!「ネットオフ（家電） 買取」のクチコミ一覧</a>（2026年11月17日取得）。件数・評価・比率はヒカカク!の表示で、ゲームに触れた投稿の件数は当サイトが一覧の本文から数えたものです。口コミは個人の体験で、投稿時点の内容です。当サイトでは出典と取得日を確認できない口コミは掲載しておりません。</p>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />よくある質問</h2>
          <div>
            {faqs.map((faq, i) => (
              <details key={i} className="faq-item">
                <summary>{faq.q}</summary>
                <div className="faq-answer">{faq.a}</div>
              </details>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: faqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.q,
                  acceptedAnswer: { '@type': 'Answer', text: faq.a },
                })),
              }),
            }}
          />
        </section>

        {/* CTA */}
        <section className="glass-card-dark p-8 text-center">
          <h2 className="text-xl font-extrabold mb-3" style={{ color: '#FFFFFF' }}>
            ネットオフで<span style={{ color: 'var(--color-electric-green)' }}>まとめて売る</span>
          </h2>
          <p className="text-sm mb-6" style={{ color: '#94A3B8' }}>
            ゲーム・本・CD・DVDをまとめて売却できます。集荷・送料・手数料は無料です（本&ゲーム買取コース）。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://www.netoff.co.jp/" target="_blank" rel="noopener noreferrer nofollow" className="btn-primary py-3 px-8">
              無料で買取申込みする
            </a>
            <Link href="/" className="btn-outline py-3 px-8" style={{ borderColor: 'rgba(255,255,255,0.2)', color: '#CBD5E1' }}>
              他のサービスと比較
            </Link>
          </div>
        </section>

        {/* Internal Links */}
        <section className="mt-12">
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>他のサービスのレビュー</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/review/geo/" className="glass-card p-4 card-hover block">
              <span className="tag-pill tag-pill-orange text-xs mb-2 inline-block">大手</span>
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲオ宅配買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>まとめ売りで最大35%UP</p>
            </Link>
            <Link href="/review/bookoff/" className="glass-card p-4 card-hover block">
              <span className="tag-pill tag-pill-blue text-xs mb-2 inline-block">全国最大手</span>
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ブックオフ</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>国内721店（2026年10月末）・店頭即現金化</p>
            </Link>
          </div>
        </section>
        {/* 関連記事 */}
        <section style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--color-accent-soft-weak)', borderRadius: '12px', borderLeft: '3px solid var(--color-electric-green)' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>関連記事</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/compare/kaitori-ranking/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取おすすめランキング15選</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/hardware/switch/" style={{ color: 'var(--color-electric-green)' }}>Switch買取おすすめ3選</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/hardware/3ds/" style={{ color: 'var(--color-electric-green)' }}>3DS買取ガイド</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/method/online/" style={{ color: 'var(--color-electric-green)' }}>宅配買取の流れとポイント</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/knowledge/bulk/" style={{ color: 'var(--color-electric-green)' }}>まとめ売りで高く売るためのポイント</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/knowledge/preparation/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取前の準備ガイド</Link></li>
          </ul>
        </section>

        <AuthorBox />
      </div>
    </>
  );
}
