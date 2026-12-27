import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox'
import AobadoCta from '@/components/AobadoCta';

// 2026年12月27日にあおば堂公式（トップ・会社概要・集荷発送や代金受取・買取できないもの・よくある質問）を開いて確認した内容のみを掲載
const CHECKED = '2026年12月27日';
const OFFICIAL = 'https://www.aobado.net/';
const SHIP_URL = 'https://www.aobado.net/sell/ship/';
const SELL_URL = 'https://www.aobado.net/sell/sell/';
const COMPANY_URL = 'https://www.aobado.net/company/';
const ASK_URL = 'https://www.aobado.net/ask/';
// 口コミ節：2026年12月27日に公式「お客様の感想」2026年版・ウリドキ・ヒカカク！の口コミページを開いて数えた値
const REVIEW_CHECKED = '2026年12月27日';
const VOICE_URL = 'https://www.aobado.net/th/book-cd-dvd-game/impression.htm';
const URIDOKI_URL = 'https://uridoki.net/shops/45/reviews';
const HIKAKAKU_URL = 'https://hikakaku.com/company/65/reviews/';

const reviewSources = [
  { src: 'あおば堂公式「お客様の感想」2026年版', href: VOICE_URL, count: '20件（公式は累計1,600件以上から各年20件を掲載と記載）', score: '点数なし', latest: '2026年9月7日', note: '運営会社が選んで掲載。内訳の品目は本・CD・DVDのみで、ゲームを含む感想は0件' },
  { src: 'ウリドキ', href: URIDOKI_URL, count: '28件', score: '総合評価3.8', latest: '—（ページ上で本文を確認できたのは2件）', note: '本文を確認できた2件はゲームの投稿（2017年4月 ★5.0・2018年6月 ★1.0）' },
  { src: 'ヒカカク！', href: HIKAKAKU_URL, count: '10件', score: '総合評価2.7（★1〜2の比率50.0%）', latest: '2018年2月11日', note: '投稿は2016年7月〜2018年2月で、見出しの「2021年5月最新」以降の投稿はありません' },
];


