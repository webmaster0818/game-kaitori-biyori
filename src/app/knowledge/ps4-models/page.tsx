import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS4の型番の違い｜CUH-1000〜2200（通常）とCUH-7000〜7200（Pro）の仕様を取扱説明書で比較、型番別の買取価格【2026年12月】";
const DESCRIPTION = "PS4の型番ごとの違いを、PlayStation公式の取扱説明書9冊の「主な仕様」で比較しました。消費電力・重さ・Wi-Fi・光デジタル出力・USBの数の違いと、駿河屋の型番別の買取価格を載せています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps4 型番 違い", "ps4 型番", "cuh-2200 違い", "ps4 pro 型番", "ps4 薄型 違い"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps4-models/' },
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
  { q: "PS4の型番はどこで確認できますか？", a: "本体のラベルや外箱に「CUH-」で始まる型番が書かれています。CUH-1000〜1200が初期型、CUH-2000〜2200が薄型、CUH-7000〜7200がPS4 Proです。" },
  { q: "薄型のPS4に光デジタル出力はありますか？", a: "取扱説明書の「主な仕様」では、CUH-2000A・2100A・2200Aに光デジタル出力端子の記載がありません。初期型とProにはあります。" },
  { q: "PS4とPS4 Proの違いは？", a: "取扱説明書の仕様では、GPUの性能がPS4（1.84 TFLOPS）に対してProは4.20 TFLOPSで、USB端子が3つあります。最大消費電力は300〜310Wと大きく、質量も約3.2〜3.3kgです。" },
  { q: "型番でいちばん高く売れるのはどれですか？", a: "2026年12月28日の駿河屋の公式買取検索では、通常色の単体で最も高かったのはPS4 ProのCUH-7100B グレイシャー・ホワイト（20,000円）でした。限定版を含めると、CUH-1100Aの20周年アニバーサリー エディション（95,000円）が最高でした。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS4の型番の違いを取扱説明書で比較", datePublished: '2026-12-28', dateModified: '2026-12-28', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "お役立ち", href: '/' }, { name: "PS4の型番の違い" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS4の型番の違い<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>9つの型番の仕様を取扱説明書で比較・型番別の買取価格【2026年12月28日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS4の本体は、初期型のCUH-1000〜1200、薄型のCUH-2000〜2200、PS4 ProのCUH-7000〜7200の3系統です。取扱説明書の「主な仕様」を比べると、薄型は消費電力が最大165Wと小さく軽い一方で光デジタル出力端子がなく、ProはGPUの性能が4.20 TFLOPSと高く、USB端子が3つあります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月28日（取扱説明書の仕様と買取価格は同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>PS4は、初期型・薄型・Proの3系統で端子や消費電力が違います</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>初期型（CUH-1000・1100・1200）：</span>最大消費電力250W（1200は230W）・約2.5〜2.8kg。Wi-FiはIEEE 802.11 b/g/n、光デジタル出力端子あり。</li>
            <li>・<span className="font-bold" style={strong}>薄型（CUH-2000・2100・2200）：</span>最大消費電力165W・約2.0〜2.1kg。Wi-Fiは5GHz帯を含むa/b/g/n/acに対応し、光デジタル出力端子はありません。</li>
            <li>・<span className="font-bold" style={strong}>Pro（CUH-7000・7100・7200）：</span>GPUは4.20 TFLOPS（ほかは1.84 TFLOPS）・USB端子3つ・光デジタル出力端子あり。最大消費電力300〜310W。</li>
            <li>・<span className="font-bold" style={strong}>買取価格：</span>駿河屋の通常色の単体は、CUH-1000Aの9,700円からCUH-7100B グレイシャー・ホワイトの20,000円まででした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>型番は本体の背面や底面のラベル、外箱で確認できます。型番末尾のA・Bは色や容量の違いを表します。買取価格は付属品・状態による減額前の掲載価格です。</p>
        </section>

        <section className="mb-12" id="spec">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />型番ごとの仕様の比較（取扱説明書の「主な仕様」）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>最大消費電力</th><th>質量</th><th>外形寸法（幅×高さ×奥行）</th><th>HDD</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CUH-1000A"}</td><td className="text-sm">{"250W"}</td><td className="text-sm">{"約2.8kg"}</td><td className="text-sm">{"約275×53×305mm"}</td><td className="text-sm">{"500GB"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-1100A"}</td><td className="text-sm">{"250W"}</td><td className="text-sm">{"約2.8kg"}</td><td className="text-sm">{"約275×53×305mm"}</td><td className="text-sm">{"500GB"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-1200A"}</td><td className="text-sm">{"230W"}</td><td className="text-sm">{"約2.5kg"}</td><td className="text-sm">{"約275×53×305mm"}</td><td className="text-sm">{"500GB"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2000A"}</td><td className="text-sm">{"165W"}</td><td className="text-sm">{"約2.1kg"}</td><td className="text-sm">{"約265×39×288mm"}</td><td className="text-sm">{"500GB"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2100A"}</td><td className="text-sm">{"165W"}</td><td className="text-sm">{"約2.0kg"}</td><td className="text-sm">{"約265×39×288mm"}</td><td className="text-sm">{"500GB"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2200A"}</td><td className="text-sm">{"165W"}</td><td className="text-sm">{"約2.0kg"}</td><td className="text-sm">{"約265×39×288mm"}</td><td className="text-sm">{"500GB"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-7000B"}</td><td className="text-sm">{"310W"}</td><td className="text-sm">{"約3.3kg"}</td><td className="text-sm">{"約295×55×327mm"}</td><td className="text-sm">{"1TB"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-7100B"}</td><td className="text-sm">{"310W"}</td><td className="text-sm">{"約3.2kg"}</td><td className="text-sm">{"約295×55×327mm"}</td><td className="text-sm">{"1TB"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-7200B"}</td><td className="text-sm">{"300W"}</td><td className="text-sm">{"約3.2kg"}</td><td className="text-sm">{"約295×55×327mm"}</td><td className="text-sm">{"1TB"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://manuals.playstation.net/document/pdf/CUH-1000A-1.5_2.pdf", "CUH-1000A")}、{ext("https://manuals.playstation.net/document/pdf/CUH-1100A-1.7_2.pdf", "CUH-1100A")}、{ext("https://manuals.playstation.net/document/pdf/CUH-1200A-2.5_02.pdf", "CUH-1200A")}、{ext("https://manuals.playstation.net/document/pdf/CUH-2000A-3.5_2.pdf", "CUH-2000A")}、{ext("https://manuals.playstation.net/document/pdf/CUH-2100A-4.5_2.pdf", "CUH-2100A")}、{ext("https://manuals.playstation.net/document/pdf/CUH-2200A-6.5_2.pdf", "CUH-2200A")}、{ext("https://manuals.playstation.net/document/pdf/CUH-7000B-4.5_2.pdf", "CUH-7000B")}、{ext("https://manuals.playstation.net/document/pdf/CUH-7100B-4.7_2.pdf", "CUH-7100B")}、{ext("https://manuals.playstation.net/document/pdf/CUH-7200B-6.5_2.pdf", "CUH-7200B")}の取扱説明書「主な仕様」（PlayStation公式の{ext("https://www.playstation.com/ja-jp/support/hardware/manuals/", "取扱説明書のページ")}で公開・2026年12月28日確認）。HDDの容量は各取扱説明書の型番（A・B）のものです。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>系統</th><th>GPU</th><th>Wi-Fi</th><th>Bluetooth</th><th>USB端子</th><th>光デジタル出力</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"初期型（CUH-1000A〜1200A）"}</td><td className="text-sm">{"1.84 TFLOPS"}</td><td className="text-sm">{"IEEE 802.11 b/g/n"}</td><td className="text-sm">{"2.1（EDR）"}</td><td className="text-sm">{"SuperSpeed USB（USB 3.0）×2"}</td><td className="text-sm">{"あり"}</td></tr>
                <tr><td className="font-bold text-sm">{"薄型（CUH-2000A〜2200A）"}</td><td className="text-sm">{"1.84 TFLOPS"}</td><td className="text-sm">{"IEEE 802.11 a/b/g/n/ac"}</td><td className="text-sm">{"4.0（LE）"}</td><td className="text-sm">{"SuperSpeed USB（USB 3.1 Gen1）×2"}</td><td className="text-sm">{"なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"Pro（CUH-7000B〜7200B）"}</td><td className="text-sm">{"4.20 TFLOPS"}</td><td className="text-sm">{"IEEE 802.11 a/b/g/n/ac"}</td><td className="text-sm">{"4.0（LE）"}</td><td className="text-sm">{"SuperSpeed USB（USB 3.1 Gen1）×3"}</td><td className="text-sm">{"あり"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://manuals.playstation.net/document/pdf/CUH-1000A-1.5_2.pdf", "CUH-1000A")}、{ext("https://manuals.playstation.net/document/pdf/CUH-1100A-1.7_2.pdf", "CUH-1100A")}、{ext("https://manuals.playstation.net/document/pdf/CUH-1200A-2.5_02.pdf", "CUH-1200A")}、{ext("https://manuals.playstation.net/document/pdf/CUH-2000A-3.5_2.pdf", "CUH-2000A")}、{ext("https://manuals.playstation.net/document/pdf/CUH-2100A-4.5_2.pdf", "CUH-2100A")}、{ext("https://manuals.playstation.net/document/pdf/CUH-2200A-6.5_2.pdf", "CUH-2200A")}、{ext("https://manuals.playstation.net/document/pdf/CUH-7000B-4.5_2.pdf", "CUH-7000B")}、{ext("https://manuals.playstation.net/document/pdf/CUH-7100B-4.7_2.pdf", "CUH-7100B")}、{ext("https://manuals.playstation.net/document/pdf/CUH-7200B-6.5_2.pdf", "CUH-7200B")}の取扱説明書「主な仕様」（PlayStation公式の{ext("https://www.playstation.com/ja-jp/support/hardware/manuals/", "取扱説明書のページ")}で公開・2026年12月28日確認）。9冊とも、CPUはx86-64 AMD "Jaguar" 8コア、メモリーはGDDR5 8GB、光学ドライブはBD 6倍速・DVD 8倍速（読み出し専用）、有線LANは1000BASE-T対応、AUX端子ありで共通です。系統ごとの値は、同じ系統の取扱説明書でそろっていることを確かめて1行にまとめました。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>光デジタル出力：</span>薄型（CUH-2000〜2200）の取扱説明書の仕様には光デジタル出力端子がありません。光デジタルでオーディオ機器につなぐ場合は、初期型かProの型番を選びます。</li>
            <li>・<span className="font-bold" style={strong}>Wi-Fi：</span>初期型の仕様はIEEE 802.11 b/g/nで、5GHz帯の記載は薄型とProの取扱説明書にあります。</li>
            <li>・<span className="font-bold" style={strong}>消費電力：</span>同じ薄型の中では165Wで共通で、Proの中ではCUH-7200Bが300Wと、CUH-7000B・7100Bの310Wより小さくなっています。</li>
          </ul>
        </section>
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />型番別の買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>系統</th><th>通常色の単体</th><th>同梱版・限定版を含む最高額</th><th>検索結果</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CUH-1000A"}</td><td className="text-sm">{"初期型"}</td><td className="text-sm">{"9,700円（ジェットブラック）"}</td><td className="text-sm">{"9,900円（PlayStation Camera同梱版）"}</td><td className="text-sm">{"2件"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-1100A"}</td><td className="text-sm">{"初期型"}</td><td className="text-sm">{"11,000円（ジェットブラック）・13,000円（グレイシャー・ホワイト）"}</td><td className="text-sm">{"95,000円（20周年アニバーサリー エディション）"}</td><td className="text-sm">{"8件"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-1200A"}</td><td className="text-sm">{"初期型"}</td><td className="text-sm">{"12,000円（ジェットブラック）・11,000円（グレイシャー・ホワイト）"}</td><td className="text-sm">{"32,000円（ドラゴンクエストビルダーズ エディション）"}</td><td className="text-sm">{"13件"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2000A"}</td><td className="text-sm">{"薄型"}</td><td className="text-sm">{"13,000円（ジェットブラック）・15,000円（グレイシャー・ホワイト）"}</td><td className="text-sm">{"16,000円（KINGDOM HEARTS 15th ANNIVERSARY Edition）"}</td><td className="text-sm">{"3件"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2100A"}</td><td className="text-sm">{"薄型"}</td><td className="text-sm">{"13,000円（ジェットブラック）・11,000円（グレイシャー・ホワイト）"}</td><td className="text-sm">{"34,000円（北斗が如く Edition）"}</td><td className="text-sm">{"8件"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2200A"}</td><td className="text-sm">{"薄型"}</td><td className="text-sm">{"15,000円（ジェットブラック）・14,000円（グレイシャー・ホワイト）"}</td><td className="text-sm">{"30,000円（ペルソナ5 ザ・ロイヤル Limited EDITION）"}</td><td className="text-sm">{"5件"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-7000B"}</td><td className="text-sm">{"Pro"}</td><td className="text-sm">{"13,000円（ジェットブラック）・18,000円（グレイシャー・ホワイト）"}</td><td className="text-sm">{"18,000円（通常色と同じ）"}</td><td className="text-sm">{"2件"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-7100B"}</td><td className="text-sm">{"Pro"}</td><td className="text-sm">{"14,000円（ジェットブラック）・20,000円（グレイシャー・ホワイト）"}</td><td className="text-sm">{"52,000円（500 Million Limited Edition・2TB）"}</td><td className="text-sm">{"3件"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-7200B"}</td><td className="text-sm">{"Pro"}</td><td className="text-sm">{"16,000円（ジェットブラック）・16,000円（グレイシャー・ホワイト）"}</td><td className="text-sm">{"62,000円（ペルソナ５ ザ・ロイヤル Limited Edition）"}</td><td className="text-sm">{"3件"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-1000A&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「CUH-1000A」）")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-1100A&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「CUH-1100A」）")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-1200A&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「CUH-1200A」）")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-2000A&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「CUH-2000A」）")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-2100A&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「CUH-2100A」）")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-2200A&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「CUH-2200A」）")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-7000B&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「CUH-7000B」）")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-7100B&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「CUH-7100B」）")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-7200B&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「CUH-7200B」）")}（2026年12月28日確認）。各型番の検索結果（2〜13件）をすべて確認し、通常色の単体（同梱版・限定版を除く）と、同梱版・限定版を含む最高額を載せています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>初期型がいちばん安い：</span>通常色の単体で比べると、CUH-1000Aのジェットブラックが9,700円で最も低く、PS4 ProのCUH-7100B グレイシャー・ホワイトが20,000円で最も高い掲載価格でした。</li>
            <li>・<span className="font-bold" style={strong}>Proでも初期のCUH-7000Bは安め：</span>CUH-7000Bのジェットブラックは13,000円で、薄型のCUH-2200Aのジェットブラック（15,000円）より低い掲載価格でした。</li>
            <li>・<span className="font-bold" style={strong}>限定版は別の相場：</span>CUH-1100Aの20周年アニバーサリー エディションは95,000円、CUH-7200Bのペルソナ５ ザ・ロイヤル Limited Editionは62,000円で、同じ型番の通常色とは大きく違います。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>型番ごとの修理受付の終了日は<Link href="/knowledge/ps4-lifespan/" style={linkStyle}>PS4の寿命と修理受付</Link>、本体の買取の比較は<Link href="/hardware/ps4/" style={linkStyle}>PS4の買取ガイド</Link>、HDDの交換は<Link href="/knowledge/ps4-hdd-replacement/" style={linkStyle}>PS4のHDD交換</Link>で説明しています。</p>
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
            <Link href="/knowledge/ps4-lifespan/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4の寿命</p>
              <p className="text-xs" style={muted}>型番別の修理受付終了日</p>
            </Link>
            <Link href="/hardware/ps4/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4の買取ガイド</p>
              <p className="text-xs" style={muted}>本体を売るときの比較</p>
            </Link>
            <Link href="/knowledge/ps4-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4の付属品一覧</p>
              <p className="text-xs" style={muted}>同梱品と買取価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
