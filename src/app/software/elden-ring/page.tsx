import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "エルデンリングの買取価格｜PS5版2,500円・コレクターズエディション最高20,000円 ゲオ・駿河屋13商品を比較【2026年12月13日】";
const DESCRIPTION = "エルデンリング（ELDEN RING）の買取価格を、ゲオ宅配買取と駿河屋の公式買取検索で2026年12月13日に確認しました。PS5・PS4・Switch 2版とSHADOW OF THE ERDTREE、NIGHTREIGN、コレクターズエディションの13商品を比較しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["エルデンリング 買取", "エルデンリング 買取価格", "ELDEN RING 買取", "エルデンリング コレクターズエディション 買取", "ナイトレイン 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/elden-ring/' },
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

// ゲオ宅配買取「ELDEN RING」全13件・駿河屋 買取検索（category=2）「ELDEN RING」全18件のうち国内版13商品を突き合わせ（2026-12-13 02時台確認）
const rows = [
  { name: "ELDEN RING（PS5）", geo: "2,500円", sg: "2,400円", note: "ゲオが100円高い" },
  { name: "ELDEN RING（PS4）", geo: "2,000円", sg: "1,600円", note: "ゲオが400円高い" },
  { name: "SHADOW OF THE ERDTREE EDITION（PS5）", geo: "2,500円", sg: "2,400円", note: "ゲオが100円高い" },
  { name: "SHADOW OF THE ERDTREE EDITION（PS4）", geo: "2,000円", sg: "1,300円", note: "ゲオが700円高い" },
  { name: "ELDEN RING NIGHTREIGN（PS5）", geo: "2,000円", sg: "1,800円", note: "ゲオが200円高い" },
  { name: "ELDEN RING NIGHTREIGN（PS4）", geo: "1,500円", sg: "2,500円", note: "駿河屋が1,000円高い" },
  { name: "ELDEN RING Tarnished Edition（Switch 2）", geo: "4,500円", sg: "4,600円", note: "駿河屋の特装版はメールにてお見積" },
  { name: "コレクターズエディション（PS5）", geo: "8,000円", sg: "20,000円", note: "駿河屋が12,000円高い" },
  { name: "コレクターズエディション（PS4）", geo: "7,000円", sg: "20,000円", note: "駿河屋が13,000円高い" },
  { name: "SHADOW OF THE ERDTREE コレクターズエディション ゲームディスク版（PS5）", geo: "4,500円", sg: "8,400円", note: "駿河屋が3,900円高い" },
  { name: "SHADOW OF THE ERDTREE コレクターズエディション ゲームディスク版（PS4）", geo: "6,500円", sg: "8,000円", note: "駿河屋が1,500円高い" },
  { name: "NIGHTREIGN コレクターズエディション（PS5）", geo: "15,000円", sg: "18,000円", note: "駿河屋が3,000円高い" },
  { name: "NIGHTREIGN コレクターズエディション（PS4）", geo: "14,000円", sg: "12,000円", note: "ゲオが2,000円高い" },
];

const faqs = [
  { q: "エルデンリングはいくらで売れますか？", a: "2026年12月13日時点で、PS5版はゲオ宅配買取の最高価格2,500円・駿河屋2,400円、PS4版はゲオ2,000円・駿河屋1,600円でした。いずれも状態の良い品の上限で、状態や更新のタイミングで変わります。" },
  { q: "コレクターズエディションはどこで売ると高いですか？", a: "同日の確認では、本編のコレクターズエディションは駿河屋がPS5版・PS4版とも20,000円で、ゲオ（PS5版8,000円・PS4版7,000円）を大きく上回りました。NIGHTREIGNのPS4版コレクターズエディションだけはゲオ（14,000円）が駿河屋（12,000円）より高い結果でした。" },
  { q: "ナイトレイン（NIGHTREIGN）の買取価格は？", a: "ゲオはPS5版2,000円・PS4版1,500円、駿河屋はPS5版1,800円・PS4版2,500円でした。PS4版は駿河屋の方が1,000円高くなっています。" },
  { q: "ダウンロード版は売れますか？", a: "ダウンロード版はアカウントに登録されるコンテンツで、パッケージのように中古として売ることはできません。売れるのはパッケージ版です。" },
  { q: "ゲオのキャンペーンで上乗せされますか？", a: "ゲオの宅配買取では2027年1月3日まで、ゲームソフトの本数に応じて2本600円から15本6,500円まで上乗せされるキャンペーンを実施しています。1本だけを売る場合は対象外で、ほかのソフトと合わせて2本以上で対象になります。条件は「ゲオ買取キャンペーン」のページで整理しています。" },
];

