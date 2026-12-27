import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS2のメモリーカードの買取価格｜駿河屋121件の相場と、初代PS用との違い・コピー手順【2026年12月】";
const DESCRIPTION = "PS2専用メモリーカード（8MB）の買取価格を駿河屋の公式買取検索で全件集計しました。価格がある92件の中央値は1,300円です。初代PS用（SCPH-1020）との違いとデータのコピー手順は取扱説明書で確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps2 メモリーカード", "ps2 メモリーカード 買取", "ps2 メモリーカード ps1", "scph-10020", "ps2 メモリーカード コピー"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/ps2-memory-card/' },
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
  { q: "PS2のメモリーカードはいくらで売れますか？", a: "2026年12月27日の駿河屋の公式買取検索では、価格がある92件の中央値が1,300円、範囲は300円〜8,600円でした。" },
  { q: "PS2専用メモリーカードに初代PSのデータを保存できますか？", a: "セーブはできません。SCPH-1020のメモリーカードからバックアップとしてコピーはできますが、PS2専用メモリーカードに入れた初代PSのデータはロードできないと書かれています。" },
  { q: "初代PSのメモリーカードにPS2のデータは保存できますか？", a: "できません。PS2規格のソフトのゲームデータは、SCPH-1020のメモリーカードにセーブもコピーもできません。" },
  { q: "メモリーカードのデータをコピーするには？", a: "2枚のメモリーカードを本体に差し、ディスクを入れずに電源を入れて「ブラウザ」からデータを選び、「コピー」を選びます。" },
  { q: "メモリーカードに電池は入っていますか？", a: "PS2専用メモリーカードは電池が不要のメモリーを使っており、通常の使用状態ではデータは消えないと取扱説明書に書かれています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS2のメモリーカードの買取価格と使い方", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: "PS2のメモリーカード" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS2のメモリーカード<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>買取価格の全件集計・初代PS用との違い【2026年12月27日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS2のソフトのセーブには「PS2専用メモリーカード（8MB）」を、初代PSのソフトには「メモリーカード（SCPH-1020）」を使います。2026年12月27日の駿河屋の公式買取検索では、PS2専用メモリーカード121件のうち92件に価格があり、中央値は1,300円でした。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月27日（手順・仕様・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>PS2専用メモリーカードの買取価格の中央値は1,300円です</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格帯：</span>価格がある92件は300円〜8,600円です。</li>
            <li>・<span className="font-bold" style={strong}>高いもの：</span>ゲームのタイトルやキャラクターの入ったカードが上位を占めました。</li>
            <li>・<span className="font-bold" style={strong}>初代PS用との違い：</span>PS2のソフトは8MBのカード、初代PSのソフトはSCPH-1020のカードに保存します。</li>
            <li>・<span className="font-bold" style={strong}>売る前：</span>本体のブラウザ画面で残したいデータをコピーし、不要なデータは削除します。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="kind">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS2で使うメモリーカードは2種類</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>種類</th><th>型番</th><th>使えるソフト</th><th>容量</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PS2専用メモリーカード（8MB）"}</td><td className="text-sm">{"SCPH-10020"}</td><td className="text-sm">{"PS2規格のソフト"}</td><td className="text-sm">{"約8MB"}</td></tr>
                <tr><td className="font-bold text-sm">{"メモリーカード"}</td><td className="text-sm">{"SCPH-1020"}</td><td className="text-sm">{"初代PlayStation規格のソフト"}</td><td className="text-sm">{"15ブロック（約120KB）"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_1_WEB.pdf', 'PS2（SCPH-90000）取扱説明書「メモリーカードを使う」')}（2026年12月27日確認）。SCPH-1020は取扱説明書で生産完了品と書かれています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>PS2のソフトは8MBのカードに保存する：</span>PS2規格のソフトのゲームデータは、SCPH-1020のメモリーカードにはセーブもコピーもできません。</li>
            <li>・<span className="font-bold" style={strong}>初代PSのソフトはSCPH-1020に保存する：</span>初代PlayStation規格のソフトのゲームデータは、PS2専用メモリーカードにはセーブできません。バックアップとしてSCPH-1020からPS2専用メモリーカードにコピーはできますが、PS2専用メモリーカードに入れたデータはロードできないと書かれています。</li>
            <li>・<span className="font-bold" style={strong}>PS2専用カードは初代PSでは使えない：</span>SCPH-10020の取扱説明書は、PS2規格のソフト専用で、初代PlayStation規格のソフトでは使えないとしています。</li>
            <li>・<span className="font-bold" style={strong}>電池は不要：</span>電池が不要のメモリーを使っており、通常の使用状態ではデータは消えないと書かれています。ただし、セーブ回数が極端に多い場合はまれにセーブができなくなることがあるとされています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_1_WEB.pdf', 'PS2（SCPH-90000）取扱説明書「メモリーカードを使う」')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-10020_WEB.pdf', 'PS2専用メモリーカード（8MB）SCPH-10020 取扱説明書')}（2026年12月27日確認）。</p>
        </section>
        <section className="mb-12" id="copy">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />データのコピー・削除の手順（PS2本体）</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. メモリーカードを差す：</span>本体前面のMEMORY CARD差込口に、△印のある面を上にして差し込みます（横置きの場合）。コピーするときは2枚とも差します。</li>
            <li><span className="font-bold" style={strong}>2. ブラウザ画面を開く：</span>ディスクを入れずに電源を入れ、「ブラウザ」でメモリーカードのアイコンを選びます。</li>
            <li><span className="font-bold" style={strong}>3. データを選んでコピーか削除を選ぶ：</span>方向キーでデータのアイコンを選び、「コピー」または「削除」を選びます。コピーはコピー先のカードを選んで「はい」を選びます。</li>
            <li><span className="font-bold" style={strong}>4. 終わるまで抜かない：</span>データのコピーや削除の途中でメモリーカードを抜かないよう書かれています。セーブ中の抜き差しはデータの破損につながります。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_1_WEB.pdf', 'PS2（SCPH-90000）取扱説明書「メモリーカードを使う」')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_2_WEB.pdf', '同 取扱説明書「故障かな？と思ったら」')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-10020_WEB.pdf', 'PS2専用メモリーカード（8MB）SCPH-10020 取扱説明書')}（2026年12月27日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            メモリーカードが認識されないときは、ソフトに合ったカードを使っているか、本体にしっかり差し込んでいるかを確かめ、ほかのカードがあれば交換して試すよう案内されています。
          </p>
        </section>
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS2専用メモリーカードの買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している92件に占める割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"300〜500円"}</td><td className="text-sm">{"27件"}</td><td className="text-sm">{"29.3%"}</td></tr>
                <tr><td className="font-bold text-sm">{"501〜1,000円"}</td><td className="text-sm">{"13件"}</td><td className="text-sm">{"14.1%"}</td></tr>
                <tr><td className="font-bold text-sm">{"1,001〜2,000円"}</td><td className="text-sm">{"27件"}</td><td className="text-sm">{"29.3%"}</td></tr>
                <tr><td className="font-bold text-sm">{"2,001〜5,000円"}</td><td className="text-sm">{"22件"}</td><td className="text-sm">{"23.9%"}</td></tr>
                <tr><td className="font-bold text-sm">{"5,001円以上"}</td><td className="text-sm">{"3件"}</td><td className="text-sm">{"3.3%"}</td></tr>
                <tr><td className="font-bold text-sm">{"メールにてお見積（価格の掲載なし）"}</td><td className="text-sm">{"29件"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PS2%E5%B0%82%E7%94%A8%E3%83%A1%E3%83%A2%E3%83%AA%E3%83%BC%E3%82%AB%E3%83%BC%E3%83%89&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索（「PS2専用メモリーカード」）')}（2026年12月27日に全129件を取得）。メモリーカードケースなどを除いたメモリーカード121件を集計しています。価格を掲載している92件の中央値は1,300円でした。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>区分</th><th>件数</th><th>価格の掲載</th><th>中央値</th><th>掲載価格の範囲</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"型番がSCPH-10020で始まる「Premium Series」"}</td><td className="text-sm">{"20件"}</td><td className="text-sm">{"20件"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"400円〜5,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"型番がSCPH-10020で始まるもの（Premium Series以外）"}</td><td className="text-sm">{"10件"}</td><td className="text-sm">{"7件"}</td><td className="text-sm">{"600円"}</td><td className="text-sm">{"300円〜900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"型番がHP2-で始まるもの"}</td><td className="text-sm">{"66件"}</td><td className="text-sm">{"53件"}</td><td className="text-sm">{"1,300円"}</td><td className="text-sm">{"300円〜8,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"型番がKMCで始まるもの"}</td><td className="text-sm">{"13件"}</td><td className="text-sm">{"6件"}</td><td className="text-sm">{"425円"}</td><td className="text-sm">{"350円〜1,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"その他（型番の記載なしなど）"}</td><td className="text-sm">{"12件"}</td><td className="text-sm">{"6件"}</td><td className="text-sm">{"850円"}</td><td className="text-sm">{"400円〜1,800円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>区分は駿河屋に登録された型番の頭の文字で当サイトが分けたもので、製造元の確認はしていません。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>商品名（駿河屋の記載）</th><th>買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1"}</td><td className="text-sm">{"PlayStation2 専用メモリーカード(8MB) エースコンバット5"}</td><td className="text-sm">{"8,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2"}</td><td className="text-sm">{"PlayStation2 専用メモリーカード(8MB) BIOHAZARD OUTBREAK FILE-2"}</td><td className="text-sm">{"8,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"3"}</td><td className="text-sm">{"PlayStation2 専用メモリーカード(8MB) 真・女神転生III -NOCTURNE- マニアクス"}</td><td className="text-sm">{"6,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"4"}</td><td className="text-sm">{"PlayStaion 2専用メモリーカード(8MB) Premium Series BIOHAZARD OUTBREAK"}</td><td className="text-sm">{"5,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"5"}</td><td className="text-sm">{"PlayStaion 2専用メモリーカード(8MB) Premium Series ソニック ヒーローズ"}</td><td className="text-sm">{"4,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"6"}</td><td className="text-sm">{"PlayStaion 2専用メモリーカード(8MB) Premium Series Gran Turismo 4 Prologue"}</td><td className="text-sm">{"4,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"7"}</td><td className="text-sm">{"PlayStation2 専用メモリーカード(8MB) DEGITAL DEVIL SAGA ～アバタール・チューナー～"}</td><td className="text-sm">{"4,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"8"}</td><td className="text-sm">{"PlayStation2 専用メモリーカード(8MB) Xenosaga EPISODEII"}</td><td className="text-sm">{"3,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"9"}</td><td className="text-sm">{"PlayStation2 専用メモリーカード(8MB) 頭文字D Special Stage 拓海バージョン"}</td><td className="text-sm">{"3,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"10"}</td><td className="text-sm">{"PlayStation2 専用メモリーカード(8MB) Devil May Cry2"}</td><td className="text-sm">{"3,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PS2%E5%B0%82%E7%94%A8%E3%83%A1%E3%83%A2%E3%83%AA%E3%83%BC%E3%82%AB%E3%83%BC%E3%83%89&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索（「PS2専用メモリーカード」）')}（2026年12月27日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ゲームの絵柄入りが高い：</span>上位10件はすべてゲームのタイトルやキャラクターの入ったカードでした。型番がSCPH-10020で始まる「Premium Series」は20件すべてに価格があり、中央値は1,800円です。</li>
            <li>・<span className="font-bold" style={strong}>黒の通常品は見積もり：</span>2000年3月4日発売の通常品「ブラック（SCPH-10020）」は「メールにてお見積」でした。</li>
            <li>・<span className="font-bold" style={strong}>単色のカードは低め：</span>単色やクリアのカードは300〜1,000円台が中心でした。</li>
            <li>・<span className="font-bold" style={strong}>初代PS用（SCPH-1020）：</span>「SCPH-1020」で検索した国内版のメモリーカードは16件で、価格があるのは8件でした。通常の色は300円〜1,000円、「特製メモリーカード 10million model」は8,200円です。海外版（英語表記）は除いています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PS2%E5%B0%82%E7%94%A8%E3%83%A1%E3%83%A2%E3%83%AA%E3%83%BC%E3%82%AB%E3%83%BC%E3%83%89&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索（「PS2専用メモリーカード」）')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=SCPH-1020&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索（「SCPH-1020」）')}（2026年12月27日確認）。区分・中央値・傾向は当サイトの集計です。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />メモリーカードを売る前に確かめること</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 残したいデータをコピーする：</span>別のPS2専用メモリーカードがあれば、本体のブラウザ画面からコピーできます。</li>
            <li><span className="font-bold" style={strong}>2. データを削除する：</span>手元に残さないデータは、ブラウザ画面の「削除」で消します。</li>
            <li><span className="font-bold" style={strong}>3. 外観を拭く：</span>乾いた柔らかい布で拭き、ベンジンやシンナーは使わないよう書かれています。端子部は手で触らないようにします。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_1_WEB.pdf', 'PS2（SCPH-90000）取扱説明書「メモリーカードを使う」')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-10020_WEB.pdf', 'PS2専用メモリーカード（8MB）SCPH-10020 取扱説明書')}（2026年12月27日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            PS2本体の型番別の買取価格は<Link href="/hardware/ps2/" style={linkStyle}>PS2の買取価格</Link>、ソフトは<Link href="/software/ps2-soft/" style={linkStyle}>PS2ソフトの買取価格</Link>、コントローラーは<Link href="/hardware/ps2-controller/" style={linkStyle}>PS2コントローラーの買取価格</Link>で説明しています。
          </p>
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
              <p className="text-xs" style={muted}>駿河屋の全件集計</p>
            </Link>
            <Link href="/hardware/ps2-controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS2コントローラーの買取価格</p>
              <p className="text-xs" style={muted}>DUALSHOCK 2の相場</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
