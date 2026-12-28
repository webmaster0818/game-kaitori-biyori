import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import RetrogCta from '@/components/RetrogCta';
import AuthorBox from '@/components/AuthorBox'

export const metadata: Metadata = {
  title: 'レトログの評判・口コミは怪しい？レトロゲーム専門買取の実態・公開価格表を検証',
  description:
    'レトログ（RETROG・株式会社山徳）を検証しています。36機種の買取価格表、箱なし・ジャンク品の買取可否、送料無料・宅配キット最大10箱・査定1〜3営業日、キャンセル時の返却（全点のみ・送料は2026年11月からレトログ負担）、高価買取の上位品を、公式情報（2026年12月25日確認）をもとに解説します。',
  keywords: ['レトログ 評判', 'レトログ 口コミ', 'レトログ 買取', 'レトロゲーム 買取 宅配', 'レトログ 怪しい'],
  openGraph: {
    images: ['/og.png'],
    title: 'レトログの評判・口コミは怪しい？レトロ専門買取を検証',
    description: 'レトロゲーム専門の宅配買取「レトログ」の実態を、公式情報とヒカカク!の口コミ件数から検証しています。買取価格表の公開やジャンク品の買取対応について解説します。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const features = [
  { title: 'レトロゲーム専門の宅配買取', description: 'ファミコン・スーパーファミコン・ディスクシステムなど36機種を専門に扱う宅配買取サービスです。箱に詰めて送るだけで自宅で完結し、店頭に持ち込む必要がありません。' },
  { title: '機種別の買取価格表を公式公開', description: '公式サイトの買取価格リストで、機種ごとに本体・ソフト・周辺機器の高額買取価格を公開しています。掲載されている品は、送る前に金額の目安を確認できます（当サイトの定期価格調査でも参照しています）。' },
  { title: '箱なし・説明書なし・ジャンク品も買取可と公式に明記', description: '公式サイトに、箱・説明書がなくても、汚れ・傷が多くても、電源が入らない・映像が映らない・音が出ない状態でも買取可能と明記されています。状態が悪くなりがちなレトロゲームの売却先として利用できます。' },
  { title: '無料の宅配キット最大10箱・スピード対応', description: '梱包用の無料宅配キット（小・大2サイズ）を最大10箱まで用意しています。査定は到着から通常1〜3営業日、買取の承諾と本人確認の後は最短1営業日で振り込むと案内しています。送料は買取成立時無料です。' },
];

const dislikeReasons = [
  { reason: '「査定が安かった」という声', fact: 'ヒカカク!のレトログの口コミ7件（2026年12月25日確認）は★1が5件で、5件が査定額への不満を含んでいました。うち2件は他店の査定の方が高かった、1件は価格表で4,800円の品が1,500円だったという内容です。公式サイトでも、欠品があると買取価格が3分の1以下に下がる可能性が高いと案内しています。機種別価格表に載る人気品は相場が明確ですが、リストにない品は評価が分かれやすいため、プレミア品は単品査定の専門店（駿河屋等）と比較することをおすすめします。' },
  { reason: 'キャンセル時は全点返送のみ（一部返却は不可）', fact: '公式の利用規約（第14条）で、査定に納得できない場合の返却は「すべての品物」のみで、一部だけ返してもらうことはできません。返却の送料は2026年11月から当社（レトログ）負担になりました（公式FAQ・利用規約、2026年11月11日確認）。ただし、査定結果の通知前に返却を希望した場合や、送った品物がすべて買取対象外だった場合などは、送料がお客様負担（代引き）になります。また、買取に合意した後は振込前でも返却できません。売却を迷っている品やレア品は、最初から分けておくことをおすすめします。' },
  { reason: '「怪しい」と検索されることがある', fact: '運営の株式会社山徳は1990年設立・石川県野々市市の実在企業で、古物商許可（石川県公安委員会 第511010007835号）を取得しています。着物買取「着物10」など複数のリユースサービスを運営する会社で、いわゆる実態不明の業者ではありません。「怪しい」という検索は宅配買取そのものへの警戒感が主因とみられます。' },
];

const faqs = [
  { q: 'レトログは怪しい業者ですか？', a: '運営元は株式会社山徳（石川県野々市市・1990年設立）で、石川県公安委員会の古物商許可（第511010007835号）を取得した正規のリユース事業者です。会社は「着物10」「トレトク」など複数の宅配買取サービスを運営しています。買取価格表を公式公開している点も透明性の面で評価できる点です。' },
  { q: '箱なし・説明書なしのレトロゲームでも売れますか？', a: 'はい。公式サイトに、箱・説明書がない品、汚れや傷が多い品、電源が入らない・映像が映らない・音が出ないといった動作不良品でも買取可能と明記されています。他店で買取を断られた品の売却先として利用できます。' },
  { q: '送料や段ボール代はかかりますか？', a: '買取成立時の送料は無料で、無料の宅配キット（小・大2サイズ）を最大10箱まで送ってもらえます。お手持ちの箱で送ることも可能です。査定に納得できず返却を希望する場合の送料も、2026年11月から当社負担です（査定結果の通知前の返却希望など、一部の例外はお客様負担）。' },
  { q: '査定や入金はどのくらいのスピードですか？', a: '公式の取引の流れによれば、査定は品物到着から通常1〜3営業日、買取の承諾と本人確認の完了後、最短1営業日で振り込まれます。土日祝日・年末年始・大型連休をはさむ場合は日数がかかります。申し込み時に「自動承諾」を選ぶと、査定結果を了承する手続きを省いて振り込みに進みます（2026年12月25日確認）。' },
  { q: '買取価格は事前に分かりますか？', a: '公式サイトの買取価格リストで、ファミコン等36機種の本体・ソフト・周辺機器の高額買取価格が公開されています。リスト掲載品は事前に金額の目安が分かります（リスト外の品は査定次第です）。' },
  { q: 'キャンセルはできますか？', a: 'できますが、条件に注意が必要です。査定額に納得できない場合は「すべての品物」の返却のみ可能（一部返却は不可）です。返却の送料は2026年11月から当社負担になりました（査定結果の通知前に返却を希望した場合などは、お客様負担）。手放すか迷っている品やレア品は、最初から送らずに単品査定の業者と比較することをおすすめします。' },
  { q: 'まとめ売りの特典はありますか？', a: '2026年12月28日〜2027年1月27日の申込は、公式の「まとめ売り加算キャンペーン」の対象です。1点の査定額が300円以上のゲーム（本体・ソフト・周辺機器）を5点以上まとめて送ると、その全点に1点につき500円が加算され、加算額に上限はありません（5点で2,500円、10点で5,000円）。300円未満の品と4点以下は対象外で、申込から30日以内に届くことが条件です。宅配キット・集荷・自分の箱のどの送り方でも対象になります（公式キャンペーンページ、2026年12月28日確認）。なお、これまで掲載していた「初回利用かつ自分の箱で10点以上送ると買取金額500円アップ」は、運営会社の案内では同じ期間（12月28日〜1月27日）は休止とされており、12月28日時点で公式の「お得なお知らせ」一覧にも載っていません。このほか公式の「お得なお知らせ」には、個人のお客様を対象に1点につき10円以上で買い取る「最低買取価格10円以上保証」（同じタイトルは1点のみ・重度の破損品と動作確認ができない品は対象外）と、ゲーム機本体の「最低買取価格保証」（ファミコン・スーパーファミコン・Nintendo64 各100円、セガサターン300円、ゲームボーイ系・ドリームキャスト・メガドライブ系 各500円、PCエンジン系1,000円、ネオジオCD 2,000円、ネオジオ〔携帯機を除く〕5,000円。同じ機種は1台のみ・申込から30日以内の到着が条件）が掲載されており、いずれも他の特典と併用できます。キャンペーンは変更される場合があるため、最新の内容は公式サイトでご確認ください。' },
  { q: '年末年始も利用できますか？', a: '公式サイトのお知らせでは、2026年12月29日から2027年1月4日まで休業し、査定・振り込み・問い合わせへの対応を止めると案内しています。営業の再開は1月5日です。集荷の申し込みは休業中も受け付けますが、宅配キットの出荷は1月1日〜3日が休みです（2026年12月25日確認）。' },
  { q: '本人確認にはどの書類が使えますか？', a: 'マイナンバーカード・運転免許証・在留カードの3点です。公式サイトでは、この3点以外の書類は利用できないと案内しています（2026年12月25日確認）。' },
  { q: '査定の明細は確認できますか？', a: 'マイページで査定明細を確認できます。ただし、明細に載るのは値段が付いた品物だけで、複数の品物をセットとしてまとめて査定する場合もあると案内されています（2026年12月25日確認）。' },
];

export default function RetrogReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "レトログの評判・口コミは怪しい？レトロゲーム専門宅配買取の実態・公開価格表を検証", "datePublished": "2026-07-03", "dateModified": "2026-12-28", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <Breadcrumb items={[{ name: 'レビュー', href: '/' }, { name: 'レトログ' }]} />

      {/* Hero */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="tag-pill text-xs" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>レトロ専門・宅配</span>
            <span className="tag-pill text-xs" style={{ background: 'rgba(59,130,246,0.2)', color: '#93C5FD' }}>2026年12月28日 更新</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            レトログの評判・口コミ<span className="text-base md:text-lg font-normal ml-2" style={{ color: '#CBD5E1' }}>「怪しい」という評判を検証</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            「レトログ」は、ファミコンをはじめとするレトロゲーム36機種を専門に扱う宅配買取サービスです。機種別の買取価格表を公式サイトで公開しており、箱なし・動作不良の品も買取対象と明記しています。当サイトでは、運営会社・買取条件・キャンセル時の注意点について、公式サイトの一次情報をもとに整理しています。
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="https://kaitori-retrog.jp/" target="_blank" rel="noopener noreferrer nofollow" className="btn-primary py-2.5 px-6">
              公式サイトで買取価格表を見る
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
          <div className="glass-card p-6" style={{ borderLeft: '4px solid var(--color-electric-green)' }}>
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>状態が悪い品やまとめ売りに適したレトロゲーム専門買取</h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              レトログは、古物商許可を持つ株式会社山徳（1990年設立）が運営するレトロゲーム専門の宅配買取で、<strong>36機種の買取価格表を公式公開</strong>し、<strong>箱なし・説明書なし・電源が入らない品も買取可と明記</strong>しています。買取成立時の送料と宅配キットは無料で、査定は到着から通常1〜3営業日、入金は承諾と本人確認の後、最短1営業日です。一方、<strong>キャンセル時の返却は全点のみ（返却の送料は2026年11月からレトログ負担）</strong>のため、手放すか迷うレア品は最初から送らず、<Link href="/review/surugaya/" style={{ color: 'var(--color-electric-green)' }}>駿河屋</Link>など単品査定の専門店と比較することをおすすめします。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <RetrogCta />
        </section>

        {/* Features */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />レトログの4つの特徴</h2>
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
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>運営会社</th><td className="py-2">株式会社山徳（1990年9月設立・資本金1,000万円）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>所在地</th><td className="py-2">石川県野々市市上林4丁目477番</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>古物商許可</th><td className="py-2">石川県公安委員会 第511010007835号</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>グループサービス</th><td className="py-2">着物10（着物買取）／推しトク／トレトク／ビーレコード など</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>買取方式</th><td className="py-2">宅配買取専門（無料宅配キット最大10箱・送料無料・キャンセル時の返却送料も当社負担〔2026年11月〜〕）</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：レトログ公式サイト（2026年12月25日再確認）・株式会社山徳 会社概要（2026年11月23日確認）。返却送料は公式FAQ「返却を希望した場合、料金はいくらかかりますか？」（kaitori-retrog.jp/faq/return/p31.html）・利用規約 第14条（yamatoku-corporate.jp/terms/・2026年11月12日適用の規約）で2026年11月23日確認</p>
          </div>
        </section>

        {/* 条件・高価買取 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />申し込みから入金までの条件（公式サイトより）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>送り方</th><td className="py-2">自宅への集荷・ヤマト運輸の営業所・ファミリーマート・PUDOステーション</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>宅配キットの箱</th><td className="py-2">小 44×32×18cm（ソフト約40〜60本）／大 55×44×35cm（ソフト約180〜220本）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>自分の箱で送る場合</th><td className="py-2">3辺の合計160cm以内・25kg以内（PUDOは3辺の合計100cm以内・10kg以内）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>査定</th><td className="py-2">到着から通常1〜3営業日。明細はマイページで確認（値段が付いた品物のみ）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>入金</th><td className="py-2">承諾と本人確認の後、最短1営業日</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>本人確認書類</th><td className="py-2">マイナンバーカード・運転免許証・在留カードのいずれか</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>対象外の品</th><td className="py-2">Windows用のゲームソフト</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>連絡が取れない場合</th><td className="py-2">到着から30日たっても連絡が取れないと、処分の対象</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>年末年始の休業</th><td className="py-2">2026年12月29日〜2027年1月4日（1月5日に再開）</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：<a href="https://kaitori-retrog.jp/guide" target="_blank" rel="noopener noreferrer nofollow" className="underline">レトログ公式サイト「買取の流れ」</a>・<a href="https://kaitori-retrog.jp/" target="_blank" rel="noopener noreferrer nofollow" className="underline">トップページ</a>（2026年12月25日確認）</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />レトログの高価買取の上位品（2026年12月23日更新分）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>公式の買取価格リストは、高額で買い取る品を順位つきで掲載しています。上位は希少なソフトと限定の本体が中心です。公式が「買取強化中・注目のゲーム」に挙げている品では、ゲームボーイ本体（DMG-001）が6,000円、PSP-3000のバイブラント・ブルーが4,000円でした。</p>
            <h3 className="font-bold mb-2 mt-4" style={{ color: 'var(--color-deep-blue)' }}>ソフトの上位5点</h3>
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <thead>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.12)' }}><th className="text-left py-2 pr-4 whitespace-nowrap">機種</th><th className="text-left py-2 pr-4">品名</th><th className="text-right py-2 whitespace-nowrap">買取価格</th></tr>
              </thead>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><td className="py-2 pr-4">ネオジオ</td><td className="py-2 pr-4">オーバートップ</td><td className="py-2 text-right whitespace-nowrap">1,200,000円</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><td className="py-2 pr-4">ネオジオ</td><td className="py-2 pr-4">メタルスラッグ</td><td className="py-2 text-right whitespace-nowrap">800,000円</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><td className="py-2 pr-4">ネオジオ</td><td className="py-2 pr-4">ブレイジングスター</td><td className="py-2 text-right whitespace-nowrap">350,000円</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><td className="py-2 pr-4">ネオジオ</td><td className="py-2 pr-4">ブレイカーズ</td><td className="py-2 text-right whitespace-nowrap">300,000円</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><td className="py-2 pr-4">メガドライブ</td><td className="py-2 pr-4">WWF-RAW</td><td className="py-2 text-right whitespace-nowrap">250,000円</td></tr>
              </tbody>
            </table>
            <h3 className="font-bold mb-2 mt-4" style={{ color: 'var(--color-deep-blue)' }}>本体の上位5点</h3>
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <thead>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.12)' }}><th className="text-left py-2 pr-4 whitespace-nowrap">機種</th><th className="text-left py-2 pr-4">品名</th><th className="text-right py-2 whitespace-nowrap">買取価格</th></tr>
              </thead>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><td className="py-2 pr-4">ドリームキャスト</td><td className="py-2 pr-4">DIVERS 2000 SERIES CX-1</td><td className="py-2 text-right whitespace-nowrap">400,000円</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><td className="py-2 pr-4">セガサターン</td><td className="py-2 pr-4">ゲームナビ ハイサターン</td><td className="py-2 text-right whitespace-nowrap">194,000円</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><td className="py-2 pr-4">PCエンジン</td><td className="py-2 pr-4">PCエンジン LT（PI-TG9）</td><td className="py-2 text-right whitespace-nowrap">180,000円</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><td className="py-2 pr-4">ネオジオ</td><td className="py-2 pr-4">本体（初期白箱）</td><td className="py-2 text-right whitespace-nowrap">150,000円</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><td className="py-2 pr-4">ドリームキャスト</td><td className="py-2 pr-4">本体（HKT-3000／マジョーラカラー）</td><td className="py-2 text-right whitespace-nowrap">144,000円</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：<a href="https://kaitori-retrog.jp/buypricelist" target="_blank" rel="noopener noreferrer nofollow" className="underline">レトログ公式サイト「買取価格リスト」</a>（2026年12月23日 18時20分更新・12月25日確認）。価格は参考価格で、箱や説明書の有無、状態によって変わります。</p>
          </div>
        </section>

        {/* 注意点 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ご利用前の3つの注意点</h2>
          <div className="space-y-4">
            {dislikeReasons.map((r, i) => (
              <div key={i} className="glass-card p-5">
                <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>ポイント{i + 1}：{r.reason}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>{r.fact}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Review Status */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />口コミの掲載状況（ヒカカク!・2026年12月25日確認）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>総合評価</th><td className="py-2">1.43（5点満点）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>口コミ件数</th><td className="py-2">7件（★5 0件・★4 0件・★3 1件・★2 1件・★1 5件）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>悪い評価の比率</th><td className="py-2">85.7%（ヒカカク!の表示）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>投稿の時期</th><td className="py-2">2019年5月18日〜2024年5月9日</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>内容別の件数<br />（7件すべてを確認）</th><td className="py-2">査定額への不満 5件（うち他店の査定の方が高かったと書いたもの 2件、価格表の金額より低かったと書いたもの 1件）／送った品物が無い・中身が無いとして扱われた 2件／返送で代引きの費用がかかった 1件（2022年1月の投稿・返却送料は2026年11月からレトログ負担に変更）／査定結果が出るまで時間がかかった 1件／複数のソフトをまとめて1点として扱われた 1件（2019年）／対応は丁寧だった 1件（★3）　※1件の投稿に複数の内容がある場合は、それぞれに数えています</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：<a href="https://hikakaku.com/company/11602" target="_blank" rel="noopener noreferrer nofollow" className="underline">ヒカカク!「RETROG(レトログ)」</a>（2026年12月25日取得）。内容別の件数は当サイトが本文を読んで数えたものです。件数が少なく、投稿は2024年5月以前のものです。口コミの本文は転載していません。このほか「みん評」にもレトログのページがありますが、当サイトの環境では内容を閲覧できなかったため、評点は記載していません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />まとめて送った場合の査定例（体験記事2件）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>86点を送った例<br />（2023年5月の記事）</th><td className="py-2">ファミコン・Nintendo64・PS2・DSなどの本体とソフトを送り、買取額はキャンペーン分を含めて3,724円。箱のない品や動作不明の本体を含みます（<a href="https://www.xn--28ja8db.net/retrog_review/" target="_blank" rel="noopener noreferrer nofollow" className="underline">個人ブログの体験記事</a>）</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>ソフト21本と本体2台の例</th><td className="py-2">査定額は15,100円。広告記事（PR）として掲載されています（<a href="https://uridoki.net/game/kiji_119221/" target="_blank" rel="noopener noreferrer nofollow" className="underline">ウリドキの記事</a>）</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>いずれも当サイトが記事を要約したものです（2026年12月25日確認）。点数が多くても、箱の有無や動作の状態、タイトルによって査定額は大きく変わります。</p>
          </div>
        </section>

        {/* Recommended */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />こんな方におすすめ</h2>
          <div className="glass-card p-6">
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・実家の片付けなどでレトロゲームを箱ごとまとめて処分したい方</li>
              <li>・箱なし・説明書なし・動作不明の品を宅配で送りたい方</li>
              <li>・売る前に機種別の価格表で相場の目安を確認したい方</li>
              <li>・店頭に持ち込まず自宅で完結させたい方</li>
            </ul>
            <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
              レア品・プレミア品を1点ずつ高く売りたい場合は、限定版に強い<Link href="/review/surugaya/" style={{ color: 'var(--color-electric-green)' }}>駿河屋</Link>や、店頭で即現金化できる<Link href="/review/hardoff/" style={{ color: 'var(--color-electric-green)' }}>ハードオフ</Link>との相見積もりがおすすめです。
            </p>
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
            レトロゲームを<span style={{ color: 'var(--color-electric-green)' }}>箱ごとまとめて</span>売るなら
          </h2>
          <p className="text-sm mb-6" style={{ color: '#94A3B8' }}>
            36機種の買取価格表を公開しています。箱なし・動作不良品も買取対象で、無料の宅配キットにより自宅で手続きが完結します。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://kaitori-retrog.jp/" target="_blank" rel="noopener noreferrer nofollow" className="btn-primary py-3 px-8">
              公式サイトで買取価格表を見る
            </a>
            <Link href="/software/retro-sell-guide/" className="btn-outline py-3 px-8" style={{ borderColor: 'rgba(255,255,255,0.2)', color: '#CBD5E1' }}>
              レトロの売り方ガイドを見る
            </Link>
          </div>
        </section>

        {/* 関連記事 */}
        <section style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--color-accent-soft-weak)', borderRadius: '12px', borderLeft: '3px solid var(--color-electric-green)' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>関連記事</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/review/hardoff/" style={{ color: 'var(--color-electric-green)' }}>ハードオフのゲーム買取は安い？評判を検証（ジャンク品も対象）</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/review/surugaya/" style={{ color: 'var(--color-electric-green)' }}>駿河屋の評判・口コミ（レトロ・限定版に強い）</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/software/retro-sell-guide/" style={{ color: 'var(--color-electric-green)' }}>実家のレトロゲームを売るなら？高く売る4つのコツ</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/hardware/retro/" style={{ color: 'var(--color-electric-green)' }}>レトロゲームの買取相場</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/condition-guide/" style={{ color: 'var(--color-electric-green)' }}>状態別ゲーム買取 許容度マップ（箱なし・傷・ジャンク）</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取価格インデックス（最終実測日を記載）</Link></li>
          </ul>
        </section>

        <AuthorBox />
      </div>
    </>
  );
}
