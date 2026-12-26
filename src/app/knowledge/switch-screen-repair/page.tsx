import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "Switchの画面割れの修理料金｜有機EL13,200円・Lite11,000円と売却の比較【2026年12月】";
const DESCRIPTION = "Switchの画面割れの修理料金を、任天堂の参考価格で機種別に整理しました。有機ELモデル13,200円、通常モデルとLite11,000円、Switch 2は16,500円です。修理前の確認と、割れたまま売る場合との比較を2026年12月18日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["switch 画面割れ 修理", "スイッチ 画面割れ 修理 値段", "switch lite 画面割れ 修理", "switch 有機el 画面割れ 修理", "switch2 画面割れ 修理"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch-screen-repair/' },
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
  { q: "Switchの画面割れの修理はいくらですか？", a: "任天堂の参考価格では、有機ELモデルが13,200円、通常モデルとSwitch Liteが11,000円、Switch 2が16,500円です（2026年12月18日確認・税込）。" },
  { q: "年末年始に修理に出すといつ戻りますか？", a: "任天堂は、2026年12月16日以降にサービスセンターへ到着した修理品を、2027年1月5日以降に順次返却すると案内しています。" },
  { q: "画面が割れたSwitchは売れますか？", a: "ゲオ宅配では、画面割れがあるゲーム機もジャンク品として買取の対象です。ジャンク品の買取価格は、有機ELモデル8,000円、通常モデル5,000円、Lite 6,000円です（公式表記は2026年11月30日時点）。" },
  { q: "自分で画面を交換してもよいですか？", a: "ゲオ宅配の査定基準では、自分で修理した跡のあるものは買取の対象外とされています。売却の予定がある場合は、任天堂の修理をおすすめします。" },
  { q: "タッチだけが反応しない場合も同じ料金ですか？", a: "通常モデルとLiteでは、タッチスクリーンが反応しない症状は7,150円の区分に含まれます。有機ELモデルは13,200円の区分、Switch 2は16,500円の区分に記載されています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Switchの画面割れの修理料金と売却の比較", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "画面割れの修理料金" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Switchの画面割れの修理料金<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>機種別の参考価格、修理前の確認、割れたまま売る場合との比較【2026年12月18日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Switchの画面割れの修理料金は、任天堂の参考価格で有機ELモデルが13,200円、通常モデルとSwitch Liteが11,000円、Switch 2が16,500円です（税込）。オンライン修理受付は5％割引になります。有機ELモデルと通常モデルは修理してから売るほうが計算上は高く、Liteは割れたまま売るほうが高くなります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月18日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>機種別の料金を確認し、修理して使うか、修理して売るかを比べます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>有機ELモデル13,200円、通常モデル・Lite 11,000円、Switch 2 16,500円です。</li>
            <li>・<span className="font-bold" style={strong}>修理の前に：</span>保護フィルムを外し、更新や明るさの調整で改善するかを確かめます。</li>
            <li>・<span className="font-bold" style={strong}>修理と売却：</span>計算上、有機ELモデルと通常モデルは修理してから売るほうが高く、Liteは割れたまま売るほうが高くなります。</li>
            <li>・<span className="font-bold" style={strong}>割れたまま売る：</span>ゲオ宅配は画面割れの本体もジャンク品として受け付けています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>修理料金は参考価格で、交換箇所によって変わります。買取価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />画面割れの修理の参考価格（2026年12月18日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>修理・交換箇所（公式の区分）</th><th>参考価格（税込）</th><th>オンライン受付の5％割引後（計算値）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Switch（有機ELモデル）"}</td><td className="text-sm">{"有機ELディスプレイ、CPU基板の一部部品"}</td><td className="text-sm">{"13,200円"}</td><td className="text-sm">{"12,540円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch（通常モデル）"}</td><td className="text-sm">{"液晶ユニット、CPU基板の一部部品"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"10,450円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Lite"}</td><td className="text-sm">{"液晶ユニット、CPU基板の一部部品"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"10,450円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch 2"}</td><td className="text-sm">{"液晶ユニット"}</td><td className="text-sm">{"16,500円"}</td><td className="text-sm">{"15,675円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://support.nintendo.com/jp/repair/price/switch2/index.html', '任天堂「修理の参考価格 Nintendo Switch 2」')}、{ext('https://support.nintendo.com/jp/repair/online.html', '任天堂「オンライン修理受付」')}（2026年12月18日確認）。いずれも症状の例に「画面の割れ・ヒビ」または「液晶画面の割れ（ヒビ、液漏れなど）」が記載されている区分です。5％割引後の金額は当サイトの計算値です。</p>
          <p className="text-sm mt-4" style={muted}>
            通常モデルのスタンドが壊れた場合は330円です。画面のタッチだけが反応しない場合は、通常モデルとLiteでは7,150円の区分に含まれます。
          </p>
          <p className="text-sm mt-4" style={muted}>
            任天堂の修理受付ページには、2026年12月18日20時台の確認時点で「現在、オンライン修理受付はメンテナンス中」と表示されていました。申し込みの前に受付の状況をご確認ください。
          </p>
          <p className="text-sm mt-4" style={muted}>
            任天堂は、2026年12月16日以降にサービスセンターへ到着した修理品を、2027年1月5日以降に順次返却すると案内しています。年末年始に使う予定がある場合は、返却の時期も含めて判断してください。
          </p>
        </section>
        <section className="mb-12" id="before">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理に出す前に確認すること</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 保護フィルムを外す：</span>電源を切り、画面保護フィルムを外してから表示を確かめます。Switch 2では、修理に出す前にもフィルムを外すよう案内されています。</li>
            <li><span className="font-bold" style={strong}>2. 本体を更新する：</span>色むらや暗さの場合は、更新、画面の明るさ、テーマの変更で改善するかを確かめます。</li>
            <li><span className="font-bold" style={strong}>3. ひびの範囲を確かめる：</span>画面のひびのほかに外装の割れや変形がある場合は、修理の区分が変わることがあります。</li>
            <li><span className="font-bold" style={strong}>4. Switch 2の飛散防止フィルムははがさない：</span>Switch 2の画面には飛散防止のフィルムが貼られており、はがさないよう案内されています。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22722/', '任天堂（米国）サポート「Cracks, Blotches, or Runny Colors on Nintendo Switch Screen」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/68251/', '任天堂（米国）サポート「Cracks, Blotches, or Runny Colors on Nintendo Switch 2 Screen」')}（2026年12月18日確認）。4つ目の項目は<Link href="/knowledge/switch2-screen-protector/" style={linkStyle}>Switch 2の保護フィルム</Link>で確認した任天堂の案内です。3つ目の項目は当サイトの整理です。</p>
        </section>
        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理してから売る場合と、割れたまま売る場合の比較</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>修理・交換箇所</th><th>修理の参考価格</th><th>動作品の買取価格</th><th>ジャンク品の買取価格</th><th>修理してから売る場合の差引</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"有機ELモデル"}</td><td className="text-sm">{"画面・CPU基板の一部部品"}</td><td className="text-sm">{"13,200円"}</td><td className="text-sm">{"25,000円"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"＋3,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch（通常モデル）"}</td><td className="text-sm">{"画面・CPU基板の一部部品"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"17,000円"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"＋1,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Lite"}</td><td className="text-sm">{"画面・CPU基板の一部部品"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"−2,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=Nintendo%20Switch%20%E6%9C%AC%E4%BD%93', 'ゲオ宅配買取の買取価格検索')}（動作品・2026年12月18日確認）、{ext('https://buy.geo-online.co.jp/buyhard/', 'ゲオ宅配買取「動かないゲーム機本体」')}（ジャンク品・公式表記は2026年11月30日時点の価格・2026年12月18日閲覧）。差引は「動作品の買取価格−ジャンク品の買取価格−修理の参考価格」で当サイトが計算しました。サービスセンターへの送料と、オンライン受付の5％割引は含めていません。通常モデルは、ゲオの検索で17,000円と表示された商品の価格を使っています（15,000円の商品もあります）。</p>
          <p className="text-sm mt-4" style={muted}>
            計算上は、有機ELモデル（＋3,800円）と通常モデル（＋1,000円）は修理してから動作品として売るほうが高く、Switch Lite（−2,000円）は割れたまま売るほうが高くなります。通常モデルは差が小さいため、送料や外装の傷による減額で逆転することがあります。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />画面が割れたSwitchを売る場合</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ゲオ宅配：</span>「画面割れがある」ゲーム機もジャンク品として買取の対象です。原型が残っていないほど壊れたものは対象外です。</li>
            <li>・<span className="font-bold" style={strong}>駿河屋：</span>壊れたゲーム機の買取リストには「Switch Lite 本体」の動作不良品などが掲載されています。</li>
            <li>・<span className="font-bold" style={strong}>ガラスの破片に注意する：</span>送るときは、割れた画面にテープを貼るなどして破片が飛ばないようにします（当サイトの整理）。</li>
            <li>・<span className="font-bold" style={strong}>初期化する：</span>任天堂は譲渡・廃棄の前にデータの消去を案内しています。ゲオ宅配では、初期化が内部エラーなどで行えない本体は買取不可とされています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://buy.geo-online.co.jp/guide/assessment_standard_hard', 'ゲオ宅配買取「ゲーム機本体 査定基準」')}、{ext('https://buy.geo-online.co.jp/buyhard/', 'ゲオ宅配買取「動かないゲーム機本体」')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「壊れたゲーム機本体買取強化中」')}、{ext('https://support.nintendo.com/jp/switch/disposal/index.html', '任天堂「Nintendo Switchの譲渡/廃棄について」')}（2026年12月18日確認）。</p>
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
            <Link href="/knowledge/switch2-screen-protector/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switch 2の保護フィルム</p>
              <p className="text-xs" style={muted}>飛散防止フィルムと純正保護シート</p>
            </Link>
            <Link href="/knowledge/repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲーム機の修理料金</p>
              <p className="text-xs" style={muted}>任天堂・SIEの参考価格と受付状況</p>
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
