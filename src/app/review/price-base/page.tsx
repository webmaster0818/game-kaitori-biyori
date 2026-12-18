import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox'

// 2026年12月18日に再確認（12月2日初回）。PRICE BASE 公式のゲーム買取ページ（https://price-base.com/useful/game-kaitori）と
// よくある質問（https://price-base.com/useful/question-answer）を開いて確認した内容のみを掲載
const CHECKED = '2026年12月18日';
const OFFICIAL = 'https://price-base.com/useful/game-kaitori';

export const metadata: Metadata = {
  title: 'プライスベース（PRICE BASE）のゲーム買取は手数料に注意？振込手数料300円・返送料・まとめてプラスを公式情報で確認',
  description:
    'PRICE BASE（プライスベース）のゲーム宅配買取を公式ページ（2026年12月18日確認）で整理しています。運営は株式会社Media Beatsです。査定料・発送料は無料ですが、申込フォームには振込事務手数料300円の差し引きが記載され、返送料はお客様負担です。まとめてプラスの条件も掲載しています。',
  keywords: ['プライスベース', 'PRICE BASE', 'プライスベース ゲーム 買取', 'プライスベース 評判', 'プライスベース 振込手数料', 'プライスベース 送料'],
  openGraph: {
    images: ['/og.png'],
    title: 'プライスベース（PRICE BASE）のゲーム買取は手数料に注意？振込手数料300円・返送料を公式情報で確認',
    description: 'PRICE BASEのゲーム宅配買取の送料・振込手数料・返送料・承認方式・まとめてプラスの条件を、公式ページで確認して整理しています。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const fees = [
  { item: '査定料・発送料', detail: '無料（ゲーム買取ページに「査定料・発送料が全て無料」と記載）' },
  { item: '振込手数料', detail: '買取金額から振込事務手数料300円を差し引いて振込。買取金額が300円未満の場合は相殺され0円（申込フォームの注記）', warn: true },
  { item: '返送料', detail: '査定に納得できず返送を希望する場合、返送費用（送料・返送対応に伴う費用を含む）はお客様負担', warn: true },
  { item: '無料宅配キット', detail: '60サイズ（244×194×138mm）の段ボール。クリックポストで申込の翌営業日までに発送。沖縄・離島は提供対象外' },
  { item: '1回の申込で送れる箱数', detail: '1箱まで（宅配キット・自分の箱のどちらも「1箱までのみの受付」と記載）' },
];

const approval = [
  { name: 'かんたん承認（初期選択）', detail: '事前に振込先を登録し、査定完了と同時に振込作業へ進みます。承諾の確認はなく、いかなる理由でも返送は受け付けないと記載されています。' },
  { name: '査定結果を確認してから決める', detail: 'マイページで査定結果を確認し、「買取承諾」か「返却」を選びます。案内から7日以内に連絡がない場合は承諾したものとして振込手続きに進みます。返却時の返送料はお客様負担です。' },
];

const shipping = [
  { way: '集荷（宅配キット利用時）', detail: '佐川急便の集荷を申込時に日時指定' },
  { way: 'ヤマト運輸の営業所へ持ち込み', detail: '発行されるQRコードを提示（有効期限2週間）' },
  { way: 'ファミリーマート・PUDOステーション', detail: '発行されるQRコードを提示（有効期限2週間）' },
];

const bonus = [
  ['10,000円以上', '1,000円'], ['20,000円以上', '2,000円'], ['30,000円以上', '3,000円'], ['50,000円以上', '5,000円'], ['100,000円以上', '10,000円（上限）'],
];

// 他社の値は当サイトの各レビューに記載の公式確認値（確認日は各行に記載）
const compareRows = [
  { name: 'PRICE BASE', href: null, ship: '無料', transfer: '300円を差し引き', ret: 'お客様負担', date: CHECKED },
  { name: 'ゲーム買取ブラザーズ', href: '/review/game-brother/', ship: '無料（1点から）', transfer: '無料（同社負担）', ret: 'お客様負担', date: '2026年12月2日' },
  { name: 'ブックサプライ', href: '/review/booksupply/', ship: '査定合計2,000円以上で無料', transfer: '無料', ret: '着払い（全品返送のみ）', date: '2026年11月16日' },
  { name: '買取王子', href: '/review/kaitori-ouji/', ship: '無料（箱数・金額を問わず）', transfer: '無料', ret: '無料（全品返送のみ）', date: '2026年11月17日' },
  { name: 'ゲーム王国', href: '/review/game-oukoku/', ship: '佐川急便の集荷で無料', transfer: '無料', ret: '無料（一部返送も可）', date: '2026年11月21日' },
];

const faqs = [
  { q: 'プライスベースのゲーム買取は振込手数料がかかりますか？', a: 'ゲーム買取ページの見出しでは「送料や振込手数料、宅配買取に関する手数料は無料」と案内されていますが、同じページの申込フォームには「買取金額から振込事務手数料300円を差し引いた金額をお振込いたします」と記載されています（2026年12月2日確認）。当サイトでは、申込フォームの注記を手取り額の計算に使うことをおすすめします。買取金額が300円未満の場合は相殺されて0円になるため、少額の品だけを送る場合はご注意ください。' },
  { q: '査定に納得できなければ返してもらえますか？', a: '申込時に「査定結果を確認してから決める」を選んだ場合に限り、マイページで「返却」を選べます。返送費用（送料・返送対応に伴う費用を含む）はお客様負担です。初期選択の「かんたん承認」では、いかなる理由でも返送は受け付けないと記載されています。' },
  { q: '査定結果に返事をしないとどうなりますか？', a: '「査定結果を確認してから決める」を選んだ場合、査定結果の案内から7日以内に連絡がなければ、査定金額を承諾したものとして振込手続きに進むと記載されています。' },
  { q: '箱なし・傷あり・動かないゲーム機も売れますか？', a: 'ゲーム買取ページには「箱無し・付属品なしでも買取」「動かない、傷があるなどのお品物もぜひお送りください」と記載されています。ただし買取価格は状態により変動するとされており、値段が付くかどうかは査定次第です。動作しない本体の扱いは、当サイトの「ジャンク品の買取」解説もご参照ください。' },
  { q: '査定にはどのくらいかかりますか？', a: '公式ページには査定日数の目安は記載されていません。土日祝日は休業のため、その前日に到着した商品は査定に時間がかかる場合があると案内されています。入金は、査定金額に合意した後「最短即日振込手配」とされています。' },
  { q: '18歳未満でも利用できますか？', a: '18歳未満の方が利用する場合は保護者の同意が必要と、ゲーム買取ページの注意事項に記載されています。本人確認書類の提出方法は、申込完了時のメールで案内されます（よくある質問）。' },
];

export default function PriceBaseReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "プライスベース（PRICE BASE）のゲーム買取は手数料に注意？振込手数料300円・返送料・まとめてプラスを公式情報で確認", "datePublished": "2026-12-02", "dateModified": "2026-12-02", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map((f) => ({"@type": "Question", "name": f.q, "acceptedAnswer": {"@type": "Answer", "text": f.a}}))}) }} />
      <Breadcrumb items={[{ name: 'レビュー', href: '/' }, { name: 'プライスベース（PRICE BASE）' }]} />

      {/* Hero */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            プライスベース（PRICE BASE）のゲーム買取<span className="text-base md:text-lg font-normal ml-2" style={{ color: '#CBD5E1' }}>振込手数料・返送料・承認方式を公式情報で確認</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            トレカ買取で知られるPRICE BASEは、ゲーム機・ゲームソフトの宅配買取も行っています。査定料・発送料は無料ですが、申込フォームには振込事務手数料300円の差し引きが記載されており、返送料はお客様負担です。手取り額に関わる条件を、{CHECKED}に公式ページで確認した内容で整理しました。
          </p>
          <div className="flex flex-wrap gap-3">
            {/* ASP: afb 15536 承認後に設置 */}
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer nofollow" className="btn-accent py-2.5 px-6">
              公式サイトでゲーム買取の条件を見る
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
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>買取額1万円以上のまとめ売りで「まとめてプラス」を使う場合に検討しやすいサービスです</h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              PRICE BASEは株式会社Media Beats（東京都千代田区・東京都公安委員会 古物商許可 第301082321431号）が運営する宅配買取サービスです。買取額1万円以上で買取額の10%（1,000円単位・上限1万円）が上乗せされる「まとめてプラス」はゲームも対象で、まとめて売る場合は上乗せ分が<strong>振込事務手数料300円</strong>を上回ります。一方、少額の売却では300円の差し引きが手取りに大きく影響し、<strong>返送料もお客様負担</strong>です。また、1回の申込で送れるのは<strong>1箱まで</strong>です。数点だけ売る場合は、振込手数料・返送料が無料の他社と手取りを比べてから申し込むことをおすすめします。
            </p>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              関連：<Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>売る前に人気ソフトの買取相場を確認する（当サイト実測）</Link>／<Link href="/review/game-oukoku/" style={{ color: 'var(--color-electric-green)' }}>返送料も無料のゲーム専門宅配買取（ゲーム王国）</Link>
            </p>
          </div>
        </section>

        {/* Company Info */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />運営会社情報（公式サイトより）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>運営会社</th><td className="py-2">株式会社Media Beats（代表取締役 櫻庭 悠汰）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>所在地</th><td className="py-2">東京都千代田区岩本町3-4-6 トナカイタワーズ5階</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>古物商許可</th><td className="py-2">東京都公安委員会 第301082321431号</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>営業時間</th><td className="py-2">平日10:00〜19:00（土日祝を除く）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>買取方法</th><td className="py-2">宅配買取（ゲーム買取ページに店頭買取の案内はありません）</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>主なゲーム対象</th><td className="py-2">PS5・PS4・Nintendo Switch・ゲームキューブ・ニンテンドーDS・3DS・スーパーファミコン・レトロゲーム等の本体・ソフト・周辺機器</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：<a href={OFFICIAL} target="_blank" rel="noopener noreferrer nofollow" className="underline">PRICE BASE「ゲーム買取」ページ</a>（ページ下部の会社情報・プライバシーポリシー）{CHECKED}確認</p>
          </div>
        </section>

        {/* Fees */}
        <section className="mb-12" id="fees">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PRICE BASEの手数料：送料・振込手数料・返送料</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                {fees.map((f, i) => (
                  <tr key={f.item} className={i < fees.length - 1 ? 'border-b' : ''} style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                    <th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: f.warn ? '#B45309' : 'var(--color-deep-blue)' }}>{f.item}</th>
                    <td className="py-2">{f.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：PRICE BASE「ゲーム買取」ページの本文・申込フォームの注記（{CHECKED}確認）。ページ上部の見出しには「送料や振込手数料、宅配買取に関する手数料は無料」との記載もあり、申込フォームの注記と表記が一致していません。当サイトでは、申込フォームの注記（300円差し引き）を前提に手取り額を見積もることをおすすめします。</p>
          </div>
          {/* ASP: afb 15536 承認後に設置 */}
          <div className="mt-4 text-center">
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer nofollow" className="btn-accent py-2.5 px-6 inline-block">
              公式サイトで最新の手数料を確認する
            </a>
          </div>
        </section>

        {/* Compare */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームの宅配買取5社の手数料比較</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <thead>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.1)' }}>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>サービス</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>送料</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>振込手数料</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>返送料（売らない場合）</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>公式確認日</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.name} className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                    <td className="p-2 font-bold whitespace-nowrap">{r.href ? <Link href={r.href} style={{ color: 'var(--color-electric-green)' }}>{r.name}</Link> : r.name}</td>
                    <td className="p-2">{r.ship}</td>
                    <td className="p-2">{r.transfer}</td>
                    <td className="p-2">{r.ret}</td>
                    <td className="p-2 whitespace-nowrap">{r.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>PRICE BASEとゲーム買取ブラザーズは{CHECKED}に各社公式で確認した値、その他は当サイトの各社レビューで公式を確認した日付の値です。条件は変更される場合があるため、申込前に各社公式サイトをご確認ください。</p>
          </div>
          <div className="glass-card p-5 mt-4 text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
            <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>300円の差し引きが手取りに与える影響（当サイトの試算）</h3>
            <p>振込事務手数料300円は、買取金額3,000円なら手取りの10%、1,000円なら30%にあたります。一方、「まとめてプラス」の対象となる買取金額1万円の場合は1,000円が上乗せされるため、差し引き後の手取りは10,700円です（上乗せは査定結果に応じて付与され、対象外の商品もあります）。少額の売却では振込手数料が無料の他社、1万円以上のまとめ売りではPRICE BASEの上乗せ、というように金額帯で比べると判断しやすくなります。</p>
          </div>
        </section>

        {/* Approval */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />承認方式の違いと返送の可否</h2>
          <div className="space-y-4">
            {approval.map((a) => (
              <div key={a.name} className="glass-card p-5">
                <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>{a.name}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>{a.detail}</p>
              </div>
            ))}
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：PRICE BASE「ゲーム買取」ページの申込フォーム・利用規約（{CHECKED}確認）。申込フォームでは「かんたん承認」が最初に表示されます。査定額を見てから売るかどうかを決めたい場合は、申込時に「査定結果を確認してから決める」を選択してください。</p>
        </section>

        {/* Bonus */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />キャンペーン「まとめてプラス」の条件</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm mb-3" style={{ color: 'var(--color-text-light)' }}>
              <thead><tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.1)' }}><th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>買取金額</th><th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>上乗せ額</th></tr></thead>
              <tbody>
                {bonus.map(([a, b]) => (
                  <tr key={a} className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><td className="p-2">{a}</td><td className="p-2">{b}</td></tr>
                ))}
              </tbody>
            </table>
            <ul className="text-sm space-y-1" style={{ color: 'var(--color-text-light)' }}>
              <li>・買取金額1万円以上で10%（1,000円単位）を上乗せ。上限は10,000円です。表は公式の段階表から抜粋しています。</li>
              <li>・対象商品はゲーム・トレーディングカード・ブランド品・貴金属などで、鑑定品など一部の商品は対象外です。</li>
              <li>・査定結果と上乗せ額はマイページの査定結果画面で案内されます。予告なく終了する場合があります。</li>
            </ul>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：PRICE BASE「ゲーム買取」ページのキャンペーン欄（{CHECKED}確認）</p>
          </div>
        </section>

        {/* Steps */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />申込から入金までの流れ</h2>
          <div className="glass-card p-6 text-sm leading-relaxed space-y-3" style={{ color: 'var(--color-text-light)' }}>
            <p><strong style={{ color: 'var(--color-deep-blue)' }}>1. 申込</strong>：公式サイトの無料査定フォームから申し込みます。宅配キットを使うか自分の箱で送るか、承認方式、振込先口座を入力します。</p>
            <p><strong style={{ color: 'var(--color-deep-blue)' }}>2. 発送</strong>：次の3つの方法から選べます。</p>
            <ul className="space-y-1 pl-2">
              {shipping.map((s) => <li key={s.way}>・{s.way}：{s.detail}</li>)}
            </ul>
            <p><strong style={{ color: 'var(--color-deep-blue)' }}>3. 査定</strong>：査定結果は買取マイページで案内されます。査定日数の目安は公式ページに記載がありません。</p>
            <p><strong style={{ color: 'var(--color-deep-blue)' }}>4. 入金</strong>：査定金額に合意した後、最短即日で振込手配されます。振込額は買取金額から300円を差し引いた額です。</p>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>発送前のデータ消去は<Link href="/knowledge/data-delete/" style={{ color: 'var(--color-electric-green)' }}>ゲーム機のデータ消去手順</Link>、梱包は<Link href="/knowledge/shipping/" style={{ color: 'var(--color-electric-green)' }}>宅配買取の梱包・発送のポイント</Link>をご参照ください。</p>
        </section>

        {/* Pros/Cons */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />メリット・注意点</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-electric-green)' }}>メリット</h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
                <li>+ 査定料・発送料が無料</li>
                <li>+ 買取額1万円以上で10%上乗せ（上限1万円）</li>
                <li>+ 箱なし・付属品なし・傷や不具合のある本体も受付と記載</li>
                <li>+ 集荷・ヤマト営業所・ファミリーマート/PUDOから発送を選べる</li>
                <li>+ 合意後、最短即日の振込手配</li>
              </ul>
            </div>
            <div className="glass-card p-6">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-accent-orange)' }}>注意点</h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
                <li>- 振込事務手数料300円を差し引き（申込フォームの注記）</li>
                <li>- 返送料はお客様負担。かんたん承認では返送不可</li>
                <li>- 1回の申込は1箱まで</li>
                <li>- 査定日数の目安が公式ページに記載されていない</li>
                <li>- 沖縄・離島は無料宅配キットの対象外</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Who */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />向いている方・他社を検討したい方</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>向いている方</h3>
              <ul className="space-y-1">
                <li>・ゲームとトレカなどをまとめて、買取額1万円以上で売る予定の方</li>
                <li>・箱なしや傷のある本体を含めて、1箱にまとめて送りたい方</li>
                <li>・コンビニ（ファミリーマート）から発送したい方</li>
              </ul>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>他社を検討したい方</h3>
              <ul className="space-y-1">
                <li>・数点だけ売る方：振込手数料・返送料が無料の<Link href="/review/game-oukoku/" style={{ color: 'var(--color-electric-green)' }}>ゲーム王国</Link>・<Link href="/review/kaitori-ouji/" style={{ color: 'var(--color-electric-green)' }}>買取王子</Link></li>
                <li>・2箱以上の大量売却の方：<Link href="/knowledge/bulk/" style={{ color: 'var(--color-electric-green)' }}>まとめ売りの解説</Link></li>
                <li>・動作しない本体を売りたい方：<Link href="/knowledge/broken/" style={{ color: 'var(--color-electric-green)' }}>ジャンク品の買取</Link>・<Link href="/knowledge/boxless/" style={{ color: 'var(--color-electric-green)' }}>箱なしの買取</Link></li>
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
        </section>

        {/* CTA */}
        <section className="mb-8 text-center">
          {/* ASP: afb 15536 承認後に設置 */}
          <a href={OFFICIAL} target="_blank" rel="noopener noreferrer nofollow" className="btn-accent py-3 px-8 inline-block">
            PRICE BASEの公式サイトを見る
          </a>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>※料金・条件は変更される場合があります。申込前に公式サイトで最新情報をご確認ください。当サイトはPRICE BASEの買取を利用・実測しておらず、本ページは公式ページの記載にもとづいています。</p>
        </section>

        {/* 関連記事 */}
        <section style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--color-accent-soft-weak)', borderRadius: '12px', borderLeft: '3px solid var(--color-electric-green)' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>関連記事</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取価格インデックス（最も高い買取店の確認）</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/review/game-brother/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取ブラザーズのキャンセル条件・返送料</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/review/booksupply/" style={{ color: 'var(--color-electric-green)' }}>ブックサプライのゲーム宅配買取の手数料</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/hardware/retro/" style={{ color: 'var(--color-electric-green)' }}>レトロゲーム機の買取</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/compare/kaitori-ranking/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取おすすめランキング15選</Link></li>
          </ul>
        </section>

        <AuthorBox />
      </div>
    </>
  );
}
