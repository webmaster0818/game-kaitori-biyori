import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "Switchが充電できないときの対処と原因の見分け方｜修理7,150円か24,200円か【2026年12月】";
const DESCRIPTION = "Switchが充電できないときの確認手順を、任天堂公式の案内で整理しました。アダプターと本体のどちらが原因かの見分け方、修理の参考価格、修理して売る場合との差を2026年12月17日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["switch 充電できない", "スイッチ 充電できない", "switch 充電 反応しない", "switch 充電 修理", "switch lite 充電できない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch-not-charging/' },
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
  { q: "Switchが充電できないときは最初に何をすればよいですか？", a: "ACアダプターをコンセントと本体の両方から抜いて30秒待ち、電源ボタンを20秒押して強制終了します。その後、ドックを通さず本体に直接つなぎ、30分以上充電してから電源を入れます。" },
  { q: "スマートフォンの充電器を使ってもよいですか？", a: "任天堂（米国）のサポートでは、本体用のACアダプター（HAC-002）の使用を勧めています。任天堂の日本のページでも、スマートフォン専用の充電ケーブルなどSwitch用ではないものを強引に差し込むと、端子が壊れることがあると注意しています。" },
  { q: "充電できないSwitchの修理料金はいくらですか？", a: "任天堂の参考価格では、充電差込口の不具合やバッテリー交換が7,150円、CPU基板の交換が通常モデル・Liteで24,200円、有機ELモデルで26,400円です（2026年12月17日確認・税込）。" },
  { q: "充電できないSwitchは売れますか？", a: "ゲオ宅配はジャンク品として、通常モデル5,000円、Lite 6,000円、有機ELモデル8,000円を掲載しています（11月30日時点の価格）。初期化できないものは買取不可とする記載もあるため、事前に確認してください。" },
  { q: "満充電まで何時間かかりますか？", a: "任天堂は、本体をスリープして充電した場合、約3時間と案内しています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Switchが充電できないときの対処と修理料金", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "Switchが充電できないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Switchが充電できないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>確認する手順、アダプターと本体の見分け方、修理と売却の比較【2026年12月17日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Switchが充電できないときは、ACアダプターを両側から抜いて30秒待ち、電源ボタンを20秒押して強制終了してから、ドックを通さず本体に直接つないで30分以上充電します。改善しない場合、修理の参考価格は、充電差込口やバッテリーの交換で7,150円、CPU基板の交換で24,200円（有機ELモデルは26,400円）です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月17日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>まずアダプターのリセットと直接充電を試し、別の製品で原因を切り分けます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に試すこと：</span>アダプターを両側から抜いて30秒待つ、電源ボタンを20秒押す、本体に直接つなぐ、の3つです。</li>
            <li>・<span className="font-bold" style={strong}>見分け方：</span>同じアダプターで別の製品が充電できれば、本体側の不具合の可能性があります。</li>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>差込口・バッテリーは7,150円、CPU基板は24,200〜26,400円です。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>充電が残っているうちに、データの移行と初期化を済ませます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>修理料金は参考価格で、交換箇所によって変わります。買取価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />充電できないときに確認する手順</h2>
          <p className="text-sm mt-4" style={muted}>
            任天堂（米国）のサポートでは、本体をドックから取り外したうえで、次の順に確認するよう案内しています。
          </p>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ACアダプターをリセットする：</span>コンセントと本体の両方からACアダプターを抜き、30秒待ちます。</li>
            <li><span className="font-bold" style={strong}>2. 本体を強制終了する：</span>電源ボタンを20秒押し続けてから離します。</li>
            <li><span className="font-bold" style={strong}>3. 本体に直接つなぐ：</span>ACアダプターを壁のコンセントに差し、ドックを通さず本体につなぎます。別のコンセントも試します。</li>
            <li><span className="font-bold" style={strong}>4. 電源ボタンを1回押す：</span>充電中のアイコンが表示されるかを確認します。</li>
            <li><span className="font-bold" style={strong}>5. 30分以上充電する：</span>残量がほとんどない場合は、画面が消えたまま、左上に充電の表示が一瞬だけ出ることがあります。30分以上充電してから、もう一度電源を入れます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22395/', '任天堂（米国）サポート「Nintendo Switch System Cannot Be Charged」')}（2026年12月17日確認）。英語の案内を当サイトで要約しています。任天堂の日本語のよくあるご質問は、当サイトの環境では表示できなかったため引用していません。</p>
        </section>
        <section className="mb-12" id="cause">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />原因を切り分ける方法</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>確認すること</th><th>結果</th><th>考えられる原因と対応</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ACアダプターで、Proコントローラーやドックなど別の製品を充電する"}</td><td className="text-sm">{"充電できる"}</td><td className="text-sm">{"本体側の不具合の可能性があり、修理の対象です"}</td></tr>
                <tr><td className="font-bold text-sm">{"同上"}</td><td className="text-sm">{"充電できない"}</td><td className="text-sm">{"ACアダプター側の不具合の可能性があります。底面の型番がHAC-002かを確かめ、別のアダプターで試します"}</td></tr>
                <tr><td className="font-bold text-sm">{"ACアダプターの外観"}</td><td className="text-sm">{"コードの破れ、端子のゆるみ、折れ"}</td><td className="text-sm">{"交換します（希望小売価格3,278円）"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体の底面のUSB Type-C端子"}</td><td className="text-sm">{"金属の曲がりなどの破損"}</td><td className="text-sm">{"本体の修理が必要です"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドックに差したときだけ充電できない"}</td><td className="text-sm">{"本体に直接つなぐと充電できる"}</td><td className="text-sm">{"ドックや接続の確認に進みます"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22395/', '任天堂（米国）サポート「Nintendo Switch System Cannot Be Charged」')}、{ext('https://www.nintendo.com/jp/hardware/switch/accessories/index.html', '任天堂「周辺機器」')}（2026年12月17日確認）。最後の行は、直接つなぐ手順の結果から当サイトが整理したものです。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>満充電までの時間：</span>本体はスリープ中の充電で約3時間です。充電中は画面右上のバッテリーのアイコンが変わります（{ext('https://support.nintendo.com/jp/switch/power/index.html', '任天堂「充電のしかた」')}）。</li>
            <li>・<span className="font-bold" style={strong}>充電のランプ：</span>Switch本体には電源ランプがありません。ドックのTV出力ランプは、差し込んだときに一瞬点灯しますが、充電中を示すものではありません。</li>
            <li>・<span className="font-bold" style={strong}>Switch Lite：</span>ドックには差し込めません。ACアダプターを直接つなぐか、別売の充電スタンドを使います。</li>
            <li>・<span className="font-bold" style={strong}>長く使っていなかった場合：</span>長期間充電も使用もしない状態が続くと、充電できなくなることがあります。任天堂は半年に一度の充電を勧めています（{ext('https://support.nintendo.com/jp/switch/notice/index.html', '任天堂「こんなときに故障するかも……」')}）。</li>
          </ul>
        </section>
        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の参考価格（2026年12月17日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>交換箇所</th><th>公式に記載された症状</th><th>有機ELモデル</th><th>Switch（通常モデル）</th><th>Switch Lite</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CPU基板"}</td><td className="text-sm">{"充電ができない、電源が入らない、画面が止まる など（Liteは「充電ができない」の記載なし）"}</td><td className="text-sm">{"26,400円"}</td><td className="text-sm">{"24,200円"}</td><td className="text-sm">{"24,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CPU基板・画面以外の部品"}</td><td className="text-sm">{"充電差込口の不具合、バッテリー交換 など（Liteは充電差込口の記載なし）"}</td><td className="text-sm">{"7,150円"}</td><td className="text-sm">{"7,150円"}</td><td className="text-sm">{"7,150円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}（2026年12月17日確認・税込）。Switch 2は、CPU基板が37,400円、USB Type-C端子の不具合・バッテリー交換が11,000円です（{ext('https://support.nintendo.com/jp/repair/price/switch2/index.html', '任天堂「修理の参考価格 Nintendo Switch 2」')}）。</p>
          <p className="text-sm mt-4" style={muted}>
            同じ「充電できない」でも、差込口やバッテリーの交換で済む場合と、CPU基板の交換になる場合では、料金に17,000円以上の差があります。どちらになるかは点検後に分かるため、オンライン修理受付で、金額にかかわらず見積もりの連絡を受ける設定にしておくと、金額を見てから修理するかどうかを決められます（{ext('https://support.nintendo.com/jp/repair/offline/index.html', '任天堂「オンライン修理受付を利用しない場合」')}）。
          </p>
          <p className="text-sm mt-4" style={muted}>
            オンライン修理受付は修理代金が5％割引になります（{ext('https://support.nintendo.com/jp/repair/online.html', '任天堂「オンライン修理受付」')}）。任天堂は、2026年12月16日以降にサービスセンターへ到着した修理品を、2027年1月5日以降に順次返却すると案内しています。年末年始に使う予定がある場合は、返却の時期も含めて判断してください。
          </p>
          <p className="text-sm mt-4" style={muted}>
            令和8年熊本地震で災害救助法が適用された地域にお住まいの方の修理依頼は、原則として保証の有無を問わず無償で対応すると、任天堂が案内しています。
          </p>
        </section>
        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理してから売る場合と、そのまま売る場合の差</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>修理・交換箇所</th><th>修理の参考価格</th><th>動作品の買取価格</th><th>ジャンク品の買取価格</th><th>修理してから売る場合の差引</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"有機ELモデル"}</td><td className="text-sm">{"CPU基板"}</td><td className="text-sm">{"26,400円"}</td><td className="text-sm">{"25,000円"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"−9,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"有機ELモデル"}</td><td className="text-sm">{"その他の部品"}</td><td className="text-sm">{"7,150円"}</td><td className="text-sm">{"25,000円"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"＋9,850円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch（通常モデル）"}</td><td className="text-sm">{"CPU基板"}</td><td className="text-sm">{"24,200円"}</td><td className="text-sm">{"17,000円"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"−12,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch（通常モデル）"}</td><td className="text-sm">{"その他の部品"}</td><td className="text-sm">{"7,150円"}</td><td className="text-sm">{"17,000円"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"＋4,850円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Lite"}</td><td className="text-sm">{"CPU基板"}</td><td className="text-sm">{"24,200円"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"−15,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Lite"}</td><td className="text-sm">{"その他の部品"}</td><td className="text-sm">{"7,150円"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"＋1,850円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=Nintendo%20Switch%20%E6%9C%AC%E4%BD%93', 'ゲオ宅配買取の買取価格検索')}（動作品・2026年12月17日確認）、{ext('https://buy.geo-online.co.jp/buyhard/', 'ゲオ宅配買取「動かないゲーム機本体」')}（ジャンク品・公式表記は2026年11月30日時点の価格・2026年12月17日閲覧）。差引は「動作品の買取価格−ジャンク品の買取価格−修理の参考価格」で当サイトが計算しました。サービスセンターへの送料と、オンライン受付の5％割引は含めていません。通常モデルは、ゲオの検索で17,000円と表示された商品の価格を使っています（15,000円の商品もあります）。</p>
          <p className="text-sm mt-4" style={muted}>
            充電差込口やバッテリーの交換で直る場合は、修理してから売るほうが計算上は高くなります。CPU基板の交換になる場合は、3機種とも修理代が価格の差を上回りました。実際の査定は傷や付属品でも変わるため、目安としてご覧ください。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />充電できないSwitchをそのまま売る場合</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>買取先</th><th>有機ELモデル</th><th>Switch（通常モデル）</th><th>Switch Lite</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ゲオ宅配（ジャンク品）"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"6,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"駿河屋（動作不良品の保証額）"}</td><td className="text-sm">{"リストに記載なし"}</td><td className="text-sm">{"3,000円"}</td><td className="text-sm">{"3,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://buy.geo-online.co.jp/buyhard/', 'ゲオ宅配買取「動かないゲーム機本体」')}（公式表記は2026年11月30日時点の価格）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「壊れたゲーム機本体買取強化中」')}（更新日の記載なし）。いずれも2026年12月17日閲覧。駿河屋の「電源落ち、通電不可、液晶難あり」の保証額です。2社は時点と基準が異なるため、同じ条件の比較ではありません。</p>
          <p className="text-sm mt-4" style={muted}>
            バッテリーが残っているうちに、セーブデータの移行と本体の初期化を済ませておくことが重要です。残量がなくなると、どちらもできなくなります。手順は<Link href="/knowledge/switch-data-transfer/" style={linkStyle}>Switchのデータ移行</Link>をご覧ください。
          </p>
          <p className="text-sm mt-4" style={muted}>
            初期化できない本体を手放す場合、任天堂は、ニンテンドーアカウントのウェブサイトで「バーチャルゲームカードを利用できる本体」や「特定ソフトの利用券を共有できる本体」の設定を解除し、念のためパスワードも変更するよう案内しています。microSDカードは抜いておいてください（{ext('https://support.nintendo.com/jp/switch/disposal/index.html', '任天堂「Nintendo Switchの譲渡/廃棄について」')}）。
          </p>
          <p className="text-sm mt-4" style={muted}>
            ゲオ宅配は、電源が入らないものをジャンク品として買い取る一方で、個人情報の消去（本体初期化）が内部エラー等で行えないものは買取不可としています（{ext('https://buy.geo-online.co.jp/guide/assessment_standard_hard', 'ゲオ宅配買取「ゲーム機本体 査定基準」')}）。電源が入らず初期化できない本体の扱いは、申し込みの前に問い合わせることをおすすめします。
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
          <h3 className="font-bold mb-4" style={strong}>関連記事</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/knowledge/switch-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchの電源が入らないとき</p>
              <p className="text-xs" style={muted}>充電の表示の有無で分かれる手順</p>
            </Link>
            <Link href="/knowledge/switch-lifespan/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchの寿命</p>
              <p className="text-xs" style={muted}>バッテリーの目安と交換料金</p>
            </Link>
            <Link href="/knowledge/broken/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>壊れたゲーム機の買取</p>
              <p className="text-xs" style={muted}>4社の扱いとジャンク品の価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