export const metadata: Metadata = {
  title: 'あおば堂の口コミ・評判は？公式「お客様の感想」20件と口コミサイトの評価、送料無料・査定日数の条件を確認',
  description:
    'あおば堂の口コミ・評判を、公式「お客様の感想」2026年版20件（7件が査定・入金までの時間に言及）とウリドキ・ヒカカク！の評価で整理しました（2026年12月27日確認）。送料無料は合わせて20点以上、査定は混雑時1〜4週間、振込手数料は楽天銀行以外176円です。',
  keywords: ['あおば堂', 'あおば堂 口コミ', 'あおば堂 買取', 'あおば堂 ゲーム 買取', 'あおば堂 評判', 'あおば堂 送料', 'あおば堂 査定 遅い'],
  openGraph: {
    images: ['/og.png'],
    title: 'あおば堂の口コミ・評判は？公式「お客様の感想」20件と口コミサイトの評価を確認',
    description: 'あおば堂のゲーム宅配買取の送料無料条件・査定日数・振込手数料・買取できないゲームの条件を公式サイトで確認して整理しています。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const conditions = [
  { item: '送料', detail: '本・CD・DVD・ゲームソフトを合わせて20点以上で、佐川急便の着払いを使う場合に無料。20点未満は元払い（お客様負担。佐川急便以外も利用可）', warn: true },
  { item: '送料無料の点数に含まれにくいもの', detail: 'コミック・ライトノベル・雑誌・8cmシングルCD・レコード・海外版DVD・ビデオテープなどは、それだけで20点あっても送料無料にならない場合があります' },
  { item: '査定日数', detail: '平常時は数日〜1週間程度、混雑時は1〜4週間程度。集荷を依頼した場合は荷物到着時に目安日数を案内', warn: true },
  { item: '承認期間', detail: '査定結果の案内から3日間。期間内に返信がない場合は承認したものとして扱われます' },
  { item: '入金・振込手数料', detail: '承認後、最短1営業日以内に振込。楽天銀行は振込手数料無料、それ以外の金融機関は176円（税込）を差し引き', warn: true },
  { item: '返品（返送）', detail: '査定結果に納得できない商品を1点ずつ選んで返品可能。返品時の送料はお客様負担。元払いの場合は1点まで700円（税別）、2点目から1点ごとに20円（税別）が加算され、着払いも選べる。買取できない品は無料で処分' },
  { item: '同じタイトルを複数送る場合', detail: '2点まで買取。2点目の査定額は1点目の半額' },
  { item: '集荷', detail: '提携配送業者が自宅へ集荷（平日・土日祝とも9:00〜21:00で時間帯指定）。申込は24時間365日受付、持ち込みにも対応' },
];

const gameNg = [
  'ケース・説明書などの付属品や特典が欠品または無効なもの',
  '欧米豪以外の海外版（中国・韓国・台湾・タイ・インド・ロシア等）',
  '中古品でライセンス認証やインストール回数などの利用制限があるもの',
  '同人ソフトなど「買取できるもの」欄に掲載のないもの、見本品・販促品・コピー品・海賊版',
];
const gameOk = [
  '国内版ソフト、欧米豪の海外版ソフト',
  'ゲーム機本体・周辺機器・体験版',
  'Switch・Switch 2・Wii U・Wii・64・ゲームキューブ、DS・3DS・ゲームボーイアドバンスのソフト',
  'PS〜PS5・PSP・PS Vita、Xbox各機種・ドリームキャスト・セガサターンのソフト',
  'ファミコン・PCエンジン・メガドライブ等のレトロソフト',
  'ディスク傷・書き込み・日焼け・汚れ等の軽度の難があるもの',
];

// 他社の値は当サイトの各レビューに記載の公式確認値（確認日は各行に記載）
const bulkCompare = [
  { name: 'あおば堂', href: null, ship: '本・CD・DVD・ゲームソフト合わせて20点以上（佐川急便）', ret: 'お客様負担（1点ずつ選んで返品可。元払いは1点まで700円＋2点目から1点20円・税別）', date: CHECKED },
  { name: 'ブックサプライ', href: '/review/booksupply/', ship: '査定合計2,000円以上（未満は1箱500円差引）', ret: '着払い（全品返送のみ）', date: '2026年11月16日' },
  { name: 'ブックオフ', href: '/review/bookoff/', ship: '集荷無料（申込条件：ゲーム・DVD・CDのいずれか3点以上など）', ret: 'お客様負担', date: '2026年11月13日' },
  { name: 'ネットオフ', href: '/review/netoff/', ship: '送料無料（ゲームソフト・DVD等のソフト類は3点以上で申込）', ret: '自己負担（関東800円〜）', date: '2026年10月26日' },
];

const faqs = [
  { q: 'あおば堂の口コミ・評判はどうですか？', a: '公式「お客様の感想」2026年版の20件では、1点ごとの査定明細を評価する声が多い一方、7件が査定や入金までの時間（3週間程度・1か月以上・約2か月近くなど）に触れています。第三者の口コミサイトでは、ウリドキが28件・総合評価3.8、ヒカカク！が10件・総合評価2.7です。ヒカカク！の投稿は2018年2月が最新で、現在のサービスとは条件が異なる可能性があります（2026年12月27日確認）。' },
  { q: 'あおば堂の送料は無料ですか？', a: '本・CD・DVD・ゲームソフトを合わせて20点以上で、佐川急便の着払いを使う場合に無料です。20点未満の場合は元払い（お客様負担）で送ります。コミック・ライトノベル・雑誌などは、それだけで20点あっても送料無料にならない場合があると記載されています（公式トップ・集荷発送や代金受取、2026年12月27日確認）。' },
  { q: 'あおば堂の査定は遅いのですか？', a: '公式の「集荷発送や代金受取」では、到着順に1点ずつ査定するため、平常時は数日〜1週間程度、混雑時は1〜4週間程度かかると案内されています。集荷を依頼した場合は、荷物の到着時に査定完了までの目安日数が案内されます。急いで現金化したい場合は、査定日数を明示している他社と比べてから申し込むことをおすすめします。' },
  { q: '振込手数料はかかりますか？', a: '振込先に楽天銀行を指定した場合は無料、それ以外の金融機関では176円（税込）が差し引かれます（2026年12月27日確認）。' },
  { q: '箱や説明書のないゲームソフトは売れますか？', a: '公式の「買取できないもの」では、ケース・説明書などの付属品や特典が欠品しているゲームは買取できないとされています。箱なしのゲームを売りたい場合は、当サイトの「箱なしゲームの買取」の解説で受け付けている買取店をご確認ください。' },
  { q: '査定後に返品する場合の送料はいくらですか？', a: '返品の送料はお客様負担で、着払いか元払いを選べます。元払いの場合は、返品が1点までは700円（税別）、2点目から1点ごとに20円（税別）です。10点を返品する場合は880円（税別）になる計算です（公式よくある質問、2026年12月27日確認）。' },
  { q: '査定結果に返事をしないとどうなりますか？', a: '査定結果の案内から3日間の承認期間内に返信がない場合は、買取価格を承認したものとして扱われます（公式「集荷発送や代金受取」）。' },
  { q: '18歳未満でも利用できますか？', a: '18歳未満は利用できません。18歳の高校生は保護者の承諾書が必要です。発送時には現住所の記載がある有効期限内の身分証のコピーを1枚同封します（公式よくある質問）。' },
];

export default function AobadoReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "あおば堂の口コミ・評判は？公式「お客様の感想」20件と口コミサイトの評価、送料無料・査定日数の条件を確認", "datePublished": "2026-12-02", "dateModified": "2026-12-27", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map((f) => ({"@type": "Question", "name": f.q, "acceptedAnswer": {"@type": "Answer", "text": f.a}}))}) }} />
      <Breadcrumb items={[{ name: 'レビュー', href: '/' }, { name: 'あおば堂' }]} />

      {/* Hero */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            あおば堂のゲーム宅配買取<span className="text-base md:text-lg font-normal ml-2" style={{ color: '#CBD5E1' }}>送料無料の条件・査定日数・買取できないゲームを検証</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            あおば堂は、本・CD・DVD・ゲームをまとめて売れる神奈川県相模原市の宅配買取店です。送料無料は合わせて20点以上が条件で、査定は混雑時に1〜4週間かかる場合があります。ゲームを売る前に確認したい条件を、{CHECKED}に公式サイトで確認した内容で整理しました。
          </p>
          <div className="flex flex-wrap gap-3">
            {/* ASP: もしもアフィリエイト 7648 承認後に設置 */}
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer nofollow" className="btn-accent py-2.5 px-6">
              公式サイトで宅配買取の条件を見る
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
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>本・CD・DVDとゲームを合わせて20点以上、急がずにまとめて売る方に適したサービスです</h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              あおば堂は株式会社あおば堂（2006年創業・神奈川県公安委員会 古物商許可 第452780009808号）が運営しています。査定結果は1点ごとの金額と理由が示され、納得できない商品だけを選んで返品できる点が特徴です。一方、<strong>送料無料は本・CD・DVD・ゲームソフト合わせて20点以上</strong>が条件で、<strong>査定は混雑時に1〜4週間</strong>かかる場合があります。また、<strong>ケース・説明書のないゲームは買取対象外</strong>です。ゲームを数点だけ売りたい方や、箱なしのソフトを売りたい方は、他社を検討することをおすすめします。
            </p>
            <p className="text-sm leading-relaxed mt-2" style={{ color: 'var(--color-text-light)' }}>
              口コミ・評判では、公式「お客様の感想」2026年版20件のうち7件が査定・入金までの時間に触れており、第三者の口コミサイトはウリドキ28件・総合評価3.8、ヒカカク！10件・総合評価2.7です（{REVIEW_CHECKED}確認）。詳しくは<a href="#reviews" className="underline">口コミ・評判の集計</a>をご覧ください。
            </p>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              関連：<Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>売る前に人気ソフトの買取相場を確認する（当サイト実測）</Link>／<Link href="/knowledge/boxless/" style={{ color: 'var(--color-electric-green)' }}>箱なしゲームの買取</Link>
            </p>
          </div>
        </section>

        <section className="mb-12">
          <AobadoCta />
        </section>

        {/* Company Info */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />運営会社情報（公式サイトより）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>運営会社</th><td className="py-2">株式会社あおば堂（代表者 新江 岳）</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>創業・設立</th><td className="py-2">2006年1月創業・2010年1月設立</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>所在地</th><td className="py-2">神奈川県相模原市南区東林間2-22-14</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>古物商許可</th><td className="py-2">神奈川県公安委員会 第452780009808号</td></tr>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>営業時間</th><td className="py-2">月曜〜金曜 9:00〜17:00（申込は24時間365日受付）</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap" style={{ color: 'var(--color-deep-blue)' }}>事業内容</th><td className="py-2">本・CD・DVD・ゲーム等の販売・買取・出品代行</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：<a href={COMPANY_URL} target="_blank" rel="noopener noreferrer nofollow" className="underline">あおば堂「会社概要」</a>（{CHECKED}確認）</p>
          </div>
        </section>

        {/* Conditions */}
        <section className="mb-12" id="conditions">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />送料・査定日数・振込手数料・返品の条件</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                {conditions.map((c, i) => (
                  <tr key={c.item} className={i < conditions.length - 1 ? 'border-b' : ''} style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                    <th className="text-left py-2 pr-4" style={{ color: c.warn ? '#B45309' : 'var(--color-deep-blue)', minWidth: '7rem' }}>{c.item}</th>
                    <td className="py-2">{c.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：あおば堂公式（トップ・<a href={SHIP_URL} target="_blank" rel="noopener noreferrer nofollow" className="underline">集荷発送や代金受取</a>、{CHECKED}確認）。佐川急便以外で着払い発送した場合は、受取拒否または到着後に送料が別途請求されると記載されています。</p>
          </div>
        </section>

        {/* Reviews */}
        <section className="mb-12" id="reviews">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />口コミ・評判（公式「お客様の感想」と口コミサイト2件を集計）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-light)' }}>
              当サイトは、あおば堂を実際に利用した体験談を持っていません。そのため、{REVIEW_CHECKED}に次の3つの口コミ掲載元を開き、件数・評価・投稿時期を数えた結果のみを掲載しています。
            </p>
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <thead>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.1)' }}>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>掲載元</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>件数</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>評価</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>最新の投稿</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>注意点</th>
                </tr>
              </thead>
              <tbody>
                {reviewSources.map((r, i) => (
                  <tr key={r.src} className={i < reviewSources.length - 1 ? 'border-b' : ''} style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                    <td className="p-2"><a href={r.href} target="_blank" rel="noopener noreferrer nofollow" className="underline">{r.src}</a></td>
                    <td className="p-2">{r.count}</td>
                    <td className="p-2">{r.score}</td>
                    <td className="p-2">{r.latest}</td>
                    <td className="p-2">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h3 className="font-bold mt-6 mb-2" style={{ color: 'var(--color-deep-blue)' }}>公式「お客様の感想」2026年版20件で多かった内容</h3>
            <ul className="text-sm leading-relaxed list-disc pl-5 space-y-1" style={{ color: 'var(--color-text-light)' }}>
              <li><strong>査定・入金までの時間に触れた感想が20件中7件</strong>ありました（「到着から査定結果連絡まで3週間程度」「1ヶ月以上待つ間不安もありました」「申込・発送から入金まで約2か月近く」「査定の進捗が見えない」など）。公式の案内（混雑時1〜4週間）を超える例も掲載されています。</li>
              <li>一方で、1点ごとの査定明細や理由の説明を評価する感想も多く掲載されています（「他店はほとんど査定がブラックボックスなので、それに比べると納得感が強い」など）。</li>
              <li>20件の内訳の品目は本・CD・DVDのみで、<strong>ゲームを売った方の感想は2026年版にはありませんでした</strong>。ゲームの買取価格の傾向は、この感想からは判断できません。</li>
            </ul>
            <p className="text-xs mt-4 leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              ※公式の感想は運営会社が選んで掲載しているもので（公式は「厳しいご指摘や改善のご要望も含め、原則そのまま掲載」と記載）、利用者全体の評価を表すものではありません。ウリドキ・ヒカカク！の評価は投稿数が少なく、投稿時期も古いため、目安としてご覧ください。件数・評価は{REVIEW_CHECKED}時点の値です。
            </p>
          </div>
        </section>

        {/* Compare */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />本とゲームをまとめて売れる宅配買取4社の比較</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <thead>
                <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.1)' }}>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>サービス</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>送料無料の条件</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>返送料（売らない場合）</th>
                  <th className="text-left p-2" style={{ color: 'var(--color-deep-blue)' }}>公式確認日</th>
                </tr>
              </thead>
              <tbody>
                {bulkCompare.map((r) => (
                  <tr key={r.name} className="border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                    <td className="p-2 font-bold whitespace-nowrap">{r.href ? <Link href={r.href} style={{ color: 'var(--color-electric-green)' }}>{r.name}</Link> : r.name}</td>
                    <td className="p-2">{r.ship}</td>
                    <td className="p-2">{r.ret}</td>
                    <td className="p-2 whitespace-nowrap">{r.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>あおば堂は{CHECKED}に公式で確認した値、その他は当サイトの各社レビューで公式を確認した日付の値です。条件は変更される場合があるため、申込前に各社公式サイトをご確認ください。</p>
          </div>
          <p className="text-sm leading-relaxed mt-4" style={{ color: 'var(--color-text-light)' }}>4社のうち、あおば堂は送料無料の条件が点数（20点以上）で決まる一方、査定結果を見て1点ずつ返品を選べます。ブックサプライは全品返送のみのため、売りたくない品が一部だけある場合はあおば堂の方が選択の幅があります。ゲームを1〜2点だけ売る場合は、1点から送料無料で集荷するゲーム専門の<Link href="/review/game-brother/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取ブラザーズ</Link>も比較対象になります。</p>
          {/* ASP: もしもアフィリエイト 7648 承認後に設置 */}
          <div className="mt-4 text-center">
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer nofollow" className="btn-accent py-2.5 px-6 inline-block">
              公式サイトで送料無料の条件を確認する
            </a>
          </div>
        </section>

        {/* Game conditions */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取できるゲーム・できないゲーム</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass-card p-5">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>買取できるゲーム</h3>
              <ul className="space-y-1.5 text-sm" style={{ color: 'var(--color-text-light)' }}>
                {gameOk.map((g) => <li key={g}>・{g}</li>)}
              </ul>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-3" style={{ color: '#B45309' }}>買取できないゲーム</h3>
              <ul className="space-y-1.5 text-sm" style={{ color: 'var(--color-text-light)' }}>
                {gameNg.map((g) => <li key={g}>・{g}</li>)}
              </ul>
            </div>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：<a href={SELL_URL} target="_blank" rel="noopener noreferrer nofollow" className="underline">あおば堂「買取できないもの」</a>のゲーム買取条件（{CHECKED}確認）。セガサターン・ドリームキャストなどのレトロゲームを売る場合は、<Link href="/hardware/saturn/" style={{ color: 'var(--color-electric-green)' }}>セガサターンの買取</Link>・<Link href="/review/retrog/" style={{ color: 'var(--color-electric-green)' }}>レトログ</Link>の掲載内容とも比べることをおすすめします。</p>
        </section>

        {/* Campaign */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取キャンペーンの条件</h2>
          <div className="glass-card p-6 text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
            <p className="mb-2">買取合計金額が5,000円以上の場合、500円が追加されます。次の場合は対象外です。</p>
            <ul className="space-y-1">
              <li>・同一世帯で、前回適用（振込日）から90日以内の再申込</li>
              <li>・店からダンボールを受け取る場合</li>
              <li>・申込時に会員登録しない場合、会員がサインインせずに申し込んだ場合</li>
              <li>・本査定の完了後に返品を希望した場合</li>
            </ul>
            <p className="text-xs mt-3">出典：あおば堂公式トップ（{CHECKED}確認）。終了時期は記載されていないため、申込前に公式サイトでご確認ください。</p>
          </div>
        </section>

        {/* Steps */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />申込から入金までの流れ</h2>
          <div className="glass-card p-6 text-sm leading-relaxed space-y-3" style={{ color: 'var(--color-text-light)' }}>
            <p><strong style={{ color: 'var(--color-deep-blue)' }}>1. 申込</strong>：公式サイトの申込フォームから申し込みます。事前に「お試し査定」で目安額を確認できます。</p>
            <p><strong style={{ color: 'var(--color-deep-blue)' }}>2. 集荷・発送</strong>：20点以上は佐川急便に集荷を依頼し「着払い」と伝えます。20点未満は「元払い」です。現住所の記載がある身分証のコピーを1枚同封します（申込時に画像を登録済みの場合は不要）。</p>
            <p><strong style={{ color: 'var(--color-deep-blue)' }}>3. 査定</strong>：到着順に1点ずつ査定され、商品ごとの金額と理由が示されます。平常時は数日〜1週間程度、混雑時は1〜4週間程度です。</p>
            <p><strong style={{ color: 'var(--color-deep-blue)' }}>4. 承認・入金</strong>：案内から3日間の承認期間内に返信します。承認後、最短1営業日以内に振り込まれます（楽天銀行以外は176円差し引き）。</p>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：あおば堂公式「集荷発送や代金受取」・<a href={ASK_URL} target="_blank" rel="noopener noreferrer nofollow" className="underline">よくある質問</a>（{CHECKED}確認）。梱包は<Link href="/knowledge/shipping/" style={{ color: 'var(--color-electric-green)' }}>宅配買取の梱包・発送のポイント</Link>もご参照ください。</p>
        </section>

        {/* Pros/Cons */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />メリット・注意点</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-electric-green)' }}>メリット</h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
                <li>+ 本・CD・DVD・ゲームを1回でまとめて売れる</li>
                <li>+ 商品ごとの査定額と理由が示される</li>
                <li>+ 納得できない商品を1点ずつ選んで返品できる</li>
                <li>+ 集荷は土日祝も9:00〜21:00で時間帯指定</li>
                <li>+ 欧米豪の海外版ソフト・レトロソフトも対象</li>
              </ul>
            </div>
            <div className="glass-card p-6">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-accent-orange)' }}>注意点</h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
                <li>- 送料無料は合わせて20点以上（佐川急便の着払い）</li>
                <li>- 査定は混雑時に1〜4週間</li>
                <li>- 楽天銀行以外は振込手数料176円</li>
                <li>- ケース・説明書のないゲームは買取対象外</li>
                <li>- 承認期間は3日間で、返信がないと承認扱い</li>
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
          {/* ASP: もしもアフィリエイト 7648 承認後に設置 */}
          <a href={OFFICIAL} target="_blank" rel="noopener noreferrer nofollow" className="btn-accent py-3 px-8 inline-block">
            あおば堂の公式サイトを見る
          </a>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>※料金・条件は変更される場合があります。申込前に公式サイトで最新情報をご確認ください。当サイトはあおば堂の買取を利用・実測しておらず、本ページは公式サイトの記載にもとづいています。</p>
        </section>

        {/* 関連記事 */}
        <section style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--color-accent-soft-weak)', borderRadius: '12px', borderLeft: '3px solid var(--color-electric-green)' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>関連記事</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/knowledge/bulk/" style={{ color: 'var(--color-electric-green)' }}>ゲームのまとめ売り</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/knowledge/disposal/" style={{ color: 'var(--color-electric-green)' }}>ゲームの処分方法</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/review/booksupply/" style={{ color: 'var(--color-electric-green)' }}>ブックサプライのゲーム宅配買取</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/review/netoff/" style={{ color: 'var(--color-electric-green)' }}>ネットオフのゲーム宅配買取</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/compare/kaitori-ranking/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取おすすめランキング15選</Link></li>
          </ul>
        </section>

        <AuthorBox />
      </div>
    </>
  );
}
