import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "プロコンの修理料金は4,290円｜買い替え・買取価格との比較と修理前の確認【2026年12月】";
const DESCRIPTION = "プロコンの修理料金は、任天堂の参考価格でSwitch用が4,290円、Switch 2用が6,490円です。新品や買取価格との比較、スティックの補正など修理前の確認手順を2026年12月18日に公式で確認しました。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["プロコン 修理", "プロコン 修理 料金", "Proコントローラー 修理", "プロコン 修理 任天堂", "switch2 プロコン 修理"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/procon-repair/' },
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
  { q: "プロコンの修理料金はいくらですか？", a: "任天堂の参考価格では、Nintendo Switch Proコントローラーが4,290円、Nintendo Switch 2 Proコントローラーが6,490円です。オンライン修理受付で申し込むと5％割引になります（2026年12月18日確認・税込）。" },
  { q: "修理と買い替えはどちらが安いですか？", a: "修理のほうが安く済みます。希望小売価格との差は、Switch用が3,388円、Switch 2用が3,490円です。" },
  { q: "バッテリー交換の料金は別ですか？", a: "別ではありません。任天堂の参考価格では、スティック・ボタンの不具合とバッテリー交換が同じ4,290円（Switch 2用は6,490円）に含まれています。" },
  { q: "修理してから売ると得ですか？", a: "通常モデルでは得になりません。動作品の買取価格は、Switch用が1,800〜2,000円、Switch 2用が3,300〜4,000円で、修理の参考価格を下回ります。" },
  { q: "HORIのコントローラーも任天堂で修理できますか？", a: "できません。任天堂は、HORI製品など他社製品の修理は受け付けていないと案内しています。購入したメーカーにお問い合わせください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "プロコンの修理料金と、買い替え・売却との比較", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "プロコンの修理" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            プロコンの修理料金<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>任天堂の参考価格、新品・買取価格との比較、修理前に確認する手順【2026年12月18日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            プロコン（Nintendo Switch Proコントローラー）の修理料金は、任天堂の参考価格で4,290円、Switch 2用は6,490円です（税込）。オンラインで申し込むと5％割引になります。新品の希望小売価格より3,400円前後安く済みますが、通常モデルの買取価格は上回るため、売るための修理には向きません。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月18日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>使い続けるなら修理、売却が目的なら修理せずに判断します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>Switch用は4,290円、Switch 2用は6,490円で、スティック・ボタン・バッテリーとも同じ金額です。</li>
            <li>・<span className="font-bold" style={strong}>新品との差：</span>Switch用は3,388円、Switch 2用は3,490円、修理のほうが安くなります。</li>
            <li>・<span className="font-bold" style={strong}>修理の前に：</span>更新、スティックの補正、シンクロボタンでのリセットを試します。</li>
            <li>・<span className="font-bold" style={strong}>他社製：</span>HORIなどの製品は任天堂では修理できません。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>修理料金は参考価格で、交換箇所によって変わります。買取価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Proコントローラーの修理の参考価格（2026年12月18日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>製品</th><th>対象の症状（公式の記載）</th><th>参考価格（税込）</th><th>オンライン受付の5％割引後（計算値）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Nintendo Switch Proコントローラー"}</td><td className="text-sm">{"スティック、ボタン操作ができない／バッテリー交換 など"}</td><td className="text-sm">{"4,290円"}</td><td className="text-sm">{"4,075円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nintendo Switch 2 Proコントローラー"}</td><td className="text-sm">{"同上"}</td><td className="text-sm">{"6,490円"}</td><td className="text-sm">{"6,165円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://support.nintendo.com/jp/repair/price/switch2/index.html', '任天堂「修理の参考価格 Nintendo Switch 2」')}、{ext('https://support.nintendo.com/jp/repair/online.html', '任天堂「オンライン修理受付」')}（2026年12月18日確認）。5％割引後の金額は当サイトの計算値（1円未満切り捨て）で、実際の請求額と端数が異なる場合があります。</p>
          <p className="text-sm mt-4" style={muted}>
            スティックの不具合もバッテリー交換も、同じ参考価格に含まれています。交換箇所によって料金が分かれる本体の修理と異なり、公式に示されている金額は1つです。
          </p>
          <p className="text-sm mt-4" style={muted}>
            水濡れ、落下、改造による故障は、交換箇所が複数になり、参考価格を超える場合があります（{ext('https://support.nintendo.com/jp/repair/price/index.html', '任天堂「修理の参考価格」の注記')}）。HORIなど他社の製品は、任天堂では修理を受け付けていません。背面のロゴや型番（Switch用の純正品はHAC-013）で確認してください（{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/27784/', '任天堂（米国）サポート「Unable to Pair or Sync Nintendo Switch Pro Controller」')}）。
          </p>
        </section>
        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理・買い替え・売却の金額の比較</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th></th><th>Switch Proコントローラー</th><th>Switch 2 Proコントローラー</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"修理の参考価格"}</td><td className="text-sm">{"4,290円"}</td><td className="text-sm">{"6,490円"}</td></tr>
                <tr><td className="font-bold text-sm">{"新品（希望小売価格）"}</td><td className="text-sm">{"7,678円"}</td><td className="text-sm">{"9,980円"}</td></tr>
                <tr><td className="font-bold text-sm">{"修理と新品の差"}</td><td className="text-sm">{"3,388円"}</td><td className="text-sm">{"3,490円"}</td></tr>
                <tr><td className="font-bold text-sm">{"動作品をゲオ宅配で売る"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"4,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"動作品を駿河屋で売る"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"3,300円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：修理は{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}・{ext('https://support.nintendo.com/jp/repair/price/switch2/index.html', '任天堂「修理の参考価格 Nintendo Switch 2」')}、新品は{ext('https://www.nintendo.com/jp/hardware/switch/accessories/index.html', '任天堂「周辺機器（Nintendo Switch）」')}・{ext('https://www.nintendo.com/jp/hardware/switch2/accessories/index.html', '同（Nintendo Switch 2）')}、買取は{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=Pro%E3%82%B3%E3%83%B3%E3%83%88%E3%83%AD%E3%83%BC%E3%83%A9%E3%83%BC', 'ゲオ宅配買取の買取価格検索')}・{ext('https://www.suruga-ya.jp/kaitori/search_buy?search_word=Pro%E3%82%B3%E3%83%B3%E3%83%88%E3%83%AD%E3%83%BC%E3%83%A9%E3%83%BC', '駿河屋 公式買取検索')}（いずれも2026年12月18日確認・通常モデルの価格）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>使い続ける場合：</span>修理は新品より3,388〜3,490円安く済みます。修理期間は到着後10〜14日ほどのため、すぐに使いたい場合は買い替えとの比較になります。</li>
            <li>・<span className="font-bold" style={strong}>売るために修理する場合：</span>修理の参考価格は、2機種とも動作品の買取価格を上回ります。売却だけが目的であれば、修理に出す利点は小さいと考えられます。</li>
            <li>・<span className="font-bold" style={strong}>限定モデルの場合：</span>駿河屋では、Xenoblade2エディションが5,500円、ゼルダの伝説 ティアーズ オブ ザ キングダムエディションが3,400円と、通常モデルの1,800円より高い価格です。このうち修理の参考価格4,290円を上回るのは、駿河屋で確認した範囲ではXenoblade2エディションだけでした。Switch 2用では、ゼルダの伝説 40周年 アニバーサリーエディションが8,500円で、6,490円を上回ります。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>
            限定モデルを含む買取価格の一覧は<Link href="/knowledge/controller/" style={linkStyle}>コントローラーの買取</Link>にまとめています。
          </p>
        </section>
        <section className="mb-12" id="check">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理に出す前に確認する手順</h2>
          <p className="text-sm mt-4" style={muted}>
            任天堂（米国）のサポートでは、スティックやボタンの反応が悪い場合に、次の手順を案内しています。
          </p>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ボタンの割り当てを戻す：</span>割り当てを変更していると、故障のように感じることがあります。スリープから復帰するときに、割り当てを戻す選択肢が表示されます。</li>
            <li><span className="font-bold" style={strong}>2. 本体を更新する：</span>「設定」→「本体」→「本体の更新」で最新の状態にします。</li>
            <li><span className="font-bold" style={strong}>3. プレイヤーランプを確認する：</span>HOMEメニューでボタンを押し、点灯したままなら接続済みです。順番に光って消える場合は登録が必要で、まったく光らない場合は充電切れです。</li>
            <li><span className="font-bold" style={strong}>4. コントローラーを更新する：</span>Switchは「設定」→「コントローラーとセンサー」→「コントローラーの更新」の順に選びます。</li>
            <li><span className="font-bold" style={strong}>5. スティックを補正する：</span>「コントローラーとセンサー」の「スティックの補正」を選び、画面の案内に従います。すぐに反映されない場合は、本体を一度スリープにします。</li>
            <li><span className="font-bold" style={strong}>6. リセットする：</span>シンクロボタンを1回押し、ほかのボタンを押して電源を入れ直します。</li>
            <li><span className="font-bold" style={strong}>7. 有線と別のソフトで試す：</span>USBケーブルでつないで改善する場合は、無線の干渉が考えられます。特定のソフトだけで起きる場合は、対応状況を確認します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22738/', '任天堂（米国）サポート「Control Sticks Are Not Responding Correctly on Nintendo Switch Pro Controller」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22497/', '任天堂（米国）サポート「Nintendo Switch 2 or Nintendo Switch Pro Controller Buttons Are Not Responding or Respond Incorrectly」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/68513/', '任天堂（米国）サポート「Control Sticks Are Not Responding Correctly on Nintendo Switch 2 Pro Controller」')}（2026年12月18日確認）。有線で試した結果の見方は当サイトの整理です。英語の案内を当サイトで要約しています。任天堂の日本語のよくあるご質問は、当サイトの環境では表示できなかったため引用していません。設定項目の日本語名は、実際の画面の表記と異なる場合があります。</p>
        </section>
        <section className="mb-12" id="symptom">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />充電できない・接続できない場合の確認</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>確認すること</th><th>改善しない場合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"充電ランプがつかない"}</td><td className="text-sm">{"ACアダプターを両側から30秒以上抜き、ドックを通さずコントローラーに直接つなぎます。別のコンセントとアダプターも試します"}</td><td className="text-sm">{"修理の対象です"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドックのUSB端子でだけ充電できない"}</td><td className="text-sm">{"ドックの別のUSB端子、別のケーブル、別のドックの順に試します"}</td><td className="text-sm">{"ドックやケーブル側の不具合が考えられます"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体に登録できない"}</td><td className="text-sm">{"本体を再起動し、付属のUSBケーブルでドックにつないでボタンを押します。だめな場合はシンクロボタンを1回押してから試します"}</td><td className="text-sm">{"無線と有線のどちらでも登録できなければ修理の対象です"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22546/', '任天堂（米国）サポート「Nintendo Switch Pro Controller Power Issues」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/27784/', '任天堂（米国）サポート「Unable to Pair or Sync Nintendo Switch Pro Controller」')}（2026年12月18日確認）。</p>
        </section>
        <section className="mb-12" id="flow">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の申し込みで確認しておくこと</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>申し込み方法：</span>オンライン修理受付は修理代金が5％割引になり、修理状況をメールで受け取れます。利用しない場合は修理依頼書の同封が必要で、支払いは代金引換のみです（{ext('https://support.nintendo.com/jp/repair/offline/index.html', '任天堂「オンライン修理受付を利用しない場合」')}）。</li>
            <li>・<span className="font-bold" style={strong}>持ち込み：</span>任天堂への持ち込みによる修理受付は行われていません。宅配便で送ります。</li>
            <li>・<span className="font-bold" style={strong}>期間：</span>通常は到着後10〜14日ほどです。任天堂は、2026年12月16日以降にサービスセンターへ到着した修理品を、2027年1月5日以降に順次返却すると案内しています。年末年始に使う予定がある場合は、返却の時期も含めて判断してください。</li>
            <li>・<span className="font-bold" style={strong}>保証期間内の場合：</span>保証書を一緒に送ります。保証期間内でも有償になる場合があります。</li>
            <li>・<span className="font-bold" style={strong}>被災した場合：</span>令和8年熊本地震で災害救助法が適用された地域にお住まいの方の修理依頼は、原則として保証の有無を問わず無償で対応すると、任天堂が案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/online.html', '任天堂「オンライン修理受付」')}、{ext('https://support.nintendo.com/jp/repair/offline/index.html', '任天堂「オンライン修理受付を利用しない場合」')}（2026年12月18日確認）。</p>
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
            <Link href="/knowledge/controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>コントローラーの買取</p>
              <p className="text-xs" style={muted}>Proコンや限定モデルの買取価格</p>
            </Link>
            <Link href="/knowledge/joycon-repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ジョイコンの修理</p>
              <p className="text-xs" style={muted}>1本の料金と買い替えの比較</p>
            </Link>
            <Link href="/knowledge/controller-disposal/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>コントローラーの捨て方</p>
              <p className="text-xs" style={muted}>売れない場合の自治体の分別</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
