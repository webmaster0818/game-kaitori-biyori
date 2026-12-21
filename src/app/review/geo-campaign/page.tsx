import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'ゲオの買取キャンペーン【2026年12月】店頭は約940店舗で1月3日まで本体10%UP・宅配は停止中（12月21日確認）';
const DESCRIPTION =
  'ゲオの買取キャンペーンは2027年1月3日まで、全国約940店舗の店頭でゲーム機本体10%UP・ソフト2点から600円UPと発表されています。宅配買取は12月21日時点で公式サイトが停止中です。1本あたりの上乗せ額と対象外になる品物を掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ゲオ 買取 キャンペーン', 'ゲオ 買取 キャンペーン いつ', 'ゲオ まとめて買取キャンペーン', 'ゲオ ゲーム機 買取 10%UP', 'ゲオ 宅配買取 キャンペーン', 'ゲオ 買取 キャンペーン 店頭'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/review/geo-campaign/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

// 宅配の条件は 2026-12-09 に公式で確認。12/19 からは公式サイトが停止中のため、12/21 は停止の案内と店頭の発表（GAME Watch）を確認
const CHECKED = '2026年12月9日';
const UPDATED = '2026年12月21日';
const GW = 'https://game.watch.impress.co.jp/docs/news/2161107.html';
const ANNOUNCE = 'https://buy.geo-online.co.jp/announce_detail/?announce_id=344';
const CAMP = 'https://buy.geo-online.co.jp/camp';
const GEO_SEARCH = 'https://buy.geo-online.co.jp/search/result/';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// ゲームソフトの本数別UP（公式お知らせ announce_id=344 とキャンペーンページの画像の代替テキスト・2026-12-09確認）
// 1本あたり＝上乗せ額÷本数（当サイトで計算・円未満四捨五入）
const softTiers = [
  { n: '2本', up: '600円', per: '300円', src: 'お知らせ・キャンペーンページ' },
  { n: '5本', up: '1,800円', per: '360円', src: 'お知らせ・キャンペーンページ' },
  { n: '10本', up: '4,000円', per: '400円', src: 'お知らせ・キャンペーンページ' },
  { n: '15本', up: '6,500円', per: '433円', src: 'お知らせ・キャンペーンページ' },
  { n: '25点', up: '10,500円', per: '420円', src: 'キャンペーンページ' },
  { n: '30点', up: '13,000円', per: '433円', src: 'キャンペーンページ' },
  { n: '50点', up: '21,300円', per: '426円', src: 'キャンペーンページ' },
  { n: '100点', up: '43,000円', per: '430円', src: 'キャンペーンページ' },
];

// 本体：キャンペーンページの「高価買取品例」（2026年12月7日時点の参考買取価格＝ページ注記では店頭買取価格）と、
// 当サイトが2026-12-06に宅配買取「買取価格検索」で記録した最高価格（/review/geo-price-list/）
const hw = [
  { name: 'Nintendo Switch 2（日本語・国内専用）', ref: '35,000円', takuhai: '37,000円', plus: '3,700円' },
  { name: 'Nintendo Switch 有機ELモデル', ref: '25,000円', takuhai: '25,000円', plus: '2,500円' },
  { name: 'PlayStation 5（CFI-2000）', ref: '60,000円', takuhai: '66,000円', plus: '6,600円' },
];

const faqs = [
  { q: 'ゲオの買取キャンペーンはいつまでですか？', a: '2026年12月7日から2027年1月3日までと発表されています。店頭は全国のゲオ・ゲオモバイル・ゲオデジタルベース約940店舗が対象で、一部対象外の店舗があります（GAME Watch 2026年12月2日の記事）。宅配買取も同じ期間と案内されていましたが、2026年12月21日時点で宅配買取の公式サイトは停止しており、申し込みができません。' },
  { q: 'ゲーム機本体とソフトを一緒に送ると本数は合算されますか？', a: '合算されません。公式のお知らせでは、ゲーム機本体・ゲームソフト・DVD・ブルーレイの点数はそれぞれのキャンペーンごとに数えると案内されています。本体は10%UPの対象で、ソフトの本数には入りません。' },
  { q: '動かないゲーム機も10%UPの対象ですか？', a: '対象です。公式のお知らせでは、対象商品を「ゲーム機本体（※ジャンク品・動かないゲーム機本体も対象）」としています。ただし、破損や著しい汚損がある場合は買取を断られることがあると、キャンペーンページに注記があります。' },
  { q: '安いソフトも本数に数えられますか？', a: '査定時の買取価格が51円以上の商品だけが対象です。キャンペーンページには「査定買取金額が50円以下のソフトは対象外」と記載されています。' },
  { q: '3本や7本のように、区切りの間の本数ではいくら上乗せされますか？', a: '店頭のキャンペーンについては、GAME Watchの記事に「2点以上600円・5点以上1,800円・10点以上4,000円・15点以上6,500円」と「以上」の表記で掲載されています。この表記どおりなら、3本は600円、7本は1,800円の区分になります。宅配買取の公式ページには区切りの間の本数の扱いが書かれていなかったため、売る前に店舗でご確認ください。' },
  { q: 'ゲオの店舗やロッカーでも同じキャンペーンですか？', a: '期間、本体10%UP、ソフトの2点から15点までの上乗せ額は、店頭の発表内容（GAME Watch 2026年12月2日の記事）と宅配買取の公式ページ（2026年12月9日確認）で同じです。25点以上の上乗せ額は宅配買取のページだけで確認しています。店頭には一部対象外の店舗と品物があり、買取ロッカー/コンビニでは内容が一部異なる場合があると注記されています。' },
];

