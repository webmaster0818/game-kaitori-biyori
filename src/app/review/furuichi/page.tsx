import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox'
import KaitoriWorldCta from '@/components/KaitoriWorldCta';
import FuruichiCta from '@/components/FuruichiCta';
import FuruichiHobbyCta from '@/components/FuruichiHobbyCta';

export const metadata: Metadata = {
  title: '古本市場（ふるいち）のゲーム買取の評判・口コミは？【2026年10月】店頭＋宅配買取の条件を検証',
  description:
    '古本市場（ふるいち）のゲーム買取について検証しています。運営は東証スタンダード上場の株式会社テイツー（埼玉県公安委員会 古物商許可 第431100002846号）です。店頭でその場で現金化できる強みに加え、宅配買取も「ふるいち宅配買取」が稼働しています（2026年8月4日確認）。',
  keywords: ['古本市場 買取', 'ふるいち 買取', 'ふるいち ゲーム 買取', 'ふるいち 宅配買取', '古本市場 評判', 'テイツー 買取'],
  openGraph: {
    images: ['/og.png'],
    title: '古本市場（ふるいち）のゲーム買取の評判・口コミは？【2026年10月】店頭＋宅配買取の条件を検証',
    description: '古本市場（ふるいち）のゲーム買取を、上場企業である運営会社テイツーの公式情報で検証しています。店頭買取の強みと、稼働中の「ふるいち宅配買取」の条件（査定額3,000円以上で送料無料）・注意点について解説します。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const features = [
  { title: '東証スタンダード上場企業が運営', description: '運営は株式会社テイツー（東証スタンダード上場・岡山市）。公式サイトでは「170店舗以上営業中」「ゲームの年間買取点数は189万点」と案内されています（2026年11月20日確認）。上場企業ならではの情報開示・コンプライアンス体制があり、「実態不明の業者では」という不安が少ないのが安心材料です。' },
  { title: 'その場で査定・即日現金化（店頭）', description: '店頭買取は予約不要・査定無料で、持ち込めばその場で査定・現金の受け取りが可能です（公式「店頭買取 3つのメリット」2026年11月20日確認）。宅配のような発送・入金待ちの時間がなく、すぐに現金化したい方に適しています。' },
  { title: 'レトロゲーム・周辺機器に強み', description: 'ファミコン・スーファミ等のレトロゲームから最新機種まで幅広く買い取っています。運営の株式会社テイツーは書籍・ゲーム・トレカなどを扱う総合リユース企業で、周辺機器や本・トレカもまとめて持ち込めます。' },
  { title: '宅配買取「ふるいち宅配買取」も利用可能', description: '旧宅配「ふるいちオンライン」は2026年6月30日で終了しましたが、現在は公式サイト上の「ふるいち宅配買取」が稼働しています（2026年8月4日確認）。査定額3,000円以上で送料無料です。ただし3,000円未満は査定額から1,000円が差し引かれ、キャンセル時の返送料は自己負担のため、少量・低額品の宅配にはご注意ください。' },
];

const steps = [
  { step: 1, title: '売りたい品と本人確認書類を準備', description: 'ゲーム機・ソフト・周辺機器などをまとめ、運転免許証などの本人確認書類を用意します（古物営業法により必須）。' },
  { step: 2, title: '最寄りの古本市場・ふるいち店舗へ持ち込み', description: '全国の店舗に持ち込みます。店舗により買取対象・在庫状況が異なるため、ご来店前に取扱いをご確認いただくと、手続きが円滑です。' },
  { step: 3, title: 'その場で査定・価格提示', description: 'スタッフがその場で査定し、買取価格を提示します。査定料は無料で、納得できなければキャンセルも可能です。' },
  { step: 4, title: '現金受取り・完了', description: '査定額に納得したら、その場で現金を受け取って完了です。宅配のような入金待ちがありません。' },
];

const faqs = [
  { q: '古本市場（ふるいち）は宅配買取に対応していますか？', a: 'はい。旧宅配「ふるいちオンライン」は2026年6月30日でサービスを終了しましたが、現在は公式サイト（furu1.net）上の「ふるいち宅配買取」が稼働しており、自宅から送って売ることができます（2026年8月4日確認）。査定額3,000円以上で送料無料（3,000円未満は査定額から1,000円差引）、無料段ボールは集荷時にヤマト運輸が持参します。なお、旧サービス終了と現サービスの関係（開始・再開日）についての公式告知は確認できませんでした。' },
  { q: '古本市場の運営会社は信頼できますか？', a: '運営は株式会社テイツー（本社：岡山市南区／東証スタンダード上場）で、埼玉県公安委員会の古物商許可 第431100002846号を取得しています。上場企業として情報開示やコンプライアンス体制が整っており、実態不明の業者ではありません。' },
  { q: 'レトロゲームも買い取ってもらえますか？', a: 'はい、ファミコン・スーパーファミコン・ゲームボーイなどのレトロゲームから最新機種まで幅広く買取対象です。古本市場・ふるいちでは、周辺機器やトレカ・本もまとめて持ち込めます（ゲームの年間買取点数189万点・公式）。付属品の有無や動作状態で査定額が変わるため、揃えて持ち込むことをおすすめします。' },
  { q: '査定料やキャンセル料はかかりますか？', a: '店頭買取は出張費なし・査定料無料で、査定額に納得できなければその場でキャンセルできます。宅配買取（ふるいち宅配買取）も査定は無料で集荷時点の費用はかかりませんが、キャンセル時の返送料は自己負担です。また査定額合計が3,000円未満の場合は査定額から1,000円が差し引かれて入金されるため、少量・低額品は店頭持ち込みが適しています。' },
  { q: '宅配買取の査定日数や入金までの流れは？', a: '査定日数の具体的な日数は公式に記載がありません（「到着次第査定」との案内のみ）。集荷はヤマト運輸で、申込当日は不可・申込日の翌々日以降で日程を選択します。査定額を了承すると3営業日以内に指定口座へ振込されます。本人確認は運転免許証・マイナンバーカードなど写真付き書類が必須で、保険証・学生証は利用できません。' },
  { q: '店頭買取と宅配買取はどちらが得ですか？', a: '店頭は「その場で現金化できる・送料や返送のやり取りが不要」、宅配は「自宅から送れて店舗に行く手間がない」という違いがあります。ふるいちは現在両方に対応しており、査定額3,000円以上なら宅配の送料は無料です。ただし宅配は3,000円未満だと1,000円差引・キャンセル時の返送料自己負担があるため、低額品の売却や近くに店舗がある方には店頭買取が適しています。高値での売却を目指す場合は、当サイトの公式価格を実測した価格DBで各社の買取価格を比較してから判断することをおすすめします。' },
  { q: '店頭買取に予約は必要ですか？', a: '不要です。公式サイトでは店頭買取のメリットとして「予約不要、査定無料」「大量お持ち込みもOK」と案内しています（2026年11月20日確認）。ただし店舗によって買取の取り扱い商品が異なるため、売りたい品が決まっている場合は事前に店舗へご確認いただくと確実です。' },
  { q: '宅配買取の査定結果に返事をしないとどうなりますか？', a: '公式FAQでは、査定結果の通知後7日間以上、承諾または拒否の連絡がない場合は、提示した査定金額に承諾したものとみなして支払いの手続きに進むとされています（2026年11月20日確認）。キャンセルを希望する場合は、通知を受け取ってから7日以内に連絡してください。キャンセル時の返送料は自己負担です。' },
  { q: '店舗によって買取価格は違いますか？', a: '違う場合があります。公式の「よくあるご質問」では、基本的な買取価格の基準は全店舗共通としたうえで、店舗ごとの商品の人気度や在庫状況により価格が異なる場合があると案内されています（2027年1月3日確認）。' },
  { q: '18歳未満でもゲームを売れますか？', a: '店頭買取では、18歳未満（高校在学中の18歳以上を含む）の方は、本人確認書類と親権者・保護者の同意書が必要で、保護者への電話確認があります。電話がつながらない場合は買取できません。中学生以下の方は、親権者・保護者の同伴と、その本人確認書類も必要です。同意書は公式サイトからダウンロードできます（2027年1月3日確認）。' },
  { q: '売る前に買取価格を調べる方法はありますか？', a: 'ふるいち公式の買取価格ページで、Switch 2・PS5などの現行機からファミコン・スーパーファミコン等のレトロ機まで機種別に買取上限金額が公開されています（2027年1月3日確認・価格表の表記は「2026年12月27日時点」。価格は常に変動する可能性あり）。2026年11月20日の確認では、公式の買取情報ページに「気になる買取価格を今すぐ検索！」という検索機能があり、ゲーム・古本・CD・DVD/ブルーレイ・トレカ・フィギュアの買取価格を調べられます。あわせて当サイトでは定期的に、ブックオフ・ゲオなど各社の実際の買取価格を調査して掲載しているため、最も高い買取店を比較してから売却先を選べます。' },
];

export default function FuruichiReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "古本市場（ふるいち）のゲーム買取の評判・口コミは？店頭＋宅配買取の条件を検証", "datePublished": "2026-07-09", "dateModified": "2027-01-03", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map((f) => ({"@type": "Question", "name": f.q, "acceptedAnswer": {"@type": "Answer", "text": f.a}}))}) }} />
      <Breadcrumb items={[{ name: 'レビュー', href: '/' }, { name: '古本市場（ふるいち）' }]} />

      {/* Hero */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            古本市場（ふるいち）のゲーム買取の評判は？<span className="text-base md:text-lg font-normal ml-2" style={{ color: '#CBD5E1' }}>店頭＋宅配買取の条件を検証</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            東証スタンダード上場の株式会社テイツーが運営する、ゲーム・本・トレカに強みを持つ買取チェーンです。店頭でその場で現金化できる手軽さに加え、宅配も「ふるいち宅配買取」が稼働中で、査定額3,000円以上なら送料無料で自宅から売れます（2027年1月3日確認）。買取方法ごとの条件と、向いている方・注意点を公式情報にもとづいて整理しました。
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.furu1.net/kaitori/" target="_blank" rel="noopener noreferrer nofollow" className="btn-accent py-2.5 px-6">
              古本市場の買取情報を見る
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
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>上場企業が運営し、店頭での即日現金化と「ふるいち宅配買取」に対応する、レトロから最新ゲームまでの売却に適したサービス</h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              古本市場（ふるいち）は東証スタンダード上場の株式会社テイツー（埼玉県公安委員会 古物商許可 第431100002846号）が運営する買取チェーンです。上場企業ならではの信頼性と、<strong>店頭でその場で査定・現金化できる</strong>手軽さ、レトロゲームへの対応が特長です。旧宅配「ふるいちオンライン」は2026年6月30日で終了しましたが、現在は<strong>「ふるいち宅配買取」が稼働しており、査定額3,000円以上で送料無料</strong>で自宅から売れます（2027年1月3日確認）。ただし宅配は<strong>3,000円未満だと査定額から1,000円差引・キャンセル時の返送料は自己負担</strong>のため、低額品は店頭買取が適しています。近くに店舗がありすぐに現金化したい方も、店舗が遠く宅配でまとめて売りたい方も利用できます。
            </p>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              関連：<Link href="/software/high-value/" style={{ color: 'var(--color-electric-green)' }}>高く売れるソフトを実測データで確認する</Link>／<Link href="/review/kaitori-ouji/" style={{ color: 'var(--color-electric-green)' }}>宅配専門の買取王子と比較する</Link>
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />古本市場（ふるいち）ゲーム買取の4つの特徴</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((f) => (
              <div key={f.title} className="glass-card p-5">
                <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>{f.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Takuhai Status */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />宅配買取の経緯：「ふるいちオンライン」終了と「ふるいち宅配買取」の現行条件</h2>
          <div className="glass-card p-6 mb-4">
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--color-text-light)' }}>
              宅配買取の経緯を整理します。宅配買取サービスだった<strong>「宅配買取ふるいちオンライン」は2026年6月30日でサービスを終了</strong>しました（当サイト2026年7月9日確認）。その後、公式サイト（furu1.net）上で<strong>「ふるいち宅配買取」</strong>が案内されており、<strong>2026年8月4日時点で稼働中</strong>であることを確認しています。つまり現在のふるいちは<strong>店頭買取＋宅配買取の両対応</strong>です。なお、旧サービス終了と現サービスの関係（正式な開始日・「再開」の告知）は公式サイト上で確認できないため、この点については断定を控えます。
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              宅配の流れは「申込フォームで申込 → ヤマト運輸が集荷（申込当日は不可・申込日の翌々日以降で日程選択）→ 到着次第査定 → 査定額を了承後、3営業日以内に振込」です。無料段ボールは<strong>集荷時にヤマト運輸が持参</strong>する方式で、自前の段ボールも使えます（郵便局・コンビニからの自己発送は不可）。
            </p>
          </div>
          <div className="glass-card p-6 overflow-x-auto">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>「ふるいち宅配買取」の条件（公式記載ベース）</h3>
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>送料</th><td className="py-2">査定額3,000円以上で無料。<strong>3,000円未満の場合は査定額から1,000円差引いて入金</strong>（集荷時点では費用は発生しない）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>返送料（キャンセル時）</th><td className="py-2"><strong>自己負担</strong></td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>段ボール</th><td className="py-2">無料段ボールあり（集荷時にヤマト運輸が持参。自前の段ボールも可）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>集荷</th><td className="py-2">ヤマト運輸。申込当日は不可、申込日の翌々日から9日間の範囲で選択（2027年1月3日確認）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>査定日数</th><td className="py-2">具体的な日数は公式に記載なし（「到着次第査定」・混雑状況により時間がかかる場合ありとの案内のみ）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>入金</th><td className="py-2">査定了承後、3営業日以内に指定口座へ振込</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>本人確認</th><td className="py-2">写真付き本人確認書類が必須（免許証・マイナンバーカード・パスポート等。<strong>保険証・学生証は不可</strong>）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>返事をしない場合</th><td className="py-2">査定結果の通知後<strong>7日間以上</strong>承諾・拒否の連絡がないと、<strong>査定金額に承諾したものとみなされ</strong>支払い手続きに進む（2027年1月3日再確認）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>アクセサリー類</th><td className="py-2">公式の宅配買取の注意事項では、スマートフォンの買取について「アクセサリー類（保護シート・ストラップ・カバーなど）はお引き取りできません」と案内されています。ゲーム機の付属品についての明記はないため、外して送るか事前に問い合わせると確実です（2026年12月23日確認）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>ゲーム機を送る前</th><td className="py-2">本体の初期化、アカウントのログアウト・連携解除、ソフトやメモリーカードの抜き忘れの確認が必要（2027年1月3日確認）</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>申込点数</th><td className="py-2">1点から可</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              補足：2026年8月1日〜8月31日の宅配買取申込を対象とした買取UPキャンペーンは終了しています。2027年1月3日の公式確認でも、宅配買取向けのキャンペーンの掲載はなく、店頭でSwitch 2・Switch・PS5・PS4ソフトの「ゲームソフト・まとめ売りキャンペーン」が案内されています（店頭査定金額51円以上の商品が対象・一部店舗は対象外・ふるいち宅配買取は対象外）。また、買取価格表はSwitch 2・PS5などの現行機からファミコン・スーパーファミコン等のレトロ機まで機種別に公式サイトで公開されています（2027年1月3日確認・価格表の表記は「2026年12月27日時点」）。なお、年末年始（2026年12月31日〜2027年1月3日）は宅配買取の一部業務が休止し、査定は1月4日から再開すると案内されています（公式のお知らせ・2026年12月23日確認）。
            </p>
            <p className="text-xs mt-2" style={{ color: 'var(--color-text-light)' }}>出典：ふるいち公式「ふるいち宅配買取」案内ページ・ゲーム買取価格表ページ 2026年8月4日確認。<a href="https://www.furu1.net/kaitori/post" target="_blank" rel="noopener noreferrer nofollow" className="underline">宅配買取のご案内</a>（送料・1,000円差引・返送料・本人確認書類・7日間のみなし承諾・付属品）と<a href="https://www.furu1.net/kaitori/sell_game/game-campaign" target="_blank" rel="noopener noreferrer nofollow" className="underline">ゲームソフト・まとめ売りキャンペーン</a>・<a href="https://www.furu1.net/kaitori/post/post_info" target="_blank" rel="noopener noreferrer nofollow" className="underline">宅配買取の詳細</a>（集荷日程・本人確認書類・1点から可・自己発送不可）は2027年1月3日に再確認</p>
          </div>
        </section>

        {/* Company Info */}
        <section className="mb-12">
          <FuruichiCta />
          <FuruichiHobbyCta />

          <h2 className="section-heading mb-6"><span className="section-heading-bar" />運営会社情報（公式サイトより）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>運営会社</th><td className="py-2">株式会社テイツー（東証スタンダード上場）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>本社</th><td className="py-2">岡山県岡山市南区豊浜町2-2</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>古物商許可</th><td className="py-2">埼玉県公安委員会 第431100002846号</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>買取方式</th><td className="py-2">店頭買取＋宅配買取（「ふるいち宅配買取」。旧「ふるいちオンライン」は2026年6月30日で終了）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>店舗数</th><td className="py-2">170店舗以上（公式の表記。2026年12月9日確認）</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>対応品目</th><td className="py-2">ゲーム機・ソフト（レトロ〜最新）、周辺機器、本、トレカなど</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：株式会社テイツー公式（会社概要）、古本市場公式買取ページ 2026年8月4日確認（会社情報・古物商許可番号は2026年7月9日確認時点と一致）</p>
          </div>
        </section>

        {/* Fee 4-point */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />手数料の比較：送料・査定料・キャンセル料・返送料（店頭・宅配）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <thead>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>項目</th><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>店頭買取</th><th className="text-left py-2 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>宅配買取</th></tr>
              </thead>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>出張費・送料</th><td className="py-2 pr-4">－（持ち込みのため不要）</td><td className="py-2">査定額3,000円以上で送料無料（3,000円未満は査定額から1,000円差引）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>査定料</th><td className="py-2 pr-4">無料</td><td className="py-2">無料（集荷時点で費用発生なし）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>キャンセル料</th><td className="py-2 pr-4">無料（その場でお断り可）</td><td className="py-2">キャンセル自体は可（ただし返送料が発生）</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>返送料（売らない場合）</th><td className="py-2 pr-4">－（持ち帰るだけ）</td><td className="py-2"><strong>自己負担</strong></td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：古本市場公式買取ページ・「ふるいち宅配買取」案内ページ 2026年8月4日確認。宅配の詳細条件（段ボール・集荷・入金・本人確認）は上の「ふるいち宅配買取の条件」表をご覧ください。</p>
          </div>
        </section>

        {/* Steps */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />店頭買取の流れ（4ステップ）</h2>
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

        {/* 店頭と宅配の条件の違い */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に確認したい条件：本人確認書類・年齢・付属品（店頭と宅配の違い）</h2>
          <div className="glass-card p-6">
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-light)' }}>
              店頭買取と宅配買取では、使える本人確認書類と、箱や説明書がないソフトの案内が異なります。<strong>学生証は店頭では使えますが、宅配では使えません</strong>。箱や説明書がないディスクのソフトは、店頭の案内では「買取できない商品」に含まれるため、持ち込む前に店舗へ確認することをおすすめします。
            </p>
            <div className="overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)', minWidth: '560px' }}>
              <thead>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4" style={{ color: 'var(--color-deep-blue)' }}>項目</th><th className="text-left py-2 pr-4" style={{ color: 'var(--color-deep-blue)' }}>店頭買取</th><th className="text-left py-2 pr-4" style={{ color: 'var(--color-deep-blue)' }}>宅配買取</th></tr>
              </thead>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 align-top" style={{ color: 'var(--color-deep-blue)' }}>本人確認書類</th><td className="py-2 pr-4 align-top">運転免許証、マイナンバーカード、健康保険資格確認書、学生証、パスポート（2020年2月3日以前に申請し、現住所の記載があるもの）、住民票の写しなど。氏名・生年月日・現住所が記載された有効期限内の原本（住民票の写しは発行から3か月以内、コピーも可）</td><td className="py-2 align-top">免許証、マイナンバーカード、パスポート、在留カードなど。<strong>保険証・学生証は不可</strong></td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 align-top" style={{ color: 'var(--color-deep-blue)' }}>18歳未満・高校在学中</th><td className="py-2 pr-4 align-top">親権者・保護者の同意書と電話確認が必要。電話がつながらない場合は買取不可</td><td className="py-2 align-top">宅配買取の案内ページに年齢の条件の記載なし</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 align-top" style={{ color: 'var(--color-deep-blue)' }}>中学生以下</th><td className="py-2 pr-4 align-top">親権者・保護者の同伴と、その本人確認書類が必要</td><td className="py-2 align-top">同上</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 align-top" style={{ color: 'var(--color-deep-blue)' }}>箱・説明書がないソフト</th><td className="py-2 pr-4 align-top">ロムカセット以外のソフトは、説明書・ジャケットの不備やケースなしが「買取できない商品」に挙げられている</td><td className="py-2 align-top">「箱・説明書などがなくても買取は行えます」と案内。減額・買取不可となる場合あり</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 align-top" style={{ color: 'var(--color-deep-blue)' }}>本体の付属品</th><td className="py-2 pr-4 align-top">付属品のない本体は「買取できない商品」に挙げられている</td><td className="py-2 align-top">欠品の状況により減額・買取不可となる場合あり</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 align-top" style={{ color: 'var(--color-deep-blue)' }}>買取できないもの</th><td className="py-2 pr-4 align-top">動作不良のもの、深いキズやレーベル面のキズがあるもの、非売品・海賊版、パソコン用ソフトなど。未開封品や同じ商品が複数ある場合も断られることがある</td><td className="py-2 align-top">宅配買取の案内ページにゲームの一覧の記載なし</td></tr>
              </tbody>
            </table>
            </div>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：古本市場公式 <a href="https://www.furu1.net/kaitori/sell.html" target="_blank" rel="noopener noreferrer nofollow" className="underline">買取システムのご案内・お願い事項</a>・<a href="https://www.furu1.net/faq.html" target="_blank" rel="noopener noreferrer nofollow" className="underline">よくあるご質問</a>・<a href="https://www.furu1.net/kaitori/post/game" target="_blank" rel="noopener noreferrer nofollow" className="underline">ゲーム宅配買取</a>・<a href="https://www.furu1.net/kaitori/post/post_info" target="_blank" rel="noopener noreferrer nofollow" className="underline">宅配買取の詳細</a>・<a href="https://www.furu1.net/kaitori/post/post_howto" target="_blank" rel="noopener noreferrer nofollow" className="underline">梱包のポイント</a>（2027年1月3日確認）。年齢の条件の他社との違いは<Link href="/knowledge/age-restriction/" style={{ color: 'var(--color-electric-green)' }}>年齢制限の解説ページ</Link>をご覧ください。</p>
          </div>
        </section>

        {/* 良い点・注意点 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />良い点・注意点（公式の条件から整理）</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>良い点</h3>
              <ul className="text-sm leading-relaxed space-y-1" style={{ color: 'var(--color-text-light)' }}>
                <li>・店頭は予約不要・査定無料で、その場で現金化できる</li>
                <li>・170店舗以上（公式表記）あり、持ち込み先を選びやすい</li>
                <li>・宅配は査定額3,000円以上で送料無料、無料段ボールを集荷時に受け取れる</li>
                <li>・公式サイトでゲームの買取価格を検索してから持ち込める</li>
              </ul>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>注意点</h3>
              <ul className="text-sm leading-relaxed space-y-1" style={{ color: 'var(--color-text-light)' }}>
                <li>・宅配は査定額3,000円未満だと1,000円が差し引かれる</li>
                <li>・宅配のキャンセルは返送料が自己負担</li>
                <li>・宅配の査定結果に7日間以上返事をしないと、承諾したものとみなされる</li>
                <li>・ゲームソフトのまとめ売りキャンペーンは店頭のみ（宅配は対象外・一部店舗も対象外）</li>
                <li>・買取の取り扱い商品は店舗によって異なる</li>
              </ul>
            </div>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：古本市場公式 <a href="https://www.furu1.net/kaitori/" target="_blank" rel="noopener noreferrer nofollow" className="underline">売りたい・買取情報</a>・<a href="https://www.furu1.net/kaitori/post" target="_blank" rel="noopener noreferrer nofollow" className="underline">宅配買取のご案内</a>（2026年11月20日確認）。口コミではなく、公式に書かれている条件をもとに当サイトが整理したものです。</p>
        </section>

        {/* 第三者サイトの口コミ状況 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />口コミ・評判：第三者サイトの掲載状況（出典を明記）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <thead><tr><th className="text-left p-2">サイト</th><th className="p-2">評価</th><th className="p-2">件数</th><th className="text-left p-2">中身</th></tr></thead>
              <tbody>
                <tr><td className="p-2">みん評（古本市場）</td><td className="p-2 text-center">2.84</td><td className="p-2 text-center">120件</td><td className="p-2">URL は旧宅配「ふるいちオンライン」のもので、ページ名は「古本市場」です。みん評の低評価チェッカーでは<strong>低評価の53%が店舗買取について</strong>（店舗販売28%・その他19%）とされています（2026年12月23日・ページ本体で確認）</td></tr>
                <tr><td className="p-2">ウリドキ（古本市場）</td><td className="p-2 text-center">4.0</td><td className="p-2 text-center">4件</td><td className="p-2">投稿は2017年12月〜2019年12月。分類は古本3件・CD/DVD 1件で、<strong>ゲームの買取についての口コミは0件</strong></td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：<a href="https://minhyo.jp/furuichionline" target="_blank" rel="nofollow noopener" className="underline">みん評 古本市場</a>（2026年12月23日・ページ本体を確認）、<a href="https://uridoki.net/shops/3352/reviews" target="_blank" rel="noopener" className="underline">ウリドキ 古本市場の口コミ</a>（2026年10月14日取得）。点数・件数は投稿により変わります。</p>
            <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
              口コミの件数が多いのはみん評（120件・2026年12月23日確認）で、評価は2.84と低めです。ウリドキは4件と少なく、ゲームの買取に限った口コミはありません。ゲームの買取に限った評判は、口コミからは判断しにくいのが現状です。
              そのため当サイトでは、口コミの点数ではなく、上の「手数料」「宅配買取の条件」など<strong>公式に書かれている条件</strong>で判断することをおすすめしています。
              店頭で売る場合は、減額があったときに「どの点で何円下がったか」をその場で確認しておくと、ほかの店と比べやすくなります。
            </p>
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
          <FuruichiCta />

          <a href="https://www.furu1.net/kaitori/" target="_blank" rel="noopener noreferrer nofollow" className="btn-accent py-3 px-8 inline-block">
            古本市場の買取情報を見る
          </a>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>※買取方式・条件・取扱いは店舗や時期により変わります。来店前に公式サイトで最新情報をご確認ください。</p>
        </section>

        <KaitoriWorldCta compact />
        <AuthorBox />
      </div>
    </>
  );
}
