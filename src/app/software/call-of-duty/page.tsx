import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "コール オブ デューティの買取価格｜MW4（PS5）4,500〜5,000円・旧作は50〜1,600円 ゲオ・駿河屋を比較【2026年12月13日】";
const DESCRIPTION = "コール オブ デューティ（CoD）シリーズの買取価格を、ゲオ宅配買取と駿河屋の公式買取検索で2026年12月13日に確認しました。Modern Warfare 4・Black Ops 7から旧作まで、作品・機種別にゲオと駿河屋の価格を比較しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["cod 買取", "コール オブ デューティ 買取", "call of duty 買取", "cod 買取価格", "ブラックオプス 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/call-of-duty/' },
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

// ゲオ宅配買取「コール オブ デューティ」全24件・「Call of Duty」全14件、駿河屋 買取検索（category=2）「Call of Duty」全107件・「コール オブ デューティ」全144件から PS5・PS4 の国内版を突き合わせ（2026-12-13 02時台確認）。発売日は駿河屋の商品情報の表記
const rows = [
  { name: "Modern Warfare 4（PS5）", geo: "5,000円", sg: "4,500円", note: "2026/10/23発売。駿河屋のXbox Series版は4,000円" },
  { name: "Black Ops 7（PS5）", geo: "1,000円", sg: "1,200円", note: "2025/11/14発売" },
  { name: "Black Ops 7（PS4）", geo: "800円（クロスジェンバンドル）", sg: "1,000円", note: "ゲオと駿河屋で商品名の表記が異なる" },
  { name: "Black Ops 6（PS4）", geo: "500円", sg: "500円", note: "2024/10/25発売。駿河屋のPS5版はメールにてお見積" },
  { name: "Modern Warfare III（PS5）", geo: "300円", sg: "900円", note: "2023/11/10発売" },
  { name: "Modern Warfare III（PS4）", geo: "300円", sg: "1,000円", note: "" },
  { name: "Modern Warfare II（PS4）", geo: "100円", sg: "800円", note: "2022/10/28発売" },
  { name: "Modern Warfare II（PS5）", geo: "50円", sg: "メールにてお見積", note: "" },
  { name: "Modern Warfare Remastered（PS4）", geo: "500円", sg: "1,600円", note: "2017/07/27発売" },
  { name: "Vanguard（PS5）", geo: "50円", sg: "—", note: "駿河屋で「Vanguard」「ヴァンガード」を検索して該当なし" },
  { name: "Black Ops Cold War（PS5）", geo: "50円", sg: "—", note: "駿河屋で「Cold War」「コールドウォー」を検索して該当なし" },
];

const faqs = [
  { q: "コール オブ デューティはいくらで売れますか？", a: "2026年12月13日時点で、最新作のModern Warfare 4（PS5）はゲオ宅配買取の最高価格5,000円・駿河屋4,500円、Black Ops 7（PS5）はゲオ1,000円・駿河屋1,200円でした。" },
  { q: "古いCoDは売れますか？", a: "売れますが価格は低くなります。ゲオではModern Warfare II・Vanguard・Cold Warが50〜100円でした。駿河屋ではModern Warfare II（PS4）800円、Modern Warfare Remastered（PS4）1,600円など、ゲオより高い商品があります。" },
  { q: "Xbox版は売れますか？", a: "駿河屋ではXbox Series版のModern Warfare 4が4,000円、Black Ops 6が300円でした。ゲオの価格検索ではXbox版の掲載が見当たりませんでした。" },
  { q: "ダウンロード版は売れますか？", a: "ダウンロード版はアカウントに登録されるコンテンツで、パッケージのように中古として売ることはできません。売れるのはパッケージ版です。" },
  { q: "ゲオのキャンペーンで上乗せされますか？", a: "ゲオの宅配買取では2027年1月3日まで、ゲームソフトの本数に応じて2本600円から15本6,500円まで上乗せされるキャンペーンを実施しています。1本だけを売る場合は対象外で、ほかのソフトと合わせて2本以上で対象になります。条件は「ゲオ買取キャンペーン」のページで整理しています。" },
];

