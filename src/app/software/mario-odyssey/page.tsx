import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "マリオオデッセイの買取価格｜ソフト2,000〜2,300円・旅のガイドブック付は駿河屋4,000円 ゲオ・駿河屋を比較【2026年12月13日】";
const DESCRIPTION = "スーパーマリオ オデッセイの買取価格を、ゲオ宅配買取と駿河屋の公式買取検索で2026年12月13日に確認しました。通常版・旅のガイドブック付・本体同梱セットと、駿河屋で買取している海外版の価格を比較しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["マリオオデッセイ 買取", "マリオオデッセイ 買取価格", "スーパーマリオ オデッセイ 買取", "マリオオデッセイ 売る"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/mario-odyssey/' },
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

// ゲオ宅配買取「マリオ オデッセイ」全4件・駿河屋 買取検索（category=2）「マリオ オデッセイ」全18件（2026-12-13 02時台確認）
const rows = [
  { name: "スーパーマリオ オデッセイ（Switch）", geo: "2,000円", sg: "2,300円", note: "駿河屋が300円高い" },
  { name: "スーパーマリオ オデッセイ 旅のガイドブック付（Switch）", geo: "2,000円", sg: "4,000円", note: "駿河屋が2,000円高い" },
  { name: "Nintendo Switch スーパーマリオ オデッセイセット（同梱版）", geo: "22,000円", sg: "—", note: "ゲオはソフト付きの同梱版" },
  { name: "Nintendo Switch スーパーマリオ オデッセイセット（ソフトなし）", geo: "15,000円（ソフトの付属は無し）", sg: "15,000円", note: "駿河屋の商品名は「Nintendo Switch本体 スーパーマリオ オデッセイセット」" },
  { name: "北米版 SUPER MARIO ODYSSEY（国内版本体動作可）", geo: "—", sg: "3,000円", note: "駿河屋のみ" },
  { name: "北米版 SUPER MARIO ODYSSEY STARTER PACK", geo: "—", sg: "4,600円", note: "駿河屋のみ" },
  { name: "ロシア版 SUPER MARIO ODYSSEY", geo: "—", sg: "3,500円", note: "駿河屋のみ" },
  { name: "アジア版 SUPER MARIO ODYSSEY", geo: "—", sg: "2,900円", note: "駿河屋のみ" },
  { name: "韓国版 SUPER MARIO ODYSSEY", geo: "—", sg: "1,600円", note: "駿河屋のみ" },
];

const faqs = [
  { q: "マリオオデッセイはいくらで売れますか？", a: "2026年12月13日時点で、通常版はゲオ宅配買取の最高価格2,000円・駿河屋2,300円でした。旅のガイドブック付は駿河屋が4,000円です。" },
  { q: "海外版も売れますか？", a: "駿河屋では北米版・EU版・アジア版・ロシア版・韓国版を買取しており、韓国版（1,600円）以外は国内版より高い価格でした。ゲオの価格検索には海外版の掲載がありませんでした。" },
  { q: "Switch本体とセットで売るのと、別々に売るのはどちらが高いですか？", a: "ゲオの価格検索では、オデッセイセットの同梱版が22,000円、ソフトの付属なしが15,000円でした。ソフトを別に売ると最高2,000〜2,300円のため、ゲオではセットのまま売る方が高くなります。" },
  { q: "ダウンロード版は売れますか？", a: "ダウンロード版はアカウントに登録されるコンテンツで、パッケージのように中古として売ることはできません。売れるのはパッケージ版です。" },
  { q: "ゲオのキャンペーンで上乗せされますか？", a: "ゲオの宅配買取では2027年1月3日まで、ゲームソフトの本数に応じて2本600円から15本6,500円まで上乗せされるキャンペーンを実施しています。1本だけを売る場合は対象外で、ほかのソフトと合わせて2本以上で対象になります。条件は「ゲオ買取キャンペーン」のページで整理しています。" },
];

