import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "ダークソウルの買取価格｜TRILOGY BOX 42,000円・REMASTERED最高2,600円 ゲオ・駿河屋の買取価格を比較【2026年12月13日】";
const DESCRIPTION = "ダークソウル（DARK SOULS）シリーズの買取価格を、ゲオ宅配買取と駿河屋の公式買取検索で2026年12月13日に確認しました。REMASTERED・II・III・TRILOGY BOX・限定版PS4本体を比較しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ダークソウル 買取", "ダークソウル 買取価格", "DARK SOULS 買取", "ダークソウル トリロジーボックス 買取", "ダークソウル リマスタード 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/dark-souls/' },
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

// ゲオ宅配買取「ダークソウル」全24件・駿河屋 買取検索（category=2）「DARK SOULS」全53件のうち国内版を突き合わせ（2026-12-13 20時台確認）
const rows = [
  { name: "DARK SOULS TRILOGY BOX（PS4）", geo: "6,000円", sg: "42,000円", note: "駿河屋が36,000円高い" },
  { name: "DARK SOULS REMASTERED（Switch）", geo: "2,000円", sg: "2,600円", note: "駿河屋が600円高い" },
  { name: "DARK SOULS REMASTERED（PS4）", geo: "800円", sg: "1,300円", note: "駿河屋が500円高い" },
  { name: "DARK SOULS II -SCHOLAR OF THE FIRST SIN-（PS4）", geo: "1,500円", sg: "3,500円", note: "駿河屋は通常版。数量限定特典付は2,800円" },
  { name: "DARK SOULS III -THE FIRE FADES EDITION-（PS4）", geo: "1,000円", sg: "2,200円", note: "駿河屋は通常版。初回限定版は3,600円" },
  { name: "DARK SOULS III（PS4）", geo: "300円", sg: "400円", note: "駿河屋が100円高い" },
  { name: "DARK SOULS II コレクターズエディション（PS3）", geo: "50円", sg: "6,700円", note: "駿河屋が6,650円高い" },
  { name: "DARK SOULS II -SCHOLAR OF THE FIRST SIN-（PS3）", geo: "50円", sg: "1,800円", note: "駿河屋が1,750円高い" },
  { name: "PS4本体 DARK SOULS III Limited Edition 1TB（Cinder Knight ver.／ジェット・ブラック）", geo: "17,000円", sg: "32,000円", note: "ゲオはソフトの付属なしも同額" },
  { name: "DARK SOULS（PS3・1作目）", geo: "掲載なし", sg: "メールにてお見積", note: "駿河屋の ARTORIAS OF THE ABYSS EDITION（PS3）は2,200円" },
];

const faqs = [
  { q: "ダークソウルはいくらで売れますか？", a: "2026年12月13日時点で、REMASTEREDのSwitch版がゲオ2,000円・駿河屋2,600円、PS4版がゲオ800円・駿河屋1,300円、DARK SOULS III（PS4）がゲオ300円・駿河屋400円でした。いずれも状態の良い品の上限で、状態や更新のタイミングで変わります。" },
  { q: "TRILOGY BOXはどこで売ると高いですか？", a: "同日の確認では、駿河屋42,000円・ゲオ6,000円で、駿河屋が36,000円高い結果でした。" },
  { q: "限定版のPS4本体（DARK SOULS III Limited Edition）は売れますか？", a: "ゲオは1TBモデルを17,000円（ソフトの付属なしも同額）、駿河屋はCinder Knight ver.（ジェット・ブラック）1TBを32,000円で掲載していました。" },
  { q: "ダウンロード版は売れますか？", a: "ダウンロード版はアカウントに登録されるコンテンツで、パッケージのように中古として売ることはできません。売れるのはパッケージ版です。" },
  { q: "ゲオのキャンペーンで上乗せされますか？", a: "ゲオの宅配買取では2027年1月3日まで、ゲームソフトの本数に応じて2本600円から15本6,500円まで上乗せされるキャンペーンを実施しています。1本だけを売る場合は対象外で、ほかのソフトと合わせて2本以上で対象になります。条件は「ゲオ買取キャンペーン」のページで整理しています。" },
];

