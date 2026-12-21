import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "鬼滅の刃 ヒノカミ血風譚の買取価格｜2のSwitch版3,000円・限定版3,900〜4,000円 ゲオ・駿河屋11商品を比較【2026年12月13日】";
const DESCRIPTION = "鬼滅の刃 ヒノカミ血風譚・ヒノカミ血風譚2の買取価格を、ゲオ宅配買取と駿河屋の公式買取検索で2026年12月13日に確認しました。Switch 2・Switch・PS5・PS4版とフィギュアマルチスタンド付き数量限定版の11商品を比較しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["鬼滅の刃 ヒノカミ血風譚 買取", "ヒノカミ血風譚2 買取", "ヒノカミ血風譚 買取価格", "鬼滅の刃 ゲーム 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/kimetsu-hinokami/' },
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

// ゲオ宅配買取「ヒノカミ血風譚」全11件・駿河屋 買取検索（category=2）「ヒノカミ血風譚」全12件のうち国内版11商品を突き合わせ（2026-12-13 02時台確認）
const rows = [
  { name: "ヒノカミ血風譚2 フィギュアマルチスタンド付き数量限定版（Switch）", geo: "4,000円", sg: "3,900円", note: "ゲオが100円高い" },
  { name: "ヒノカミ血風譚2（Switch）", geo: "3,000円", sg: "2,200円", note: "ゲオが800円高い" },
  { name: "ヒノカミ血風譚2 Switch 2 Edition＋「無限城編 第一章」キャラクターパス", geo: "2,500円", sg: "3,800円", note: "駿河屋が1,300円高い" },
  { name: "ヒノカミ血風譚2（PS4）", geo: "1,300円", sg: "2,100円", note: "駿河屋が800円高い" },
  { name: "ヒノカミ血風譚2 フィギュアマルチスタンド付き数量限定版（PS5）", geo: "1,000円", sg: "3,000円", note: "駿河屋が2,000円高い" },
  { name: "ヒノカミ血風譚2（PS5）", geo: "500円", sg: "1,300円", note: "駿河屋が800円高い" },
  { name: "ヒノカミ血風譚 フィギュアマルチスタンド付き数量限定版（Switch）", geo: "1,000円", sg: "1,600円", note: "駿河屋が600円高い" },
  { name: "ヒノカミ血風譚（Switch）", geo: "1,000円", sg: "メールにてお見積", note: "" },
  { name: "ヒノカミ血風譚 フィギュアマルチスタンド付き数量限定版（PS4）", geo: "100円", sg: "800円", note: "駿河屋が700円高い" },
  { name: "ヒノカミ血風譚（PS4）", geo: "50円", sg: "500円", note: "駿河屋が450円高い" },
  { name: "ヒノカミ血風譚（PS5）", geo: "50円", sg: "メールにてお見積", note: "" },
];

const faqs = [
  { q: "ヒノカミ血風譚2はいくらで売れますか？", a: "2026年12月13日時点で、Switch版通常版はゲオ宅配買取の最高価格3,000円・駿河屋2,200円、PS4版はゲオ1,300円・駿河屋2,100円、PS5版はゲオ500円・駿河屋1,300円でした。" },
  { q: "1作目のヒノカミ血風譚はまだ売れますか？", a: "売れますが価格は下がっています。ゲオはSwitch版1,000円・PS4版とPS5版50円、駿河屋はPS4版500円で、Switch版とPS5版はメールにてお見積でした。" },
  { q: "フィギュアマルチスタンド付き数量限定版はどこが高いですか？", a: "2のSwitch版はゲオ4,000円・駿河屋3,900円でほぼ同額、2のPS5版は駿河屋3,000円・ゲオ1,000円で駿河屋が高い結果でした。" },
  { q: "ダウンロード版は売れますか？", a: "ダウンロード版はアカウントに登録されるコンテンツで、パッケージのように中古として売ることはできません。売れるのはパッケージ版です。" },
  { q: "ゲオのキャンペーンで上乗せされますか？", a: "ゲオの宅配買取では2027年1月3日まで、ゲームソフトの本数に応じて2本600円から15本6,500円まで上乗せされるキャンペーンを実施しています。1本だけを売る場合は対象外で、ほかのソフトと合わせて2本以上で対象になります。条件は「ゲオ買取キャンペーン」のページで整理しています。" },
];

