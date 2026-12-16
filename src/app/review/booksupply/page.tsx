import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox'
import BooksupplyCta from '@/components/BooksupplyCta';

export const metadata: Metadata = {
  title: 'ブックサプライの評判・口コミは悪い？ゲーム宅配買取の手数料・実態を検証',
  description:
    'ブックサプライの評判・口コミが「悪い」「怪しい」と言われる理由を検証しています。運営は株式会社ブックサプライ（大阪府公安委員会 古物商許可 第622271206036号）です。査定料・振込手数料・段ボール（初回）が無料の宅配買取で、Switch・PS5などのゲーム機・ソフトも買取対象です。',
  keywords: ['ブックサプライ', 'ブックサプライ 評判', 'ブックサプライ 口コミ', 'ブックサプライ 怪しい', 'ブックサプライ ゲーム'],
  openGraph: {
    images: ['/og.png'],
    title: 'ブックサプライの評判・口コミは悪い？ゲーム宅配買取の実態を検証',
    description: 'ブックサプライの評判と「悪い・怪しい」と言われる理由を公式情報で検証しています。ゲーム宅配買取の手数料・送料条件について解説します。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const features = [
  { title: '本・CD・DVDに加えゲームも対象', description: 'Nintendo Switch・PS5・PS4・Xboxなどのゲーム機本体、バーコードのあるゲームソフトが買取対象です。本・漫画・CD・DVDとまとめて1回の宅配で売れるため、断捨離・引っ越しでまとめて処分したい方に適しています。' },
  { title: '査定料・振込手数料・段ボール（初回）が無料', description: '査定手数料と振込手数料は無料で、初回申込の方には梱包用の段ボールが無料で届きます（公式FAQ。無料の段ボールは10箱まで・1回に送れるのは20箱まで）。宅配買取で気になる細かな手数料が少なく、始めやすいのが特徴です。' },
  { title: 'リアルタイムお試し査定', description: '送る前にバーコードや商品名を入力すると、その時点の目安査定額を確認できる「お試し査定」機能があります。梱包前におおよその金額感をつかめるため、送るかどうかの判断に使えます。' },
  { title: '2000年創業の老舗宅配買取', description: '運営は株式会社ブックサプライ（2000年設立・大阪府吹田市）。古物商許可を持つ正規の買取事業者で、宅配買取を長く手がけている点は安心材料の一つです。' },
];

const steps = [
  { step: 1, title: 'Webで申込み・段ボール受取', description: '公式サイトから宅配買取を申し込みます。初回申込の方は無料の段ボールを取り寄せられます。発送はブックサプライが手配する佐川急便の集荷のみで、コンビニからの発送はできません。沖縄・その他の離島は利用できません。' },
  { step: 2, title: '商品を詰めて集荷・発送', description: 'ゲーム機・ソフトや本などを箱に詰めて発送します。本人確認書類の提出も忘れずに行ってください。集荷にも対応しています。' },
  { step: 3, title: '査定・結果通知', description: '商品到着後、通常約5営業日以内に査定結果が通知されます。申込時に「自動承認不可」を選んだ場合は、通知から4日以内に承認・非承認を回答します（4日を過ぎると承認扱い）。' },
  { step: 4, title: '承諾で入金', description: '査定額に納得した場合は、承諾すると入金手続きに進みます。振込手数料は無料です。「自動承認不可」を選んでいれば、非承認にして全品を返送してもらえます（佐川急便の着払い・送料はお客様負担）。「スピード振込コース（自動承認）」を選んだ場合は返却できません。' },
];

const targets = [
  { category: 'ゲーム', items: ['ゲーム機本体（Switch・Switch 2・PS5・PS4・Xbox等）', 'ゲームソフト（バーコードのあるもの）', '周辺機器'] },
  { category: '本・メディア', items: ['書籍・漫画・専門書', 'CD・DVD・Blu-ray', '教科書・参考書'] },
  { category: 'その他対応品目', items: ['携帯端末（スマホ等）', '金券・商品券・切手', '貴金属'] },
];

const faqs = [
  { q: 'ブックサプライは「悪い」「怪しい」という評判は本当ですか？', a: '運営元は株式会社ブックサプライ（大阪府公安委員会 古物商許可 第622271206036号・2000年設立）で、公式サイトに会社概要・利用ガイドラインを掲載した正規の宅配買取事業者です。「悪い・怪しい」と言われる背景には、宅配買取全般で起こりやすい「事前のお試し査定より最終査定額が低く感じる」「本の査定額が想定より安い」といった不満が挙げられます（断定ではなく確認項目ベースの評価）。ゲーム機・DVDなどは相対的に評価が良いという声が多く、査定料・振込手数料は無料のため、承認前であれば費用なくキャンセルして判断できます。' },
  { q: '送料は無料ですか？条件はありますか？', a: '公式のガイドラインでは、査定合計金額が2,000円以上の場合は送料無料です。2,000円未満の場合は1箱につき500円が査定額から差し引かれる扱いとなっているため、少量だけ送ると実質的な負担が生じることがあります。500円を差し引いて不足する分は、ブックサプライへ振り込む必要があります。まとめて送るほど条件を満たしやすくなります（2026年12月16日時点の公式FAQ）。' },
  { q: '査定に納得できなかったら返してもらえますか？費用はかかりますか？', a: '申込時に「自動承認不可」を選んだ場合に限り、査定結果に納得できなければ返送してもらえます。返送は佐川急便の着払いで、送料はお客様負担です。一部の商品だけを選んで返すことはできず、全品を売るか全品を返すかの選択になります。値段が付かなかった商品は返送されず廃棄となります（買取対象外の品が多数を占める場合は着払いで返送されることがあります）。「スピード振込コース（自動承認）」で申し込んだ場合は返却できません。受取拒否・長期保管切れの場合はキャンセル料が発生します（公式FAQ・2026年12月16日確認）。金銭リスクを避けたい場合は、返送料まで無料の他社（買取王子など）と比較検討するのも一つの方法です。' },
  { q: '振込手数料はかかりますか？', a: '現在の公式トップページでは「振込＆査定手数料も無料」と明記されています。過去の一部情報では振込手数料が有料と紹介されていたケースもありますが、2026年12月16日時点の公式表記も無料です（振込先の入力誤りによる再振込の場合のみ400円）。料金は改定される場合があるため、申込前に公式サイトで最新の条件をご確認ください。' },
  { q: 'ゲームソフトやゲーム機はどのくらいの値段が付きますか？', a: '個別タイトルの固定価格表は公開されておらず、送る前の「お試し査定」で目安額を確認する形です。買取価格は時期や在庫状況で変動します。ゲームを少しでも高く売りたい場合は、当サイトの公式価格を実測した買取価格インデックスで専門店の価格と比べてから判断することをおすすめします。' },
  { q: '箱や付属品がなくても買取してもらえますか？', a: '一般に宅配買取では、箱・説明書・付属品がなくても買取対象になりますが、揃っている方が査定額は高くなります。特にゲーム機本体は付属品の有無が査定額に影響しやすいため、可能な範囲で揃えて送ることをおすすめします。詳細な可否は公式のガイドラインをご確認ください。' },
];

export default function BooksupplyReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "ブックサプライの評判・口コミは悪い？ゲーム宅配買取の手数料・実態を検証", "datePublished": "2026-07-10", "dateModified": "2026-12-16", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map((f) => ({"@type": "Question", "name": f.q, "acceptedAnswer": {"@type": "Answer", "text": f.a}}))}) }} />
      <Breadcrumb items={[{ name: 'レビュー', href: '/' }, { name: 'ブックサプライ' }]} />

      {/* Hero */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ブックサプライの評判・口コミは悪い？<span className="text-base md:text-lg font-normal ml-2" style={{ color: '#CBD5E1' }}>ゲーム宅配買取の実態を検証</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            本・CD・DVDに加え、Switch・PS5などゲーム機・ソフトもまとめて売れる老舗の宅配買取サービスです。査定料・振込手数料・段ボール（初回）が無料で始めやすい一方、送料無料には条件があります。「悪い・怪しい」と言われる理由の実態と、向いている方・注意点を公式情報で整理しました。
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.booksupply.jp/" target="_blank" rel="noopener noreferrer nofollow" className="btn-accent py-2.5 px-6">
              公式サイトで宅配買取を申込む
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
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>本とゲームをまとめて宅配で売却したい方に適した、古物商許可を持つ老舗事業者</h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              ブックサプライは株式会社ブックサプライ（大阪府公安委員会 古物商許可 第622271206036号・2000年設立）が運営する宅配買取サービスです。査定料・振込手数料・段ボール（初回）が無料で、Switch・PS5などのゲーム機・ソフトも本やCD・DVDとまとめて売れます。「悪い・怪しい」と検索されるほどの根拠は確認できません（断定ではなく確認項目ベースの評価）。ただし<strong>送料無料は査定合計2,000円以上が条件</strong>で、少量だと1箱500円が差し引かれる点、<strong>値段が付かない品の返送には送料負担が生じる場合がある</strong>点は事前にご確認ください。ゲーム単体を1点でも高く売りたい用途よりも、まとめて処分する用途に適したサービスです。
            </p>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              関連：<Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>最も高い買取店を価格で確認する</Link>／<Link href="/review/kaitori-ouji/" style={{ color: 'var(--color-electric-green)' }}>返送料まで無料の宅配買取（買取王子）と比較する</Link>／<Link href="/compare/mercari-vs-kaitori/" style={{ color: 'var(--color-electric-green)' }}>メルカリと買取どちらが得か手取り額を試算する</Link>
            </p>
          </div>
        </section>

        <section className="mb-12">
          <BooksupplyCta />
        </section>

        {/* Features */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ブックサプライの4つの特徴</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((f) => (
              <div key={f.title} className="glass-card p-5">
                <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>{f.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Company Info */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />運営会社情報（公式サイトより）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>運営会社</th><td className="py-2">株式会社ブックサプライ（2000年設立）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>所在地</th><td className="py-2">大阪府吹田市垂水町3-18-9</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>古物商許可</th><td className="py-2">大阪府公安委員会 第622271206036号</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>買取方法</th><td className="py-2">宅配買取（提携書店での店頭買取もあり）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>主な取扱品目</th><td className="py-2">ゲーム機・ゲームソフト／本・漫画・CD・DVD／携帯端末／金券・貴金属 など</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>費用</th><td className="py-2">査定料・振込手数料・段ボール（初回）無料。送料は査定合計2,000円以上で無料（未満は1箱500円差引）</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ブックサプライ公式サイト（トップ・買取ガイドライン・よくあるご質問）・運営会社サイトの会社概要（booksupply.co.jp）2026年12月16日確認</p>
          </div>
        </section>

        {/* Fee 4-point */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ブックサプライの手数料：送料・査定料・キャンセル料・振込手数料の4項目</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>送料</th><td className="py-2">査定合計2,000円以上で無料。2,000円未満は1箱につき500円を査定額から差引（段ボールは無料）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>査定料</th><td className="py-2">無料（公式トップに明記）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: '#B45309' }}>キャンセル・返送料</th><td className="py-2">「自動承認不可」を選んだ場合のみ返送可。<strong style={{ color: '#B45309' }}>返送は佐川急便の着払い（お客様負担）・全品返送のみ（一部返送不可）</strong>。値段が付かない品は返送されず廃棄。自動承認を選ぶと返却不可。受取拒否・長期保管切れはキャンセル料が発生</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>振込手数料</th><td className="py-2">無料（現行公式表記。旧情報で有料の記載があるため申込前に要確認）</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ブックサプライ公式サイト（トップ・買取ガイドライン・よくあるご質問）2026年12月16日確認。振込先の入力誤りで再振込となる場合は振込手数料400円がかかります。返送料まで無料を求める場合は、返送料無料を明記する他社と比較することをおすすめします。</p>
          </div>
        </section>

        {/* 開催中のキャンペーン（公式・2026-12-16 確認）。終了：29%UP 12/24・ゲームソフト 2027-01-04 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームソフトに使える開催中のキャンペーン2種（2026年12月16日確認）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-light)' }}>ゲームソフトの買取では、本数に応じた上乗せ（コード GTOKU2612・2026年12月4日〜2027年1月4日）と、買取金額29%アップ（コード THX29UP・2026年11月25日〜12月24日）の2種類が開催されています。<strong>2つは併用できず、申込時にどちらか一方のコードを入力します</strong>。安いソフトを本数多く送る場合は上乗せ、高額なソフトが中心の場合は29%アップが有利になりやすい仕組みです。</p>
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <thead>
                <tr className="border-b text-left" style={{ borderColor: 'rgba(0,0,0,0.12)', color: 'var(--color-deep-blue)' }}><th className="py-2 pr-3">対象ソフトの本数</th><th className="py-2 pr-3">本数の上乗せ額</th><th className="py-2 pr-3">29%アップの方が高くなる査定合計の目安（当サイト計算）</th></tr>
              </thead>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><td className="py-2 pr-3">3本以上</td><td className="py-2 pr-3">+1,000円</td><td className="py-2 pr-3">約3,448円</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><td className="py-2 pr-3">5本以上</td><td className="py-2 pr-3">+1,800円</td><td className="py-2 pr-3">約6,207円</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><td className="py-2 pr-3">10本以上</td><td className="py-2 pr-3">+3,700円</td><td className="py-2 pr-3">約12,759円</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><td className="py-2 pr-3">15本以上</td><td className="py-2 pr-3">+6,000円</td><td className="py-2 pr-3">約20,690円</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><td className="py-2 pr-3">25本以上</td><td className="py-2 pr-3">+10,000円</td><td className="py-2 pr-3">約34,483円</td></tr>
              </tbody>
            </table>
            <p className="text-sm leading-relaxed mt-4" style={{ color: 'var(--color-text-light)' }}>例：1本300円のソフトを10本（合計3,000円）送る場合、上乗せは3,700円、29%アップは870円です。上乗せの対象は Switch2・Switch・PS5・PS4 のソフトで、買取金額150円以上のものだけが本数に数えられます。ゲーム機本体や周辺機器、本・CD・DVD は本数に含まれません。</p>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ブックサプライ公式「<a href="https://www.booksupply.jp/news/71797" target="_blank" rel="noopener noreferrer nofollow" className="underline">ゲームソフト買取キャンペーン</a>」「<a href="https://www.booksupply.jp/news/29740" target="_blank" rel="noopener noreferrer nofollow" className="underline">買取UPキャンペーンまとめ情報</a>」（2026年12月16日確認）。3列目は上乗せ額を0.29で割った値です。公式には、予告なく終了する場合があると記載されています。</p>
          </div>
        </section>

        {/* Suspicious? */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />「悪い・怪しい」と言われる理由の実態</h2>
          <div className="space-y-4">
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>理由1：お試し査定より最終査定額が低く感じる</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>送る前の「お試し査定」はあくまで目安で、実際の状態・需要・在庫状況によって最終査定額が下がることがあります。事前の期待値と差が出ると「悪い」と感じやすくなる点は、宅配買取に共通する傾向です。金額感をつかむには、当サイトの実測価格DBと併用して相場を把握しておくと納得しやすくなります。</p>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>理由2：本・古い商品の査定額が安い</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>発行から時間が経った本や需要の落ちた商品は、定価の数％以下になることがあります。一方で、ゲーム機・ソフトやDVDは相対的に評価が良いという声が多く、何を売るかで満足度が変わります。ブックサプライは「本もゲームもまとめて送りたい」用途に適したサービスです。</p>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>理由3：少額だと送料・返送料の負担が出る</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>送料無料は査定合計2,000円以上が条件で、少量だと1箱500円が差し引かれます。また査定に納得できず返送してもらう場合は、着払いの送料がかかります（自動承認不可を選んだ場合のみ・全品返送）。金銭リスクをゼロにしたい場合は、まとめて送って条件を満たすか、返送料まで無料の他社を選ぶことをおすすめします。</p>
            </div>
          </div>
        </section>

        {/* Pros/Cons */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />メリット・デメリット</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-electric-green)' }}>メリット</h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
                <li>+ 本・CD・DVD・ゲームをまとめて1回で売れる</li>
                <li>+ 査定料・振込手数料・段ボール（初回）が無料</li>
                <li>+ 送る前に「お試し査定」で目安額を確認できる</li>
                <li>+ 2000年創業・古物商許可を持つ老舗</li>
                <li>+ ゲーム機・DVDは相対的に評価が高いという声がある</li>
              </ul>
            </div>
            <div className="glass-card p-6">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-accent-orange)' }}>デメリット</h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
                <li>- 送料無料に「査定合計2,000円以上」の条件がある</li>
                <li>- 返送は着払い（お客様負担）で全品のみ。自動承認を選ぶと返却できない</li>
                <li>- 本・古い商品の査定額は低くなりやすい</li>
                <li>- 宅配専門でその場での現金化はできない</li>
                <li>- 個別タイトルの固定価格表は非公開</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />利用の流れ（4ステップ）</h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step} className="glass-card p-5 flex gap-4">
                <div className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-bold text-white" style={{ background: 'var(--color-deep-blue)' }}>{s.step}</div>
                <div>
                  <h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>{s.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Target Items */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取対象</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {targets.map((t) => (
              <div key={t.category} className="glass-card p-5">
                <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>{t.category}</h3>
                <ul className="space-y-1.5 text-sm" style={{ color: 'var(--color-text-light)' }}>
                  {t.items.map((item) => <li key={item}>・{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-xs mt-4" style={{ color: 'var(--color-text-lighter)' }}>
            ※ 取扱品目・買取可否は変更される場合があります。詳しくは公式サイトのガイドラインをご確認ください。
          </p>
        </section>

        {/* ヒカカク!の口コミ（出典つき・2026年11月22日取得） */}
        <section className="mb-12" id="reviews">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ヒカカク!に掲載されているブックサプライの口コミ</h2>
          <div className="glass-card p-6 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <p className="mb-3">買取比較サイト「ヒカカク!」の「ブックサプライ」のページでは、<strong>総合評価2.33点（5点満点）・口コミ110件</strong>、最新の投稿日は2024年12月23日です（2026年11月22日取得）。</p>
            <div className="overflow-x-auto mb-3">
              <table className="w-full text-sm">
                <thead><tr><th className="text-left p-2">★5</th><th className="text-left p-2">★4</th><th className="text-left p-2">★3</th><th className="text-left p-2">★2</th><th className="text-left p-2">★1</th><th className="text-left p-2">「悪い・ひどい・買取が安い」の比率（ヒカカク!表示）</th></tr></thead>
                <tbody><tr><td className="p-2">24件</td><td className="p-2">12件</td><td className="p-2">4件</td><td className="p-2">6件</td><td className="p-2">64件</td><td className="p-2">63.6%</td></tr></tbody>
              </table>
            </div>
            <p className="mb-3">一覧の本文を当サイトで読んで数えたところ（1件が複数の内容に触れる場合は重複して数えています）、多かった内容は次のとおりです。</p>
            <ul className="space-y-1 mb-3">
              <li>・査定額が想定より安かった：57件（他社の買取額と比べて安かったとする投稿16件を含みます）</li>
              <li>・査定額が1,000円未満で寄付扱いとなり、入金がなかった：16件</li>
              <li>・査定・入金に時間がかかった、連絡がなかった：16件</li>
              <li>・事前のWeb査定（お試し査定）と最終査定額の差が大きかった：13件</li>
              <li>・返送が着払い・不可などで、キャンセルしにくかった：13件</li>
              <li>・査定額に満足した：26件（DVD・新しい本・全巻セット・専門書のまとめ売りなど）</li>
              <li>・査定・入金が早かった：18件／段ボール無料・集荷で手軽だった：18件</li>
            </ul>
            <p className="mb-3">110件の多くは本・コミック・DVDの売却で、ゲーム機・ソフトの売却に触れた投稿は6件です（★4〜5が2件、★1〜2が4件）。ゲームの買取の評価として読むには件数が少なく、最新の投稿も2024年12月のため、現在の査定と異なる場合があります。</p>
            <p className="text-xs">出典：<a href="https://hikakaku.com/company/860/reviews/" target="_blank" rel="noopener noreferrer nofollow" className="underline">ヒカカク!「ブックサプライ 買取」のクチコミ一覧</a>（2026年11月22日取得・2ページ）。総合評価・件数・星別件数・比率はヒカカク!の表示で、内容別とゲームに触れた投稿の件数は当サイトが一覧の本文から数えたものです。口コミは個人の体験で、投稿時点の内容です。当サイトでは出典と取得日を確認できない口コミは掲載しておりません。ゲームを高く売りたい場合は、<Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>公式価格を実測した買取価格インデックス</Link>で専門店の価格と比較してから判断することをおすすめします。</p>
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
        </section>

        {/* CTA */}
        <section className="mb-8 text-center">
          <a href="https://www.booksupply.jp/" target="_blank" rel="noopener noreferrer nofollow" className="btn-accent py-3 px-8 inline-block">
            ブックサプライの公式サイトを見る
          </a>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>※料金・条件は変更される場合があります。申込前に公式サイトで最新情報をご確認ください。</p>
        </section>

        {/* Internal Links */}
        <section className="mt-4">
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>他のサービスのレビュー</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/review/kaitori-ouji/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>買取王子</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>送料・返送料とも無料の宅配買取</p>
            </Link>
            <Link href="/review/netoff/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ネットオフ</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本・ゲームをまとめて売れる大手宅配買取</p>
            </Link>
          </div>
        </section>

        {/* 関連記事 */}
        <section style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--color-accent-soft-weak)', borderRadius: '12px', borderLeft: '3px solid var(--color-electric-green)' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>関連記事</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取価格インデックス（最も高い買取店の確認）</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/condition-guide/" style={{ color: 'var(--color-electric-green)' }}>状態別ゲーム買取 許容度マップ（箱なし・傷・ジャンク）</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/compare/mercari-vs-kaitori/" style={{ color: 'var(--color-electric-green)' }}>メルカリ vs 買取 手取り額シミュレーション</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/compare/kaitori-ranking/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取おすすめランキング15選</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/compare/shop-vs-online/" style={{ color: 'var(--color-electric-green)' }}>店舗買取 vs 宅配買取の比較</Link></li>
          </ul>
        </section>

        <AuthorBox />
      </div>
    </>
  );
}
