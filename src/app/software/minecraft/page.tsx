import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "マインクラフトの買取価格｜Switch 2版2,300円・Switch版2,000円 ゲオ・駿河屋15商品を比較【2026年12月13日】";
const DESCRIPTION = "マインクラフト（Minecraft）のゲームソフトの買取価格を、ゲオ宅配買取と駿河屋の公式買取検索で2026年12月13日に確認しました。Switch 2・Switch・PS5・PS4版とDungeons・Legendsの15商品、限定デザインの本体の価格を比較しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["マインクラフト 買取", "マイクラ 買取", "Minecraft 買取", "マインクラフト 買取価格", "マインクラフト ダンジョンズ 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/minecraft/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月13日';
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// ゲオ宅配買取「マインクラフト」全26件・「Minecraft」全22件、駿河屋 買取検索（category=2）「Minecraft」全53件・「マインクラフト」全75件から、両社に掲載のある国内版ソフト15商品を突き合わせ（2026-12-13 02時台確認）
const rows = [
  { name: "Minecraft（Switch 2）", geo: "2,300円", sg: "2,300円", note: "同額" },
  { name: "Minecraft（Switch）", geo: "2,000円", sg: "1,400円", note: "駿河屋の商品名は「マインクラフト」（2018/06/21発売）" },
  { name: "Minecraft Dungeons II（Switch 2）", geo: "2,000円", sg: "2,200円", note: "駿河屋が200円高い" },
  { name: "Minecraft Dungeons II（Switch）", geo: "1,500円", sg: "2,200円", note: "駿河屋が700円高い" },
  { name: "Minecraft Dungeons II（PS5）", geo: "1,500円", sg: "2,000円", note: "駿河屋が500円高い" },
  { name: "Minecraft Dungeons Ultimate Edition（Switch）", geo: "1,500円", sg: "2,100円", note: "駿河屋が600円高い" },
  { name: "Minecraft Starter Collection（PS4）", geo: "1,500円", sg: "1,300円", note: "ゲオが200円高い" },
  { name: "Minecraft（PS5）", geo: "800円", sg: "1,300円", note: "駿河屋が500円高い" },
  { name: "Minecraft Dungeons Hero Edition（Switch）", geo: "800円", sg: "メールにてお見積", note: "" },
  { name: "Minecraft Legends（Switch）", geo: "500円", sg: "1,200円", note: "駿河屋が700円高い" },
  { name: "Minecraft: PlayStation 4 Edition（PS4）", geo: "300円", sg: "600円", note: "駿河屋の商品名は「マインクラフト PS4エディション」" },
  { name: "Minecraft Dungeons Hero Edition（PS4）", geo: "100円", sg: "1,700円", note: "駿河屋が1,600円高い" },
  { name: "Minecraft Legends（PS5）", geo: "100円", sg: "900円", note: "駿河屋が800円高い" },
  { name: "Minecraft Legends（PS4）", geo: "50円", sg: "800円", note: "駿河屋が750円高い" },
  { name: "MINECRAFT: Wii U EDITION（Wii U）", geo: "50円", sg: "メールにてお見積", note: "" },
];

const faqs = [
  { q: "マインクラフトのソフトはいくらで売れますか？", a: "2026年12月13日時点で、Switch 2版はゲオ・駿河屋とも2,300円、Switch版はゲオ2,000円・駿河屋1,400円、PS5版はゲオ800円・駿河屋1,300円でした。" },
  { q: "マインクラフト ダンジョンズはいくらですか？", a: "Minecraft Dungeons IIはゲオ1,500〜2,000円・駿河屋2,000〜2,200円、Dungeons Ultimate Edition（Switch）はゲオ1,500円・駿河屋2,100円でした。PS4版のHero Editionはゲオ100円・駿河屋1,700円と差が大きくなっています。" },
  { q: "Switch版とSwitch 2版はどちらが高く売れますか？", a: "2026年12月13日の確認では、Switch 2版はゲオ・駿河屋とも2,300円、Switch版はゲオ2,000円・駿河屋1,400円でした。Switch 2版の方が最大900円高くなっています。" },
  { q: "ダウンロード版は売れますか？", a: "ダウンロード版はアカウントに登録されるコンテンツで、パッケージのように中古として売ることはできません。売れるのはパッケージ版です。" },
  { q: "ゲオのキャンペーンで上乗せされますか？", a: "ゲオの宅配買取では2027年1月3日まで、ゲームソフトの本数に応じて2本600円から15本6,500円まで上乗せされるキャンペーンを実施しています。1本だけを売る場合は対象外で、ほかのソフトと合わせて2本以上で対象になります。条件は「ゲオ買取キャンペーン」のページで整理しています。" },
];

