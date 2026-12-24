import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "Xboxの修理の申し込み方と料金｜保証期間外の価格と売却の比較【2026年12月】";
const DESCRIPTION = "Xboxの修理（交換）の申し込み方と、日本の保証期間外の料金をMicrosoft公式で確認しました。Series S 41,932円などの料金表、30日以内の発送と14〜21日の期間、自己修理の条件、駿河屋の買取価格との比較も2026年12月24日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["xbox 修理", "xbox 修理 料金", "xbox series x 修理", "xbox series s 修理", "xbox 保証"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/xbox-repair/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const muted = { color: 'var(--color-text-light)' } as const;
const strong = { color: 'var(--color-deep-blue)' } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

const faqs = [
  { q: "Xboxの修理料金はいくらですか？", a: "保証期間内は無料です。日本の保証期間外の料金は、Xbox Series Sが41,932円、Series X 1TB All-Digitalが62,986円、Series X 1TB ディスク ドライブが52,459円です（Microsoft公式・2026年12月24日確認）。" },
  { q: "Xboxの修理はどこに申し込みますか？", a: "Microsoft アカウントでサインインし、「デバイス サービス」で交換するデバイスを選んで申し込みます。デバイスの登録が必要です。" },
  { q: "修理にはどのくらいかかりますか？", a: "Microsoftの案内では、サービス センターに届いてから交換までの平均期間は、発送期間を含めて14〜21日です。" },
  { q: "Xbox OneやXbox 360は修理できますか？", a: "日本の保証期間外の料金表には、Xbox OneとXbox 360の項目がありません（2026年12月24日確認）。修理の可否はXbox Supportに問い合わせて確認します。" },
  { q: "日本で対面の修理は受けられますか？", a: "Microsoft認定サービス プロバイダーでの対面修理は、現在は米国と英国だけで利用できると案内されています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Xboxの修理の申し込み方と保証期間外の料金", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "Xboxの修理" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Xboxの修理の申し込み方と料金<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>保証期間外の料金、申し込みの手順、売る場合の価格【2026年12月24日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Xboxの修理は、Microsoft アカウントの「デバイス サービス」から交換を申し込みます。保証期間内は無料で、日本の保証期間外の料金はXbox Series Sが41,932円、Series X 1TB ディスク ドライブが52,459円です。日本の料金表にXbox OneとXbox 360はありません。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月24日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>保証の状態を確かめ、保証期間外なら売却とも比べます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>保証期間内：</span>交換は無料です。Microsoft アカウントの「デバイス」で保証の状態を確認できます。</li>
            <li>・<span className="font-bold" style={strong}>保証期間外：</span>Series S 41,932円、Series X 1TB ディスク ドライブ 52,459円です（税込）。</li>
            <li>・<span className="font-bold" style={strong}>期間：</span>到着から交換まで平均14〜21日（発送期間を含む）です。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋の動作品は、Series X［RRT-00015］が55,000円、Series S［RRS-00015］が26,000円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />日本の保証期間外の修理料金（Microsoft公式）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>製品</th><th>保証期間外のサービス料金（日本円）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Xbox Series S"}</td><td className="text-sm">{"41,932円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Xbox Series X 1TB All-Digital"}</td><td className="text-sm">{"62,986円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Xbox Series X 1TB ディスク ドライブ"}</td><td className="text-sm">{"52,459円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Elite ワイヤレス コントローラー 2"}</td><td className="text-sm">{"13,860円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Xbox ワイヤレス ヘッドセットのイヤーカップの交換"}</td><td className="text-sm">{"1,760円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.xbox.com/ja-JP/help/hardware-network/warranty-service/getting-your-product-serviced', 'Xbox Support「XBOX デバイスの修理」')}（「保証期間外のサービス コスト」の日本の行・2026年12月24日確認）。公式は、カナダ・インド・米国を除き、表の価格に税金が含まれていると記載しています。</p>
          <p className="text-sm mt-4" style={muted}>
            保証期間内のデバイスは、交換が無料です。日本の料金表に載っているのはXbox Series S・Series X、Elite ワイヤレス コントローラー 2、ヘッドセットのイヤーカップで、Xbox OneとXbox 360の項目はありません。
          </p>
          <p className="text-sm mt-4" style={muted}>
            Microsoftの案内では、修理は「交換」の扱いです。登録したデバイスの保証の状態は、Microsoft アカウントの「デバイス」から確認できます。
          </p>
        </section>
        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理（交換）を申し込む手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. デバイスを登録する：</span>Microsoft アカウントにXboxを登録していない場合は、先に登録します。</li>
            <li><span className="font-bold" style={strong}>2. 「デバイス サービス」で申し込む：</span>Microsoft アカウントでサインインし、交換するデバイスを選んで、画面の手順に沿ってサービス リクエストを入力します。</li>
            <li><span className="font-bold" style={strong}>3. 確認メールを受け取る：</span>受け付けると、注文番号と発送・集荷の説明が書かれた確認メールが届きます。24時間たっても届かない場合は、迷惑メールのフォルダーを確かめます。</li>
            <li><span className="font-bold" style={strong}>4. 30日以内に発送する：</span>依頼から30日以内に発送しないと、申し込みはキャンセルされ、配送ラベルは無効になります。梱包したら発送伝票を荷物に貼ります。</li>
            <li><span className="font-bold" style={strong}>5. 状況を確かめる：</span>サービス センターに届いてから交換までの平均期間は、発送期間を含めて14〜21日です。アカウントの「デバイス」から「状態の確認」で見られます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.xbox.com/ja-JP/help/hardware-network/warranty-service/getting-your-product-serviced', 'Xbox Support「XBOX デバイスの修理」')}（2026年12月24日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            Xbox Series X25 限定版は、日本ではオンラインのサービス リクエストを使えません。修理を受けるには、Xbox Supportに問い合わせます。
          </p>
        </section>
        <section className="mb-12" id="other">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />そのほかの修理の方法</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>方法</th><th>日本での扱い（公式の記載）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Microsoft認定サービス プロバイダーでの対面修理"}</td><td className="text-sm">{"現在は米国と英国だけで利用できる"}</td></tr>
                <tr><td className="font-bold text-sm">{"交換コンポーネントによる自己修理"}</td><td className="text-sm">{"特定の市場でのみ利用できる。日本で購入できるかは、公式ページの記載からは確認できない"}</td></tr>
                <tr><td className="font-bold text-sm">{"アクセサリーの交換"}</td><td className="text-sm">{"購入から30日以内は販売店に返品（購入証明書が必要）。30日を過ぎて保証期間内なら「デバイス サービス」で注文する"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.xbox.com/ja-JP/help/hardware-network/warranty-service/getting-your-product-serviced', 'Xbox Support「XBOX デバイスの修理」')}、{ext('https://support.xbox.com/ja-JP/help/hardware-network/warranty-service/authorized-service-providers', 'Xbox Support「XBOX デバイスの認定サービス プロバイダーを探す」')}、{ext('https://support.xbox.com/ja-JP/help/hardware-network/warranty-service/xbox-self-repair', 'Xbox Support「XBOX 交換コンポーネントの使用」')}（2026年12月24日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>自己修理と保証：</span>Microsoftは、純正の交換コンポーネントを使った自己修理は制限付きハードウェア保証に影響しないとしています。ただし、自己修理中に生じた損傷は保証の対象外です。</li>
            <li>・<span className="font-bold" style={strong}>対象の本体：</span>Series Xの交換コンポーネントが使えるのは、14桁のシリアル番号の本体だけです。T8（Torx）ドライバー、静電気防止リストストラップ、マルチメーターなどの工具が必要です。</li>
            <li>・<span className="font-bold" style={strong}>部品の保証：</span>Series Xの交換コンポーネントの保証期間は、購入日から90日です。リアエンクロージャなどを替えると元のシリアル番号が消えるため、元の番号を付属のラベルに書き写すよう案内されています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.xbox.com/ja-JP/help/hardware-network/warranty-service/xbox-series-x-console', 'Xbox Support「XBOX Series X 本体の交換コンポーネントの使用」')}（2026年12月24日確認）。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理と売却を比べる</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体（駿河屋の記載）</th><th>駿河屋の買取価格（動作品）</th><th>保証期間外の料金（公式の区分）</th><th>差（買取価格−修理料金）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Xbox Series X 1TB［RRT-00015］"}</td><td className="text-sm">{"55,000円"}</td><td className="text-sm">{"52,459円（1TB ディスク ドライブ）"}</td><td className="text-sm">{"+2,541円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Xbox Series X 1TB ディスクモデル［EP2-63835］"}</td><td className="text-sm">{"70,000円"}</td><td className="text-sm">{"52,459円（1TB ディスク ドライブ）"}</td><td className="text-sm">{"+17,541円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Xbox Series X 1TB デジタルエディション［EP2-00708］"}</td><td className="text-sm">{"55,000円"}</td><td className="text-sm">{"62,986円（1TB All-Digital）"}</td><td className="text-sm">{"−7,986円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Xbox Series S［RRS-00015］"}</td><td className="text-sm">{"26,000円"}</td><td className="text-sm">{"41,932円（Series S）"}</td><td className="text-sm">{"−15,932円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Xbox Series S 1TB ブラック［XXU-00015］"}</td><td className="text-sm">{"35,000円"}</td><td className="text-sm">{"41,932円（Series S）"}</td><td className="text-sm">{"−6,932円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=Xbox%20Series%20X%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「Xbox Series X本体」')}、{ext('https://support.xbox.com/ja-JP/help/hardware-network/warranty-service/getting-your-product-serviced', 'Xbox Support「XBOX デバイスの修理」')}（2026年12月24日確認）。差は当サイトの計算です。Microsoftの料金表は「Xbox Series S」を1つの区分で掲載しており、容量の区別がありません。デジタルエディションは、料金表の「1TB All-Digital」に当たるものとして並べています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>差が大きい本体：</span>Xbox Series S［RRS-00015］は、保証期間外の料金が買取価格より15,932円高くなります。一方、駿河屋の記載で2026年2月16日発売のSeries X ディスクモデル［EP2-63835］は、買取価格が料金より17,541円高い計算です。保証期間外の場合は、型番ごとに修理と売却を比べると判断しやすくなります。</li>
            <li>・<span className="font-bold" style={strong}>Xbox One：</span>駿河屋の「動作不良ゲームハード買取保証」には、Xbox ONEが100円、Xbox One Sが1,000円、Xbox One Xが3,000円で載っています。Xbox Series X・Sは一覧にありません（2026年12月24日確認）。</li>
            <li>・<span className="font-bold" style={strong}>売る前に：</span>正常に動く場合は、本体をリセットしてMicrosoft アカウントの「デバイス」から登録を解除します。初期化の手順は<Link href="/knowledge/data-delete/" style={linkStyle}>データの消去</Link>にまとめています。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの書き方：</span>駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月24日確認）。</p>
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
          <h3 className="font-bold mb-4" style={strong}>関連記事</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/hardware/xbox/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Xboxの買取価格</p>
              <p className="text-xs" style={muted}>Series X/S・Xbox Oneの相場</p>
            </Link>
            <Link href="/hardware/xbox-360/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Xbox 360の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体価格</p>
            </Link>
            <Link href="/knowledge/repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>壊れたゲーム機の修理</p>
              <p className="text-xs" style={muted}>メーカー修理の料金</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
