import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS2コントローラー（DUALSHOCK 2）の買取価格｜色別20商品の相場と初代との違い【2026年12月】";
const DESCRIPTION = "PS2のコントローラー（DUALSHOCK 2）の買取価格を、駿河屋の公式買取検索で色別に20商品確認しました。中央値は2,400円、最高は12,000円です。初代DUALSHOCKとの違いとアナログモードの確認もまとめました。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps2 コントローラー", "ps2 コントローラー 買取", "DUALSHOCK2 買取", "デュアルショック2 買取価格", "SCPH-10010"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/ps2-controller/' },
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
  { q: "PS2のコントローラーはいくらで売れますか？", a: "駿河屋の買取価格は、DUALSHOCK 2の国内版単品で1,300円〜12,000円、中央値は2,400円です（2026年12月27日確認）。" },
  { q: "DUALSHOCK 2と初代DUALSHOCKの違いは何ですか？", a: "PS2規格のソフトで遊ぶとき、DUALSHOCK 2はSTART・SELECT・L3・R3ボタンを除くすべてのボタンでアナログ操作ができます。初代DUALSHOCK（SCPH-110）は左右のスティックだけです。" },
  { q: "DUALSHOCK 2は初代PSでも使えますか？", a: "取扱説明書では、PS2、PS one、PlayStation専用とされています。仕様の一部はPS2専用です。" },
  { q: "スティックが反応しません。", a: "左右のスティックとL3・R3ボタンは、アナログモード（LED表示が赤色）のときだけ使えます。ANALOGモードスイッチを押して切り換えます。" },
  { q: "海外版のDUALSHOCK 2も売れますか？", a: "駿河屋では、EU版のクリアパープルが300円で掲載されていました（2026年12月27日確認）。国内版とは別の商品として登録されています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS2コントローラー（DUALSHOCK 2）の色別の買取価格", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: "PS2コントローラーの買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS2コントローラー（DUALSHOCK 2）の買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>色別の相場・初代DUALSHOCKとの違い【2026年12月27日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS2のコントローラー（アナログコントローラ DUALSHOCK 2・SCPH-10010）の買取価格は、2026年12月27日の駿河屋の公式買取検索で、価格を掲載していた19商品が1,300円〜12,000円、中央値が2,400円でした。同じ型番でも色によって大きく違います。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月27日（仕様・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>DUALSHOCK 2は色によって買取価格が大きく変わります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の幅：</span>1,300円〜12,000円（中央値2,400円）です。</li>
            <li>・<span className="font-bold" style={strong}>最も高い色：</span>アナログコントローラ(DUALSHOCK 2) アストラル・ブルーの12,000円です。</li>
            <li>・<span className="font-bold" style={strong}>初代DUALSHOCKとの違い：</span>PS2のソフトでは、ほとんどのボタンでアナログ操作ができます。</li>
            <li>・<span className="font-bold" style={strong}>動かないとき：</span>ANALOGモードスイッチで、LEDが赤色のアナログモードにします。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />DUALSHOCK 2の色別の買取価格（駿河屋・20商品）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（駿河屋の記載）</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"アナログコントローラ(DUALSHOCK 2) アストラル・ブルー"}</td><td className="text-sm">{"12,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ DUALSHOCK2 ヨーロピアンカラーコレクション (スノー・ホワイト)"}</td><td className="text-sm">{"12,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ(DUALSHOCK 2) シナバー・レッド"}</td><td className="text-sm">{"6,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ (DUALSHOCK 2) アクア"}</td><td className="text-sm">{"5,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ(DUALSHOCK2) パール・ホワイト"}</td><td className="text-sm">{"5,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ(DUAL SHOCK2) ピンク"}</td><td className="text-sm">{"5,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ(DUAL SHOCK2) ゴールド"}</td><td className="text-sm">{"5,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ (DUALSHOCK 2) トイズ・ブルー"}</td><td className="text-sm">{"4,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ (DUALSHOCK 2) レモン・イエロー"}</td><td className="text-sm">{"2,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ (DUALSHOCK 2 ) ミッドナイト・ブルー"}</td><td className="text-sm">{"2,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ (DUALSHOCK 2) セラミック・ホワイト"}</td><td className="text-sm">{"2,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ (DUALSHOCK 2) エメラルド"}</td><td className="text-sm">{"2,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ (DUAL SHOCK2) クリア・ブラック"}</td><td className="text-sm">{"2,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ (DUALSHOCK 2) クリスタル"}</td><td className="text-sm">{"2,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ (DUALSHOCK 2) オーシャン・ブルー"}</td><td className="text-sm">{"2,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ (DUAL SHOCK2) サテン・シルバー"}</td><td className="text-sm">{"2,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ (DUALSHOCK 2) ミッドナイトブラック"}</td><td className="text-sm">{"1,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ (DUALSHOCK 2) クリムゾンレッド"}</td><td className="text-sm">{"1,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ (DUAL SHOCK2) ゼン・ブラック"}</td><td className="text-sm">{"1,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログコントローラ (DUAL SHOCK2)ブラック"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=DUALSHOCK2&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=SCPH-10010&rankBy=purchase_price(int):descending', '同（型番で検索）')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=DUAL%20SHOCK2&rankBy=purchase_price(int):descending', '同（表記ゆれで検索）')}（2026年12月27日確認）。国内版のコントローラ単品を載せています。海外版、本体やソフトとの同梱版、PSX専用品は除きました。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の幅：</span>価格を掲載していた19商品は1,300円〜12,000円で、中央値は2,400円でした。</li>
            <li>・<span className="font-bold" style={strong}>色による差：</span>最も高いのはアナログコントローラ(DUALSHOCK 2) アストラル・ブルーの12,000円で、最も低い1,300円の約9倍でした。駿河屋で発売日が2000年3月4日と記載されているブラック（SCPH-10010）は「メールにてお見積」でした。</li>
            <li>・<span className="font-bold" style={strong}>PSX専用品と海外版：</span>PSX専用のアナログコントローラ（DUALSHOCK2・DESR-10）は6,900円、EU版のクリアパープルは300円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>中央値と傾向は当サイトの集計です。</p>
        </section>
        <section className="mb-12" id="diff">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />DUALSHOCK 2と初代DUALSHOCKの違い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>DUALSHOCK 2（SCPH-10010）</th><th>初代DUALSHOCK（SCPH-110）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PS2規格のソフトでのアナログ操作"}</td><td className="text-sm">{"STARTボタン、SELECTボタン、L3ボタン、R3ボタンを除くすべてのボタン"}</td><td className="text-sm">{"左右のスティックだけ"}</td></tr>
                <tr><td className="font-bold text-sm">{"初代PS規格のソフトでのアナログ操作"}</td><td className="text-sm">{"左右のスティックだけ"}</td><td className="text-sm">{"左右のスティックだけ"}</td></tr>
                <tr><td className="font-bold text-sm">{"使える本体"}</td><td className="text-sm">{"PS2、PS one、初代PS（仕様の一部はPS2専用）"}</td><td className="text-sm">{"PS2でも使える"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_1_WEB.pdf', 'PS2（SCPH-90000）取扱説明書')}「アナログコントローラ（DUALSHOCK 2）を使う」、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-10010_WEB.pdf', 'アナログコントローラ（DUALSHOCK 2）SCPH-10010 取扱説明書')}（2026年12月27日確認）。初代DUALSHOCKの仕様は、PS2の取扱説明書に書かれている範囲だけを載せています。</p>
          <p className="text-sm mt-4" style={muted}>
            PS2の取扱説明書は、DUALSHOCK 2を、ボタンを押す力の強さやスティックを倒す角度など微妙な操作が楽しめるアナログのコントローラと説明しています。初代のDUALSHOCK（SCPH-110）もPS2で使えますが、アナログ操作できるのは左右のスティックだけです。
          </p>
        </section>
        <section className="mb-12" id="mode">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />動かないと思ったときの確認（アナログモード）</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ANALOGモードスイッチ：</span>押すたびにアナログモードとデジタルモードが切り換わります。アナログモードのときは、LED表示が赤色に点灯します。</li>
            <li>・<span className="font-bold" style={strong}>スティックが効かない：</span>左右のスティック、L3ボタン、R3ボタンは、アナログモード（LEDが赤色）のときだけ使えます。</li>
            <li>・<span className="font-bold" style={strong}>モードが切り換わらない：</span>ソフトによっては、スイッチを押しても切り換わらないものや、自動で切り換わるものがあります。</li>
            <li>・<span className="font-bold" style={strong}>コントローラ端子：</span>一部のソフトでは、本体のコントローラ端子1からコントローラを使う必要があります。端子2で動かない場合は、端子1に差し替えます。</li>
            <li>・<span className="font-bold" style={strong}>使用温度：</span>取扱説明書では、5℃〜35℃の範囲で使うよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-10010_WEB.pdf', 'アナログコントローラ（DUALSHOCK 2）SCPH-10010 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_1_WEB.pdf', 'PS2（SCPH-90000）取扱説明書')}（2026年12月27日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            PS2本体の動作の確認は、<Link href="/knowledge/ps2-freeze/" style={linkStyle}>PS2がフリーズするときの対処</Link>もご確認ください。
          </p>
        </section>
        <section className="mb-12" id="before">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に確かめること</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>商品名と色を確かめる：</span>駿河屋では色ごとに別の商品として登録され、同じ型番（SCPH-10010）でも色によって価格が違います。本体の色と、外箱があれば型番の末尾（R、L、Yなど）を見て申し込みます。</li>
            <li>・<span className="font-bold" style={strong}>全部のボタンとスティックを確かめる：</span>アナログモードに切り換えてから、スティックとL3・R3ボタンも試します。</li>
            <li>・<span className="font-bold" style={strong}>付属品と状態：</span>駿河屋の減額基準では、付属品の欠品や本体の傷み・汚れは減額の対象です。外箱がある場合は一緒に送ります。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=DUALSHOCK2&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}、{ext('https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html', '駿河屋「減額基準リスト」')}（2026年12月27日確認）。</p>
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
            <Link href="/software/ps2-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS2ソフトの買取価格</p>
              <p className="text-xs" style={muted}>価格の分布と高い例</p>
            </Link>
            <Link href="/knowledge/controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>コントローラーの買取</p>
              <p className="text-xs" style={muted}>売る前の掃除と確認</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
