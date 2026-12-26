import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "Switchの電源が入らないときの対処｜充電表示の有無で分かれる手順と修理料金2通り【2026年12月】";
const DESCRIPTION = "Switchの電源が入らない、画面が真っ暗なときの手順を任天堂公式の案内で整理しました。修理の参考価格は11,000円と24,200円の2通りです。初期化できない本体を売る際の注意も2026年12月17日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["switch 電源入らない", "スイッチ 電源がつかない", "switch 画面 真っ暗", "switch 起動しない", "switch lite 電源入らない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch-wont-start/' },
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
  { q: "Switchの電源が入らないときの強制終了の方法は？", a: "電源ボタンを20秒押し続けてから離します。任天堂（米国）のサポートでは、その前にACアダプターを両側から抜いて30秒待つよう案内しています。" },
  { q: "画面が真っ暗なのは故障ですか？", a: "残量がほとんどないと、充電を始めても画面が消えたままになり、左上に充電の表示が一瞬だけ出ることがあります。15〜30分以上充電してから確かめてください。ドックに差している間も、本体の画面は消えます。" },
  { q: "電源が入らないSwitchの修理料金はいくらですか？", a: "任天堂の参考価格では、画面とCPU基板の一部部品の交換が11,000円（有機ELモデルは13,200円）、CPU基板の交換が24,200円（同26,400円）です（2026年12月17日確認・税込）。" },
  { q: "電源が入らないSwitchは売れますか？", a: "ゲオ宅配と駿河屋は、電源が入らない本体の買取価格を掲載しています。ただし、ゲオ宅配は初期化できないものを買取不可とも記載しているため、申し込みの前に確認してください。" },
  { q: "初期化できないまま手放しても大丈夫ですか？", a: "任天堂は、ニンテンドーアカウントのウェブサイトで本体の設定を解除し、念のためパスワードも変更するよう案内しています。microSDカードは抜いておいてください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Switchの電源が入らないときの対処と修理料金", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "Switchの電源が入らないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Switchの電源が入らないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>最初に行う手順、充電の表示による分かれ方、修理と売却の比較【2026年12月17日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Switchの電源が入らないときは、ドックから外してACアダプターを30秒抜き、電源ボタンを20秒押して強制終了してから、つなぎ直して電源ボタンを1回押します。それでも起動しない場合は、画面の左上に充電の表示が出るかどうかで対応が分かれます。修理の参考価格は、画面側で11,000円（有機ELモデル13,200円）、CPU基板で24,200円（同26,400円）です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月17日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>電源ボタンを20秒押して強制終了し、充電の表示が出るかを確認します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初の手順：</span>アダプターを両側から30秒抜き、電源ボタンを20秒押してから、つなぎ直します。</li>
            <li>・<span className="font-bold" style={strong}>充電の表示が出る場合：</span>残量がほとんどない状態のため、15〜30分以上充電します。</li>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>「電源が入らない」は2つの交換箇所に記載があり、料金の差は13,200円です。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>初期化できない本体は買取不可とする記載があるため、事前の確認が必要です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>修理料金は参考価格で、交換箇所によって変わります。買取価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />電源が入らないときに最初に行うこと</h2>
          <p className="text-sm mt-4" style={muted}>
            画面が暗いまま、スリープから復帰しないという場合も、同じ手順で確認します。本体はドックから取り外してください。
          </p>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ACアダプターを抜く：</span>コンセントと本体の両方から抜き、30秒待ちます。</li>
            <li><span className="font-bold" style={strong}>2. 強制終了する：</span>電源ボタンを20秒押し続けて離します。</li>
            <li><span className="font-bold" style={strong}>3. つなぎ直す：</span>ACアダプターをコンセント、本体の順につなぎます。</li>
            <li><span className="font-bold" style={strong}>4. 電源ボタンを1回押す：</span>画面がつくかを確認します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22502/', '任天堂（米国）サポート「Nintendo Switch System Has No Power, a Blank Screen, or Won’t Wake Up From Sleep Mode」')}（2026年12月17日確認）。英語の案内を当サイトで要約しています。任天堂の日本語のよくあるご質問は、当サイトの環境では表示できなかったため引用していません。</p>
          <p className="text-sm mt-4" style={muted}>
            ドックに差している間は、本体の画面は自動的に消えます。故障と間違えやすいため、必ずドックから外した状態で確かめてください。
          </p>
        </section>
        <section className="mb-12" id="branch">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />画面の左上に充電の表示が出るかどうかで分かれる対応</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>画面の様子</th><th>確認すること</th><th>次の対応</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"一瞬でも充電の表示が出る"}</td><td className="text-sm">{"残量がほとんどない状態です。15〜30分以上充電します"}</td><td className="text-sm">{"電源が入ったら本体を更新します。入らない場合は修理の対象です"}</td></tr>
                <tr><td className="font-bold text-sm">{"何も表示されない"}</td><td className="text-sm">{"ACアダプターで別の製品が充電できるかを試します"}</td><td className="text-sm">{"充電できれば本体の不具合の可能性があり、修理の対象です"}</td></tr>
                <tr><td className="font-bold text-sm">{"何も表示されない（別の製品も充電できない）"}</td><td className="text-sm">{"アダプターの型番（HAC-002）と破損の有無を確かめます"}</td><td className="text-sm">{"別のアダプターで試し、それでも表示が出なければ修理の対象です"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体底面のUSB Type-C端子が破損している"}</td><td className="text-sm">{"金属の曲がりなどを目で見て確かめます"}</td><td className="text-sm">{"本体の修理が必要です"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：同上（2026年12月17日確認）。Switch本体には電源ランプがないため、画面の表示で判断します。</p>
          <p className="text-sm mt-4" style={muted}>
            コンセントにつないでも残量が増えない場合は、<Link href="/knowledge/switch-not-charging/" style={linkStyle}>Switchが充電できないときの対処</Link>で、差込口やバッテリーの確認方法をご覧ください。Switch 2の場合は手順と料金が異なるため、<Link href="/knowledge/switch2-wont-start/" style={linkStyle}>Switch 2が起動しないとき</Link>をご覧ください。
          </p>
        </section>
        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />「電源が入らない」の修理料金は2通り（2026年12月17日確認）</h2>
          <p className="text-sm mt-4" style={muted}>
            任天堂の参考価格では、「電源が入らない」という症状が2つの交換箇所に記載されています。画面側の故障で起動していないように見える場合と、CPU基板が故障している場合で、料金は2倍以上違います。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>交換箇所</th><th>有機ELモデル</th><th>Switch（通常モデル）</th><th>Switch Lite</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"画面とCPU基板の一部部品"}</td><td className="text-sm">{"13,200円"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"11,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CPU基板"}</td><td className="text-sm">{"26,400円"}</td><td className="text-sm">{"24,200円"}</td><td className="text-sm">{"24,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"料金の差"}</td><td className="text-sm">{"13,200円"}</td><td className="text-sm">{"13,200円"}</td><td className="text-sm">{"13,200円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}（2026年12月17日確認・税込）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>画面側の可能性がある例：</span>音は出るのに映らない、ドックに差すとテレビには映るといった場合は、申し込みの際にその症状を書き添えると状態が伝わりやすくなります（当サイトの整理で、交換箇所は点検後に決まります）。</li>
            <li>・<span className="font-bold" style={strong}>見積もりの連絡：</span>オンライン修理受付では、有償修理の場合に金額にかかわらず連絡を受ける設定ができます（{ext('https://support.nintendo.com/jp/repair/offline/index.html', '任天堂「オンライン修理受付を利用しない場合」')}）。</li>
            <li>・<span className="font-bold" style={strong}>割引と期間：</span>オンラインの申し込みで5％割引になります（{ext('https://support.nintendo.com/jp/repair/online.html', '任天堂「オンライン修理受付」')}）。任天堂は、2026年12月16日以降にサービスセンターへ到着した修理品を、2027年1月5日以降に順次返却すると案内しています。年末年始に使う予定がある場合は、返却の時期も含めて判断してください。</li>
            <li>・<span className="font-bold" style={strong}>被災した場合：</span>令和8年熊本地震で災害救助法が適用された地域にお住まいの方の修理依頼は、原則として保証の有無を問わず無償で対応すると、任天堂が案内しています。</li>
          </ul>
        </section>
        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理してから売る場合と、そのまま売る場合の差</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>修理・交換箇所</th><th>修理の参考価格</th><th>動作品の買取価格</th><th>ジャンク品の買取価格</th><th>修理してから売る場合の差引</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"有機ELモデル"}</td><td className="text-sm">{"画面・CPU基板の一部部品"}</td><td className="text-sm">{"13,200円"}</td><td className="text-sm">{"25,000円"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"＋3,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"有機ELモデル"}</td><td className="text-sm">{"CPU基板"}</td><td className="text-sm">{"26,400円"}</td><td className="text-sm">{"25,000円"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"−9,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch（通常モデル）"}</td><td className="text-sm">{"画面・CPU基板の一部部品"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"17,000円"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"＋1,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch（通常モデル）"}</td><td className="text-sm">{"CPU基板"}</td><td className="text-sm">{"24,200円"}</td><td className="text-sm">{"17,000円"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"−12,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Lite"}</td><td className="text-sm">{"画面・CPU基板の一部部品"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"−2,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Lite"}</td><td className="text-sm">{"CPU基板"}</td><td className="text-sm">{"24,200円"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"−15,200円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=Nintendo%20Switch%20%E6%9C%AC%E4%BD%93', 'ゲオ宅配買取の買取価格検索')}（動作品・2026年12月17日確認）、{ext('https://buy.geo-online.co.jp/buyhard/', 'ゲオ宅配買取「動かないゲーム機本体」')}（ジャンク品・公式表記は2026年11月30日時点の価格・2026年12月17日閲覧）。差引は「動作品の買取価格−ジャンク品の買取価格−修理の参考価格」で当サイトが計算しました。サービスセンターへの送料と、オンライン受付の5％割引は含めていません。通常モデルは、ゲオの検索で17,000円と表示された商品の価格を使っています（15,000円の商品もあります）。</p>
          <p className="text-sm mt-4" style={muted}>
            画面側の修理で直る場合、有機ELモデルと通常モデルは修理してから売るほうが計算上は高くなりますが、通常モデルの差は1,000円で、送料を引くとほぼ同じです。Switch Liteは、画面側の修理でも2,000円下回りました。CPU基板の交換になる場合は、3機種とも修理代のほうが大きくなりました。売却が目的であれば、見積もりがCPU基板になった時点で、そのまま売る方法と比べることをおすすめします。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />電源が入らないSwitchをそのまま売る場合</h2>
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
            初期化できない本体を手放す場合、任天堂は、ニンテンドーアカウントのウェブサイトで「バーチャルゲームカードを利用できる本体」や「特定ソフトの利用券を共有できる本体」の設定を解除し、念のためパスワードも変更するよう案内しています。microSDカードは抜いておいてください（{ext('https://support.nintendo.com/jp/switch/disposal/index.html', '任天堂「Nintendo Switchの譲渡/廃棄について」')}）。
          </p>
          <p className="text-sm mt-4" style={muted}>
            ゲオ宅配は、電源が入らないものをジャンク品として買い取る一方で、個人情報の消去（本体初期化）が内部エラー等で行えないものは買取不可としています（{ext('https://buy.geo-online.co.jp/guide/assessment_standard_hard', 'ゲオ宅配買取「ゲーム機本体 査定基準」')}）。電源が入らず初期化できない本体の扱いは、申し込みの前に問い合わせることをおすすめします。
          </p>
          <p className="text-sm mt-4" style={muted}>
            駿河屋に送る場合は、「不良品」と書いたメモを貼るなど、不良品であることを明記する必要があります。ブックオフを含む4社の扱いは<Link href="/knowledge/broken/" style={linkStyle}>壊れたゲーム機の買取</Link>にまとめています。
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
            <Link href="/knowledge/switch-not-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchが充電できないとき</p>
              <p className="text-xs" style={muted}>アダプターと本体の見分け方</p>
            </Link>
            <Link href="/knowledge/broken/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>壊れたゲーム機の買取</p>
              <p className="text-xs" style={muted}>4社の扱いとジャンク品の価格</p>
            </Link>
            <Link href="/knowledge/data-delete/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>売る前のデータ消去</p>
              <p className="text-xs" style={muted}>機種別の初期化の手順</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
