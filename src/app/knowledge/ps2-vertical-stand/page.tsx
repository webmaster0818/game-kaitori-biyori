import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS2の縦置きのやり方｜型番ごとに使える純正縦置きスタンド（SCPH-10040・70110・90110）と買取価格【2026年12月】";
const DESCRIPTION = "PS2を縦置きにするときに使う純正スタンドを、PlayStation公式の取扱説明書で型番ごとに確認しました。薄型のSCPH-70000とSCPH-90000は使えるスタンドが違います。駿河屋の買取価格も載せています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps2 縦置き", "ps2 縦置きスタンド", "scph-10040", "scph-70110", "scph-90110", "ps2 縦置き 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps2-vertical-stand/' },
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
  { q: "PS2はスタンドなしで縦置きできますか？", a: "どの型番の取扱説明書も、縦置きにするときは別売りの専用縦置きスタンドを使うよう書いています。" },
  { q: "SCPH-70000にSCPH-10040は使えますか？", a: "使えません。SCPH-70000の取扱説明書は、SCPH-10040とSCPH-10220を本機に対応していない周辺機器としています。使うのはSCPH-70110です。" },
  { q: "SCPH-90000にSCPH-70110は使えますか？", a: "使えません。SCPH-90000のクイックリファレンスは、SCPH-70110を本機に対応していない周辺機器としています。使うのはSCPH-90110です。" },
  { q: "PS2の縦置きスタンドはいくらで売れますか？", a: "2026年12月28日の駿河屋の公式買取検索では、SCPH-10040の通常品が1,800円、SCPH-70110が700〜1,300円、SCPH-90110が2,500〜3,100円でした。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS2の縦置きのやり方と純正縦置きスタンドの型番", datePublished: '2026-12-28', dateModified: '2026-12-28', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "お役立ち", href: '/' }, { name: "PS2の縦置き" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS2の縦置きのやり方<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>型番ごとの純正縦置きスタンドと買取価格【2026年12月28日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS2は横置きと縦置きのどちらでも使えますが、縦置きにするときは本体の型番に合った別売りの純正縦置きスタンドを使うよう、取扱説明書に書かれています。厚型はSCPH-10040かSCPH-10220、薄型のSCPH-70000系はSCPH-70110、SCPH-90000はSCPH-90110です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月28日（取扱説明書の記載と買取価格は同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>PS2の縦置きは、本体の型番に合った純正スタンドを使います</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>厚型（SCPH-30000・50000など）：</span>SCPH-10040、またはハードディスクドライブ（外付型）対応のSCPH-10220を使います。</li>
            <li>・<span className="font-bold" style={strong}>薄型（SCPH-70000系）：</span>SCPH-70110を使います。SCPH-10040・SCPH-10220には対応していません。</li>
            <li>・<span className="font-bold" style={strong}>薄型（SCPH-90000）：</span>SCPH-90110を使います。SCPH-70110を含む従来のスタンドには対応していません。</li>
            <li>・<span className="font-bold" style={strong}>買取価格：</span>駿河屋ではSCPH-10040の通常品が1,800円、SCPH-90110が2,500〜3,100円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>型番は本体の底面のラベルで確認できます。買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。</p>
        </section>

        <section className="mb-12" id="model">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />型番ごとに使える縦置きスタンド（取扱説明書の記載）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体の型番</th><th>使う縦置きスタンド</th><th>使えないスタンド</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"SCPH-30000"}</td><td className="text-sm">{"SCPH-10040、SCPH-10220（ハードディスクドライブ（外付型）対応）"}</td><td className="text-sm">{"記載なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-50000"}</td><td className="text-sm">{"SCPH-10040、SCPH-10220（ハードディスクドライブ（外付型）対応）"}</td><td className="text-sm">{"記載なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-70000"}</td><td className="text-sm">{"SCPH-70110"}</td><td className="text-sm">{"SCPH-10040、SCPH-10220（横置きスタンドSCPH-10110も対応外）"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-90000"}</td><td className="text-sm">{"SCPH-90110"}</td><td className="text-sm">{"SCPH-10040、SCPH-10220、SCPH-70110（横置きスタンドSCPH-10110も対応外）"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-30000_WEB.pdf", "SCPH-30000 取扱説明書")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-50000_WEB.pdf", "SCPH-50000 取扱説明書")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-70000CB_WEB.pdf", "SCPH-70000 取扱説明書")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_1_WEB.pdf", "SCPH-90000 取扱説明書")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_2_WEB.pdf", "SCPH-90000 クイックリファレンス")}（いずれもPlayStation公式の取扱説明書のページで公開・2026年12月28日確認）。「使えないスタンド」は、SCPH-70000の取扱説明書45ページとSCPH-90000のクイックリファレンスにある「本機に対応していない周辺機器」の一覧から載せています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>薄型どうしでも共用できない：</span>SCPH-90000の取扱説明書は、PS2専用縦置きスタンドには本機に対応していないものがあるとして、新しく買うときはSCPH-90110を選ぶよう書いています。SCPH-70000の取扱説明書も同じように、SCPH-70110を選ぶよう書いています。</li>
            <li>・<span className="font-bold" style={strong}>縦置き・横置き以外は不可：</span>どの型番の取扱説明書も、横置き・縦置き以外の置きかたをすると、けがや故障の原因になると注意しています。</li>
            <li>・<span className="font-bold" style={strong}>置きかたは使用中に変えない：</span>ディスクを入れたまま移動させたり、置きかたを変えたりしないよう書かれています。振動でディスクに傷が付くおそれがあるためです。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-30000_WEB.pdf", "SCPH-30000 取扱説明書")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-50000_WEB.pdf", "SCPH-50000 取扱説明書")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-70000CB_WEB.pdf", "SCPH-70000 取扱説明書")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_1_WEB.pdf", "SCPH-90000 取扱説明書")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_2_WEB.pdf", "SCPH-90000 クイックリファレンス")}（いずれもPlayStation公式の取扱説明書のページで公開・2026年12月28日確認）。</p>
        </section>
        <section className="mb-12" id="note">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />縦置きで使うときの注意（厚型）</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>8cmのCD：</span>SCPH-30000・50000の取扱説明書は、縦置きのまま8cmCD（シングルCD）を再生するときは、別売りのアダプター（CSA-8など）を使うよう書いています。アダプターを付けずに使うと、本体内部でディスクが破損し、けがや故障の原因になるとしています。</li>
            <li>・<span className="font-bold" style={strong}>8cmのDVD：</span>SCPH-50000の取扱説明書は、8cmのDVDビデオ・DVD-RWを再生するときは、必ず横置きで使うよう書いています。</li>
            <li>・<span className="font-bold" style={strong}>通風孔：</span>壁から10cm以上離し、背面と前面の通風孔をふさがないよう書かれています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-30000_WEB.pdf", "SCPH-30000 取扱説明書")}、{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-50000_WEB.pdf", "SCPH-50000 取扱説明書")}（2026年12月28日確認）。</p>
        </section>
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS2の純正縦置きスタンドの買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>商品名（駿河屋の記載）</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"SCPH-10040"}</td><td className="text-sm">{"PlayStation2専用 縦置きスタンド（2000年3月4日発売）"}</td><td className="text-sm">{"1,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-10040"}</td><td className="text-sm">{"縦置きスタンド ミッドナイト・ブルー"}</td><td className="text-sm">{"2,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-10040"}</td><td className="text-sm">{"縦置きスタンド ゼン・ブラック／アストラル・ブルー／パール・ホワイト"}</td><td className="text-sm">{"各2,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-10040"}</td><td className="text-sm">{"縦置きスタンド サクラ"}</td><td className="text-sm">{"4,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-10040"}</td><td className="text-sm">{"ヨーロピアンオートモービル・カラーコレクション 縦置きスタンド（スノー・ホワイト）"}</td><td className="text-sm">{"4,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-10040"}</td><td className="text-sm">{"ヨーロピアンオートモービル・カラーコレクション 縦置きスタンド（メタリック・シルバー）"}</td><td className="text-sm">{"25,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-10220"}</td><td className="text-sm">{"縦置きスタンド（ハードディスクドライブ（外付型）対応）"}</td><td className="text-sm">{"2,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-10220"}</td><td className="text-sm">{"同 セラミック・ホワイト／ミッドナイトブラック"}</td><td className="text-sm">{"2,300円／2,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-70110"}</td><td className="text-sm">{"縦置きスタンド セラミック・ホワイト／チャコール・ブラック"}</td><td className="text-sm">{"1,300円／1,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-70110"}</td><td className="text-sm">{"縦置きスタンド（サテン・シルバー）"}</td><td className="text-sm">{"700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-90110"}</td><td className="text-sm">{"縦置きスタンド チャコール・ブラック"}</td><td className="text-sm">{"3,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-90110"}</td><td className="text-sm">{"縦置きスタンド セラミック・ホワイト／サテン・シルバー"}</td><td className="text-sm">{"各2,500円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E7%B8%A6%E7%BD%AE%E3%81%8D%E3%82%B9%E3%82%BF%E3%83%B3%E3%83%89&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「縦置きスタンド」）")}（2026年12月28日確認）。検索結果164件のうち、価格の高い順の上位60件（550円以上）に含まれたSIE純正のPS2用スタンドを載せています。「メールにてお見積」の商品と、上位60件に入らなかった商品は含みません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>SCPH-90110が高め：</span>薄型の最終型SCPH-90000用のSCPH-90110は2,500〜3,100円で、SCPH-70110（700〜1,300円）より高い掲載価格でした。</li>
            <li>・<span className="font-bold" style={strong}>限定色：</span>SCPH-10040の限定色は、通常品の1,800円より高い掲載価格が多く、メタリック・シルバーは25,000円でした。</li>
            <li>・<span className="font-bold" style={strong}>本体と別に査定：</span>縦置きスタンドはPS2本体の付属品ではないため、本体とは別の商品として査定されます。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>PS2本体の買取価格は<Link href="/hardware/ps2/" style={linkStyle}>PS2の買取価格</Link>、純正コントローラーは<Link href="/hardware/ps2-controller/" style={linkStyle}>PS2のコントローラーの買取価格</Link>で説明しています。PS3・PS5の縦置きは<Link href="/knowledge/ps3-vertical-stand/" style={linkStyle}>PS3の縦置き</Link>と<Link href="/knowledge/ps5-vertical-stand/" style={linkStyle}>PS5の縦置き</Link>にまとめています。</p>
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
            <Link href="/hardware/ps2/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS2の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体の相場</p>
            </Link>
            <Link href="/hardware/ps2-memory-card/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS2のメモリーカード</p>
              <p className="text-xs" style={muted}>型番別の買取価格</p>
            </Link>
            <Link href="/knowledge/ps3-vertical-stand/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の縦置き</p>
              <p className="text-xs" style={muted}>型番ごとのスタンドと買取価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
