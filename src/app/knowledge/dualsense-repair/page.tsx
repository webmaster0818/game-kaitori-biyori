import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "DualSenseの修理料金は7,480円｜買取価格との比較と修理前のリセット手順【2026年12月】";
const DESCRIPTION = "DualSenseの修理料金は、PlayStation公式の参考料金で7,480円、DualSense Edgeの交換は17,490円です。駿河屋・ゲオの買取価格との比較、保証の条件、修理前のリセット手順を2026年12月19日に確認しました。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["dualsense 修理", "DualSense 修理 料金", "PS5 コントローラー 修理", "DualSense Edge 修理", "DualSense スティック 修理"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/dualsense-repair/' },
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
  { q: "DualSenseの修理料金はいくらですか？", a: "PlayStation公式の参考料金では、DualSense ワイヤレスコントローラーの修理／交換は7,480円（税込）です。オンライン修理受付で申し込む場合も、それ以外の場合も同じ金額です（2026年12月19日確認）。" },
  { q: "DualSense Edgeのスティックだけ交換できますか？", a: "DualSense Edgeはスティックモジュールの交換が2,010円で受け付けられています。コントローラー全体の交換は17,490円です。" },
  { q: "保証期間内なら無料ですか？", a: "新品の購入日から1年以内に、正常な使い方で故障した場合は無料です。保証書またはレシートなどの購入証明の原本が必要で、落下や液体の混入による故障は対象外です。" },
  { q: "修理にはどのくらいかかりますか？", a: "通常は到着後、数日から7日ほどです。2026年12月19日の確認時点では、申し込みが多く、返却まで最大1か月かかる場合があると告知されています。" },
  { q: "壊れたDualSenseは売れますか？", a: "駿河屋の壊れたゲーム機の買取リストと、ゲオの動かないゲーム機の一覧には、DualSenseは載っていませんでした。駿河屋の検索ではジャンク品のDualSenseが「メールにてお見積」と表示されるため、売る前に問い合わせることをおすすめします。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "DualSenseの修理料金と、買取価格との比較", datePublished: '2026-12-19', dateModified: '2026-12-19', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "DualSenseの修理" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            DualSenseの修理料金<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>PlayStation公式の料金、保証の条件、買取価格との比較【2026年12月19日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS5のコントローラー「DualSense」の修理料金は、PlayStation公式の参考料金で7,480円（税込）です。DualSense Edgeは本体の交換が17,490円、スティックモジュールの交換が2,010円です。購入から1年以内で、正常な使い方での故障であれば無料で修理・交換されます。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月19日（料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>保証期間外の通常のDualSenseは、修理料金が買取価格を上回ります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>DualSenseは7,480円、DualSense Edgeは交換17,490円、Edgeのスティックモジュールは2,010円です。</li>
            <li>・<span className="font-bold" style={strong}>保証：</span>購入から1年以内は無料です。落下・液体・分解の跡があると対象外になります。</li>
            <li>・<span className="font-bold" style={strong}>修理の前に：</span>ゲームの設定の確認と、背面のリセットボタンでのリセットを試します。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>通常カラーの買取価格は駿河屋で中央値4,300円、ゲオで4,500円のため、売るための修理は割高です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>修理料金は公式の参考料金で、実際の料金と異なる場合があります。買取価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />DualSense・PS5コントローラーの修理料金（2026年12月19日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>製品</th><th>公式の区分</th><th>参考料金（税込）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"DualSense ワイヤレスコントローラー"}</td><td className="text-sm">{"修理／交換"}</td><td className="text-sm">{"7,480円"}</td></tr>
                <tr><td className="font-bold text-sm">{"DualSense Edge ワイヤレスコントローラー"}</td><td className="text-sm">{"交換"}</td><td className="text-sm">{"17,490円"}</td></tr>
                <tr><td className="font-bold text-sm">{"スティックモジュール（DualSense Edge用）"}</td><td className="text-sm">{"交換"}</td><td className="text-sm">{"2,010円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Access コントローラー"}</td><td className="text-sm">{"交換"}</td><td className="text-sm">{"6,490円"}</td></tr>
                <tr><td className="font-bold text-sm">{"DualSense ワイヤレスコントローラー充電スタンド"}</td><td className="text-sm">{"交換"}</td><td className="text-sm">{"2,985円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ワイヤレスコントローラー（DUALSHOCK 4・PS4用）"}</td><td className="text-sm">{"修理／交換"}</td><td className="text-sm">{"4,950円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」（修理料金・修理の流れ）')}（2026年12月19日確認）。料金は検査料・部品代・送料を含んだ金額と案内されています。DualSenseの料金は、オンライン修理受付で申し込む場合も、それ以外の場合も同じ7,480円です。</p>
          <p className="text-sm mt-4" style={muted}>
            DualSense Edgeは、本体ごとの交換が17,490円である一方、スティックの部分だけを交換するスティックモジュールは2,010円です。不具合がスティックだけであれば、モジュールの交換で済むかを先に確認すると、費用を抑えられます。SIEは、DualSense Edgeを含むPS5周辺機器について、保証期間外の有償修理・交換の対象を広げたと告知しています。
          </p>
          <p className="text-sm mt-4" style={muted}>
            見積額が10,500円（税込）以上になった場合はメールまたはSMSで連絡があり、修理するかキャンセルするかを選べます。DualSense Edgeの交換料金17,490円はこの金額を上回ります。
          </p>
        </section>
        <section className="mb-12" id="warranty">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />保証期間内なら無料、ただし対象外になる場合</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>保証期間：</span>新品の購入日から1年間で、期間内に正常な使い方で故障した場合は無料で修理・交換されます。1年間は、購入日から修理拠点に届くまでの期間で数えます。</li>
            <li>・<span className="font-bold" style={strong}>必要な書類：</span>保証書（購入日と店舗印のあるもの）、または購入日・販売店名・製品名が書かれたレシートや納品書の原本が必要です。</li>
            <li>・<span className="font-bold" style={strong}>対象外になる例：</span>落下・衝撃・液体の混入などによる故障、使い方の誤り、購入証明がない場合は保証の対象外です。不当な修理・分解・改造の跡がある場合は、有償でも修理を断られます。</li>
            <li>・<span className="font-bold" style={strong}>本体付属のコントローラー：</span>PS5に付属していたDualSenseだけが故障している場合は、本体を送る必要はありません。保証期間内であれば、購入時の箱にDualSenseだけを入れて送るよう案内されています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-after-service-terms/', 'PlayStation「アフターサービス規定」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」（修理料金・修理の流れ）')}（2026年12月19日確認）。</p>
        </section>
        <section className="mb-12" id="check">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理に出す前に試すこと（スティックが勝手に動く・反応しない）</h2>
          <p className="text-sm mt-4" style={muted}>
            PlayStation公式のサポートでは、アナログスティックが勝手に動く、反応が悪いといった症状について、次の対処を案内しています。
          </p>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ゲーム側の設定を確かめる：</span>ゲームにアナログスティックの設定がある場合は、設定の変更を試します。</li>
            <li><span className="font-bold" style={strong}>2. PS5の電源を切る：</span>コントローラーをリセットする前に、PS5本体の電源をオフにします。</li>
            <li><span className="font-bold" style={strong}>3. 背面のリセットボタンを押す：</span>コントローラー背面の小さいリセットボタンを、爪楊枝など先の細いもので3〜5秒間長押しします。</li>
            <li><span className="font-bold" style={strong}>4. USBケーブルでつなぐ：</span>USBケーブルでPS5とコントローラーを接続し、PSボタンを押します。</li>
            <li><span className="font-bold" style={strong}>5. 故障診断を使う：</span>リセットしても改善しない場合は、{ext('https://playstation.com/repairs', 'PlayStation Repairs（故障診断）')}で症状を確認し、修理の申し込みに進みます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」（修理料金・修理の流れ）')}「コントローラーのトラブル」、{ext('https://www.playstation.com/ja-jp/support/hardware/dualsense-controller-support/', 'PlayStation「DualSense ワイヤレスコントローラーサポート」')}（2026年12月19日確認）。充電できない場合は、PS5の別のUSB端子や、「充電／同期」用のケーブルを試すよう案内されています（充電専用のケーブルは使えません）。</p>
        </section>
        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理料金と買取価格の比較（2026年12月19日確認）</h2>
          <p className="text-sm mt-4" style={muted}>
            DualSenseを手放すつもりで修理するかを判断できるよう、修理料金と買取価格を並べました。駿河屋の買取検索に価格が出ているDualSense（Edgeを除く）は39件で、通常のカラー19件の中央値は4,300円（3,300円〜6,000円）、リミテッドエディションなど20件の中央値は6,250円でした。修理料金の7,480円以上の買取価格が付いていたのは、リミテッドエディションの3件だけです。ゲオ宅配では、DualSense（Edgeを除く）47件がすべて4,500円でした。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（駿河屋の記載）</th><th>駿河屋の買取価格</th><th>ゲオ宅配の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"DualSense (コズミックレッド)[CFI-ZCT2J02]"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"4,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"DualSense (ホワイト)[CFI-ZCT2J]"}</td><td className="text-sm">{"4,900円"}</td><td className="text-sm">{"4,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"DualSense ミッドナイトブラック[CFI-ZCT2J01]"}</td><td className="text-sm">{"4,300円"}</td><td className="text-sm">{"4,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"DualSense(ホワイト)[CFI-ZCT1J]"}</td><td className="text-sm">{"3,800円"}</td><td className="text-sm">{"4,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"DualSense コズミックレッド"}</td><td className="text-sm">{"3,500円"}</td><td className="text-sm">{"4,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"DualSense ミッドナイトブラック[CFI-ZCT1J01]"}</td><td className="text-sm">{"3,300円"}</td><td className="text-sm">{"4,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"DualSense 30周年アニバーサリー リミテッドエディション"}</td><td className="text-sm">{"8,500円"}</td><td className="text-sm">{"4,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"DualSense ゴッド・オブ・ウォー ラグナロク リミテッドエディション"}</td><td className="text-sm">{"8,100円"}</td><td className="text-sm">{"4,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"DualSense ”原神” リミテッドエディション"}</td><td className="text-sm">{"7,500円"}</td><td className="text-sm">{"4,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"DualSense Edge 30周年アニバーサリー リミテッドエディション"}</td><td className="text-sm">{"36,000円"}</td><td className="text-sm">{"15,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"DualSense Edge ミッドナイト ブラック"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"12,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"DualSense Edge"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"12,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=DualSense&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「DualSense」（価格の高い順）')}（該当77件のうちコントローラー本体の56件・2026年12月19日2時台に全件取得）、{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=DualSense', 'ゲオ宅配買取の買取価格検索「DualSense」')}（2026年12月19日確認）。駿河屋では、ほかに11件（新色・発売前の商品など）が「メールにてお見積」でした。ゲオの列は、同じ名前の商品に表示された価格です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>通常のカラー：</span>修理料金7,480円は、駿河屋の通常カラーの最高額6,000円やゲオの4,500円を上回ります。売るために修理する場合は、修理料金のほうが高くなる計算です。</li>
            <li>・<span className="font-bold" style={strong}>DualSense Edge：</span>交換料金17,490円に対して、通常版（ホワイト・ミッドナイト ブラック）の買取価格は駿河屋15,000〜16,000円、ゲオ12,000円です。スティックだけの不具合であれば、モジュールの交換（2,010円）を先に検討できます。駿河屋はスティックモジュール単品も1,000円で買い取っています。</li>
            <li>・<span className="font-bold" style={strong}>動かないDualSense：</span>駿河屋の「壊れたゲーム機本体」の買取リストにDualSenseは載っておらず（PS4のDUALSHOCK 4は掲載・保証額100円）、ゲオの「動かないゲーム機本体」の一覧にもDualSenseは見当たりませんでした。駿河屋の検索ではジャンク品のDualSenseが「メールにてお見積」と表示されています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「壊れたゲーム機本体買取強化中」')}、{ext('https://buy.geo-online.co.jp/buyhard/', 'ゲオ宅配買取「動かないゲーム機本体」')}（ゲオは2026年11月30日時点の価格の表記・2026年12月19日閲覧）。差の比較は当サイトの計算です。</p>
        </section>
        <section className="mb-12" id="flow">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の申し込みで確認しておくこと</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>送料：</span>修理品は着払いで送り、返却は元払いです。修理代金は、製品を受け取るときに宅配業者へ現金・電子マネー・クレジットカード・デビットカードで支払います。</li>
            <li>・<span className="font-bold" style={strong}>期間：</span>通常は到着後「数日〜7日」ほどですが、現在は申し込みが多く、返却まで最大1か月かかる場合があると告知されています。</li>
            <li>・<span className="font-bold" style={strong}>年末年始：</span>2026年12月24日〜2027年1月5日は、オンライン修理の申し込みのキャンセルや変更を受け付けないと案内されています。</li>
            <li>・<span className="font-bold" style={strong}>オンライン受付の割引：</span>オンライン修理の割引を受けるには、受付完了から30日以内に製品が修理拠点に届いている必要があります。</li>
            <li>・<span className="font-bold" style={strong}>スキンシート：</span>コントローラーに貼ったスキンシートなどは外して送ります。付いたまま送ると、交換時に破棄され返却されません。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」（修理料金・修理の流れ）')}（2026年12月19日確認）。</p>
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
            <Link href="/knowledge/repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲーム機の修理料金</p>
              <p className="text-xs" style={muted}>任天堂・SIEの参考価格と受付状況</p>
            </Link>
            <Link href="/knowledge/controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>コントローラーの買取</p>
              <p className="text-xs" style={muted}>Joy-Con・DualSenseなどの買取価格</p>
            </Link>
            <Link href="/knowledge/procon-repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>プロコンの修理料金</p>
              <p className="text-xs" style={muted}>Switch Proコントローラーの修理と買取</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
