import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox'
import BookoffCta from '@/components/BookoffCta';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

export const metadata: Metadata = {
  title: 'ブックオフのゲーム買取はひどい・安い？評判・口コミ｜値段がつかない条件と減額の実態を検証',
  description:
    'ブックオフのゲーム買取は安いのか、国内721店舗（2026年10月末）の大手を公式仕様と口コミで検証しています。宅配買取で値段がつかないゲーム、状態による減額、「かんたん承認」と「あんしん返送」の違い、送料・返送料を公式規約にもとづいてご説明します。',
  keywords: ['ブックオフ 買取', 'ブックオフ ゲーム買取 口コミ', 'ブックオフ 査定', 'ゲーム 店頭買取', 'ブックオフ 評判'],
  openGraph: {
    images: ['/og.png'],
    title: 'ブックオフのゲーム買取はひどい・安い？評判・口コミ｜値段がつかない条件と減額の実態を検証',
    description: 'ブックオフのゲーム買取をレビューしています。国内721店舗（2026年10月末）の店頭買取と宅配買取について解説します。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const features = [
  { title: '全国700店舗超の店舗網', description: '国内のブックオフは721店舗（直営367・加盟354、2026年10月末。ブックオフグループホールディングス月次報告）です。お住まいの近くに店舗がある可能性が高く、思い立ったときにすぐ持ち込み買取を利用できます。駅前や商業施設内にも多く出店しています。' },
  { title: '店頭で即日現金化', description: '店舗に持ち込めばその場で査定、その日のうちに現金を受け取れます。お急ぎで現金が必要な方にとって、最も大きな利点です。査定にかかる時間は店舗や混雑状況によって異なります。' },
  { title: '本・CD・DVDも同時買取', description: 'ゲーム以外にも本・CD・DVD・ブルーレイなどをまとめて売ることができます。部屋の整理や引っ越しの際に不用品を一度にまとめて処分できます。' },
  { title: '最短翌日集荷の宅配買取', description: '宅配買取は送料・手数料が無料で、最短で翌日に集荷に来てもらえます。お品物の到着から1週間で振込と公式に案内されています（2026年11月13日確認）。' },
];

const steps = [
  { step: 1, title: '店舗に持ち込む / 宅配申込み', description: '近くのブックオフ店舗にゲームを持ち込むか、公式サイトから宅配買取を申し込みます。店舗の場合は本人確認書類をお持ちください。' },
  { step: 2, title: '査定', description: '店舗ではその場でスタッフが査定します。宅配の場合は商品到着後に査定が行われ、結果はメールで通知されます。' },
  { step: 3, title: '金額確認', description: '査定金額を確認します。店舗買取では口頭で、宅配買取ではメールで提示されます。申込時に「あんしん返送」を選んだ場合は、承認しなければ返却されます（返却の送料はお客様負担）。「かんたん承認」を選んだ場合は、査定が終わった時点で売買が成立し、キャンセル・返却はできません（利用規約第6条・第9条）。' },
  { step: 4, title: '代金の受け取り', description: '店舗買取ではその場で現金を受け取れます。宅配買取では指定口座への振込となり、公式にはお品物の到着から1週間で振込と案内されています。' },
];

const faqs = [
  { q: 'ブックオフの店頭買取に必要なものは？', a: '本人確認書類（運転免許証、健康保険証、パスポートなど）が必要です。18歳未満の方は保護者の同意書も必要となります。売りたい商品と一緒にお持ちください。' },
  { q: '宅配買取の送料はかかりますか？', a: '集荷の送料・振込手数料はすべて無料です。申込には「書籍・コミック10点以上」「ゲーム・DVD・CDのいずれか3点以上」「買取価格1,000円以上のソフト1点」のいずれかの条件があります（ブックオフ宅配買取公式・2026年11月13日確認）。' },
  { q: '査定額はどのくらいで出ますか？', a: '店頭買取の査定時間は、店舗や混雑状況によって異なります（公式に目安の記載はありません）。宅配買取は、お品物の到着から1週間で振込と公式に案内されています（2026年11月13日確認）。' },
  { q: 'レトロゲームも買い取ってもらえますか？', a: 'ブックオフ宅配買取では、ファミコン・スーパーファミコン・NINTENDO64のソフトも「お送りいただけるもの」に含まれています。ただし、ゲーム機本体は2001年以前に発売された機種が原則として対象外です（一部機種を除く。2026年11月16日確認）。希少タイトルの評価は買取店によって異なるため、レトロゲーム専門店の掲載価格とも比較することをおすすめします。' },
  { q: 'ゲーム以外のものも一緒に売れますか？', a: 'はい、本・CD・DVD・ブルーレイ・スマートフォン・タブレットなど幅広い商品を買い取っています。まとめて売ることで手間が省けます。' },
  { q: '店頭と宅配買取では、どちらが高く売れますか？', a: 'どちらが高いかは公式に示されていません。宅配買取の公式トップには「宅配買取サービスと、店舗の買取商材・価格は異なります」と記載されています（2026年12月8日確認）。また、買取価格検索の価格は宅配買取の価格、「ゲーム高価買取情報」の価格は店舗での価格である旨も公式に記載されています（2026年6月18日確認）。同じソフトでも価格の出どころが違うため、宅配は買取価格検索、店舗は来店時の査定額でそれぞれ確認して比べてください。' },
  { q: '2026年10月の個人情報漏えいで、宅配買取の本人確認書類や口座は漏れましたか？', a: 'ブックオフグループホールディングスの第3報（2026年11月6日）では、宅配買取で提出した本人確認書類の画像と、会員登録住所とは別に指定した集荷先住所は別のシステムで管理しており漏えいの対象外、銀行口座情報とクレジットカード情報も対象外とされています。漏えいの対象はアプリ会員・オンラインストア会員・Web会員として登録された氏名・住所・電話番号・メールアドレスなどです（6,383,279人）。ご自身が対象かどうかは、ブックオフ会員サイト内のWEB照会機能と専用フリーダイヤルで確認できると案内されています。' },
  { q: '年末に宅配買取を申し込むときの注意点は？', a: '公式トップでは、12月と年末年始は物流量の増加や交通渋滞で指定時間内に集荷できない可能性があるため、集荷の希望日時に余裕を持って申し込むよう案内されています。急ぐ場合は「持ち込み発送サービス」での申込みが勧められています（2026年12月8日確認）。' },
  { q: '買取価格を事前に調べることはできますか？', a: 'ブックオフ公式アプリやWebサイトで一部商品の買取参考価格を確認できます。ただし、実際の査定額は商品の状態によって変動しますのであくまで参考値としてお考えください。' },
];

export default function BookoffReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "ブックオフの口コミ・評判｜全国最大手リサイクルショップのゲーム買取", "datePublished": "2026-03-15", "dateModified": "2026-12-20", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <Breadcrumb items={[{ name: 'レビュー', href: '/' }, { name: 'ブックオフ' }]} />

      {/* Hero */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="tag-pill text-xs" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>全国最大手</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ブックオフ<span className="text-base md:text-lg font-normal ml-2" style={{ color: '#CBD5E1' }}>レビュー</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ブックオフは国内721店舗（2026年10月末）を展開する大手のリユースチェーンです。店頭に持ち込めばその日のうちに現金化でき、本やDVDと一緒にまとめ売りも可能です。宅配買取は送料・手数料が無料で、利便性の高さが強みのサービスです。
          </p>
          <p className="text-xs mb-4" style={{ color: '#94A3B8' }}>更新日：2026年12月8日</p>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.bookoff.co.jp/" target="_blank" rel="noopener noreferrer nofollow" className="btn-primary py-2.5 px-6">
              公式サイトを見る
            </a>
            <Link href="/" className="btn-outline py-2.5 px-6" style={{ borderColor: 'rgba(255,255,255,0.3)', color: '#FFFFFF' }}>
              ランキングに戻る
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="mb-12">
          <BookoffCta />
        </section>

        {/* Conclusion */}
        <section className="mb-12">
          <div className="glass-card p-6" style={{ borderLeft: '4px solid var(--color-electric-green)' }}>
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>近隣店舗での即日売却・まとめ売りに強みがある最大手（査定額は相場により変動）</h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              ブックオフは全国700店舗超で<strong>店頭に持ち込めば即日現金化</strong>でき、本・CD・DVDもまとめて売れる手軽さが最大の強みです（宅配は集荷・振込手数料とも無料）。一方、口コミでは「査定額の低さ」への不満が最多で、<strong>人気作以外・状態の悪い品・レトロや希少タイトルは値が伸びにくい</strong>傾向があります（ヒカカク!の口コミページ、2026年6月18日閲覧）。動作不良・バーコードなし・国内版以外のゲームは、宅配買取では公式基準により値段がつきません（下記参照）。査定額が気になる方は、売却前に当サイトが<strong>定期的に実測している買取価格DB</strong>で現在の相場と他店の価格を確認してから判断することをおすすめします。
            </p>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              関連：<Link href="/software/high-value/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取価格DB（実測）で最も高い買取店を確認する</Link>／<Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>最新の買取価格インデックスを見る</Link>
            </p>
          </div>
        </section>

        {/* 「ひどい」と感じる原因になりやすい公式条件 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームに値段がつかない・減額される条件（ブックオフ宅配買取の公式基準）</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>
            「思ったより安い」「値段がつかなかった」という結果の多くは、公式に定められた買取基準と承認コースの仕組みで説明できます。申込前に、以下の4点をご確認ください（ブックオフ宅配買取公式・宅配買取サービス買取規約、2026年11月16日確認）。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>1. 値段がつかないゲーム</h3>
              <ul className="space-y-1 text-sm" style={{ color: 'var(--color-text-light)' }}>
                <li>・動作不良や中身が違うもの、非売品・レンタル落ち・コピー品</li>
                <li>・ソフト：バーコードがないもの、PCゲームソフト、Wii Fit</li>
                <li>・本体・周辺機器：電源が入らないもの、シリアルナンバーがないもの、2001年以前発売のゲーム機（一部機種を除く）、トルネ</li>
                <li>・国内版でないもの</li>
              </ul>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>2. 状態による減額</h3>
              <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>買取規約第5条で「品物の状態により減額が発生する場合がございます」と定められています。金額の目安は、申込日に買取価格検索で表示された金額で確認するよう案内されています。申込前に検索画面の金額を控えておくと、査定結果と比べやすくなります。</p>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>3. 店舗と宅配で価格が異なる</h3>
              <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>買取価格検索に表示される価格は宅配買取の価格で、店舗での買取価格とは異なると明記されています。公式の「ゲーム高価買取情報」に載る価格は店舗での価格である旨も公式に記載されています（2026年6月18日確認）。どちらの価格を見ているかをご確認ください。</p>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>4. 承認コースで返却の可否が変わる</h3>
              <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>「かんたん承認」は査定が終わった時点で売買が成立し、キャンセル・返却はできません。値段がつかなかった品物は資源リサイクルとして無料で引き取られます。「あんしん返送」は承認しなければ返却されますが、返却の送料はお客様負担です。また、査定終了のメールから3日以内に回答がない場合は承認したものとして扱われます（規約第6条・第9条）。</p>
            </div>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ブックオフ宅配買取「音楽・映像・ゲーム」の「お送りいただけないもの」「よくある質問」（sell.bookoff.co.jp/online/category/soft）、宅配買取サービス買取規約 第5条・第6条・第9条（sell.bookoff.co.jp/online/policies/terms）、買取価格検索の注記（sell.bookoff.co.jp/online/price/keyword）。いずれも2026年11月16日確認。査定額に納得できない可能性がある場合は、「あんしん返送」を選んで申し込むことをおすすめします。</p>
        </section>

        {/* 同じソフトでの価格比較（実測） */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ブックオフの買取は本当に安いのか（同じソフトで比較・2026年12月20日実測）</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>
            当サイトは、ブックオフ公式「ゲームの高価買取情報」（店舗買取価格・最終更新日 2026年12月17日表記）に載っているSwitch／Switch 2ソフトを、駿河屋の公式買取検索とJANコードで照合しました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="comparison-table">
              <thead>
                <tr><th>比較</th><th>結果</th></tr>
              </thead>
              <tbody>
                <tr><td className="text-sm font-bold">同じソフト32本（12月20日）</td><td className="text-sm">駿河屋が高い 18本／ブックオフが高い 11本／同額 3本</td></tr>
                <tr><td className="text-sm font-bold">ブックオフが高かった例</td><td className="text-sm">ファイナルファンタジー レゾナンス（Switch 2）ブックオフ4,800円・駿河屋3,600円／リズム天国 ミラクルスターズ（Switch）4,300円・3,800円</td></tr>
                <tr><td className="text-sm font-bold">駿河屋が高かった例</td><td className="text-sm">マリオカート ワールド（Switch 2）ブックオフ3,500円・駿河屋5,000円／ドンキーコング バナンザ（Switch 2）3,000円・4,500円</td></tr>
                <tr><td className="text-sm font-bold">ゲオとの比較（11月19日・36本）</td><td className="text-sm">ゲオが高い 23本／同額 10本／ブックオフが高い 3本</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mb-2" style={{ color: 'var(--color-text-light)' }}>
            同じソフトでも、ブックオフが最も高いものと他社が高いものがあり、「どのソフトでも安い」とはいえません。一方で、比べた範囲では他社のほうが高いソフトが多かったため、高価買取リストに載っている人気ソフトは、売る前に他社の価格も確認することをおすすめします。ソフトごとの一覧は<Link href="/software/high-value/#latest" style={{ color: 'var(--color-electric-green)' }}>ゲームソフトの買取価格ランキング</Link>に掲載しています。
          </p>
          <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>出典：ブックオフ公式「ゲームの高価買取情報」（bookoff.co.jp/selllist/game/）、駿河屋公式 買取検索（JANコードで照合・通常版）、いずれも2026年12月20日確認。ゲオは公式「Switch／Switch2の高価買取品」（2026年11月19日確認）。いずれも完品前提の掲載価格で、ブックオフの掲載価格は店舗買取の価格です（宅配買取の価格とは異なります）。</p>
        </section>

        {/* Features */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ブックオフの4つの特徴</h2>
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
                <li>+ 全国最多の店舗数で利用しやすい</li>
                <li>+ 店頭持ち込みで即日現金化</li>
                <li>+ ゲーム以外（本・CD・DVD）もまとめ売り可能</li>
                <li>+ 宅配は送料・手数料無料で最短翌日集荷</li>
                <li>+ 宅配買取にも対応</li>
              </ul>
            </div>
            <div className="glass-card p-6">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-accent-orange)' }}>デメリット</h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
                <li>- 動作不良・バーコードなし・国内版以外のゲームは宅配買取で値段がつかない（公式基準）</li>
                <li>- 宅配買取では2001年以前発売のゲーム機本体は原則対象外（一部機種を除く）</li>
                <li>- 「かんたん承認」を選ぶと査定後のキャンセル・返却ができない</li>
                <li>- 混雑時は店頭査定に時間がかかる</li>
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
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ブックオフの利用が適している方</h2>
          <div className="glass-card p-6">
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・近くにブックオフ店舗がある方</li>
              <li>・その日のうちに現金化したい方</li>
              <li>・本やDVDなどゲーム以外もまとめて売りたい方</li>
              <li>・引っ越しや大掃除で大量の不用品を処分したい方</li>
              <li>・手間をかけずに売却したい方</li>
            </ul>
          </div>
        </section>

        {/* 公式仕様・会社情報 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ブックオフ宅配買取の公式仕様・会社情報（2026年11月13日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <tbody>
                <tr><th>運営会社</th><td className="text-sm">ブックオフコーポレーション株式会社</td></tr>
                <tr><th>古物商許可</th><td className="text-sm">神奈川県公安委員会 第452760001146号</td></tr>
                <tr><th>所在地</th><td className="text-sm">神奈川県相模原市南区古淵2-14-20</td></tr>
                <tr><th>送料</th><td className="text-sm">宅配買取は集荷・振込手数料とも無料（お客様負担なし）。1申込で最大19箱まで</td></tr>
                <tr><th>申込点数の条件</th><td className="text-sm">書籍・コミック10点以上／ゲーム・DVD・CDのいずれか3点以上／買取1,000円以上のソフト1点、ほかジャンルは1点から</td></tr>
                <tr><th>入金</th><td className="text-sm">商品到着（集荷）から1週間程度で振込</td></tr>
                <tr><th>キャンセル返送料</th><td className="text-sm">返送はお客様負担。「かんたん承認」コースは返却不可で、返送を残すには「あんしん返送コース」を選択</td></tr>
                <tr><th>梱包キット</th><td className="text-sm">無料段ボールの提供は終了。手持ちの箱・厚手紙袋を利用、または公式で1枚200円（税込）購入</td></tr>
                <tr><th>本人確認</th><td className="text-sm">運転免許証・マイナンバーカード（表面）等の画像アップロード</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ブックオフ宅配買取公式（sell.bookoff.co.jp）・規制対応開示・サポートFAQ（2026年6月18日閲覧。送料・1申込19箱・申込点数の条件・入金時期・返送の条件・梱包資材・古物商許可番号は2026年11月16日に再確認）。※公式の「ゲーム高価買取情報」に載る価格は<strong>店舗での買取価格</strong>で、宅配買取の価格とは異なる旨が公式に明記されています。</p>
        </section>

        {/* 2026年12月8日 公式で確認した追加情報 */}
        <section className="mb-12" id="notice-202612">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />申込前に確認したい公式のお知らせと実績（2026年12月8日確認）</h2>
          <div className="glass-card p-6 text-sm space-y-4" style={{ color: 'var(--color-text-light)' }}>
            <div>
              <h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>会員情報の不正アクセス（2026年10月）</h3>
              <p>ブックオフコーポレーションの会員管理システムが2026年10月4日〜6日に不正アクセスを受け、アプリ会員・オンラインストア会員・Web会員の氏名、生年月日、メールアドレス、電話番号、住所、パスワードのハッシュ値などが外部に取得されました。対象は6,383,279人（会員番号ベース6,427,735件）です。宅配買取で提出した本人確認書類の画像、会員登録住所と別に指定した集荷先住所、銀行口座情報、クレジットカード情報は対象外とされています。第3報（2026年11月6日）の時点で、情報の公開・ポイントの不正利用・会員情報の書き換えは確認されておらず、店舗・オンラインストア・アプリは通常どおり利用できると案内されています。</p>
            </div>
            <div>
              <h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>宅配買取の平均買取実績（公式表示）</h3>
              <p>公式トップには「10月平均買取価格 6,676円（ダンボール2.5箱・平均買取点数64点、お客様1件あたり）」と表示されています。1点あたりに直すと約104円（当サイトによる計算）です。本・CD・DVDを含む全ジャンルの平均で、ゲームだけの平均ではありません。ゲームの価格は買取価格検索で1点ずつ確認してください。</p>
            </div>
            <div>
              <h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>送る前の注意点</h3>
              <ul className="space-y-1">
                <li>・同一商品は2点以上売れず、届いた場合は処分されます（ゲーム・ホビーは除く）</li>
                <li>・12月と年末年始は集荷が指定時間に間に合わない可能性があり、急ぐ場合は「持ち込み発送サービス」が勧められています</li>
                <li>・書籍・コミック・ホビーの買取金額30%UPクーポンのキャンペーンは終了しています（キャンペーンページの表示）</li>
              </ul>
            </div>
            <p className="text-xs">出典：ブックオフグループホールディングス「不正アクセスによる個人情報漏えいに関するお詫びとお知らせ（第3報）」（2026年11月6日・ブックオフ宅配買取の公式トップから掲載）、<a href="https://sell.bookoff.co.jp/" target="_blank" rel="noopener noreferrer nofollow" className="underline">ブックオフ宅配買取 公式トップ</a>・キャンペーンページ。いずれも2026年12月8日確認。</p>
          </div>
        </section>

        {/* 口コミ傾向（出典付き） */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />口コミ・評判の傾向</h2>
          <div className="glass-card p-6">
            <p className="text-sm mb-3" style={{ color: 'var(--color-text-light)' }}>
              買取比較サイト「ヒカカク!」でのブックオフの総合評価は<strong>3.32点（5点満点）・口コミ1,759件</strong>で、否定的評価は約23.4%です（2026年6月18日閲覧）。評価が分かれており、利用目的によって向き不向きがあるサービスです。
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-bold mb-1" style={{ color: 'var(--color-electric-green)' }}>良い評価の傾向</p>
                <ul className="space-y-1" style={{ color: 'var(--color-text-light)' }}>
                  <li>・集荷無料・送料無料で手軽に大量処分できる</li>
                  <li>・対応が早く、まとめて引き取ってもらえる</li>
                  <li>・最新ゲーム（Switch/PS5新作）は高価買取の対象</li>
                </ul>
              </div>
              <div>
                <p className="font-bold mb-1" style={{ color: 'var(--color-accent-orange)' }}>気になる評価の傾向</p>
                <ul className="space-y-1" style={{ color: 'var(--color-text-light)' }}>
                  <li>・査定額の低さへの不満が最多</li>
                  <li>・古いソフト・状態の悪いものは値がつきにくい</li>
                  <li>・専門店に比べレトロ・希少タイトルは安くなる傾向</li>
                </ul>
              </div>
            </div>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ヒカカク!「ブックオフ」口コミページ（2026年6月18日閲覧）。評価は個人の体験に基づくもので、品目・状態により異なります。当サイトでは体験談の創作は行っていません。</p>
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
            ブックオフの<span style={{ color: 'var(--color-electric-green)' }}>ゲーム買取</span>を利用する
          </h2>
          <p className="text-sm mb-6" style={{ color: '#94A3B8' }}>
            全国700店舗超の店頭で即日現金化でき、本やDVDもまとめて売ることができます。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://www.bookoff.co.jp/" target="_blank" rel="noopener noreferrer nofollow" className="btn-primary py-3 px-8">
              公式サイトを見る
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
            <Link href="/review/surugaya/" className="glass-card p-4 card-hover block">
              <span className="tag-pill tag-pill-blue text-xs mb-2 inline-block">レトロ専門</span>
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>駿河屋</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>レトロゲーム・限定版に強みがある老舗</p>
            </Link>
          </div>
        </section>
        {/* 関連記事 */}
        <section style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--color-accent-soft-weak)', borderRadius: '12px', borderLeft: '3px solid var(--color-electric-green)' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>関連記事</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/compare/which-is-best/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取店の用途別おすすめ比較</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/compare/kaitori-ranking/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取おすすめランキング15選</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/hardware/switch/" style={{ color: 'var(--color-electric-green)' }}>Switch買取おすすめ3選</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/hardware/ps5/" style={{ color: 'var(--color-electric-green)' }}>PS5買取おすすめ3選</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/method/shop/" style={{ color: 'var(--color-electric-green)' }}>店舗持ち込み買取の流れとコツ</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/knowledge/preparation/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取前の準備ガイド</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/knowledge/bulk/" style={{ color: 'var(--color-electric-green)' }}>まとめ売りで高く売るコツ</Link></li>
          </ul>
        </section>

        <AuthorBox />
      </div>
    </>
  );
}
