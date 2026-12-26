import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "Switchのバッテリーが膨張したときの対処｜交換7,150円・使用中止と売却の注意【2026年12月】";
const DESCRIPTION = "Switchのバッテリーが膨張したときの対処を、任天堂公式の注意書きと修理の参考価格で整理しました。バッテリー交換は7,150円、Switch 2は11,000円です。膨らんだ本体を売るときの各社の扱いも2026年12月18日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["switch バッテリー 膨張", "スイッチ バッテリー 膨張", "switch バッテリー 交換", "switch バッテリー 膨らむ", "ジョイコン バッテリー 膨張"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch-battery-swelling/' },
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
  { q: "Switchのバッテリーが膨らんだまま使っても大丈夫ですか？", a: "おすすめできません。任天堂は、部品が壊れたり損傷したりしている場合は使用せず、カスタマーサービスに連絡するよう案内しています。" },
  { q: "Switchのバッテリー交換はいくらですか？", a: "任天堂の参考価格では、バッテリー交換を含む区分はSwitchの有機ELモデル・通常モデル・Liteが7,150円、Switch 2が11,000円です（2026年12月18日確認・税込）。" },
  { q: "自分でバッテリーを交換してもよいですか？", a: "任天堂の注意書きでは、バッテリーを分解したり修理しようとしたりしないよう記載されています。また、ゲオ宅配の査定基準では、自分で修理した跡のあるものは買取の対象外とされています。" },
  { q: "膨張したSwitchは買い取ってもらえますか？", a: "ゲオ宅配は壊れたゲーム機もジャンク品として受け付けていますが、バッテリーの膨張についての記載は見当たりませんでした。送る前に申し込み先へ状態を伝えて確認してください。" },
  { q: "Joy-Conのバッテリーも交換できますか？", a: "任天堂の修理の参考価格では、Joy-Conの症状の例に「バッテリー交換」があり、1本2,860円です。Joy-Con 2は1本3,960円です。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Switchのバッテリーが膨張したときの対処と交換料金", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "バッテリーが膨張したとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Switchのバッテリーが膨張したときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>最初にすること、交換の参考価格、売る・手放すときの注意【2026年12月18日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Switchのバッテリーが膨らんだときは、使用と充電をやめ、押したり分解したりせずに修理を申し込みます。任天堂の修理の参考価格では、バッテリー交換を含む区分はSwitch（有機ELモデル・通常モデル・Lite）が7,150円、Switch 2が11,000円です。売る場合は、膨張した本体を扱えるかを申し込み先に確認してから送ります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月18日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>使用と充電をやめ、修理か、状態を伝えたうえでの売却を選びます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初にすること：</span>使用と充電をやめ、押さない・分解しないことが大切です。</li>
            <li>・<span className="font-bold" style={strong}>交換料金：</span>Switch 3機種は7,150円、Switch 2は11,000円、Joy-Conは1本2,860円です。</li>
            <li>・<span className="font-bold" style={strong}>修理と売却：</span>計算上は、交換してから動作品として売るほうが高くなります。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>膨張を扱えると明記している業者は見当たらないため、送る前に確認します。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>修理料金は参考価格で、交換箇所によって変わります。買取価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="first">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />バッテリーが膨らんだときに最初にすること</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 使用と充電をやめる：</span>任天堂は、部品が壊れたり損傷したりしている場合は本体や周辺機器を使わず、カスタマーサービスに連絡するよう案内しています。</li>
            <li><span className="font-bold" style={strong}>2. 押さない・分解しない：</span>バッテリーを分解したり、修理しようとしたり、変形させたりしないよう注意書きがあります。膨らんだ部分を押し戻すことも避けてください。</li>
            <li><span className="font-bold" style={strong}>3. 熱や水から離して保管する：</span>高温や液体にさらさないことも、注意書きに含まれています。修理に出すまでは、燃えやすいものの近くに置かないようにします。</li>
            <li><span className="font-bold" style={strong}>4. 修理を申し込む：</span>本体が物理的に損傷した場合は、修理に出す必要があると案内されています。料金は次の節のとおりです。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/68548/', '任天堂（米国）「Health and Safety Precautions（Nintendo Switch 2）」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22510/', '任天堂（米国）サポート「Nintendo Switch system is damaged」')}（2026年12月18日確認）。英語の案内を当サイトで要約し、手順の順に並べています。任天堂の日本語のサポートページでは、バッテリーの膨張だけを扱った案内は当サイトの確認範囲では見つかりませんでした。</p>
        </section>
        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />バッテリー交換の修理の参考価格（2026年12月18日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>製品</th><th>修理・交換箇所（公式の区分）</th><th>参考価格（税込）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Switch（有機ELモデル）"}</td><td className="text-sm">{"CPU基板、有機ELディスプレイ以外の部品"}</td><td className="text-sm">{"7,150円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch（通常モデル）"}</td><td className="text-sm">{"CPU基板、液晶ユニット、スタンド以外の部品"}</td><td className="text-sm">{"7,150円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Lite"}</td><td className="text-sm">{"CPU基板、液晶ユニット以外の部品"}</td><td className="text-sm">{"7,150円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch 2"}</td><td className="text-sm">{"CPU基板、液晶ユニット以外の部品"}</td><td className="text-sm">{"11,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Joy-Con（1本）"}</td><td className="text-sm">{"Joy-Conの部品"}</td><td className="text-sm">{"2,860円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Joy-Con 2（1本）"}</td><td className="text-sm">{"Joy-Con 2"}</td><td className="text-sm">{"3,960円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Proコントローラー"}</td><td className="text-sm">{"Proコントローラーの部品"}</td><td className="text-sm">{"4,290円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch 2 Proコントローラー"}</td><td className="text-sm">{"Switch 2 Proコントローラー"}</td><td className="text-sm">{"6,490円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://support.nintendo.com/jp/repair/price/switch2/index.html', '任天堂「修理の参考価格 Nintendo Switch 2」')}（2026年12月18日確認）。いずれも症状の例に「バッテリー交換」が記載されている区分です。膨張によって画面など他の部品も傷んでいる場合は、別の区分の料金になることがあります。</p>
          <p className="text-sm mt-4" style={muted}>
            任天堂の修理受付ページには、2026年12月18日20時台の確認時点で「現在、オンライン修理受付はメンテナンス中」と表示されていました。申し込みの前に受付の状況をご確認ください。
          </p>
          <p className="text-sm mt-4" style={muted}>
            任天堂は、2026年12月16日以降にサービスセンターへ到着した修理品を、2027年1月5日以降に順次返却すると案内しています。年末年始に使う予定がある場合は、返却の時期も含めて判断してください。
          </p>
        </section>
        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理してから売る場合と、そのまま売る場合の比較</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>修理・交換箇所</th><th>修理の参考価格</th><th>動作品の買取価格</th><th>ジャンク品の買取価格</th><th>修理してから売る場合の差引</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"有機ELモデル"}</td><td className="text-sm">{"その他の部品"}</td><td className="text-sm">{"7,150円"}</td><td className="text-sm">{"25,000円"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"＋9,850円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch（通常モデル）"}</td><td className="text-sm">{"その他の部品"}</td><td className="text-sm">{"7,150円"}</td><td className="text-sm">{"17,000円"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"＋4,850円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Lite"}</td><td className="text-sm">{"その他の部品"}</td><td className="text-sm">{"7,150円"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"＋1,850円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=Nintendo%20Switch%20%E6%9C%AC%E4%BD%93', 'ゲオ宅配買取の買取価格検索')}（動作品・2026年12月18日確認）、{ext('https://buy.geo-online.co.jp/buyhard/', 'ゲオ宅配買取「動かないゲーム機本体」')}（ジャンク品・公式表記は2026年11月30日時点の価格・2026年12月18日閲覧）。差引は「動作品の買取価格−ジャンク品の買取価格−修理の参考価格」で当サイトが計算しました。サービスセンターへの送料と、オンライン受付の5％割引は含めていません。通常モデルは、ゲオの検索で17,000円と表示された商品の価格を使っています（15,000円の商品もあります）。</p>
          <p className="text-sm mt-4" style={muted}>
            計算上は、バッテリー交換の7,150円を払っても、動作品として売るほうが3機種とも高くなります。ただし、膨張で外装や画面が傷んでいる場合は動作品の価格にならないことがあり、送料も含めていません。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />膨らんだまま売る・手放す場合の注意</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ゲオ宅配：</span>「壊れて動かない」「画面割れがある」ゲーム機もジャンク品として買取の対象です。ただし、原型が残っていないほど壊れたものは対象外です。バッテリーの膨張についての記載は、査定基準のページには見当たりませんでした。</li>
            <li>・<span className="font-bold" style={strong}>ハードオフ宅配：</span>スマートフォン・タブレットの区分では「電池パックの寿命・膨らんでいるもの」を取り扱えないと明記しています。ゲーム機の区分には同じ記載はありません。沖縄県から航空便で送る場合は、リチウムイオン電池を含む品物を扱えないとしています。</li>
            <li>・<span className="font-bold" style={strong}>駿河屋：</span>壊れたゲーム機の買取リストでは、PSP本体について「バッテリーは査定対象外」と記載しています。Switchについての記載はありません。</li>
            <li>・<span className="font-bold" style={strong}>送る前に問い合わせる：</span>どの業者も膨張したバッテリーを扱えると明記していないため、宅配で送る前に、申し込み先へ状態を伝えて確認することをおすすめします。</li>
            <li>・<span className="font-bold" style={strong}>処分する場合：</span>売れない場合の捨て方は<Link href="/knowledge/disposal/" style={linkStyle}>ゲーム機の処分方法</Link>にまとめています。任天堂も、譲渡・廃棄の前にデータの消去を案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://buy.geo-online.co.jp/guide/assessment_standard_hard', 'ゲオ宅配買取「ゲーム機本体 査定基準」')}、{ext('https://takuhai-kaitori.hardoff.co.jp/not-covered/', 'ハードオフ宅配買取「買取できない品物」')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「壊れたゲーム機本体買取強化中」')}、{ext('https://support.nintendo.com/jp/switch/disposal/index.html', '任天堂「Nintendo Switchの譲渡/廃棄について」')}（2026年12月18日確認）。4つ目の項目は当サイトの整理です。</p>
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
            <Link href="/knowledge/broken/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>壊れたゲーム機の買取</p>
              <p className="text-xs" style={muted}>各社の扱いとジャンク品の価格</p>
            </Link>
            <Link href="/knowledge/switch-lifespan/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchの寿命</p>
              <p className="text-xs" style={muted}>買い替えを考える時期の目安</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
