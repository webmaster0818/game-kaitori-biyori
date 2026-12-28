import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "3DSのタッチペンの型番と買取価格｜機種ごとに長さが違う（CTR-004・KTR-004・RED-004・JAN-004）【2026年12月】";
const DESCRIPTION = "3DSシリーズのタッチペンは機種ごとに型番と長さが違います。任天堂の取扱説明書3冊で型番・寸法を確認し、駿河屋の純正タッチペンの買取価格（New 3DS LL用RED-004 グレー2,300円など）をまとめました。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["3ds タッチペン", "3ds タッチペン 純正", "ktr-004", "red-004", "jan-004", "3ds タッチペン 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/3ds-touch-pen/' },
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
  { q: "New 3DSとNew 3DS LLのタッチペンは同じですか？", a: "違います。取扱説明書の仕様では、New 3DSのKTR-004が約76.5mm、New 3DS LLのRED-004が約86mmです。" },
  { q: "3DSのタッチペンの長さはどれくらいですか？", a: "3DSのCTR-004は伸ばした状態で約101mmです。New 3DSのKTR-004は約76.5mm、New 3DS LLのRED-004は約86mm、New 2DS LLのJAN-004は約69mmです。" },
  { q: "ほかの機種のタッチペンを使ってもいいですか？", a: "3DSとNew 3DSの取扱説明書は、タッチペンホルダーに専用タッチペン以外を差し込まないよう書いています。操作は付属のタッチペンかゲーム中に指定されたもので行うよう書かれています。" },
  { q: "3DSのタッチペンは売れますか？", a: "2026年12月28日の駿河屋の公式買取検索では、New 3DS LL用RED-004のグレーが2,300円、イエローが700円、2DS用FTR-004のレッド・ブルー・ラベンダーが各500円でした。ほかの多くは「メールにてお見積」です。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "3DSのタッチペンの型番と買取価格", datePublished: '2026-12-28', dateModified: '2026-12-28', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "ハード別", href: '/' }, { name: "3DSのタッチペン" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            3DSのタッチペンの型番と買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>機種ごとの純正タッチペンの長さ・駿河屋の買取価格【2026年12月28日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            3DSシリーズのタッチペンは、機種ごとに専用のものが本体のタッチペンホルダーに入っています。取扱説明書の仕様では、3DSのCTR-004は伸ばした状態で約101mm、New 3DSのKTR-004は約76.5mm、New 3DS LLのRED-004は約86mm、New 2DS LLのJAN-004は約69mmです。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月28日（取扱説明書の記載と買取価格は同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>3DSのタッチペンは、本体に合った型番のものを使います</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>型番は機種ごと：</span>3DSはCTR-004、New 3DSはKTR-004、New 3DS LLはRED-004、New 2DS LLはJAN-004です（取扱説明書のセット内容・仕様）。</li>
            <li>・<span className="font-bold" style={strong}>ほかの機種のペンを差し込まない：</span>3DSの取扱説明書は「専用タッチペン［CTR-004］以外を差し込まないでください」、New 3DSの取扱説明書も専用タッチペン以外を差し込まないよう書いています。</li>
            <li>・<span className="font-bold" style={strong}>操作に使うもの：</span>タッチスクリーンは、付属のタッチペンかゲーム中に指定されたもので操作します。ボールペンや金属などの硬いもの、爪を立てた操作はしないよう書かれています。</li>
            <li>・<span className="font-bold" style={strong}>買取価格：</span>駿河屋ではNew 3DS LL用RED-004のグレーが2,300円、イエローが700円、2DS用FTR-004の3色が各500円でした。多くは「メールにてお見積」です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>3DS LL（SPR-004）と2DS（FTR-004）の型番は、駿河屋の商品名の記載です（取扱説明書は今回確認していません）。</p>
        </section>

        <section className="mb-12" id="model">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />機種ごとの純正タッチペン（取扱説明書の記載）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>タッチペンの型番</th><th>長さ（仕様）</th><th>取扱説明書</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ニンテンドー3DS［CTR-001］"}</td><td className="text-sm">{"CTR-004"}</td><td className="text-sm">{"約101mm（伸ばした状態）"}</td><td className="text-sm">{"ニンテンドー3DS 取扱説明書"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー3DS［KTR-001］"}</td><td className="text-sm">{"KTR-004"}</td><td className="text-sm">{"約76.5mm"}</td><td className="text-sm">{"Newニンテンドー3DS・LL 取扱説明書"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー3DS LL［RED-001］"}</td><td className="text-sm">{"RED-004"}</td><td className="text-sm">{"約86mm"}</td><td className="text-sm">{"Newニンテンドー3DS・LL 取扱説明書"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー2DS LL［JAN-001］"}</td><td className="text-sm">{"JAN-004"}</td><td className="text-sm">{"約69mm"}</td><td className="text-sm">{"Newニンテンドー2DS LL 取扱説明書"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf", "ニンテンドー3DS 取扱説明書")}、{ext("https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf", "Newニンテンドー3DS・Newニンテンドー3DS LL 取扱説明書")}、{ext("https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf", "Newニンテンドー2DS LL 取扱説明書")}（いずれも任天堂サポートのPDF・2026年12月28日確認）。材質はいずれもプラスチック部（ABS・PE）と書かれています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>伸ばして使う3DS用：</span>3DSのCTR-004は、使用後に短くしてからタッチペンホルダーに差し込むよう書かれています。寸法の約101mmは伸ばした状態の値です。</li>
            <li>・<span className="font-bold" style={strong}>New 3DSとNew 3DS LLで別：</span>同じ取扱説明書で扱うNew 3DSとNew 3DS LLでも、タッチペンはKTR-004とRED-004で長さが違います。</li>
            <li>・<span className="font-bold" style={strong}>カバーの取り外しにも使う：</span>New 3DS・New 3DS LLは、microSDカードやバッテリーの交換のときに、タッチペンの取っ手の部分でバッテリーカバーを外すよう書かれています。</li>
          </ul>
        </section>
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />純正タッチペンの買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（駿河屋の記載）</th><th>型番</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Newニンテンドー3DS LL 純正タッチペン（グレー）"}</td><td className="text-sm">{"RED-004"}</td><td className="text-sm">{"2,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー3DS LL 純正タッチペン（イエロー）"}</td><td className="text-sm">{"RED-004"}</td><td className="text-sm">{"700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー3DS LL 純正タッチペン（ブラック）"}</td><td className="text-sm">{"RED-004"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"2DS用純正タッチペン（レッド／ブルー／ラベンダー）"}</td><td className="text-sm">{"FTR-004"}</td><td className="text-sm">{"各500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2DS用純正タッチペン（イエロー／グリーン／ライトブルー）"}</td><td className="text-sm">{"FTR-004"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドー3DS LL専用タッチペン（ホワイト／ブラック／RETRO NES EDITION）"}</td><td className="text-sm">{"SPR-004"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー2DS LLタッチペン 純正品（ブラック）"}</td><td className="text-sm">{"JAN-004"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"DSi LL用タッチペン［大］（イエロー／ワインレッド）"}</td><td className="text-sm">{"UTL-005"}</td><td className="text-sm">{"800円／300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"DS Lite用タッチペン（純正・各色）"}</td><td className="text-sm">{"USG-004"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E7%B4%94%E6%AD%A3%E3%82%BF%E3%83%83%E3%83%81%E3%83%9A%E3%83%B3&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「純正タッチペン」）")}・{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%BF%E3%83%83%E3%83%81%E3%83%9A%E3%83%B3%203DS&rankBy=purchase_price(int):descending", "同（「タッチペン 3DS」）")}（2026年12月28日確認）。「純正タッチペン」は該当80件のうち価格の高い順の上位60件、「タッチペン 3DS」は該当503件のうち上位60件を確認しました。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格が出るのは一部：</span>純正タッチペンは色ごとに別の商品として扱われ、同じRED-004でもグレー2,300円・イエロー700円・ブラックは見積と分かれていました。</li>
            <li>・<span className="font-bold" style={strong}>他社製・キャラクター品：</span>「タッチペン 3DS」の上位60件には、キャラクターのタッチペンが300〜800円で並びました（ドラえもんタッチペン2本セット 800円など）。</li>
            <li>・<span className="font-bold" style={strong}>本体と一緒に売る場合：</span>タッチペンは本体のセット内容に含まれます。本体の付属品の条件は申し込む店で確認します。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>3DS本体の買取価格は<Link href="/hardware/3ds/" style={linkStyle}>3DSの買取価格</Link>、タッチスクリーンが反応しないときは<Link href="/knowledge/3ds-touch-not-responding/" style={linkStyle}>3DSのボタン・タッチパネルが反応しないとき</Link>で説明しています。</p>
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
            <Link href="/hardware/3ds/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSの買取価格</p>
              <p className="text-xs" style={muted}>機種別の本体の相場</p>
            </Link>
            <Link href="/knowledge/3ds-touch-not-responding/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSのタッチパネルが反応しない</p>
              <p className="text-xs" style={muted}>補正の手順と保護シート</p>
            </Link>
            <Link href="/knowledge/3ds-charger-alternative/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSの充電器の代用</p>
              <p className="text-xs" style={muted}>使えるACアダプター</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
