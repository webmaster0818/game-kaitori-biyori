import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "Switchソフトが認識しないときの対処｜1本だけか全部かで分かれる手順と修理料金7,150円【2026年12月】";
const DESCRIPTION = "Switchのソフトが認識しないときの対処を、任天堂公式サポートの手順で整理しました。1本だけの場合と全部の場合の違い、修理の参考価格、動作しないソフトの買取可否を2026年12月15日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["switch ソフト 認識しない", "switch カセット 読み込まない", "switch ゲームカード 読み込めない", "switch2 ソフト 認識しない", "switch ソフト 掃除"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch-card-not-recognized/' },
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

// 任天堂（米国）サポート a_id 22304/48044/48045/48046/68346・任天堂 修理の参考価格・古本市場 買取価格検索（Switch ソフト 2,081件・本体 68件）を 2026-12-15 20時台に確認

const faqs = [
  { q: "1本だけ認識しない場合、本体の故障ですか？", a: "ほかのソフトが読み込めるなら、そのゲームカード側の不具合の可能性が高いと任天堂（米国）のサポートで案内されています。本体とソフトの更新、カードの拭き取り、差し直し、再起動を試してください。" },
  { q: "ゲームカードの端子は何で拭けばよいですか？", a: "任天堂（米国）のサポートでは、メガネ拭きや画面用クロスのような、やわらかく乾いた布でやさしく拭くよう案内しています。カードと本体を傷めないよう、液体は使わないことも明記されています。" },
  { q: "Switch本体の修理料金はいくらですか？", a: "任天堂の修理の参考価格では、「ゲームが読み込まない」の症状は、通常モデルと有機ELモデルがどちらも税込7,150円です。Switch 2は、CPU基板の交換が37,400円、ゲームカードスロットの破損が11,000円です（2026年12月15日確認）。" },
  { q: "Switch 2のソフトは初代Switchで使えますか？", a: "Switch 2専用ソフトは使えません。「Nintendo Switch 2 Edition」のゲームカードは初代Switchでも使えますが、Switch版として動作し、追加要素は利用できません。" },
  { q: "認識しないソフトを買い取ってもらえますか？", a: "駿河屋と古本市場は、正常に動作しないソフトを買い取れないと案内しています。ゲオの宅配買取も、正常に起動・プレイできることが査定の条件です。売る前に、別の本体でも試して動作を確認することをおすすめします。" },
];

export default function SwitchCardNotRecognizedPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Switchソフトが認識しないときの対処と修理料金", datePublished: '2026-12-15', dateModified: '2026-12-15', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "お役立ち", href: '/' }, { name: "Switchソフトが認識しないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Switchソフトが認識しないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>1本だけか、すべてのソフトかで分かれる手順と修理料金【{CHECKED}確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Switchのソフトが認識しないときは、まず別のソフトで試します。1本だけならゲームカード側、2本以上なら本体側の不具合と考えられます。カードは乾いたやわらかい布で拭いて差し直し、本体とソフトの更新、再起動を行います。直らない場合、有機ELモデルと通常モデルの修理の参考価格は税込7,150円です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（任天堂公式サポート・修理の参考価格、買取店の公式ページで同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：別のソフトで切り分けてから、更新・拭き取り・差し直し・再起動を試します</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>切り分け：</span>1本だけ認識しないならカード側、2本以上なら本体側の不具合と考えられます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>掃除：</span>やわらかく乾いた布で拭きます。液体は使いません。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>機種の確認：</span>Switch 2専用ソフトは、初代Switchでは使えません。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>修理：</span>「ゲームが読み込まない」の参考価格は、有機ELモデルと通常モデルが7,150円、Switch 2のCPU基板が37,400円です。</li>
          </ul>
        </section>

        <section className="mb-12" id="which">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />まず、認識しないソフトが1本だけかを確認します</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>状況</th><th>考えられる原因</th><th>任天堂（米国）サポートの案内</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">1本だけ認識しない</td><td className="text-sm">そのゲームカード</td><td className="text-sm">下の手順で直らなければ、カードの修理または買い直し。任天堂以外のソフトは発売元に問い合わせ</td></tr>
                <tr><td className="text-sm font-bold">2本以上認識しない</td><td className="text-sm">本体</td><td className="text-sm">再起動・差し直し・更新で直らなければ、本体の修理。確認用に認識しないカードを2本以上同封</td></tr>
                <tr><td className="text-sm font-bold">手元に1本しかない</td><td className="text-sm">切り分けできない</td><td className="text-sm">別のカードで試すことを推奨。試せない場合は、本体とカードの両方を点検に出す</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：任天堂（米国）サポート {ext("https://en-americas-support.nintendo.com/app/answers/detail/a_id/48045/", "「1本だけで起きる場合」")}・{ext("https://en-americas-support.nintendo.com/app/answers/detail/a_id/48044/", "「複数で起きる場合」")}・{ext("https://en-americas-support.nintendo.com/app/answers/detail/a_id/48046/", "「1本しかない場合」")}（英語・当サイトで要約。いずれも{CHECKED}確認）。日本の任天堂サポートのよくある質問は、当サイトの環境から表示できなかったため、米国版で確認しています。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />認識しないときの手順</h2>
          <ol className="space-y-3 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li><span className="font-bold">本体を更新します。</span>HOMEメニューの「設定」から「本体」を選び、「本体の更新」を行います。</li>
            <li><span className="font-bold">ソフトを更新します。</span>HOMEメニューでソフトのアイコンを選び（起動はしません）、＋ボタンまたは－ボタンを押して「ソフトの更新」から「インターネットで更新」を選びます。</li>
            <li><span className="font-bold">カードを抜きます。</span>ソフトを終了し、HOMEメニューの画面か電源OFFの状態で、カードを軽く押し込んでから抜きます。</li>
            <li><span className="font-bold">カードを拭きます。</span>メガネ拭きや画面用クロスのような、やわらかく乾いた布でやさしく拭きます。液体は、カードと本体を傷める原因になるため使いません。</li>
            <li><span className="font-bold">差し直します。</span>ラベルを画面と同じ向きにして、カチッと音がするまで差し込みます。</li>
            <li><span className="font-bold">再起動します。</span>POWERボタンを3秒押し、「電源オプション」から「再起動」を選びます。</li>
          </ol>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>3DSのゲームカードは掃除の案内が異なり、日本の取扱説明書で専用のクリーナーが指定されています。3DSの場合は<Link href="/knowledge/3ds-card-not-reading/" style={linkStyle}>3DSソフトが読み込まないときの対処</Link>をご覧ください。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：任天堂（米国）サポート {ext("https://en-americas-support.nintendo.com/app/answers/detail/a_id/48045/", "「Game Card Read Issues - Occurs With a Single Game」")}（英語・当サイトで要約。{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="type">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Switch 2のソフトを初代Switchに差していないか</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ゲームカード</th><th>初代Switch・有機EL・Lite</th><th>Switch 2</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">Nintendo Switch ソフト</td><td className="text-sm">使える</td><td className="text-sm">互換性のあるソフトは使える</td></tr>
                <tr><td className="text-sm font-bold">Nintendo Switch 2 Edition</td><td className="text-sm">使える（Switch版として動作し、追加要素は使えない）</td><td className="text-sm">使える</td></tr>
                <tr><td className="text-sm font-bold">Nintendo Switch 2 専用ソフト（キーカードを含む）</td><td className="text-sm">使えない</td><td className="text-sm">使える</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>Switch 2専用ソフトは初代Switchでは動作しないため、認識しなくても故障ではありません。パッケージの機種表示を確認してください。キーカードは中にゲームデータが入っておらず、最初にダウンロードが必要です。詳しくは<Link href="/knowledge/switch2-key-card/" style={linkStyle}>Switch 2のキーカード</Link>で解説しています。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：任天堂（米国）サポート {ext("https://en-americas-support.nintendo.com/app/answers/detail/a_id/22304/", "「Nintendo Switch Game Card Read Issues」")}・{ext("https://en-americas-support.nintendo.com/app/answers/detail/a_id/68346/", "「Game Card Read Issues on Nintendo Switch 2」")}（英語・当サイトで要約。いずれも{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />本体の修理料金と、動作する本体の買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>「ゲームが読み込まない」の修理の参考価格（税込）</th><th>古本市場の買取上限金額（動作品）</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">Nintendo Switch（有機ELモデル）</td><td className="text-sm">7,150円</td><td className="text-sm">23,000円（ホワイト／ネオン）</td></tr>
                <tr><td className="text-sm font-bold">Nintendo Switch</td><td className="text-sm">7,150円</td><td className="text-sm">15,000円（「本体（新）」グレー／ネオン）</td></tr>
                <tr><td className="text-sm font-bold">Nintendo Switch Lite</td><td className="text-sm">症状の記載なし（CPU基板・液晶以外の部品は7,150円）</td><td className="text-sm">掲載なし</td></tr>
                <tr><td className="text-sm font-bold">Nintendo Switch 2</td><td className="text-sm">37,400円（CPU基板）。カードスロットの破損は11,000円</td><td className="text-sm">掲載なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>有機ELモデルと通常モデルは、修理の参考価格が動作品の買取上限金額を下回っています。Switch 2は、症状に応じて交換する部品と料金が大きく変わります。修理の参考価格は点検後に変わる場合があり、買取上限金額も本体の状態や付属品で減額されます。修理してから売る場合は、見積もりと査定額の両方を確認してから判断してください。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：任天堂サポート「修理の参考価格」 {ext("https://support.nintendo.com/jp/repair/price/switch/index.html", "Nintendo Switch")}・{ext("https://support.nintendo.com/jp/repair/price/switch2/index.html", "Nintendo Switch 2")}、{ext("https://www.furu1.net/kaitori/sell_game.html", "古本市場「ゲーム 高価買取情報」")}（12月13日時点の価格）。いずれも{CHECKED}確認。</p>
        </section>

        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />認識しないソフトは売れるか</h2>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>公式の案内を確認した3社では、認識しないソフトは買い取れない扱いです。駿河屋は途中で止まってしまうソフトなど壊れているもの、古本市場は動作不良を起こすものを買い取れないと案内しています。ゲオの宅配買取も、Switchソフトの査定基準で正常に起動・プレイできることを条件にしています。掃除や差し直しで認識するようになったソフトは、通常どおり売れます。</p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>参考として、古本市場の買取価格検索に掲載されているSwitchソフト2,081件の買取上限金額は、中央値が800円、最高が9,000円でした。3,000円以上のソフトは103件です。本体が壊れている場合の売り方は<Link href="/knowledge/broken/" style={linkStyle}>壊れたゲーム機の買取</Link>で解説しています。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.suruga-ya.jp/kaitori/man/hyou/hukahin.html", "駿河屋「お売りいただけるもの」")}、{ext("https://buy.geo-online.co.jp/guide/assessment_standard_game", "ゲオ「ゲームソフト 査定基準」")}、{ext("https://www.furu1.net/kaitori/sell.html", "古本市場「買取システムのご案内」")}・{ext("https://www.furu1.net/kaitori/sell_game.html", "「ゲーム 高価買取情報」")}（いずれも{CHECKED}確認・中央値と件数の集計は当サイト）。</p>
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
            <Link href="/hardware/switch/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switch本体の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>有機EL・通常・Lite</p>
            </Link>
            <Link href="/knowledge/repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲーム機の修理料金</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>任天堂とSIEの公式価格</p>
            </Link>
            <Link href="/knowledge/3ds-card-not-reading/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>3DSソフトが読み込まないとき</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>公式の掃除方法と修理終了</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
