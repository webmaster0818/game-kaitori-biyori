import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "ヒロアカのゲーム買取価格｜All's Justice Switch 2版3,000円・One's Justice2 1,800円 ゲオ・駿河屋7商品を比較【2026年12月13日】";
const DESCRIPTION = "僕のヒーローアカデミア（ヒロアカ）のゲームソフトの買取価格を、ゲオ宅配買取と駿河屋の公式買取検索で2026年12月13日に確認しました。All's Justice（Switch 2・PS5）、One's Justice／2、バトル・フォー・オールの7商品を比較しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ヒロアカ 買取", "ヒロアカ ゲーム 買取", "僕のヒーローアカデミア All's Justice 買取", "ワンズジャスティス 買取", "One's Justice2 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/my-hero-academia/' },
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

// ゲオ宅配買取「ヒーローアカデミア」全73件のうちゲームソフト5件・駿河屋 買取検索（category=2）「ヒーローアカデミア」全10件のうち国内版7商品を突き合わせ（2026-12-13 20時台確認）
const rows = [
  { name: "All's Justice（Switch 2）", geo: "2,500円", sg: "3,000円", note: "駿河屋が500円高い" },
  { name: "All's Justice 通常版（PS5）", geo: "500円", sg: "1,000円", note: "駿河屋が500円高い" },
  { name: "One's Justice2（Switch）", geo: "500円", sg: "1,800円", note: "駿河屋が1,300円高い" },
  { name: "One's Justice2（PS4）", geo: "50円", sg: "700円", note: "駿河屋が650円高い" },
  { name: "One's Justice（Switch）", geo: "100円", sg: "メールにてお見積", note: "" },
  { name: "One's Justice（PS4）", geo: "掲載なし", sg: "メールにてお見積", note: "" },
  { name: "バトル・フォー・オール（3DS）", geo: "掲載なし", sg: "700円", note: "" },
];

const faqs = [
  { q: "ヒロアカのゲームはいくらで売れますか？", a: "2026年12月13日時点で、All's JusticeのSwitch 2版がゲオ2,500円・駿河屋3,000円、PS5版がゲオ500円・駿河屋1,000円、One's Justice2のSwitch版がゲオ500円・駿河屋1,800円でした。いずれも状態の良い品の上限で、状態や更新のタイミングで変わります。" },
  { q: "All's JusticeはPS5版とSwitch 2版のどちらが高く売れますか？", a: "同日の確認では、Switch 2版の方がゲオで2,000円、駿河屋で2,000円高い結果でした。" },
  { q: "One's Justice（1作目）は売れますか？", a: "ゲオはSwitch版を100円で掲載し、PS4版の掲載はありませんでした。駿河屋はSwitch版・PS4版とも「メールにてお見積」で、価格は事前に分かりません。" },
  { q: "ダウンロード版は売れますか？", a: "ダウンロード版はアカウントに登録されるコンテンツで、パッケージのように中古として売ることはできません。売れるのはパッケージ版です。" },
  { q: "ゲオのキャンペーンで上乗せされますか？", a: "ゲオの宅配買取では2027年1月3日まで、ゲームソフトの本数に応じて2本600円から15本6,500円まで上乗せされるキャンペーンを実施しています。1本だけを売る場合は対象外で、ほかのソフトと合わせて2本以上で対象になります。条件は「ゲオ買取キャンペーン」のページで整理しています。" },
];

