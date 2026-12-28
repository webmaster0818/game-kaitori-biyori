import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "3DSの充電器の代用はどれが使える？｜DSi・3DSのACアダプターは可、DS Liteは不可【2026年12月】";
const DESCRIPTION = "3DSシリーズの充電に使えるACアダプターを、任天堂の取扱説明書3冊で確認しました。DSi・DSi LL・3DSに付属のACアダプター（WAP-002）は使えますが、DS・DS Lite付属のものは使えません。充電台と駿河屋の買取価格も載せています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["3ds 充電器 代用", "3ds 充電器", "3ds acアダプター", "wap-002", "3ds 充電器 dsi", "new3ds 充電器"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/3ds-charger-alternative/' },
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
  { q: "DSiの充電器で3DSは充電できますか？", a: "できます。New 3DS・New 2DS LLの取扱説明書は、3DS・DSi・DSi LLに付属のACアダプターでも充電できると書いています。3DSの取扱説明書も、ACアダプター［WAP-002(JPN)］をDSi・DSi LLに使う機器として挙げています。" },
  { q: "DS Liteの充電器で3DSは充電できますか？", a: "できません。New 3DS・New 2DS LLの取扱説明書の表で、DS・DS Lite付属のACアダプターは「×」になっています。" },
  { q: "New 3DSに充電器は付いていますか？", a: "付いていません。New 3DS・New 3DS LL・New 2DS LLの取扱説明書は、充電には別売のACアダプター［WAP-002(JPN)］が必要と書いています。" },
  { q: "3DSの純正ACアダプターは売れますか？", a: "2026年12月28日の駿河屋の公式買取検索では、純正のACアダプター［WAP-002(JPN)］は価格が表示されず「メールにてお見積」でした。New 3DS用の充電台は1,300〜3,800円の掲載がありました。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "3DSの充電器の代用に使えるACアダプター", datePublished: '2026-12-28', dateModified: '2026-12-28', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "お役立ち", href: '/' }, { name: "3DSの充電器の代用" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            3DSの充電器の代用はどれが使える？<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>対応するACアダプターと充電台・買取価格【2026年12月28日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            3DSシリーズの充電に使えるのは、ACアダプター［WAP-002(JPN)］です。New 3DS・New 3DS LL・New 2DS LLの取扱説明書は、3DS・2DS・DSi・DSi LLに付属のACアダプターでも充電できる一方、DS・DS Lite付属のACアダプターは使えないと表で示しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月28日（取扱説明書の記載と買取価格は同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>3DSの充電器の代用は、WAP-002と3DS・DSi付属のACアダプターなら使えます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>使える：</span>ACアダプター［WAP-002(JPN)］のほか、3DS・2DS・DSi・DSi LLに付属のACアダプターでも充電できると、New系の取扱説明書に書かれています。</li>
            <li>・<span className="font-bold" style={strong}>使えない：</span>DS・DS Liteに付属のACアダプターは、New系の取扱説明書の表で「×」になっています。</li>
            <li>・<span className="font-bold" style={strong}>New系は別売：</span>New 3DS・New 3DS LL・New 2DS LLにはACアダプターが付属していません。充電には別売のACアダプター［WAP-002(JPN)］が必要です。</li>
            <li>・<span className="font-bold" style={strong}>他社製：</span>取扱説明書は、対応していないACアダプターを使うと火災・発熱・破裂・感電・故障の原因になる可能性があるとして、対応したものを使うよう書いています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>3DS LL・2DSの取扱説明書は今回確認していません。他社製の充電器が使えるかどうかは、任天堂の取扱説明書には書かれていないため、各メーカーの説明をご確認ください。</p>
        </section>

        <section className="mb-12" id="table">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />3DSシリーズに使えるACアダプター（取扱説明書の記載）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ACアダプター</th><th>New 3DS・New 3DS LL</th><th>New 2DS LL</th><th>3DS</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ACアダプター［WAP-002(JPN)］（別売品）"}</td><td className="text-sm">{"使える（別売品として案内）"}</td><td className="text-sm">{"使える（別売品として案内）"}</td><td className="text-sm">{"使える（セット内容に含まれる）"}</td></tr>
                <tr><td className="font-bold text-sm">{"3DS・DSi・DSi LLに付属のACアダプター"}</td><td className="text-sm">{"使える"}</td><td className="text-sm">{"使える（2DS付属のものも可）"}</td><td className="text-sm">{"WAP-002(JPN)の対応機器にDSi・DSi LLを記載"}</td></tr>
                <tr><td className="font-bold text-sm">{"DS・DS Liteに付属のACアダプター"}</td><td className="text-sm">{"使えない（×）"}</td><td className="text-sm">{"使えない（×）"}</td><td className="text-sm">{"記載なし"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf", "ニンテンドー3DS 取扱説明書")}、{ext("https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf", "Newニンテンドー3DS・Newニンテンドー3DS LL 取扱説明書")}、{ext("https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf", "Newニンテンドー2DS LL 取扱説明書")}（いずれも任天堂サポートのPDF・2026年12月28日確認）。3DSの取扱説明書は、ACアダプター［WAP-002(JPN)］を使う機器として、ニンテンドー3DS［CTR-001(JPN)］、3DS専用充電台［CTR-007］、DSi LL［UTL-001(JPN)］、DSi［TWL-001(JPN)］、ニンテンドーWi-Fiネットワークアダプタ［WAP-001］を挙げています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>見分け方：</span>ACアダプターに書かれた型番で確かめます。取扱説明書で使えるとされている型番はWAP-002(JPN)です。</li>
            <li>・<span className="font-bold" style={strong}>充電の目安：</span>New 3DS・New 3DS LLと3DSの取扱説明書の仕様では、充電時間はいずれも約3時間30分です。5〜35℃の場所で充電するよう書かれています。</li>
            <li>・<span className="font-bold" style={strong}>充電できないとき：</span>ランプの見え方やバッテリーの交換は<Link href="/knowledge/3ds-not-charging/" style={linkStyle}>3DSが充電できないときの対処</Link>で説明しています。</li>
          </ul>
        </section>
        <section className="mb-12" id="stand">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />充電台は機種ごとに専用</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>取扱説明書に書かれた充電台</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"3DS"}</td><td className="text-sm">{"ニンテンドー3DS専用充電台［CTR-007］（セット内容に含まれる）"}</td></tr>
                <tr><td className="font-bold text-sm">{"New 3DS"}</td><td className="text-sm">{"Newニンテンドー3DS充電台［KTR-007］（別売）"}</td></tr>
                <tr><td className="font-bold text-sm">{"New 3DS LL"}</td><td className="text-sm">{"Newニンテンドー3DS LL充電台［RED-007］（別売）"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf", "ニンテンドー3DS 取扱説明書")}、{ext("https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf", "Newニンテンドー3DS・Newニンテンドー3DS LL 取扱説明書")}、{ext("https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf", "Newニンテンドー2DS LL 取扱説明書")}（いずれも任天堂サポートのPDF・2026年12月28日確認）。</p>
          <p className="text-sm mt-4" style={muted}>充電台は機種ごとに型番が分かれています。3DSの取扱説明書は、ACアダプター［WAP-002(JPN)］を使う機器に3DS専用充電台［CTR-007］を挙げています。</p>
        </section>
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ACアダプター・充電台の買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（駿河屋の記載）</th><th>型番</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ACアダプタ［WAP-002(JPN)］（DSi・DSiLL・3DS・3DSLL・NEW3DS・NEW3DSLL用）"}</td><td className="text-sm">{"WAP-002"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"充電台 ブラック（New3DS LL用）"}</td><td className="text-sm">{"RED-A-CDKA"}</td><td className="text-sm">{"4,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"充電台 ホワイト（New3DS用）"}</td><td className="text-sm">{"KTR-A-CDWA"}</td><td className="text-sm">{"3,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"充電台 ミント（New3DS用）"}</td><td className="text-sm">{"KTR-A-CDBA"}</td><td className="text-sm">{"1,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"充電台 ピンク（New3DS用）"}</td><td className="text-sm">{"KTR-A-CDPA"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドー3DS LL専用 充電台"}</td><td className="text-sm">{"SPR-007"}</td><td className="text-sm">{"3,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"3DS LL専用 カラー充電台（レッド／グリーン／ホワイト／イエロー／ブルー）"}</td><td className="text-sm">{"SPR-007"}</td><td className="text-sm">{"3,000円／1,800円／1,500円／1,400円／1,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"充電台 ニンテンドー3DS専用"}</td><td className="text-sm">{"CTR-007"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"他社製のACアダプター（2ポートUSB ACアダプタなど）"}</td><td className="text-sm">{"—"}</td><td className="text-sm">{"300〜900円（価格の出ている6商品）。ほかの多くはメールにてお見積"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=3DS%20AC%E3%82%A2%E3%83%80%E3%83%97%E3%82%BF%E3%83%BC&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「3DS ACアダプター」）")}・{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=3DS%20%E5%85%85%E9%9B%BB%E5%8F%B0&rankBy=purchase_price(int):descending", "同（「3DS 充電台」）")}（2026年12月28日確認）。「3DS ACアダプター」は該当85件のうち価格の高い順の上位60件、「3DS 充電台」は該当40件すべてを確認し、本体・カバー類を除いて載せています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>純正ACアダプターは見積：</span>純正のWAP-002(JPN)は、この日の駿河屋では価格が表示されず「メールにてお見積」でした。</li>
            <li>・<span className="font-bold" style={strong}>充電台は色で差：</span>同じNew3DS用の充電台でも、ホワイト3,800円・ミント1,300円と、色によって掲載価格が違いました。</li>
            <li>・<span className="font-bold" style={strong}>本体と一緒に売る場合：</span>3DSはセット内容に充電台とACアダプターが含まれます。New系はもともとACアダプターが付属していません。付属品の扱いは申し込む店の条件で確認します。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>3DS本体の買取価格は<Link href="/hardware/3ds/" style={linkStyle}>3DSの買取価格</Link>で説明しています。</p>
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
            <Link href="/knowledge/3ds-not-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSが充電できない</p>
              <p className="text-xs" style={muted}>ランプの見分け方と交換バッテリー</p>
            </Link>
            <Link href="/knowledge/3ds-sd-card-not-read/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSがSDカードを認識しない</p>
              <p className="text-xs" style={muted}>対応容量とスロットの位置</p>
            </Link>
            <Link href="/hardware/3ds/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSの買取価格</p>
              <p className="text-xs" style={muted}>機種別の本体の相場</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