export default function KimetsuHinokamiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "鬼滅の刃 ヒノカミ血風譚の買取価格｜ゲオ・駿河屋の11商品を比較", datePublished: '2026-12-13', dateModified: '2026-12-13', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "鬼滅の刃 ヒノカミ血風譚の買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            鬼滅の刃 ヒノカミ血風譚の買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>1と2・限定版の11商品をゲオ・駿河屋で比較【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            鬼滅の刃 ヒノカミ血風譚2の買取価格は、{CHECKED}時点でSwitch版通常版がゲオ3,000円・駿河屋2,200円、PS4版がゲオ1,300円・駿河屋2,100円でした。1作目はゲオで50〜1,000円まで下がっており、駿河屋の方が高い商品が多くなっています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（ゲオ公式の宅配買取「買取価格検索」・駿河屋公式の買取検索・ゲーム「鬼滅の刃 ヒノカミ血風譚2」公式サイトで同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <GeoTakuhaiNotice />
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：2のSwitch版はゲオ、PS版と1作目は駿河屋が高い</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ヒノカミ血風譚2（Switch）：</span>通常版はゲオ3,000円・駿河屋2,200円でゲオが高く、フィギュアマルチスタンド付き数量限定版はゲオ4,000円・駿河屋3,900円でほぼ同額です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ヒノカミ血風譚2（PS5・PS4・Switch 2）：</span>PS5通常版はゲオ500円・駿河屋1,300円、Switch 2 Edition＋キャラクターパスはゲオ2,500円・駿河屋3,800円で、駿河屋が高い結果でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>1作目：</span>ゲオではPS4・PS5版が50円、Switch版が1,000円で、駿河屋はPS4版500円・限定版800〜1,600円でした。</li>
          </ul>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオ・駿河屋の買取価格（11商品・12/13確認）</h2>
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
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>11商品の内訳：</span>駿河屋が高い7商品・ゲオが高い2商品（いずれも2のSwitch版）・駿河屋がメールにてお見積2商品でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>同じ2でも機種で差が大きい：</span>ゲオの通常版はSwitch版3,000円・PS4版1,300円・PS5版500円で、Switch版はPS5版の6倍でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>限定版の定価との比較：</span>公式サイトでは、2のフィギュアマルチスタンド付き数量限定版（PS5）を14,960円（税込）、パッケージ通常版（PS4・PS5）を8,360円（税込）としています。PS5の限定版の買取最高は駿河屋の3,000円で、定価の約20%です。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>海外版：</span>駿河屋では「アジア版 鬼滅之刃 火之神血風譚（Switch・国内版本体動作可）」が3,500円で、国内版Switchの1作目（メールにてお見積）より価格が付いていました。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext("https://buy.geo-online.co.jp/search/result/?word=%E3%83%92%E3%83%8E%E3%82%AB%E3%83%9F%E8%A1%80%E9%A2%A8%E8%AD%9A&sort=3", "ゲオ 宅配買取「買取価格検索」で「ヒノカミ血風譚」を検索した全11件")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%92%E3%83%8E%E3%82%AB%E3%83%9F%E8%A1%80%E9%A2%A8%E8%AD%9A", "駿河屋 買取検索（ゲーム）で「ヒノカミ血風譚」を検索した全12件")}、{ext("https://game.kimetsu.com/hinokami2/", "ゲーム「鬼滅の刃 ヒノカミ血風譚2」公式サイトの商品情報")}（いずれも{CHECKED}確認）。ゲオは、商品の状態・在庫状況・更新のタイミングにより価格が変動する可能性があると案内しています。駿河屋の価格は状態の良い品の買取価格で、「メールにてお見積」は価格が掲載されていない商品です。比較・件数・差額は当サイトの集計です。
          </p>
        </section>

        <section className="mb-12" id="where">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る先を選ぶときのポイント</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>2のSwitch版：</span>ゲオが駿河屋より100〜800円高い結果でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>2のPS版・Switch 2 Edition・1作目：</span>駿河屋の方が450〜2,000円高い商品が多く、ゲオでは50〜100円の商品もあります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>限定版：</span>フィギュアマルチスタンドや特典の欠品は減額や買取不可の対象になり得ます。付属品をそろえて送ってください。</li>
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
            <Link href="/software/mario-odyssey/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>マリオオデッセイの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>国内版・海外版・同梱版の買取価格</p>
            </Link>
            <Link href="/software/elden-ring/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>エルデンリングの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>通常版と限定版でゲオ・駿河屋の高い側が逆転</p>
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
