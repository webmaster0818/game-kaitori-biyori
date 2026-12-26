import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "Switchがフリーズするときの対処｜強制終了の手順と修理24,200円・売却の比較【2026年12月】";
const DESCRIPTION = "Switchがフリーズしたときの強制終了の手順と、ソフト・microSDカード・本体のどれが原因かを見分ける方法を任天堂公式の案内で整理しました。修理の参考価格と売却の比較も2026年12月18日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["switch フリーズ", "スイッチ フリーズ", "switch フリーズ 強制終了", "switch 画面 固まる", "switch フリーズ 修理"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch-freeze/' },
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
  { q: "Switchがフリーズして電源が切れないときはどうすればよいですか？", a: "電源ボタンを20秒押し続けて離すと、強制終了できます。その後、もう一度電源ボタンを押して起動してください。" },
  { q: "強制終了するとセーブデータは消えますか？", a: "本体に保存済みのセーブデータは、強制終了だけで消去されるものではありません。ただし、最後に保存した後の進行は失われます。また、保存中の強制終了は避けてください。" },
  { q: "特定のソフトだけで止まる場合も修理が必要ですか？", a: "すぐに修理を考える必要はありません。ソフトの更新、データの破損の確認、削除と再ダウンロードを先に試してください。microSDカードを抜いた状態でも確認します。" },
  { q: "フリーズの修理料金はいくらですか？", a: "任天堂の参考価格では「画面が止まる」がCPU基板の交換に分類され、通常モデルとSwitch Liteは24,200円、有機ELモデルは26,400円、Switch 2は37,400円です（2026年12月18日確認・税込）。" },
  { q: "フリーズするSwitchは売れますか？", a: "ゲオ宅配では、動作に問題がある本体もジャンク品として買取の対象になる場合があります。ただし、初期化できない本体は買取不可とされているため、操作できるうちに初期化してください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Switchがフリーズするときの対処と修理料金", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "Switchがフリーズするとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Switchがフリーズするときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>強制終了の手順、止まり方による見分け方、修理と売却の比較【2026年12月18日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Switchがフリーズしたときは、電源ボタンを20秒押し続けて強制終了し、もう一度押して電源を入れます。繰り返す場合は、本体とソフトの更新、データの破損の確認、microSDカードを抜いた状態での確認に進みます。本体の不具合による「画面が止まる」症状は、修理の参考価格が24,200円（有機ELモデルは26,400円）です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月18日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>強制終了のあと、ソフト・microSDカード・本体の順に原因を絞ります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初の手順：</span>電源ボタンを20秒押し続けて離し、電源を入れ直します。</li>
            <li>・<span className="font-bold" style={strong}>見分け方：</span>特定のソフトだけで止まる場合は、ソフトかmicroSDカードの可能性があります。</li>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>CPU基板の交換で24,200〜26,400円、Switch 2は37,400円です。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>CPU基板の修理代は、修理による買取価格の上昇を3機種とも上回ります。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>修理料金は参考価格で、交換箇所によって変わります。買取価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />フリーズしたときに最初に行う手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 強制終了する：</span>電源ボタンを20秒押し続けて離し、もう一度押して電源を入れます。</li>
            <li><span className="font-bold" style={strong}>2. 操作できる場合は再起動する：</span>電源ボタンを3秒以上押し、「電源オプション」から「再起動」を選びます。</li>
            <li><span className="font-bold" style={strong}>3. 本体を更新する：</span>「設定」→「本体」→「本体の更新」を選びます。</li>
            <li><span className="font-bold" style={strong}>4. 止まったソフトを更新する：</span>HOMEメニューでソフトを選び、＋ボタンまたは−ボタンから「ソフトの更新」→「インターネットで更新」に進みます。</li>
            <li><span className="font-bold" style={strong}>5. データの破損を確認する：</span>「設定」→「データ管理」→「ソフトの管理」で該当のソフトを選び、破損データのチェックを行います。</li>
            <li><span className="font-bold" style={strong}>6. ソフトを削除して入れ直す：</span>ソフトを削除しても、セーブデータは本体に残ります。再ダウンロードには、購入時のニンテンドーアカウントが必要です。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/27045/', '任天堂（米国）サポート「General Problems with Downloaded Software (Freezing, Not Responding, etc.)」')}（2026年12月18日確認）。セーブデータの保存先は{ext('https://support.nintendo.com/jp/switch/data_management/microsdcard/index.html', '任天堂「microSDカードについて」')}の記載によります。英語の案内を当サイトで要約しています。任天堂の日本語のよくあるご質問は、当サイトの環境では表示できなかったため引用していません。設定項目の日本語名は、実際の画面の表記と異なる場合があります。</p>
          <p className="text-sm mt-4" style={muted}>
            強制終了のために押す時間は、任天堂（米国）の案内でも記事によって異なります。フリーズの記事では20秒、エラーコードの記事では12秒とされているため、12秒で切れない場合は20秒まで押し続けてください。Switch 2の案内は12秒です。
          </p>
        </section>
        <section className="mb-12" id="branch">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />止まり方で見分ける原因</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>止まり方</th><th>考えられる原因</th><th>次に行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"特定のソフトだけで止まる"}</td><td className="text-sm">{"ソフトのデータの破損、更新の不足"}</td><td className="text-sm">{"ソフトの更新、破損の確認、入れ直しを行います"}</td></tr>
                <tr><td className="font-bold text-sm">{"「エラーが発生したため、ソフトを終了しました」という内容の表示が出る"}</td><td className="text-sm">{"同上"}</td><td className="text-sm">{"microSDカードを抜き、本体の保存メモリーに入れ直して試します"}</td></tr>
                <tr><td className="font-bold text-sm">{"microSDカードに入れたソフトで止まる"}</td><td className="text-sm">{"カードの不具合"}</td><td className="text-sm">{"カードを抜いて試し、必要ならフォーマットします"}</td></tr>
                <tr><td className="font-bold text-sm">{"画面がオレンジや青など一色になり、操作できない"}</td><td className="text-sm">{"本体の不具合"}</td><td className="text-sm">{"20秒の強制終了と更新を試します。続く場合は修理の対象です"}</td></tr>
                <tr><td className="font-bold text-sm">{"無線の検索中に止まる"}</td><td className="text-sm">{"一時的な動作の停止"}</td><td className="text-sm">{"強制終了して電源を入れ直します"}</td></tr>
                <tr><td className="font-bold text-sm">{"どのソフトでも、HOMEメニューでも止まる"}</td><td className="text-sm">{"本体の不具合"}</td><td className="text-sm">{"修理の見積もりを取ります"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22379/', '任天堂（米国）サポート「Error Message: The Software Was Closed Because An Error Occurred」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22628/', '任天堂（米国）サポート「Solid Color on Nintendo Switch Screen」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/27045/', '任天堂（米国）サポート「General Problems with Downloaded Software (Freezing, Not Responding, etc.)」')}（2026年12月18日確認）をもとに、当サイトで整理しました。1行目と最後の行の原因は、切り分けの目安です。</p>
          <p className="text-sm mt-4" style={muted}>
            番号が表示された場合は、<Link href="/knowledge/switch-error-code/" style={linkStyle}>Switchのエラーコード一覧</Link>で意味を確認できます。画面が暗いまま復帰しない場合は、<Link href="/knowledge/switch-wont-start/" style={linkStyle}>Switchの電源が入らないとき</Link>の手順をご覧ください。
          </p>
        </section>
        <section className="mb-12" id="reset">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />初期化を試す前に知っておくこと</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>セーブデータを残す初期化：</span>ユーザー、セーブデータ、画面写真を残したまま本体を初期化する方法があります。microSDカードに保存したソフトは使えなくなり、再ダウンロードが必要です。</li>
            <li>・<span className="font-bold" style={strong}>操作の方法：</span>電源を切った状態で音量の＋と−のボタンを押しながら電源ボタンを押し、メンテナンスモードから選びます。</li>
            <li>・<span className="font-bold" style={strong}>先に移しておく：</span>動くうちに、セーブデータの引っ越しを済ませておくと、本体が完全に止まったときの影響を減らせます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/26930/', '任天堂（米国）サポート「Error Code: 2005-0005」')}（2026年12月18日確認）に記載の初期化の手順です。</p>
          <p className="text-sm mt-4" style={muted}>
            引っ越しの手順は<Link href="/knowledge/switch-data-transfer/" style={linkStyle}>Switchのデータ移行</Link>にまとめています。
          </p>
        </section>
        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />「画面が止まる」場合の修理の参考価格（2026年12月18日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>交換箇所</th><th>参考価格（税込）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Switch（有機ELモデル）"}</td><td className="text-sm">{"CPU基板"}</td><td className="text-sm">{"26,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch（通常モデル）"}</td><td className="text-sm">{"CPU基板"}</td><td className="text-sm">{"24,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Lite"}</td><td className="text-sm">{"CPU基板"}</td><td className="text-sm">{"24,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch 2"}</td><td className="text-sm">{"CPU基板"}</td><td className="text-sm">{"37,400円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://support.nintendo.com/jp/repair/price/switch2/index.html', '任天堂「修理の参考価格 Nintendo Switch 2」')}（2026年12月18日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            「画面が止まる」という症状は、4機種とも最も高いCPU基板の交換の欄に記載されています。ソフトやmicroSDカードが原因であれば修理は不要なため、申し込む前の切り分けが重要です。
          </p>
          <p className="text-sm mt-4" style={muted}>
            オンライン修理受付は修理代金が5％割引になります（{ext('https://support.nintendo.com/jp/repair/online.html', '任天堂「オンライン修理受付」')}）。有償修理の場合に、金額にかかわらず連絡を受ける設定もできます（{ext('https://support.nintendo.com/jp/repair/offline/index.html', '任天堂「オンライン修理受付を利用しない場合」')}）。任天堂は、2026年12月16日以降にサービスセンターへ到着した修理品を、2027年1月5日以降に順次返却すると案内しています。年末年始に使う予定がある場合は、返却の時期も含めて判断してください。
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
                <tr><td className="font-bold text-sm">{"Switch（通常モデル）"}</td><td className="text-sm">{"CPU基板"}</td><td className="text-sm">{"24,200円"}</td><td className="text-sm">{"17,000円"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"−12,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Lite"}</td><td className="text-sm">{"CPU基板"}</td><td className="text-sm">{"24,200円"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"−15,200円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=Nintendo%20Switch%20%E6%9C%AC%E4%BD%93', 'ゲオ宅配買取の買取価格検索')}（動作品・2026年12月18日確認）、{ext('https://buy.geo-online.co.jp/buyhard/', 'ゲオ宅配買取「動かないゲーム機本体」')}（ジャンク品・公式表記は2026年11月30日時点の価格・2026年12月18日閲覧）。差引は「動作品の買取価格−ジャンク品の買取価格−修理の参考価格」で当サイトが計算しました。サービスセンターへの送料と、オンライン受付の5％割引は含めていません。通常モデルは、ゲオの検索で17,000円と表示された商品の価格を使っています（15,000円の商品もあります）。</p>
          <p className="text-sm mt-4" style={muted}>
            CPU基板の交換になる場合は、3機種とも修理代が価格の差を上回りました。売却が目的であれば、修理せずに売る方法と比べることをおすすめします。使い続ける場合は、同じ機種の中古品や買い替えの費用とも比較してください。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />フリーズするSwitchを売る場合</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>初期化を済ませる：</span>ゲオ宅配は、個人情報の消去（本体の初期化）が内部エラーなどで行えないものを買取不可としています。操作できるうちに初期化します。</li>
            <li>・<span className="font-bold" style={strong}>症状を伝える：</span>たまに止まる程度でも、動作に問題がある本体です。申し込みのときに症状を書き添えると、査定後の行き違いを減らせます。</li>
            <li>・<span className="font-bold" style={strong}>分解しない：</span>ゲオ宅配は、自分で修理した跡のあるものを買取の対象外としています。</li>
            <li>・<span className="font-bold" style={strong}>microSDカードを抜く：</span>カードに不具合がある場合も含め、売る前に必ず抜きます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://buy.geo-online.co.jp/guide/assessment_standard_hard', 'ゲオ宅配買取「ゲーム機本体 査定基準」')}、{ext('https://support.nintendo.com/jp/switch/disposal/index.html', '任天堂「Nintendo Switchの譲渡/廃棄について」')}（2026年12月18日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            各社の壊れたゲーム機の扱いは<Link href="/knowledge/broken/" style={linkStyle}>壊れたゲーム機の買取</Link>にまとめています。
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
            <Link href="/knowledge/switch-error-code/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchのエラーコード一覧</p>
              <p className="text-xs" style={muted}>番号別の意味と対処</p>
            </Link>
            <Link href="/knowledge/switch-lifespan/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchの寿命</p>
              <p className="text-xs" style={muted}>買い替えを考える時期の目安</p>
            </Link>
            <Link href="/knowledge/broken/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>壊れたゲーム機の買取</p>
              <p className="text-xs" style={muted}>各社の扱いとジャンク品の価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
