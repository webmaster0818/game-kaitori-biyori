import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import GoodsKingCta from '@/components/GoodsKingCta';
import AuthorBox from '@/components/AuthorBox'

// 2026-12-14 新設（ASP A8 s00000016322006 の承認分・施主方針「承認済みは紹介を作ってリンクを置く」）。
// 事実は公式サイト https://janiking.jp/ （トップ・ゲーム・会社概要・利用規約・お知らせ）を 2026-12-14 に確認したもののみ。
// 2026-12-25 公式の利用規約・買取の流れとヒカカク!18件（全件読了）で再照合。
// 口コミはヒカカク!の掲載値（件数・星の内訳・投稿期間）と、当サイトが本文を読んだ件数のみ。本文は転載しない。

export const metadata: Metadata = {
  title: 'グッズキング（旧ジャニキング）の評判・口コミ｜ゲームもグッズとまとめて送れる宅配買取の条件を検証',
  description:
    'グッズキング（旧ジャニキング・株式会社JUST.I）のゲーム買取を検証しています。送料・査定料・振込手数料・段ボール無料、キャンセル時の返送料、査定連絡の目安（到着から1週間以内）、45日の保管期間、ヒカカク!の口コミ18件の内訳、明細のもらい方を、公式情報（2026年12月25日確認）をもとに解説します。',
  keywords: ['グッズキング 評判', 'グッズキング 口コミ', 'ジャニキング 評判', 'グッズキング ゲーム 買取', 'ジャニキング 名称変更'],
  openGraph: {
    images: ['/og.png'],
    title: 'グッズキング（旧ジャニキング）の評判・口コミ｜宅配買取の条件を検証',
    description: 'ゲームとグッズをまとめて送れる宅配買取「グッズキング」（旧ジャニキング）の条件を、公式情報と口コミサイトの件数から検証しています。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const OFFICIAL = 'https://janiking.jp/';

const features = [
  { title: 'ゲームとグッズをまとめて送れる宅配買取', description: 'ゲームソフト・PS5・Switch・Steam Deck・コントローラー・レトロゲーム・周辺機器・攻略本などのゲーム関連品に加え、アイドル・アニメ・キャラクターグッズ、フィギュア、トレカなどもジャンルを問わずまとめて送れると公式サイトに記載されています。' },
  { title: '送料・査定料・振込手数料・段ボールが無料', description: '公式サイトでは、送料・査定料・振込手数料・ダンボール・緩衝材がすべて無料と案内しています。ただし、キャンセル時の返送料は利用者の負担です。' },
  { title: '全国47都道府県から利用可能', description: '宅配買取のため、北海道から沖縄まで全国から送料無料で利用できると記載されています。梱包キット（ダンボール・緩衝材・買取依頼書）は申し込みから2〜3日程度で届き、手持ちの箱で直送することもできます。' },
  { title: '2026年8月に「ジャニキング」から名称変更', description: 'ジャニーズグッズの買取で知られた「ジャニキング」は、2026年8月21日のお知らせで「グッズキング」へ名称を変更し、サイトを全面リニューアルしました。買取サービスの内容や申し込み方法に大きな変更はないと案内されています。公式サイトのドメインは現在も janiking.jp です。' },
];

const cautions = [
  { reason: 'キャンセル時の返送料は自己負担', fact: '査定結果に納得できない場合はキャンセルできますが、返送料は利用者の負担で、着払いで返送されます（配送業者の指定は不可）。また、買取に同意した後は、代金の支払い前でもキャンセルできないと利用規約に記載されています。手放すか迷っている品は、最初から送らずに分けておくことをおすすめします。' },
  { reason: '査定結果に回答しないと45日で処分', fact: '査定結果の連絡（または査定完了日）から45日間が保管期間で、期間内に承諾・キャンセルの連絡がない場合は規定に従って処分されると公式サイト・利用規約に記載されています。査定のメールは「@janiking.jp」から届くため、受信設定をしておく必要があります。' },
  { reason: '査定の内訳は、希望しないと届かない', fact: '利用規約では、明細を希望する場合は、品物を送る際に買取依頼書の下部にある「当社記載欄」へその旨を記入するよう案内しています。明細は表計算データとしてメールで届き、作成には到着から5〜7営業日ほどかかります。口コミには「明細を求めたが断られた」という投稿もあるため、内訳を確認したい方は、送る前に記入しておくことをおすすめします。' },
  { reason: '口コミサイトでは旧名称時代の低評価が目立つ', fact: 'ヒカカク!の「JaniKing ジャニキング（ジャニーズグッツ買取）」のページには口コミが18件あり、すべて★1です（投稿は2020年5月〜2023年9月）。当サイトが18件すべての本文を読んだところ、いずれもまとめて送ったグッズの査定額への不満を含んでいました。査定額が書かれていた16件のうち、12件は100円以下です。ゲームの買取に関する口コミは見当たらず、名称変更（2026年8月）以降の口コミも掲載されていません。' },
];

const faqs = [
  { q: 'グッズキングとジャニキングは同じサービスですか？', a: '公式サイトの2026年8月21日のお知らせで、これまで「ジャニキング」として案内していたサービス名を「グッズキング」へ変更したと発表されています。公式サイトのドメイン（janiking.jp）と問い合わせ先のメールアドレス（janiking@janiking.jp）は、現在も旧名称のままです（2026年12月25日確認）。' },
  { q: 'グッズキングの運営会社はどこですか？', a: '公式サイトの会社概要では、株式会社JUST.I（石川県金沢市入江2丁目433・電話0120-322-334）と記載されています。古物商許可は石川県公安委員会 第511010014305号です（2026年12月25日確認）。' },
  { q: 'ゲームも買い取ってもらえますか？', a: 'はい。公式サイトのゲームのページに、PS5・Switch・Steam Deck・ゲームソフト・ゲームコントローラー・レトロゲーム・ゲーム周辺機器・ゲーム攻略本が買取対象として掲載されています。ゲーム専門店ではなく、グッズ類とまとめて送れる点が特徴です。' },
  { q: '送料や段ボール代はかかりますか？', a: '送料・査定料・振込手数料・ダンボール・緩衝材はすべて無料と案内されています。キャンセル時の返送料のみ利用者の負担です。1箱は140サイズ以内・20kg以内で、超えると受け取れない場合があります。' },
  { q: '査定や入金はどのくらいかかりますか？', a: '査定結果の連絡は、通常は品物の到着から1週間以内（申し込みフォームの案内では即日〜1週間以内、利用規約では到着から7営業日以内）です。発送から8営業日以上たっても連絡がない場合は、入力内容に誤りがある可能性があるため、利用者から連絡するよう案内されています。買取に同意すると、提携先のゆうちょ銀行またはPayPay銀行から振り込まれ、処理の時間帯によっては銀行の翌営業日の反映になります（利用規約・2026年12月25日確認）。' },
  { q: '買い取ってもらえないものはありますか？', a: '公式サイトのよくある質問では、著しく汚れや破損があるもの、再生できないCD・DVD・Blu-ray、海外正規品・海賊版、雑誌の切り抜き、非公式グッズ・非公式写真、個人情報が記載されている商品が買取不可とされています。' },
  { q: '査定の明細はもらえますか？', a: '利用規約では、買取依頼書の下部の「当社記載欄」に明細を希望する旨を記入すると、表計算データがメールで届くと案内されています。作成には品物の到着から5〜7営業日ほどかかります（2026年12月25日確認）。' },
  { q: 'goodsking.jp と同じサービスですか？', a: 'いいえ。goodsking.jp はオリジナルグッズの印刷・制作を案内する別のサイトです。買取サービスのグッズキングの公式サイトは janiking.jp です（2026年12月25日確認）。' },
];

export default function GoodsKingReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "グッズキング（旧ジャニキング）の評判・口コミ｜ゲームもグッズとまとめて送れる宅配買取の条件を検証", "datePublished": "2026-12-14", "dateModified": "2026-12-25", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <Breadcrumb items={[{ name: 'レビュー', href: '/' }, { name: 'グッズキング（旧ジャニキング）' }]} />

      {/* Hero */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="tag-pill text-xs" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>グッズ・ゲーム・宅配</span>
            <span className="tag-pill text-xs" style={{ background: 'rgba(59,130,246,0.2)', color: '#93C5FD' }}>2026年12月25日 更新</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            グッズキング（旧ジャニキング）の評判・口コミ<span className="text-base md:text-lg font-normal ml-2" style={{ color: '#CBD5E1' }}>ゲームの宅配買取の条件を検証</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            「グッズキング」は、株式会社JUST.I（石川県金沢市）が運営するグッズの宅配買取サービスです。2026年8月に「ジャニキング」から名称を変え、現在はアイドル・アニメグッズに加えてゲームソフトやゲーム機も買取対象にしています。当サイトでは、運営会社・買取条件・キャンセル時の注意点を、公式サイトの一次情報（2026年12月25日確認）をもとに整理しています。
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer nofollow" className="btn-primary py-2.5 px-6">
              公式サイトで買取ジャンルを見る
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
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>ゲームとグッズを1箱にまとめて手放したい方向けの宅配買取</h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              グッズキングは、古物商許可を持つ株式会社JUST.Iが運営する宅配買取で、<strong>送料・査定料・振込手数料・段ボールが無料</strong>、<strong>ゲームとアイドル・アニメグッズなどをジャンルを問わずまとめて送れる</strong>点が特徴です。一方、<strong>キャンセル時の返送料は自己負担</strong>です。ヒカカク!の口コミ18件（2020〜2023年・名称変更前）はすべて★1で、査定額への不満が中心でした。ゲーム機やソフトの価格を重視する場合は、<Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>買取価格DB</Link>でゲーム専門店の価格と比べてから送る品を選ぶことをおすすめします。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <GoodsKingCta />
        </section>

        {/* Features */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />グッズキングの4つの特徴</h2>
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
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />運営会社・買取条件（公式サイトより）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>運営会社</th><td className="py-2">株式会社JUST.I（事業内容：リユース事業〔中古品の買取・販売〕・建築事業）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>所在地</th><td className="py-2">〒921-8011 石川県金沢市入江2丁目433</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>古物商許可</th><td className="py-2">石川県公安委員会 第511010014305号</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>問い合わせ</th><td className="py-2">0120-322-334／janiking@janiking.jp</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>ゲームの買取対象</th><td className="py-2">PS5・Switch・Steam Deck・ゲームソフト・ゲームコントローラー・レトロゲーム・ゲーム周辺機器・ゲーム攻略本</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>無料のもの</th><td className="py-2">送料・査定料・振込手数料・ダンボール・緩衝材（キャンセル時の返送料のみ利用者負担）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>送り方</th><td className="py-2">梱包キット（申し込みから2〜3日程度で到着）または手持ちの箱で直送。直送は佐川急便の着払い（白山営業所止め）で、沖縄県・離島は宛先が異なります。1箱140サイズ・20kgまで</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>査定連絡</th><td className="py-2">通常は到着から1週間以内（電話またはメール）。利用規約では「到着から7営業日以内」とし、発送から8営業日以上連絡がない場合は問い合わせるよう案内しています（よくある質問の案内は2週間以上）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>入金</th><td className="py-2">買取に同意後、ゆうちょ銀行またはPayPay銀行から振込（売却した本人名義の口座）</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>本人確認</th><td className="py-2">運転免許証・マイナンバーカード（表面のみ）・在留カード・パスポート・住民票の写し・印鑑登録証明書のいずれか。直送の場合は簡易書留が届くことがあります。未成年の方は、梱包キットに同封の承諾書への記入が必要です</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              出典：<a href={OFFICIAL} target="_blank" rel="nofollow noopener" className="underline">グッズキング公式サイト トップ・よくあるご質問</a>・<a href="https://janiking.jp/?page_id=2646" target="_blank" rel="nofollow noopener" className="underline">ゲーム</a>・<a href="https://janiking.jp/?page_id=1651" target="_blank" rel="nofollow noopener" className="underline">会社概要</a>・<a href="https://janiking.jp/?page_id=4281" target="_blank" rel="nofollow noopener" className="underline">利用規約</a>・<a href="https://janiking.jp/?news=news01" target="_blank" rel="nofollow noopener" className="underline">名称変更・サイトリニューアルのお知らせ</a>（2026年12月25日確認）
            </p>
          </div>
        </section>

        {/* 注意点 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ご利用前の4つの注意点</h2>
          <div className="space-y-4">
            {cautions.map((r, i) => (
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
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>掲載名</th><td className="py-2">JaniKing ジャニキング（ジャニーズグッツ買取）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>口コミ件数</th><td className="py-2">18件（★5〜★2 0件・★1 18件）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>投稿の時期</th><td className="py-2">2020年5月21日〜2023年9月25日（名称変更前）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>査定額の記載</th><td className="py-2">16件に記載があり、5円〜1,500円。このうち100円以下が12件、残りは300円・300円・430円・1,500円</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>内容別の件数<br />（18件すべてを確認）</th><td className="py-2">査定額への不満 18件／他社や他店の査定の方が高かった 3件／明細を断られた・明細が出ない 3件／段ボールの到着・査定・連絡が遅い 3件／返送を選んだ 3件。ゲームの買取に関する投稿はありませんでした　※1件の投稿に複数の内容がある場合は、それぞれに数えています</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>掲載情報の違い</th><td className="py-2">同ページの古物商許可番号は石川県公安委員会 第511010012937号で、現在の公式サイトの会社概要（株式会社JUST.I・第511010014305号）とは番号が異なります。2021年12月の体験記事（下記）では、運営会社が株式会社nandemon、許可番号は同じ 511010012937 と紹介されており、当時と現在では運営体制が異なるとみられます。当サイトでは、変更の時期や経緯は確認できていません</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：<a href="https://hikakaku.com/company/12414/reviews/" target="_blank" rel="noopener noreferrer nofollow" className="underline">ヒカカク!「JaniKing ジャニキング（ジャニーズグッツ買取）」</a>（2026年12月25日取得）。内容は当サイトが本文を読んで要約したもので、口コミの本文は転載していません。投稿はいずれも2023年9月以前です。</p>
          </div>
        </section>

        {/* 体験記事 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />まとめて送った場合の査定例（個人の体験記事2件）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-light)' }}>ゲーム機を送った記事は1件見つかりました。いずれも2021年の記事で、2026年8月の名称変更・サイトリニューアルより前の内容です。現在の査定額を示すものではありません。</p>
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>ゲーム機を含む例<br />（2021年10月の記事）</th><td className="py-2">PS3本体とコントローラー2個などを送り、査定額は470円。申し込みから入金まで約16日（<a href="https://akipoblog.com/goods-king/" target="_blank" rel="noopener noreferrer nofollow" className="underline">akipoblog.com</a>）</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={{ color: 'var(--color-deep-blue)' }}>アイドルグッズの例<br />（2021年12月の記事）</th><td className="py-2">グッズ47点を送り、査定額は110円。申し込みから振り込みまで12日（<a href="https://cakcp.com/goodsking/" target="_blank" rel="noopener noreferrer nofollow" className="underline">cakcp.com</a>）</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>いずれも広告を含む個人ブログの記事を当サイトが要約したものです（2026年12月25日確認）。査定額は品物の状態や時期で変わります。</p>
          </div>
        </section>

        {/* Recommended */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />こんな方におすすめ</h2>
          <div className="glass-card p-6">
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・ゲームとアイドル・アニメグッズなどをジャンル分けせずに1箱で手放したい方</li>
              <li>・送料や段ボール代をかけずに、自宅から全国どこでも送りたい方</li>
              <li>・フリマアプリで1点ずつ出品する手間を省きたい方</li>
            </ul>
            <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
              ゲーム機本体や人気ソフトを1点ずつ高く売りたい場合は、<Link href="/review/kaitori-world/" style={{ color: 'var(--color-electric-green)' }}>カイトリワールド</Link>などゲームの買取価格を公開している業者や、<Link href="/review/surugaya/" style={{ color: 'var(--color-electric-green)' }}>駿河屋</Link>との比較がおすすめです。宅配買取の条件は<Link href="/method/online/" style={{ color: 'var(--color-electric-green)' }}>ゲーム宅配買取の比較</Link>で一覧にしています。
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

        <section className="mb-12">
          <GoodsKingCta compact />
        </section>

        {/* 関連記事 */}
        <section style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--color-accent-soft-weak)', borderRadius: '12px', borderLeft: '3px solid var(--color-electric-green)' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>関連記事</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/method/online/" style={{ color: 'var(--color-electric-green)' }}>ゲーム宅配買取の比較（送料・返送料・段ボール・査定日数）</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/review/kaitori-world/" style={{ color: 'var(--color-electric-green)' }}>カイトリワールドの評判・口コミ（ゲームとホビーの宅配買取）</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/review/hobby-collect/" style={{ color: 'var(--color-electric-green)' }}>ホビーコレクトの評判・口コミ</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取価格インデックス（最終実測日を記載）</Link></li>
          </ul>
        </section>

        <AuthorBox />
      </div>
    </>
  );
}