export default function MinecraftPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "マインクラフトの買取価格｜ゲオ・駿河屋の15商品を比較", datePublished: '2026-12-13', dateModified: '2026-12-13', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "マインクラフトの買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            マインクラフトの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>Switch 2・Switch・PS5・PS4版とDungeons・Legendsをゲオ・駿河屋で比較【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            マインクラフト（Minecraft）のソフトの買取価格は、{CHECKED}時点でSwitch 2版がゲオ・駿河屋とも2,300円、Switch版はゲオ2,000円でした。比較できた15商品のうち10商品は駿河屋が高く、とくにPS4・PS5版のDungeons・Legendsはゲオが100円以下でした。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（ゲオ公式の宅配買取「買取価格検索」・駿河屋公式の買取検索で同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <GeoTakuhaiNotice />
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：Switch版はゲオ、それ以外の多くは駿河屋が高い</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>Switch 2版・Switch版：</span>Switch 2版はゲオ・駿河屋とも2,300円、Switch版はゲオ2,000円・駿河屋1,400円でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS4・PS5版：</span>PS5版『Minecraft』はゲオ800円・駿河屋1,300円、PS4版のDungeons Hero Editionはゲオ100円・駿河屋1,700円など、駿河屋が高い商品が多くなっています。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>限定デザインの本体：</span>Newニンテンドー2DS LL のMinecraftデザイン（ゲオの商品名は「CREEPER EDITION」・駿河屋は「MINECRAFTパック」）はゲオ20,000円・駿河屋26,000円、Switch Minecraftセットは両社15,000円でした。</li>
          </ul>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオ・駿河屋の買取価格（15商品・12/13確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（機種）</th><th>ゲオ宅配の最高価格</th><th>駿河屋の買取価格</th><th>メモ</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="text-sm">{r.geo}</td>
                    <td className="text-sm">{r.sg}</td>
                    <td className="text-xs">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>15商品の内訳：</span>駿河屋が高い10商品・ゲオが高い2商品（Switch版・PS4 Starter Collection）・同額1商品・駿河屋がメールにてお見積2商品でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオで100円以下の商品が4つ：</span>PS4版のDungeons Hero Edition、PS4・PS5版のLegends、Wii U EDITIONはゲオの最高価格が50〜100円でした。このうち3商品は駿河屋の方が750〜1,600円高く、Wii U EDITIONは駿河屋がメールにてお見積でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>限定デザインの本体は高値：</span>駿河屋ではPS Vita マインクラフト Special Edition Bundle（復刻版）が29,000円、type-Bが20,000円、Xbox ワイヤレス コントローラー（Minecraft Creeper）が7,100円でした。ゲオではPS Vita の同梱版が13,000円です。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>映画のBlu-rayは別カテゴリ：</span>ゲオの「マインクラフト」の検索結果には映画『マインクラフト／ザ・ムービー』のBlu-ray等（100〜1,600円）も含まれますが、この表には含めていません。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext("https://buy.geo-online.co.jp/search/result/?word=%E3%83%9E%E3%82%A4%E3%83%B3%E3%82%AF%E3%83%A9%E3%83%95%E3%83%88&sort=3", "ゲオ 宅配買取「買取価格検索」で「マインクラフト」を検索した全26件")}、{ext("https://buy.geo-online.co.jp/search/result/?word=Minecraft&sort=3", "同「Minecraft」全22件")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=Minecraft", "駿河屋 買取検索（ゲーム）で「Minecraft」を検索した全53件")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%9E%E3%82%A4%E3%83%B3%E3%82%AF%E3%83%A9%E3%83%95%E3%83%88", "同「マインクラフト」全75件")}（いずれも{CHECKED}確認）。ゲオは、商品の状態・在庫状況・更新のタイミングにより価格が変動する可能性があると案内しています。駿河屋の価格は状態の良い品の買取価格で、「メールにてお見積」は価格が掲載されていない商品です。比較・件数・差額は当サイトの集計です。
          </p>
        </section>

        <section className="mb-12" id="where">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る先を選ぶときのポイント</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>Switch版・Switch 2版：</span>ゲオと駿河屋の差は0〜600円です。Switch版はゲオが高い結果でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS4・PS5・Dungeons・Legends：</span>ゲオでは数十円〜数百円の商品が多いため、駿河屋の価格を先に確認することをおすすめします。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオ：</span>宅配買取の価格検索で事前に最高価格が分かります。2027年1月3日までは、ゲームソフトを2本以上まとめると本数に応じた上乗せがあります（<Link href="/review/geo-campaign/" style={linkStyle}>ゲオ買取キャンペーン</Link>）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>お子さまのソフトを売る場合：</span>買取は保護者の同意や年齢の条件があります。<Link href="/knowledge/age-restriction/" style={linkStyle}>ゲーム買取の年齢制限</Link>をご確認ください。</li>
          </ul>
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
            <Link href="/software/switch-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switchソフトの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>各社の買取価格の比較</p>
            </Link>
            <Link href="/software/mario-odyssey/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>マリオオデッセイの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>国内版・海外版・同梱版の買取価格</p>
            </Link>
            <Link href="/hardware/3ds/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>3DS・2DS本体の買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>限定デザインの本体の扱い</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
