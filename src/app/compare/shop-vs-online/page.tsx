import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox'

export const metadata: Metadata = {
  title: 'ゲーム買取は店舗と宅配どっちが高い？ブックオフ64商品の価格を比較',
  alternates: { canonical: 'https://gamekaitori-biyori.com/compare/shop-vs-online/' },
  description:
    'ゲームは店舗買取と宅配買取のどちらが高く売れるか、ブックオフの店頭価格と宅配価格を同じ64商品で比べました（2026年12月24日）。58商品が同額で、差がつくのは手数料と送料です。駿河屋・古本市場の手取りの違い、ゲオの宅配停止も掲載しています。',
  keywords: ['ゲーム 店舗買取 宅配買取 どっち', 'ゲーム 持ち込み 宅配 比較', 'ゲーム買取 店頭 ネット', 'ゲーム 売り方 比較'],
  openGraph: {
    images: ['/og.png'],
    title: 'ゲーム買取は店舗と宅配どっちが高い？ブックオフ64商品の価格を比較',
    description: 'ゲームの店舗買取と宅配買取を8項目で比較しています。第3の選択肢である出張買取もご紹介します。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

// ブックオフ公式 2026-12-24：店頭＝bookoff.co.jp/selllist/game/（店舗での価格）、宅配＝sell.bookoff.co.jp の買取価格検索。JANコードで64商品を照合
const bookoff = [
  { n: "Nintendo Switch 2 本体（BEE-S-KB6CA）", h: "Switch 2", shop: 37000, mail: 37000 },
  { n: "マリオカート ワールド", h: "Switch 2", shop: 3500, mail: 3500 },
  { n: "大乱闘スマッシュブラザーズ SPECIAL", h: "Switch", shop: 3000, mail: 3000 },
  { n: "スプラトゥーン3", h: "Switch", shop: 2800, mail: 2800 },
  { n: "あつまれ どうぶつの森", h: "Switch", shop: 1500, mail: 1500 },
  { n: "ポケットモンスター ハートゴールド", h: "ニンテンドーDS", shop: 6000, mail: 6000 },
  { n: "ゼルダの伝説 時のオカリナ", h: "Switch 2", shop: 4500, mail: 4000 },
  { n: "ゼルダの伝説 ブレス オブ ザ ワイルド Nintendo Switch 2 Edition", h: "Switch 2", shop: 4000, mail: 4500 },
  { n: "ファイナルファンタジー レゾナンス", h: "Switch 2", shop: 4500, mail: 4301 },
  { n: "リズム天国 ミラクルスターズ", h: "Switch", shop: 4300, mail: 3800 },
  { n: "ポケットモンスター ブラック2", h: "ニンテンドーDS", shop: 1000, mail: 1001 },
  { n: "ポケットモンスター ウルトラサン", h: "ニンテンドー3DS", shop: 1000, mail: 1001 },
];

// 当サイト算出。駿河屋：銀行振込の通信買取手数料880円を差し引き（店頭は手数料なし）。古本市場：宅配は合計3,000円未満で1,000円差し引き
const net = [
  { sum: 2000, suruga: null, furu: 1000 },
  { sum: 3000, suruga: 2120, furu: 3000 },
  { sum: 10000, suruga: 9120, furu: 10000 },
  { sum: 30000, suruga: 29120, furu: 30000 },
];

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const src = { color: 'var(--color-electric-green)' } as const;

const comparisonItems = [
  { item: '手軽さ', shop: '店舗まで持ち運ぶ必要あり', online: '自宅で梱包・集荷依頼のみ', winner: '宅配買取' },
  { item: '即金性', shop: 'その場で現金受け取り', online: 'ブックオフは集荷から1週間程度、駿河屋は査定だけで4〜14日程度', winner: '店舗買取' },
  { item: '買取金額', shop: 'ブックオフは64商品中58商品が宅配と同額', online: '手数料・送料の条件によって手取りが下がる場合あり', winner: '状況による' },
  { item: '交渉', shop: '対面で直接交渉可能', online: '基本的に交渉不可', winner: '店舗買取' },
  { item: 'まとめ売り', shop: '大量の場合は持ち運びの負担が大きい', online: '段ボールに詰めて送るだけ', winner: '宅配買取' },
  { item: 'プライバシー', shop: '店舗で対面のため周囲の目あり', online: '自宅で完結、他人に知られない', winner: '宅配買取' },
  { item: '対応エリア', shop: '店舗がある地域のみ', online: '全国どこでも対応', winner: '宅配買取' },
  { item: '所要時間', shop: '移動と査定の待ち時間がかかる', online: '梱包と集荷の立ち会いが必要', winner: '状況による' },
];

const shopFor = [
  '今日中に現金が必要な人',
  '査定額を対面で交渉したい人',
  '売りたいゲームが少量（1〜5点程度）の人',
  '店舗が近くにある人',
  '商品の状態をアピールしたい人',
];

const onlineFor = [
  '大量のゲームをまとめて売りたい人',
  '近くに買取店がない地方在住の人',
  '仕事が忙しく店舗に行く時間がない人',
  '対面のプレッシャーを感じたくない人',
  '複数社の査定を比較して最高値で売りたい人',
];

const faqs = [
  { q: '店舗買取と宅配買取では、買取金額はどちらが高いですか？', a: '同じ会社の中では、大きな差はありません。ブックオフが公開している店頭の価格と宅配の価格を2026年12月24日に64商品で比べたところ、58商品が同額、店頭が高いものが3商品、宅配が高いものが3商品でした。手取りの差は、宅配買取の手数料や送料の条件で生じます。' },
  { q: 'ゲオの買取は店舗とオンラインのどちらがよいですか？', a: '2026年12月23日の確認では、ゲオの宅配買取は不正アクセスの影響によるメンテナンスで停止しており、利用できるのは店頭買取です。再開の時期は公式に案内されていません。' },
  { q: '出張買取はどんなサービスですか？', a: '買取業者のスタッフが自宅を訪問し、その場で査定・現金化を行うサービスです。買取ウリエルが出張買取に対応しており、ゲームは東京・神奈川・千葉・埼玉で利用できます。店舗買取の即金性と宅配買取の手軽さを兼ね備えた第3の選択肢です。' },
  { q: '宅配買取で送料はかかりますか？', a: 'ヒカカク！経由の多くの業者では送料無料で利用できます（買取ウリエルは宅配買取の案内がありません。ティファナの宅配買取は送料無料です〔2026年12月26日 公式確認〕）。査定キャンセル時の返送料はサービスによって異なるため、事前にご確認ください。' },
  { q: '店舗買取で本人確認書類は必要ですか？', a: 'はい、古物営業法により買取時の本人確認が義務づけられています。運転免許証、マイナンバーカード、パスポートなどの顔写真付き本人確認書類をお持ちください。' },
  { q: '大量のゲーム（50本以上）を売る場合は、どちらがおすすめですか？', a: '宅配買取をおすすめします。段ボールに詰めて送るだけのため、50本以上でも負担なく対応できます。まとめ売りボーナスを設けている業者も多くあります。店舗まで大量のゲームを運ぶのは負担が大きいためです。' },
  { q: '店舗買取と宅配買取を組み合わせて使えますか？', a: 'はい、組み合わせて利用できます。まずヒカカク！の宅配買取で相場を把握し、高額商品のみ店舗で対面交渉を行い、残りは宅配で一括売却する使い分けをおすすめします。' },
];

export default function ShopVsOnlinePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "ゲーム買取は店舗と宅配どっちが高い？ブックオフ64商品の価格を比較", "datePublished": "2026-03-15", "dateModified": "2026-12-24", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <Breadcrumb items={[{ name: '比較', href: '/' }, { name: '店舗 vs 宅配' }]} />

      {/* Hero */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(96,165,250,0.2)', color: '#60A5FA' }}>比較ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲーム買取は店舗と宅配どっちが高い？
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ブックオフの店頭価格と宅配価格を同じ64商品で比べると、58商品が同額でした（2026年12月24日・当サイト調べ）。どちらが得かは、買取価格よりも手数料・送料・入金までの日数で決まります。
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="btn-primary py-2.5 px-6">
              おすすめ買取サービスを見る
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* 価格の実測 */}
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ブックオフの店頭価格と宅配価格の比較（64商品）</h2>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-light)' }}>
            ブックオフは、店舗での買取価格と宅配買取の買取価格を別々のページで公開しています。店頭の「ゲーム高価買取リスト」に載っている64商品を、商品のバーコード番号で宅配の価格検索と照合しました。
          </p>
          <div className="grid grid-cols-3 gap-3 mb-6 text-center">
            {[['同額', '58商品'], ['店頭が高い', '3商品'], ['宅配が高い', '3商品']].map(([a, b]) => (
              <div key={a} className="glass-card p-4">
                <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>{a}</p>
                <p className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>{b}</p>
              </div>
            ))}
          </div>
          <div className="overflow-x-auto">
            <table className="comparison-table" style={{ minWidth: 0, tableLayout: 'fixed', width: '100%' }}>
              <thead><tr><th style={{ width: '38%' }}>商品</th><th>店頭</th><th>宅配</th><th>差</th></tr></thead>
              <tbody>
                {bookoff.map((x) => (
                  <tr key={x.n}>
                    <td className="text-sm"><span className="font-bold">{x.n}</span><br /><span className="text-xs">{x.h}</span></td>
                    <td className="text-sm whitespace-nowrap">{yen(x.shop)}</td>
                    <td className="text-sm whitespace-nowrap">{yen(x.mail)}</td>
                    <td className="text-sm">{x.shop === x.mail ? '同額' : <>{x.shop > x.mail ? '店頭が' : '宅配が'}<br />{yen(Math.abs(x.shop - x.mail))}高い</>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm leading-relaxed mt-4" style={{ color: 'var(--color-text-light)' }}>
            表には、差があった6商品すべてと、同額だった58商品のうち6商品を載せています。64商品をすべて売った場合の合計は、店頭が223,400円、宅配が222,703円で、差は697円でした。宅配が高い3商品のうち2商品は、差が1円です。差が大きいのは発売から日が浅いソフトや人気作で、どちらが高いかは商品によって分かれました。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：<a href="https://www.bookoff.co.jp/selllist/game/index.html" target="_blank" rel="noopener noreferrer nofollow" style={src}>ブックオフ「ゲーム高価買取リスト」（店頭）</a>、<a href="https://sell.bookoff.co.jp/" target="_blank" rel="noopener noreferrer nofollow" style={src}>ブックオフ宅配買取「買取価格検索」</a>（いずれも2026年12月24日確認）。高価買取の対象になっている商品だけの比較で、すべてのゲームに当てはまるとは限りません。宅配の価格は参考価格で、状態や在庫状況により変わります。ハートゴールド・ソウルシルバーの宅配は、ポケウォーカーと外箱が付いた品の価格です（ポケウォーカーなしのハートゴールドは2,000円）。
          </p>
        </section>

        {/* 手取りの差 */}
        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />手数料・送料を引いた手取りの差</h2>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-light)' }}>
            買取価格が同じでも、宅配では手数料が引かれる会社があります。査定額が同じだった場合の手取りを計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table" style={{ minWidth: 480 }}>
              <thead><tr><th>査定額の合計</th><th>店頭（手数料なし）</th><th>駿河屋の宅配</th><th>古本市場の宅配</th></tr></thead>
              <tbody>
                {net.map((x) => (
                  <tr key={x.sum}>
                    <td className="font-bold text-sm whitespace-nowrap">{yen(x.sum)}</td>
                    <td className="text-sm whitespace-nowrap">{yen(x.sum)}</td>
                    <td className="text-sm">{x.suruga === null ? '1,120円から送料を引いた額' : yen(x.suruga)}</td>
                    <td className="text-sm whitespace-nowrap">{yen(x.furu)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="space-y-2 text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            <li>・<strong>駿河屋：</strong>宅配の「あんしん買取」は通信買取手数料が銀行振込で880円かかります。見積もりが3,000円以上で送料が無料になり、1箱の買取金額が1,500円未満の場合は送料を請求されることがあります。公式は店舗への持ち込みを「手数料なし」と案内しています。</li>
            <li>・<strong>古本市場（ふるいち）：</strong>宅配は査定額3,000円以上で送料無料です。3,000円未満の場合は査定額から1,000円が差し引かれます。</li>
            <li>・<strong>ブックオフ：</strong>宅配は送料・手数料とも無料です。ゲーム・DVD・CDのいずれかが3点以上、または買取価格1,000円以上のソフト1点から申し込めます。</li>
            <li>・<strong>ゲオ：</strong>宅配買取は2026年12月23日の確認で停止中です。経緯は<Link href="/guide/geo-takuhai/" style={src}>ゲオの宅配買取の状況</Link>でご説明しています。</li>
          </ul>
          <p className="text-sm leading-relaxed mt-4" style={{ color: 'var(--color-text-light)' }}>
            売りたいゲームが少なく、合計が3,000円に届かない場合は店頭が有利です。まとめて売る場合は手数料の影響が小さくなるため、持ち運びの手間が省ける宅配が選びやすくなります。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：<a href="https://www.suruga-ya.jp/man/kaitori/ansin.html" target="_blank" rel="noopener noreferrer nofollow" style={src}>駿河屋「あんしん買取」</a>、<a href="https://www.suruga-ya.jp/man/kaitori/shop_ansin.html" target="_blank" rel="noopener noreferrer nofollow" style={src}>駿河屋「あんしん持込」</a>、<a href="https://www.furu1.net/kaitori/post" target="_blank" rel="noopener noreferrer nofollow" style={src}>古本市場「宅配買取のご案内」</a>、<a href="https://sell.bookoff.co.jp/online/guide/process" target="_blank" rel="noopener noreferrer nofollow" style={src}>ブックオフ宅配買取「買取の流れ」</a>（いずれも2026年12月24日確認）。手取りの金額は当サイトの計算です。
          </p>
        </section>

        {/* Comparison Table */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />8項目比較表</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>比較項目</th>
                  <th>店舗買取</th>
                  <th>宅配買取</th>
                  <th>有利</th>
                </tr>
              </thead>
              <tbody>
                {comparisonItems.map((row) => (
                  <tr key={row.item}>
                    <td className="font-bold">{row.item}</td>
                    <td className="text-sm">{row.shop}</td>
                    <td className="text-sm">{row.online}</td>
                    <td className="font-bold" style={{ color: row.winner === '宅配買取' ? 'var(--color-electric-green)' : row.winner === '店舗買取' ? '#60A5FA' : 'var(--color-text-light)' }}>{row.winner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Who should use what */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />それぞれ向いている人</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="font-bold mb-4" style={{ color: '#60A5FA' }}>店舗買取が向いている人</h3>
              <ul className="space-y-2">
                {shopFor.map((item) => (
                  <li key={item} className="text-sm flex items-start gap-2" style={{ color: 'var(--color-text-light)' }}>
                    <span className="shrink-0 mt-1" style={{ color: '#60A5FA' }}>&#9679;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-6">
              <h3 className="font-bold mb-4" style={{ color: 'var(--color-electric-green)' }}>宅配買取が向いている人</h3>
              <ul className="space-y-2">
                {onlineFor.map((item) => (
                  <li key={item} className="text-sm flex items-start gap-2" style={{ color: 'var(--color-text-light)' }}>
                    <span className="shrink-0 mt-1" style={{ color: 'var(--color-electric-green)' }}>&#9679;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Third Option */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />第3の選択肢: 出張買取</h2>
          <div className="glass-card p-6">
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-light)' }}>
              店舗買取の即金性と宅配買取の手軽さを兼ね備えた「出張買取」という選択肢もあります。買取業者が自宅を訪問するため、重いゲーム機を運ぶ必要がなく、その場で査定・現金化が可能です。
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg" style={{ background: 'var(--color-bg-alt)' }}>
                <h3 className="font-bold text-sm mb-2" style={{ color: 'var(--color-deep-blue)' }}>自宅で完結</h3>
                <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>外出・梱包は不要で、査定員がすべて対応します。</p>
              </div>
              <div className="p-4 rounded-lg" style={{ background: 'var(--color-bg-alt)' }}>
                <h3 className="font-bold text-sm mb-2" style={{ color: 'var(--color-deep-blue)' }}>即日現金化</h3>
                <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>その場で査定を行い、同意すれば即日現金を受け取れます。</p>
              </div>
              <div className="p-4 rounded-lg" style={{ background: 'var(--color-bg-alt)' }}>
                <h3 className="font-bold text-sm mb-2" style={{ color: 'var(--color-deep-blue)' }}>対面交渉が可能</h3>
                <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>査定額に納得できない場合は交渉も可能です。</p>
              </div>
            </div>
            <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
              <strong style={{ color: 'var(--color-deep-blue)' }}>買取ウリエル</strong>が出張買取に対応しています。ゲームの対象は東京・神奈川・千葉・埼玉で、出張費は無料、査定のみの利用も可能です。
            </p>
          </div>
        </section>

        {/* 見落としがちな違い */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />見落としやすい4つの実務上の違い</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>① 本人確認の手続き</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>古物営業法により、店頭・宅配ともに本人確認が必須です。店頭では本人確認書類の提示、宅配では申込時に本人確認書類の画像のアップロードや同梱が必要です。いずれも18歳未満は売却できないのが一般的です。宅配では書類に不備があると査定が止まるため、事前の準備が重要です。</p>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>② キャンセル時の返送料</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>店頭は断ってそのまま持ち帰れますが、宅配は査定額に納得できない場合の返送料や返送条件が業者で異なります。ブックオフと駿河屋は、返送料が利用者の負担です。「7日以内に返事がないと自動承認」などの期限を設けている業者もあるため、申込前に必ずご確認ください。</p>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>③ ゲーム機本体のデータ初期化</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>本体を売る前には、アカウント連携の解除と初期化（データ消去）が必須です。店頭であればスタッフに確認しながら作業できますが、宅配では発送前にご自身で済ませる必要があります。Switchは「いつも遊ぶ本体」の解除、PS5はアカウントのサインアウトを忘れずに行ってください。</p>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>④ 同じソフトでも査定額に差</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>店頭と宅配の差よりも、会社ごとの差のほうが大きくなりがちです。当サイトの調査でも、同じソフトの価格がチェーン間で1,000円以上異なる例がありました。店頭か宅配かを決める前に、複数の会社の公開価格を見比べることをおすすめします。</p>
            </div>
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
            目的に合った<span style={{ color: 'var(--color-electric-green)' }}>売り方</span>の選び方
          </h2>
          <p className="text-sm mb-6" style={{ color: '#94A3B8' }}>
            店舗・宅配・出張のいずれの方法でも、まずは無料査定から始めることをおすすめします。おすすめのサービスをご確認ください。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/" className="btn-primary py-3 px-8">
              おすすめランキングを見る
            </Link>
          </div>
        </section>

        {/* Internal Links */}
        <section className="mt-12">
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>売り方別の詳細ガイド</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/method/online/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>宅配買取ガイド</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>流れ・梱包のコツ・送料比較</p>
            </Link>
            <Link href="/method/shop/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>店舗買取ガイド</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>即日現金化・持ち込み注意点</p>
            </Link>
            <Link href="/method/high-price/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>高く売るコツ</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>買取価格を最大化する10のテクニック</p>
            </Link>
          </div>
          <div className="mt-4">
            <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>他の比較ガイド</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link href="/compare/hikakaku-vs-uriel/" className="glass-card p-4 card-hover block">
                <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ヒカカク vs ウリエル</p>
                <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>2大サービスの違いを比較</p>
              </Link>
              <Link href="/compare/mercari-vs-kaitori/" className="glass-card p-4 card-hover block">
                <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>メルカリ vs 買取業者</p>
                <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>12項目の詳細比較・金額シミュレーション</p>
              </Link>
            </div>
          </div>
        </section>
        <AuthorBox />
      </div>
    </>
  );
}