export default function EldenRingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "エルデンリングの買取価格｜ゲオ・駿河屋の13商品を比較", datePublished: '2026-12-13', dateModified: '2026-12-13', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "エルデンリングの買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            エルデンリングの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>PS5・PS4・Switch 2版と限定版13商品をゲオ・駿河屋で比較【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            エルデンリング（ELDEN RING）の買取価格は、{CHECKED}時点でPS5版がゲオ2,500円・駿河屋2,400円、PS4版がゲオ2,000円・駿河屋1,600円でした。通常版はゲオ、コレクターズエディションなどの限定版は駿河屋が高い傾向があり、売る商品によって売り先を分けると差が出ます。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（ゲオ公式の宅配買取「買取価格検索」・駿河屋公式の買取検索・ELDEN RING公式サイトで同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <GeoTakuhaiNotice />
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：通常版はゲオ、限定版は駿河屋が高い商品が多い</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>通常版：</span>本編・SHADOW OF THE ERDTREE EDITION・NIGHTREIGNのPS5／PS4版6商品のうち5商品で、ゲオの最高価格が駿河屋を上回りました（PS5版本編はゲオ2,500円・駿河屋2,400円）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>限定版：</span>コレクターズエディション6商品のうち5商品で駿河屋が高く、本編のコレクターズエディションは駿河屋20,000円に対しゲオはPS5版8,000円・PS4版7,000円でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>Switch 2版：</span>『ELDEN RING Tarnished Edition』はゲオ4,500円・駿河屋4,600円で、ほぼ同額です。</li>
          </ul>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオ・駿河屋の買取価格（13商品・12/13確認）</h2>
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
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>高い側が通常版と限定版で逆転：</span>通常版7商品（Switch 2版を含む）はゲオ高5・駿河屋高2、コレクターズエディション6商品はゲオ高1・駿河屋高5でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>差が最も大きいのは本編のコレクターズエディション：</span>PS4版は駿河屋20,000円・ゲオ7,000円で13,000円の差です。限定版は付属品の有無で査定が変わるため、箱と付属品をそろえて売ることをおすすめします。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>海外版は国内版より高い例がある：</span>駿河屋では「EU版 ELDEN RING（PS4・国内版本体動作可）」が5,500円で、国内版PS4の1,600円を上回っていました（同日確認）。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>定価との比較：</span>ELDEN RING公式サイトでは通常版の価格を9,240円（税込）としています。PS5版の買取最高2,500円は定価の約27%です。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext("https://buy.geo-online.co.jp/search/result/?word=ELDEN%20RING&sort=3", "ゲオ 宅配買取「買取価格検索」で「ELDEN RING」を検索した全13件")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=ELDEN%20RING", "駿河屋 買取検索（ゲーム）で「ELDEN RING」を検索した全18件")}、{ext("https://www.eldenring.jp/", "ELDEN RING公式サイトの商品情報")}（いずれも{CHECKED}確認）。ゲオは、商品の状態・在庫状況・更新のタイミングにより価格が変動する可能性があると案内しています。駿河屋の価格は状態の良い品の買取価格で、「メールにてお見積」は価格が掲載されていない商品です。比較・件数・差額は当サイトの集計です。
          </p>
        </section>

        <section className="mb-12" id="official">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />公式サイトの発売日・価格（売る前の確認用）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル</th><th>発売日</th><th>公式の価格（税込）</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">ELDEN RING（PS5／PS4／Xbox／Steam）</td><td className="text-sm">2022年2月25日</td><td className="text-sm">通常版 9,240円</td></tr>
                <tr><td className="text-sm font-bold">SHADOW OF THE ERDTREE（DLC）</td><td className="text-sm">2024年6月21日</td><td className="text-sm">DLC 4,400円／SHADOW OF THE ERDTREE EDITION 9,020円／COLLECTOR&apos;S EDITION（ゲームディスク版）43,780円</td></tr>
                <tr><td className="text-sm font-bold">ELDEN RING Tarnished Edition（Nintendo Switch 2）</td><td className="text-sm">2026年8月28日</td><td className="text-sm">9,020円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>公式サイトでは、本作のCEROを「D（17歳以上対象）」としています。買取の年齢条件は<Link href="/knowledge/age-restriction/" style={linkStyle}>ゲーム買取の年齢制限</Link>で解説しています。DLCをダウンロードで購入している場合、本編のディスクを売るとDLCも遊べなくなる点にご注意ください。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext('https://www.eldenring.jp/', 'ELDEN RING公式サイト')}（{CHECKED}確認）。NIGHTREIGNの価格は同サイトのトップに掲載がないため記載していません。</p>
        </section>

        <section className="mb-12" id="where">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る先を選ぶときのポイント</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>通常版を1本だけ売る：</span>ゲオの方が100〜700円高い商品が多くなっています（NIGHTREIGNのPS4版を除く）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>コレクターズエディション：</span>駿河屋の方が高い商品が多く、本編の限定版は12,000円以上の差がありました。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオ：</span>宅配買取の価格検索で事前に最高価格が分かります。2027年1月3日までは、ゲームソフトを2本以上まとめると本数に応じた上乗せがあります（<Link href="/review/geo-campaign/" style={linkStyle}>ゲオ買取キャンペーン</Link>）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>まとめ売り：</span>ほかのPS5ソフトと合わせて売る場合は<Link href="/software/ps5-soft/" style={linkStyle}>PS5ソフトの買取</Link>もご覧ください。</li>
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
            <Link href="/software/kimetsu-hinokami/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>鬼滅の刃 ヒノカミ血風譚の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>1と2・限定版の買取価格</p>
            </Link>
            <Link href="/software/call-of-duty/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>コール オブ デューティの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>シリーズ作品別の買取価格</p>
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