export default function MarioOdysseyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "マリオオデッセイの買取価格｜ゲオ・駿河屋を比較", datePublished: '2026-12-13', dateModified: '2026-12-13', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "マリオオデッセイの買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            マリオオデッセイの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>通常版・旅のガイドブック付・同梱セット・海外版をゲオ・駿河屋で比較【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            スーパーマリオ オデッセイの買取価格は、{CHECKED}時点で通常版がゲオ2,000円・駿河屋2,300円でした。「旅のガイドブック付」は駿河屋が4,000円で、ゲオ（2,000円）の2倍です。任天堂の発表では累計3,106万本（2026年9月末時点）が販売されており、中古の流通が多いタイトルです。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（ゲオ公式の宅配買取「買取価格検索」・駿河屋公式の買取検索・任天堂 主要タイトル販売実績で同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <GeoTakuhaiNotice />
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：ソフトは駿河屋がやや高く、ガイドブック付は駿河屋が2倍</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>通常版：</span>ゲオ2,000円・駿河屋2,300円で、駿河屋が300円高い結果でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>旅のガイドブック付：</span>駿河屋4,000円に対しゲオは通常版と同じ2,000円です。ガイドブック付を持っている場合は、付属品をそろえて駿河屋で見積もると差が出ます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本体同梱セット：</span>Nintendo Switch スーパーマリオ オデッセイセットは、ゲオが同梱版22,000円・ソフトなし15,000円、駿河屋は本体15,000円でした。</li>
          </ul>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオ・駿河屋の買取価格（12/13確認）</h2>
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
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>海外版の多くは国内版より高い：</span>駿河屋では北米版3,000円・ロシア版3,500円・アジア版2,900円・EU版2,700〜3,000円（2商品）が、国内版2,300円を上回りました。韓国版は1,600円で国内版より低い価格です。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオは海外版の掲載なし：</span>ゲオの価格検索で「マリオ オデッセイ」を検索した4件は、すべて国内版のソフトと本体セットでした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>周辺機器も一部買取対象：</span>駿河屋ではキャリングケース（スーパーマリオ オデッセイエディション）がメールにてお見積、カードポケットmini（スーパーマリオオデッセイ）が300円でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>販売本数：</span>任天堂の「主要タイトル販売実績」では、Nintendo Switch向けの累計販売本数が3,106万本（2026年9月末時点）です。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext("https://buy.geo-online.co.jp/search/result/?word=%E3%83%9E%E3%83%AA%E3%82%AA%20%E3%82%AA%E3%83%87%E3%83%83%E3%82%BB%E3%82%A4&sort=3", "ゲオ 宅配買取「買取価格検索」で「マリオ オデッセイ」を検索した全4件")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%9E%E3%83%AA%E3%82%AA%20%E3%82%AA%E3%83%87%E3%83%83%E3%82%BB%E3%82%A4", "駿河屋 買取検索（ゲーム）で「マリオ オデッセイ」を検索した全18件")}、{ext("https://www.nintendo.co.jp/ir/finance/software/switch.html", "任天堂 IR「主要タイトル販売実績（Nintendo Switch）」")}（いずれも{CHECKED}確認）。ゲオは、商品の状態・在庫状況・更新のタイミングにより価格が変動する可能性があると案内しています。駿河屋の価格は状態の良い品の買取価格で、「メールにてお見積」は価格が掲載されていない商品です。比較・件数・差額は当サイトの集計です。
          </p>
        </section>

        <section className="mb-12" id="where">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る先を選ぶときのポイント</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ソフト単品：</span>通常版・ガイドブック付とも駿河屋が高い結果でした。ガイドブックは付属品として欠品がないか確認してから送ってください。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>同梱セットの本体：</span>ゲオはソフト付きの同梱版を22,000円としており、ソフトを外して売る場合（15,000円）より7,000円高くなっています。本体の売り方は<Link href="/hardware/switch/" style={linkStyle}>Switch本体の買取</Link>をご覧ください。</li>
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
            <Link href="/software/kimetsu-hinokami/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>鬼滅の刃 ヒノカミ血風譚の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>1と2・限定版の買取価格</p>
            </Link>
            <Link href="/software/minecraft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>マインクラフトの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>15商品をゲオと駿河屋で比較</p>
            </Link>
            <Link href="/hardware/switch/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switch本体の買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体の買取価格と売る前の準備</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