export default function CallOfDutyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "コール オブ デューティの買取価格｜ゲオ・駿河屋の作品別比較", datePublished: '2026-12-13', dateModified: '2026-12-13', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "コール オブ デューティの買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            コール オブ デューティの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>MW4・BO7から旧作まで作品別にゲオ・駿河屋で比較【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            コール オブ デューティ（CoD）の買取価格は、{CHECKED}時点で最新作のModern Warfare 4（PS5）がゲオ5,000円・駿河屋4,500円でした。1つ前のBlack Ops 7（PS5）はゲオ1,000円・駿河屋1,200円で、次の作品が出ると価格が大きく下がる傾向があります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（ゲオ公式の宅配買取「買取価格検索」・駿河屋公式の買取検索で同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <GeoTakuhaiNotice />
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：高く売れるのは最新作だけ。旧作は駿河屋が高い</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>最新作：</span>Modern Warfare 4（PS5・2026年10月23日発売）はゲオ5,000円・駿河屋4,500円で、ゲオが500円高い結果でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>1〜3年前の作品：</span>Black Ops 7（2025年）は1,000〜1,200円、Black Ops 6・Modern Warfare III（2023〜2024年）は300〜1,000円です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>旧作：</span>Modern Warfare II・Vanguard・Cold Warはゲオで50〜100円でした。駿河屋ではModern Warfare II（PS4）が800円、Modern Warfare Remastered（PS4）が1,600円と、ゲオより高い商品があります。</li>
          </ul>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />作品別のゲオ・駿河屋の買取価格（12/13確認）</h2>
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
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>1作前は最新作の約5分の1：</span>PS5版のゲオ最高価格は、Modern Warfare 4（2026年10月発売）5,000円に対し、1作前のBlack Ops 7（2025年11月発売）は1,000円でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>旧作は駿河屋が高い：</span>両社に掲載のある9商品のうち、駿河屋が高い6商品・ゲオが高い1商品（MW4）・同額1商品（BO6のPS4版）で、駿河屋がメールにてお見積が1商品でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>限定デザインの本体・コントローラー：</span>ゲオでは、PS4 コール オブ デューティ ブラックオプス3／ワールドウォー2 リミテッドエディションの本体が17,000円、コラボデザインのDUALSHOCK4が2,000円でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>旧世代機の作品：</span>駿河屋ではPS3・Xbox 360版の多くが「メールにてお見積」でした。PS4版ゴースト（吹替版）は800円、廉価版は1,000円です。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext("https://buy.geo-online.co.jp/search/result/?word=%E3%82%B3%E3%83%BC%E3%83%AB%20%E3%82%AA%E3%83%96%20%E3%83%87%E3%83%A5%E3%83%BC%E3%83%86%E3%82%A3&sort=3", "ゲオ 宅配買取「買取価格検索」で「コール オブ デューティ」を検索した全24件")}、{ext("https://buy.geo-online.co.jp/search/result/?word=Call%20of%20Duty&sort=3", "同「Call of Duty」全14件")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=Call%20of%20Duty", "駿河屋 買取検索（ゲーム）で「Call of Duty」を検索した全107件")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B3%E3%83%BC%E3%83%AB%20%E3%82%AA%E3%83%96%20%E3%83%87%E3%83%A5%E3%83%BC%E3%83%86%E3%82%A3", "同「コール オブ デューティ」全144件")}（いずれも{CHECKED}確認）。ゲオは、商品の状態・在庫状況・更新のタイミングにより価格が変動する可能性があると案内しています。駿河屋の価格は状態の良い品の買取価格で、「メールにてお見積」は価格が掲載されていない商品です。比較・件数・差額は当サイトの集計です。
          </p>
        </section>

        <section className="mb-12" id="where">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る先を選ぶときのポイント</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>最新作：</span>価格が下がる前の早めの売却が有利です。今回の確認ではゲオが駿河屋より500円高い結果でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>1年以上前の作品：</span>駿河屋の方が高い商品が多く、ゲオでは50〜300円の商品もあります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>年齢の条件：</span>本シリーズには年齢区分の高い作品があり、買取の年齢条件は各社で異なります。<Link href="/knowledge/age-restriction/" style={linkStyle}>ゲーム買取の年齢制限</Link>をご確認ください。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオ：</span>宅配買取の価格検索で事前に最高価格が分かります。2027年1月3日までは、ゲームソフトを2本以上まとめると本数に応じた上乗せがあります（<Link href="/review/geo-campaign/" style={linkStyle}>ゲオ買取キャンペーン</Link>）。</li>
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
            <Link href="/software/ps5-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5ソフトの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>各社の買取価格の比較</p>
            </Link>
            <Link href="/software/elden-ring/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>エルデンリングの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>通常版と限定版でゲオ・駿河屋の高い側が逆転</p>
            </Link>
            <Link href="/hardware/ps4/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS4本体の買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>限定デザインの本体の扱い</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