export default function MyHeroAcademiaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "僕のヒーローアカデミアのゲーム買取価格｜ゲオ・駿河屋の7商品を比較", datePublished: '2026-12-13', dateModified: '2026-12-13', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "ソフト別", href: '/' }, { name: "僕のヒーローアカデミアのゲーム買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ヒロアカ（僕のヒーローアカデミア）のゲーム買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>All’s Justice・One’s Justice／2・バトル・フォー・オールをゲオ・駿河屋で比較【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            僕のヒーローアカデミアのゲームソフトの買取価格は、{CHECKED}時点で最新作『All’s Justice』のSwitch 2版がゲオ2,500円・駿河屋3,000円、PS5版がゲオ500円・駿河屋1,000円でした。同じ作品でも機種によって買取価格が数倍違い、両社に価格がある4商品はすべて駿河屋が高い結果でした。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（ゲオ公式の宅配買取「買取価格検索」・駿河屋公式の買取検索・『僕のヒーローアカデミア All’s Justice』公式サイトで同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <GeoTakuhaiNotice />
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：両社に価格がある4商品はすべて駿河屋が高い</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>All’s Justice：</span>Switch 2版はゲオ2,500円・駿河屋3,000円、PS5版はゲオ500円・駿河屋1,000円で、Switch 2版の方が高く売れます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>One’s Justice2：</span>Switch版はゲオ500円・駿河屋1,800円、PS4版はゲオ50円・駿河屋700円で、駿河屋が650〜1,300円高い結果でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>One’s Justice（1作目）：</span>ゲオはSwitch版100円、駿河屋はSwitch版・PS4版とも「メールにてお見積」で、価格は掲載されていません。</li>
          </ul>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオ・駿河屋の買取価格（7商品・12/13確認）</h2>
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
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>同じ作品でも機種で差が大きい：</span>All’s Justiceはゲオで5倍（Switch 2版2,500円・PS5版500円）、駿河屋で3倍（3,000円・1,000円）の差がありました。公式の希望小売価格はPS5版が7,700円＋税、Switch 2版が7,200円＋税で、定価はPS5版の方が高い作品です。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオの価格は1,000円未満が中心：</span>ゲオでゲームソフトとして掲載されていた5件のうち、1,000円以上はAll’s JusticeのSwitch 2版だけでした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>海外版：</span>駿河屋ではEU版『MY HERO：ONE’S JUSTICE』（PS4・国内版本体動作可）が600円、韓国版は「メールにてお見積」でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオの検索結果の大半はアニメ映像：</span>「ヒーローアカデミア」で検索した73件のうち60件はアニメのBlu-ray・DVDで、ゲームソフトは5件でした。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext("https://buy.geo-online.co.jp/search/result/?word=%E3%83%92%E3%83%BC%E3%83%AD%E3%83%BC%E3%82%A2%E3%82%AB%E3%83%87%E3%83%9F%E3%82%A2&sort=3", "ゲオ 宅配買取「買取価格検索」で「ヒーローアカデミア」を検索した全73件")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%92%E3%83%BC%E3%83%AD%E3%83%BC%E3%82%A2%E3%82%AB%E3%83%87%E3%83%9F%E3%82%A2", "駿河屋 買取検索（ゲーム）で「ヒーローアカデミア」を検索した全10件")}（いずれも{CHECKED}確認）。ゲオは、商品の状態・在庫状況・更新のタイミングにより価格が変動する可能性があると案内しています。駿河屋の価格は状態の良い品の買取価格で、「メールにてお見積」は価格が掲載されていない商品です。比較・件数・差額は当サイトの集計です。
          </p>
        </section>

        <section className="mb-12" id="official">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />All’s Justiceの公式の希望小売価格（売る前の確認用）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>通常版</th><th>デラックス／アルティメットエディション</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">PlayStation 5（パッケージ版）</td><td className="text-sm">7,700円＋税</td><td className="text-sm">ダウンロード版のみ</td></tr>
                <tr><td className="text-sm font-bold">Nintendo Switch 2</td><td className="text-sm">7,200円＋税</td><td className="text-sm">8,600円＋税／11,300円＋税（ダウンロード版専売）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>公式サイトでは、本作のCEROを「C（15才以上対象）」、発売状況を「好評発売中」としています。デラックスエディションとアルティメットエディションはダウンロード版専売のため、中古として売れるのは通常版のパッケージです。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext('https://mhaaj.bn-ent.net/product/package.php', '僕のヒーローアカデミア All’s Justice 公式サイト「パッケージ版」')}、{ext('https://mhaaj.bn-ent.net/nsw2/', '同「Nintendo Switch 2」')}（いずれも{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="where">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る先を選ぶときのポイント</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>All’s Justice：</span>Switch 2版・PS5版とも駿河屋が500円高い結果でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>One’s Justice2：</span>駿河屋がSwitch版で1,300円、PS4版で650円高く、差が最も大きい作品です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオ：</span>宅配買取の価格検索で事前に最高価格が分かります。2027年1月3日までは、ゲームソフトを2本以上まとめると本数に応じた上乗せがあります（<Link href="/review/geo-campaign/" style={linkStyle}>ゲオ買取キャンペーン</Link>）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>まとめ売り：</span>ほかのソフトと合わせて売る場合は<Link href="/software/switch-soft/" style={linkStyle}>Switchソフトの買取</Link>・<Link href="/software/ps4-soft/" style={linkStyle}>PS4ソフトの買取</Link>もご覧ください。</li>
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
            <Link href="/software/dark-souls/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ダークソウルの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>REMASTERED・II・III・TRILOGY BOXを比較</p>
            </Link>
            <Link href="/software/switch-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switchソフトの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>各社の買取価格の比較</p>
            </Link>
            <Link href="/review/geo-campaign/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲオ買取キャンペーン</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>2027年1月3日までの上乗せ条件</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