export default function GeoCampaignPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'ゲオ買取キャンペーン｜本体10%UP・ソフトの本数別UPの条件と1本あたりの上乗せ額', datePublished: '2026-12-09', dateModified: '2026-12-21', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'レビュー', href: '/' }, { name: 'ゲオ買取キャンペーン' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>キャンペーン情報</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲオ買取キャンペーン<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>2027年1月3日まで：店頭は約940店舗で本体10%UP・ソフトは2点から上乗せ【{UPDATED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲオでは、2026年12月7日(月)から2027年1月3日(日)まで、ゲーム機本体の買取価格が10%上がり、ゲームソフトは点数に応じて買取金額が上乗せされるキャンペーンが発表されています。店頭は全国約940店舗が対象です。宅配買取は{UPDATED}時点で公式サイトが停止しているため、期間中に売る場合は店頭が選択肢になります。本ページでは条件を整理し、1本あたりの上乗せ額を当サイトで計算して掲載しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{UPDATED}（宅配の条件は{CHECKED}に公式お知らせ・キャンペーンページで確認。店頭はGAME Watchの記事、宅配の停止は公式サイトの案内を{UPDATED}に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：1月3日までは店頭で本体10%UP・ソフト2点から上乗せ。宅配は停止中です</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>期間：</span>2026年12月7日(月)〜2027年1月3日(日)。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>店頭：</span>全国のゲオ・ゲオモバイル・ゲオデジタルベース約940店舗（一部対象外の店舗があります）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>宅配：</span>公式サイトが停止中で、{UPDATED}時点では申し込みができません（終了時期は未定）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲーム機本体：</span>買取価格が10%UP。ジャンク品・動かない本体も対象です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲームソフト：</span>2本600円・5本1,800円・10本4,000円・15本6,500円UP。1本あたりに直すと300円から433円で、15本で最も高くなります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>数え方：</span>本体・ソフト・DVD・ブルーレイは合算されません。査定額50円以下のソフトは数えられません。</li>
          </ul>
        </section>

        <GeoTakuhaiNotice />

        <section className="mb-12" id="store">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />店頭と宅配のキャンペーンの違い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>店頭</th><th>宅配買取</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">利用できるか（{UPDATED}時点）</td><td className="text-sm">全国約940店舗が対象（一部対象外の店舗あり）</td><td className="text-sm">公式サイトの停止により申し込みできない</td></tr>
                <tr><td className="font-bold text-sm">期間</td><td className="text-sm">2026年12月7日〜2027年1月3日</td><td className="text-sm">2026年12月7日〜2027年1月3日（停止前の案内）</td></tr>
                <tr><td className="font-bold text-sm">ゲーム機本体</td><td className="text-sm">1台につき買取金額が一律10%UP</td><td className="text-sm">買取価格が10%UP（ジャンク品・動かない本体も対象）</td></tr>
                <tr><td className="font-bold text-sm">ゲームソフト</td><td className="text-sm">2点以上600円・5点以上1,800円・10点以上4,000円・15点以上6,500円</td><td className="text-sm">2本600円〜15本6,500円、25点以上の区分もあり</td></tr>
                <tr><td className="font-bold text-sm">数えられるソフト</td><td className="text-sm">1点ごとの買取金額が51円以上</td><td className="text-sm">査定時の買取価格が51円以上</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：店頭は{ext(GW, 'GAME Watch 2026年12月2日の記事')}（{UPDATED}確認）、宅配はゲオの買取 公式お知らせ・キャンペーンページ（{CHECKED}確認）。ゲオの店舗ページは当サイトの環境から閲覧できないため、店頭の内容は報道に掲載された発表内容です。対象外の店舗・品物は、持ち込み前に店舗でご確認ください。
          </p>
        </section>

        <section className="mb-12" id="soft">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームソフトの本数別の上乗せ額と1本あたりの金額</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>売る本数</th><th>上乗せ額</th><th>1本あたり（当サイト計算）</th><th>公式の記載</th></tr></thead>
              <tbody>
                {softTiers.map((t) => (
                  <tr key={t.n}>
                    <td className="font-bold text-sm">{t.n}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{t.up}</td>
                    <td className="text-sm">{t.per}</td>
                    <td className="text-sm">{t.src}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>計算から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>15本までは本数が多いほど有利：</span>1本あたりの上乗せは、2本で300円、5本で360円、10本で400円、15本で433円と上がります。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>15本を超えると1本あたりはほぼ横ばい：</span>キャンペーンページの画像に載っている25点・30点・50点・100点では、1本あたり420円から433円です。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>買取価格の安いソフトほど効果が大きい：</span>キャンペーンページの「高価買取品例」に載っているSwitchソフトは2,500円から4,500円です。査定額が数百円のソフトでは、1本あたり300円から433円の上乗せが買取額の大きな割合を占めます。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(ANNOUNCE, 'ゲオの買取 公式お知らせ（2026/12/07掲載）')}、{ext(CAMP, 'ゲオ 買取金額UPキャンペーンページ')}（いずれも{CHECKED}確認）。2本から15本の上乗せ額はお知らせとキャンペーンページの両方に、25点から100点はキャンペーンページの画像（代替テキスト）にのみ記載されています。キャンペーンページには「点数制限・上限はありません」とあります。区切りの間の本数（3本・7本など）の扱いは公式に記載がありません。1本あたりの金額は当サイトが上乗せ額を本数で割った値です。
          </p>
        </section>

        <section className="mb-12" id="hardware">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲーム機本体の10%UPは、いくらの上乗せになるか（目安）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>キャンペーンページの参考買取価格（12/7時点）</th><th>宅配の最高価格（12/6・当サイト記録）</th><th>宅配価格の10%（目安）</th></tr></thead>
              <tbody>
                {hw.map((h) => (
                  <tr key={h.name}>
                    <td className="font-bold text-sm">{h.name}</td>
                    <td className="text-sm">{h.ref}</td>
                    <td className="text-sm">{h.takuhai}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{h.plus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            参考買取価格は{ext(CAMP, 'キャンペーンページ')}の「高価買取品例」（2026年12月7日時点）です。同ページの注記では、掲載の参考買取価格は付属品がそろい正常に動作する品の「店頭買取価格」とされています。宅配の最高価格は、当サイトが2026年12月6日にゲオ公式の{ext(GEO_SEARCH, '宅配買取「買取価格検索」')}で記録した値です（<Link href="/review/geo-price-list/" style={linkStyle}>ゲオのゲーム買取価格表</Link>）。「10%（目安）」は当サイトが宅配の最高価格に10%を掛けた値で、ゲオが10%を査定額のどの金額に掛けるか、価格検索の表示に10%が含まれるかは公式に記載がないため、実際の上乗せ額とは異なる場合があります。
          </p>
        </section>

        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />対象にならないもの・注意点（ゲオの公式記載）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・査定時の買取価格が51円以上の商品が対象です（50円以下のソフトは対象外）。</li>
            <li>・ソフトの本数は「ゲームソフトのみ」で数えます。本体やDVD・ブルーレイと合算した本数カウント（混合アップ）はできません。</li>
            <li>・海外版、サンプル品、オンライン専用ソフト、個人情報が消去できない状態の商品、海賊版など法律に違反する商品は買取対象外です。</li>
            <li>・破損または著しい汚損等がある場合、買取を断られることがあります。外装の傷や汚れ、付属品の有無により減額やジャンク品扱いになる場合があります。</li>
            <li>・店舗と価格が異なる場合があります。ゲオ買取ロッカー/コンビニでは、一部キャンペーン内容が異なる場合があります。</li>
            <li>・ソフトの対象機種は、Switch・3DS/DS・Wii U/Wii・ファミコン・ゲームボーイ、PS5・PS4・PS3/PS2/PS1・PS Vita・PSP、Xbox Series X/S・Xbox One・Xbox 360、ドリームキャスト・セガサターン・メガドライブ・PCエンジンなどのレトロゲームソフトです。</li>
            <li>・同じ期間に、DVD・ブルーレイにも同じ本数別の上乗せ（2点600円〜15点6,500円）があります。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(ANNOUNCE, 'ゲオの買取 公式お知らせ')}・{ext(CAMP, 'キャンペーンページの注記')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="history">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />これまでのキャンペーンとの関係</h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
            当サイトが2026年11月16日にゲオ宅配買取を確認した時点では、キャンペーンの告知はなく、直近のキャンペーンは2026年10月25日に終了していました（当サイトの記録）。今回のキャンペーンは、ゲオの公式お知らせによると2026年12月7日に始まったものです。終了後に次のキャンペーンがあるかどうかは、{CHECKED}時点で公式に告知されていませんでした。
          </p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            送料・梱包・入金までの流れは<Link href="/review/geo/" style={linkStyle}>ゲオ宅配買取の評判と使い方</Link>、他社とのソフトの買取価格の比較は<Link href="/software/high-value/" style={linkStyle}>ゲームソフトの買取価格ランキング</Link>をご覧ください。
          </p>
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
            <Link href="/review/geo-price-list/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲオのゲーム買取価格表</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>宅配の価格検索を機種別に実測</p>
            </Link>
            <Link href="/review/geo/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲオ宅配買取の評判</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>送料・梱包・入金までの流れ</p>
            </Link>
            <Link href="/knowledge/bulk/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>まとめ売りのコツ</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本数をそろえて売るときの注意</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
