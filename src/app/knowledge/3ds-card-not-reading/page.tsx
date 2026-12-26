import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "3DSソフトが読み込まないときの対処｜綿棒は不可・任天堂公式の掃除方法と修理終了後の選択肢【2026年12月】";
const DESCRIPTION = "3DSソフトが読み込まない、「ゲームカードスロットに何もささっていません」と出るときの対処を、任天堂の取扱説明書に沿って整理しました。端子の掃除に綿棒が使えない理由、修理受付の終了、4社の買取可否を2026年12月15日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["3ds ソフト 読み込まない", "3ds ゲームカードスロットに何もささっていません", "3ds カセット 読み込まない", "3ds ソフト 認識しない", "3ds 端子 掃除"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/3ds-card-not-reading/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月15日';
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 任天堂 3DS/New3DS/New2DS LL 取扱説明書PDF・3DSサポートページ・修理終了一覧・任天堂パーツ販売、駿河屋/ゲオ/古本市場/ブックオフの査定基準を 2026-12-15 20時台に確認

const faqs = [
  { q: "「ゲームカードスロットに何もささっていません」と表示されます。", a: "取扱説明書では、カードを取り外して向きを確認し、カチッと音がするまで差し込むよう案内しています。うまくいかない場合は何度か差し直し、それでも表示されるときは、DSクリーナーで端子部を掃除します。" },
  { q: "綿棒で端子を掃除してもよいですか？", a: "任天堂の取扱説明書には、ゲームカードスロットやゲームカードの端子部について「ティッシュや綿棒などは、故障の原因になるので使用しないでください」と記載されています。掃除には別売のDSクリーナーが案内されています。" },
  { q: "3DSの修理はまだ受け付けていますか？", a: "受け付けていません。任天堂のサポートページには、Newニンテンドー2DS LLの修理受付が終了し、その他の3DSシリーズの修理もすべて終了していると記載されています（2026年12月15日確認）。" },
  { q: "DSのソフトも同じ方法で対処できますか？", a: "3DS本体でDSソフトを使う場合も、カードスロットは同じです。取扱説明書の差し直しと端子部の掃除の案内は、ゲームカード全般についての記載です。" },
  { q: "読み込まない3DSソフトは売れますか？", a: "駿河屋と古本市場は動作しないソフトを買い取れないと案内しており、ゲオの宅配買取も正常に起動することが査定の条件です。本体は、駿河屋とゲオが故障していても買い取ると案内しています。" },
];

export default function ThreeDsCardNotReadingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "3DSソフトが読み込まないときの対処と、修理終了後の選択肢", datePublished: '2026-12-15', dateModified: '2026-12-15', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "お役立ち", href: '/' }, { name: "3DSソフトが読み込まないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            3DSソフトが読み込まないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>差し直し・端子の掃除・修理終了後の選択肢【{CHECKED}確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            3DSソフトが読み込まないときは、電源を切ってカードを差し直し、改善しなければ端子部の汚れを取ります。任天堂の取扱説明書では、掃除には別売のDSクリーナーを使い、綿棒やティッシュは使わないよう案内しています。3DSシリーズの修理受付は全機種で終了しているため、本体側の不具合の場合は買い替えか売却を検討することになります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（任天堂の取扱説明書・サポートページ、買取4社の公式ページで同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：差し直し→DSクリーナーでの掃除→別のソフトで確認の順に試します</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>差し直し：</span>電源を切り、向きを確かめて、カチッと音がするまで差し込みます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>掃除：</span>綿棒やティッシュは故障の原因になるため使わないよう、取扱説明書に記載されています。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>切り分け：</span>1本だけ読み込めないならカード側、すべて読み込めないなら本体側の不具合と考えられます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>直らない場合：</span>3DSシリーズの本体修理は全機種で終了しています。動かない本体は駿河屋やゲオで売れる場合があります。</li>
          </ul>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />任天堂の案内に沿った対処の順番</h2>
          <ol className="space-y-3 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li><span className="font-bold">電源を切り、カードを差し直します。</span>本体とカードの向きを確かめ、カチッと音がするまで差し込みます。取扱説明書には、うまくいかない場合は何度か差し直すよう書かれています。</li>
            <li><span className="font-bold">端子部の汚れを取ります。</span>本体のカードスロットとカードの端子部は、別売のDSクリーナー［NTR-015］で掃除します。ティッシュや綿棒は、故障の原因になるため使わないよう案内されています。</li>
            <li><span className="font-bold">更新データを入れ直します。</span>任天堂（米国）のサポートでは、そのソフトの更新データを削除し、ダウンロードし直す手順を案内しています。</li>
            <li><span className="font-bold">別のソフトで試します。</span>ほかのソフトが読み込めればカード側、どのソフトも読み込めなければ本体側の不具合と考えられます（当サイトの整理）。</li>
          </ol>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>カードの抜き差しは、電源がOFFのときか、HOMEメニューを表示しているときに行います。ゲームを中断しているときは、ソフトを終了してから抜いてください。向きを誤って差し込むと故障の原因になります。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf", "任天堂「Newニンテンドー3DS 取扱説明書」")}29・63ページ、{ext("https://en-americas-support.nintendo.com/app/answers/detail/a_id/605/", "任天堂（米国）サポート「Nintendo 3DS game read issues」")}（英語・当サイトで要約）。いずれも{CHECKED}確認。</p>
        </section>

        <section className="mb-12" id="clean">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />掃除で使ってよいもの・避けるもの</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>方法</th><th>任天堂の取扱説明書の記載</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">DSクリーナー［NTR-015］</td><td className="text-sm">端子部のクリーニングに使うよう案内（別売）</td></tr>
                <tr><td className="text-sm font-bold">ティッシュ・綿棒</td><td className="text-sm">「故障の原因になるので使用しないでください」と記載</td></tr>
                <tr><td className="text-sm font-bold">エアダスター・接点復活剤・無水エタノール</td><td className="text-sm">記載なし（公式に勧められている方法ではありません）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>綿棒での掃除が説明書に出てくるのは、microSDカードの端子部の項目です。ゲームカードの端子部とは扱いが違うため、混同しないようご注意ください。この記載は、ニンテンドー3DS・Newニンテンドー3DS・Newニンテンドー2DS LLの取扱説明書で共通していました。</p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>DSクリーナーは、任天堂パーツ販売の「ニンテンドー3DS/2DS」（12商品）と「ニンテンドーDS」のその他（2商品）の一覧には{CHECKED}時点で掲載がありませんでした。購入する場合は、中古品や店頭在庫を探すことになります。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://support.nintendo.com/jp/3ds/index.html", "任天堂サポート「ニンテンドー3DS」")}の各取扱説明書、{ext("https://onlineshop.nintendo.co.jp/item-list?categoryId=78238", "任天堂パーツ販売")}（いずれも{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />3DSシリーズの修理は全機種で受付が終了しています</h2>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>任天堂のサポートページには「Newニンテンドー2DS LL本体の修理受付は終了しました。（その他の3DSシリーズの修理も、すべて終了しております）」と記載されています。最後まで残っていたNewニンテンドー2DS LLは、部品の在庫がなくなったとして2025年9月4日に受付終了の案内が出ました。</p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>そのため、どのソフトも読み込めない場合にメーカー修理は選べません。遊び続けるなら動作する中古の本体に買い替え、使わないなら壊れた本体として売る方法があります。ソフト側の不具合についても、任天堂（米国）は3DSのゲームカードの修理を受け付けておらず、買い直しを勧めています。日本でのカードの修理受付は、公式の記載を確認できませんでした。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://support.nintendo.com/jp/3ds/index.html", "任天堂サポート「ニンテンドー3DS」")}、{ext("https://support.nintendo.com/jp/repair/syuryou.html", "「修理の受付が終了した商品」")}、{ext("https://support.nintendo.com/jp/information/2024/0924_01.html", "「Newニンテンドー2DS LL本体の修理サービス終了予定に関するお知らせ」")}（いずれも{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />読み込まない3DSソフト・本体は売れるか</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>買取店</th><th>読み込まないソフト</th><th>読み込まない本体</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">駿河屋</td><td className="text-sm">不可（途中で止まってしまうソフトなど、壊れているものは売れないと記載）</td><td className="text-sm">故障したゲーム機も買取可。動作不良品買取リストあり</td></tr>
                <tr><td className="text-sm font-bold">ゲオ（宅配）</td><td className="text-sm">美品・良品とも、ゲームが正常に起動・プレイできることが査定の条件</td><td className="text-sm">ジャンク品として査定</td></tr>
                <tr><td className="text-sm font-bold">古本市場</td><td className="text-sm">動作不良を起こすものは不可</td><td className="text-sm">動作不良を起こすものは不可</td></tr>
                <tr><td className="text-sm font-bold">ブックオフ（店頭）</td><td className="text-sm">ソフトについての記載は確認できず</td><td className="text-sm">起動・動作の確認ができない場合は不可</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>読み込まないソフトを買い取ると明記している店舗は、この4社にはありませんでした。一方、本体は故障していても売れる店があります。掃除や差し直しで読み込めるようになったソフトは、通常の買取の対象です。説明書が冊子で付いていた3DSソフトは、ゲオでは冊子がないと「カセットのみ」の扱いになります。</p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>動作する3DSソフトの価格は<Link href="/software/3ds-soft/" style={linkStyle}>3DSソフトの買取価格</Link>、壊れた本体の買取価格は<Link href="/knowledge/broken/" style={linkStyle}>壊れたゲーム機の買取</Link>で機種別に掲載しています。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.suruga-ya.jp/kaitori/man/hyou/hukahin.html", "駿河屋「お売りいただけるもの」")}、{ext("https://buy.geo-online.co.jp/guide/assessment_standard_game", "ゲオ「ゲームソフト 査定基準」")}・{ext("https://buy.geo-online.co.jp/help/item/", "「買取できない商品」")}、{ext("https://www.furu1.net/kaitori/sell.html", "古本市場「買取システムのご案内」")}、{ext("https://www.bookoff.co.jp/qa/faq/detail/216620.html", "ブックオフ「よくあるご質問」")}（いずれも{CHECKED}確認）。</p>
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
            <Link href="/hardware/3ds/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>3DSの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>機種別の本体価格</p>
            </Link>
            <Link href="/software/3ds-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>3DSソフトの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>1,084件の価格分布</p>
            </Link>
            <Link href="/knowledge/switch-card-not-recognized/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switchソフトが認識しないとき</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>症状別の手順と修理料金</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
