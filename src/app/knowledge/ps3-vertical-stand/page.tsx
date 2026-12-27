import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS3の縦置きのやり方｜初期型・薄型（CECH-2000〜4000）で違うスタンドの要否と純正スタンドの買取価格【2026年12月】";
const DESCRIPTION = "PS3を縦置きにするときに別売りのスタンドが要るかどうかを、PlayStation公式の取扱説明書で型番ごとに確認しました。純正のCECH-ZS1J・CECH-ZST1Jなど、縦置きスタンドの駿河屋の買取価格も載せています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps3 縦置き", "ps3 縦置きスタンド", "cech-zs1j", "cech-zst1j", "ps3 縦置き 初期型"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps3-vertical-stand/' },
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
  { q: "PS3を縦置きにするにはスタンドが必要ですか？", a: "薄型のCECH-2000・3000・4000系の取扱説明書は、縦置きにするときは別売りの専用縦置きスタンドを使うよう書いています。初期型の取扱説明書には縦置きスタンドの記載がありません。" },
  { q: "PS3の純正縦置きスタンドの型番は？", a: "駿河屋の登録では、CECH-ZS1J（2009年9月発売）と、「新型PS3専用」のCECH-ZST1J（2012年10月発売）があります。" },
  { q: "PS3の縦置きスタンドはいくらで売れますか？", a: "2026年12月28日の駿河屋の公式買取検索では、CECH-ZST1Jが2,000円、CECH-ZS1J サテン・シルバーが900円でした。" },
  { q: "縦置きと横置きは使用中に変えてもよいですか？", a: "取扱説明書は、ディスクを入れたまま移動させたり、置きかたを変えたりしないよう書いています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS3の縦置きのやり方と縦置きスタンドの要否", datePublished: '2026-12-28', dateModified: '2026-12-28', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "お役立ち", href: '/' }, { name: "PS3の縦置き" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS3の縦置きのやり方<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>型番ごとのスタンドの要否と縦置きスタンドの買取価格【2026年12月28日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS3は横置きと縦置きのどちらでも使えます。薄型のCECH-2000・3000・4000系の取扱説明書は、縦置きにするときは別売りの専用縦置きスタンドを使うよう書いています。初期型の取扱説明書には、縦置きスタンドについての記載がありません。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月28日（取扱説明書の記載と買取価格は同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>薄型のPS3を縦置きにするには、別売りの縦置きスタンドが必要です</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>初期型（CECH-A00〜L00など）：</span>取扱説明書は「横置き、縦置き以外の置きかたをしない」と注意していますが、縦置きスタンドの記載はありません。</li>
            <li>・<span className="font-bold" style={strong}>薄型（CECH-2000・3000系）：</span>「本体を縦置きにする場合は、別売りの縦置きスタンドが必要です」と書かれています。</li>
            <li>・<span className="font-bold" style={strong}>薄型（CECH-4000系）：</span>「縦置きにするときは、専用の縦置きスタンド（別売品）を使ってください」と書かれています。</li>
            <li>・<span className="font-bold" style={strong}>買取価格：</span>駿河屋では純正のCECH-ZST1J（新型PS3専用）が2,000円、CECH-ZS1J サテン・シルバーが900円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>型番は本体背面のラベルで確認できます。買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。</p>
        </section>

        <section className="mb-12" id="model">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />型番ごとの縦置きの記載（取扱説明書）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体の型番</th><th>取扱説明書の縦置きの記載</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"初期型（取扱説明書 PS3-00）"}</td><td className="text-sm">{"横置き、縦置き以外の置きかたをしない（縦置きスタンドの記載なし）"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-L00"}</td><td className="text-sm">{"横置き、縦置き以外の置きかたをしない（縦置きスタンドの記載なし）"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-2000A"}</td><td className="text-sm">{"縦置きにするときは、専用の縦置きスタンド（別売品）を使う。本体を縦置きにする場合は、別売りの縦置きスタンドが必要"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-3000A／3000B"}</td><td className="text-sm">{"縦置きにするときは、専用の縦置きスタンド（別売品）を使う。本体を縦置きにする場合は、別売りの縦置きスタンドが必要"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-4200B"}</td><td className="text-sm">{"縦置きにするときは、専用の縦置きスタンド（別売品）を使う"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_PS3-00-1.0_1_WEB.pdf", "PS3 初期型 取扱説明書（PS3-00）")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECHL00-2.40_1_WEB.pdf", "CECH-L00 取扱説明書")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECH-2000A-2.76_WEB.pdf", "CECH-2000A 取扱説明書")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECH-3000A_CECH-3000B-3.65_WEB.pdf", "CECH-3000A／3000B 取扱説明書")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECH-4200B-4.4_WEB.pdf", "CECH-4200B 取扱説明書")}（いずれもPlayStation公式の取扱説明書のページで公開・2026年12月28日確認）。各取扱説明書の「安全のために」と「準備する」の記載を当サイトで並べました。初期型とCECH-L00の取扱説明書に縦置きスタンドの記載がないことは、スタンドを使わない縦置きを保証するものではありません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>縦置き・横置き以外は不可：</span>どの型番も、横置き・縦置き以外の置きかたはけがや故障の原因になると注意しています。</li>
            <li>・<span className="font-bold" style={strong}>置きかたは使用中に変えない：</span>ディスクを入れたまま移動させたり、置きかたを変えたりしないよう書かれています。振動でディスクに傷が付いたり、故障の原因になったりするためです。</li>
            <li>・<span className="font-bold" style={strong}>本体の上に物を載せない：</span>CECH-4200Bの取扱説明書は、本体の上に乗ったり、物を載せたり、他の機器と積み重ねたりしないよう書いています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_PS3-00-1.0_1_WEB.pdf", "PS3 初期型 取扱説明書（PS3-00）")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECHL00-2.40_1_WEB.pdf", "CECH-L00 取扱説明書")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECH-2000A-2.76_WEB.pdf", "CECH-2000A 取扱説明書")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECH-3000A_CECH-3000B-3.65_WEB.pdf", "CECH-3000A／3000B 取扱説明書")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECH-4200B-4.4_WEB.pdf", "CECH-4200B 取扱説明書")}（いずれもPlayStation公式の取扱説明書のページで公開・2026年12月28日確認）。</p>
        </section>
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS3の縦置きスタンドの買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>商品名（駿河屋の記載）</th><th>区分</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CECH-ZST1J"}</td><td className="text-sm">{"新型PS3専用 縦置きスタンド チャコール・ブラック（2012年10月4日発売）"}</td><td className="text-sm">{"SIE"}</td><td className="text-sm">{"2,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-ZST1JLW"}</td><td className="text-sm">{"新型PS3専用 縦置きスタンド クラシック・ホワイト"}</td><td className="text-sm">{"SIE"}</td><td className="text-sm">{"2,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-ZST1U"}</td><td className="text-sm">{"北米版 新型PS3専用 縦置きスタンド チャコール・ブラック（国内版本体使用可）"}</td><td className="text-sm">{"SIE（北米版）"}</td><td className="text-sm">{"1,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-ZS1JSS"}</td><td className="text-sm">{"PS3専用縦置きスタンド サテン・シルバー"}</td><td className="text-sm">{"SIE"}</td><td className="text-sm">{"900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-ZS1"}</td><td className="text-sm">{"PS3専用縦置きスタンド（2009年9月3日発売）"}</td><td className="text-sm">{"SIE"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-ZS1JLW"}</td><td className="text-sm">{"PS3専用縦置きスタンド クラシック・ホワイト"}</td><td className="text-sm">{"SIE"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"HP3-22"}</td><td className="text-sm">{"イルミネーション縦置きスタンド3 ブラック"}</td><td className="text-sm">{"他社製"}</td><td className="text-sm">{"3,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CY-P3TS-BK"}</td><td className="text-sm">{"本体縦置きスタンド（旧型PS3用）"}</td><td className="text-sm">{"他社製"}</td><td className="text-sm">{"2,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"HP3-67"}</td><td className="text-sm">{"ワイヤレスコントローラ充電機能付縦置きスタンド 3"}</td><td className="text-sm">{"他社製"}</td><td className="text-sm">{"1,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ANS-P056"}</td><td className="text-sm">{"シンプル縦置きスタンド（PS3 4000型専用）"}</td><td className="text-sm">{"他社製"}</td><td className="text-sm">{"800円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E7%B8%A6%E7%BD%AE%E3%81%8D%E3%82%B9%E3%82%BF%E3%83%B3%E3%83%89&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「縦置きスタンド」）")}（2026年12月28日確認）。検索結果164件のうち、価格の高い順の上位60件（550円以上）に含まれたPS3用のスタンドを載せています。「メールにてお見積」は価格が掲載されていない商品です。「区分」は駿河屋の商品名と型番から当サイトで分けたものです。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>CECH-4000系用：</span>駿河屋の商品名で「新型PS3専用」とあるCECH-ZST1Jは2,000円で、PS3用の純正スタンドの中では最も高い掲載価格でした。</li>
            <li>・<span className="font-bold" style={strong}>CECH-2000・3000系用：</span>CECH-ZS1Jは、サテン・シルバーが900円、ほかの2商品は「メールにてお見積」でした。</li>
            <li>・<span className="font-bold" style={strong}>本体と別に査定：</span>縦置きスタンドはPS3本体の付属品ではないため、本体とは別の商品として査定されます。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>PS3本体の買取価格は<Link href="/hardware/ps3/" style={linkStyle}>PS3の買取価格</Link>、初期型の型番ごとの違いは<Link href="/hardware/ps3-first-model/" style={linkStyle}>PS3の初期型</Link>、付属品は<Link href="/knowledge/ps3-accessories/" style={linkStyle}>PS3の付属品一覧</Link>で説明しています。PS2・PS5の縦置きは<Link href="/knowledge/ps2-vertical-stand/" style={linkStyle}>PS2の縦置き</Link>と<Link href="/knowledge/ps5-vertical-stand/" style={linkStyle}>PS5の縦置き</Link>にまとめています。</p>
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
            <Link href="/hardware/ps3/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体の相場</p>
            </Link>
            <Link href="/hardware/ps3-first-model/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の初期型</p>
              <p className="text-xs" style={muted}>型番ごとの違いと買取価格</p>
            </Link>
            <Link href="/knowledge/ps2-vertical-stand/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS2の縦置き</p>
              <p className="text-xs" style={muted}>型番ごとの純正スタンド</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