export default function DarkSoulsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ダークソウルの買取価格｜ゲオ・駿河屋の10商品を比較", datePublished: '2026-12-13', dateModified: '2026-12-13', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "ソフト別", href: '/' }, { name: "ダークソウルの買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ダークソウルの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>REMASTERED・II・III・TRILOGY BOX・限定版PS4本体をゲオ・駿河屋で比較【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ダークソウル（DARK SOULS）シリーズの買取価格は、{CHECKED}時点でREMASTEREDのSwitch版がゲオ2,000円・駿河屋2,600円、PS4版TRILOGY BOXがゲオ6,000円・駿河屋42,000円でした。両社に価格がある9商品はすべて駿河屋が高く、限定版ほど差が大きくなっています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（ゲオ公式の宅配買取「買取価格検索」・駿河屋公式の買取検索・フロム・ソフトウェア公式サイトの製品情報で同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <GeoTakuhaiNotice />
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：両社に価格がある9商品はすべて駿河屋が高い</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>TRILOGY BOX（PS4）：</span>駿河屋42,000円・ゲオ6,000円で、36,000円の差がありました。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>REMASTERED：</span>Switch版はゲオ2,000円・駿河屋2,600円、PS4版はゲオ800円・駿河屋1,300円です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS3版：</span>ゲオはDARK SOULS IIのコレクターズエディション・SCHOLAR OF THE FIRST SINとも50円、駿河屋は6,700円・1,800円でした。</li>
          </ul>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオ・駿河屋の買取価格（10商品・12/13確認）</h2>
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
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>限定版・セット品ほど差が大きい：</span>TRILOGY BOXは36,000円、DARK SOULS IIのコレクターズエディション（PS3）は6,650円、限定版PS4本体は15,000円、駿河屋の方が高い結果でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>通常版でも駿河屋が高い：</span>DARK SOULS III（PS4）は100円差ですが、REMASTERED・II・IIIのFIRE FADES EDITIONは500〜2,000円の差がありました。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>Xbox版：</span>駿河屋ではREMASTERED（Xbox One）2,200円、III THE FIRE FADES EDITION（Xbox One）4,500円で、同じ作品のPS4版より高い価格でした。ゲオの検索結果にXbox版はありませんでした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>定価との比較：</span>フロム・ソフトウェア公式の製品情報では、REMASTEREDのパッケージ版の価格を5,280円（税込）としています。Switch版の駿河屋2,600円は定価の約49%です（当サイトの計算）。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext("https://buy.geo-online.co.jp/search/result/?word=%E3%83%80%E3%83%BC%E3%82%AF%E3%82%BD%E3%82%A6%E3%83%AB&sort=3", "ゲオ 宅配買取「買取価格検索」で「ダークソウル」を検索した全24件")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=DARK%20SOULS", "駿河屋 買取検索（ゲーム）で「DARK SOULS」を検索した全53件")}（いずれも{CHECKED}確認）。ゲオは、商品の状態・在庫状況・更新のタイミングにより価格が変動する可能性があると案内しています。駿河屋の価格は状態の良い品の買取価格で、「メールにてお見積」は価格が掲載されていない商品です。比較・件数・差額は当サイトの集計です。
          </p>
        </section>

        <section className="mb-12" id="official">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />公式の発売日・価格（売る前の確認用）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル</th><th>発売日</th><th>公式の価格（税込）</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">DARK SOULS REMASTERED</td><td className="text-sm">2018年5月24日（PS4・Xbox One・Windows）／2018年10月18日（Switch）</td><td className="text-sm">5,280円（ダウンロード版4,730円）</td></tr>
                <tr><td className="text-sm font-bold">DARK SOULS II</td><td className="text-sm">2014年3月13日</td><td className="text-sm">8,172円</td></tr>
                <tr><td className="text-sm font-bold">DARK SOULS III</td><td className="text-sm">2016年3月24日（PS4・Xbox One）</td><td className="text-sm">8,173円（ダウンロード版7,623円）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>フロム・ソフトウェア公式の製品情報では、DARK SOULS IIのPS3・Xbox 360版のオンラインサービスは2024年3月31日をもって終了したと案内しています。PS3版を売る際は、オンライン要素が使えない点を前提に価格を比べてください。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：フロム・ソフトウェア公式 製品情報 {ext('https://www.fromsoftware.jp/jp/detail.html?csm=099', 'DARK SOULS REMASTERED')}・{ext('https://www.fromsoftware.jp/jp/detail.html?csm=092', 'DARK SOULS II')}・{ext('https://www.fromsoftware.jp/jp/detail.html?csm=097', 'DARK SOULS III')}（いずれも{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="where">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る先を選ぶときのポイント</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>TRILOGY BOX・限定版：</span>駿河屋とゲオの差が数千〜数万円になります。箱と付属品をそろえて売ることをおすすめします。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS3版：</span>ゲオは50円のため、駿河屋の価格を先に確認してください。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオ：</span>宅配買取の価格検索で事前に最高価格が分かります。2027年1月3日までは、ゲームソフトを2本以上まとめると本数に応じた上乗せがあります（<Link href="/review/geo-campaign/" style={linkStyle}>ゲオ買取キャンペーン</Link>）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>同じ開発元の作品：</span><Link href="/software/elden-ring/" style={linkStyle}>エルデンリングの買取価格</Link>では、通常版はゲオ・限定版は駿河屋が高い結果でした。</li>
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
            <Link href="/software/elden-ring/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>エルデンリングの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>通常版と限定版でゲオ・駿河屋の高い側が逆転</p>
            </Link>
            <Link href="/software/my-hero-academia/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>僕のヒーローアカデミアのゲーム買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>All’s Justice・One’s Justiceの買取価格</p>
            </Link>
            <Link href="/software/ps4-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS4ソフトの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>各社の買取価格の比較</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
