import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS3初期型（CECH-A00・B00）の買取価格｜PS2が遊べる型番の見分け方【2026年12月】";
const DESCRIPTION = "PS3初期型の買取価格を駿河屋の公式買取検索で確認しました。PS2のディスクが遊べるCECH-A00は28,000円、CECH-B00は19,000円で、後の型番より高い掲載価格です。型番ごとの違いと、PS2のセーブの注意もまとめました。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps3 初期型", "ps3 初期型 買取", "CECH-A00 買取", "CECH-B00 買取", "ps3 ps2 互換"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/ps3-first-model/' },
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
  { q: "PS3の初期型はいくらで売れますか？", a: "駿河屋の買取価格は、CECH-A00（60GB）が28,000円、CECH-B00（20GB）が19,000円です（2026年12月27日確認）。" },
  { q: "PS2のゲームが遊べるPS3はどの型番ですか？", a: "PlayStation公式は、CECH-B00とCECH-A00シリーズのみディスク版PS2ゲームをプレイできると説明しています。タイトルによっては適切に動作しないものもあります。" },
  { q: "PS2のメモリーカードのデータは使えますか？", a: "別売りのメモリーカードアダプターを使って、ハードディスク内の仮想メモリーカードにコピーすると使えます。逆に、ハードディスクのデータをPS2専用メモリーカードにコピーすることはできません。" },
  { q: "初期型のコントローラは振動しますか？", a: "振動しません。初期型に付属するワイヤレスコントローラ（SIXAXIS）は、振動機能を搭載していないと取扱説明書に書かれています。" },
  { q: "初期型はまだ修理できますか？", a: "メーカーの修理の受付は2014年4月2日に終了しています。ディスクが本体内部から取り出せない場合だけ、有償で対応するとされています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS3初期型（CECH-A00・B00）の買取価格と型番の違い", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: "PS3初期型の買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS3初期型の買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>CECH-A00・B00の相場、PS2が遊べる型番の見分け方【2026年12月27日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS3の初期型（CECH-A00・CECH-B00）は、PlayStation公式がディスク版PS2ゲームを遊べると説明している2機種です。2026年12月27日の駿河屋の公式買取検索では、CECH-A00が28,000円、CECH-B00が19,000円で、次の型番のCECH-H00（6,800円）より高い掲載価格でした。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月27日（仕様・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>PS2のディスクが遊べるのは、初期型のCECH-A00とCECH-B00だけです</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>CECH-A00（60GB）：</span>駿河屋の買取価格は28,000円です。</li>
            <li>・<span className="font-bold" style={strong}>CECH-B00（20GB）：</span>駿河屋の買取価格は19,000円です。</li>
            <li>・<span className="font-bold" style={strong}>次の型番（CECH-H00・L00）：</span>PS2のディスクは遊べず、6,800円〜14,000円です。</li>
            <li>・<span className="font-bold" style={strong}>見分け方：</span>本体の型番で、CECH-A00かCECH-B00かを確かめます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />初期型と後の型番の買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>HDD</th><th>ディスク版PS2ゲーム</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CECH-A00"}</td><td className="text-sm">{"60GB"}</td><td className="text-sm">{"遊べる"}</td><td className="text-sm">{"28,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-AMG（みんなのGOLF5 ビギナーズパック・60GB）"}</td><td className="text-sm">{"60GB"}</td><td className="text-sm">{"遊べる"}</td><td className="text-sm">{"24,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-B00"}</td><td className="text-sm">{"20GB"}</td><td className="text-sm">{"遊べる"}</td><td className="text-sm">{"19,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-H00（サテンシルバー）"}</td><td className="text-sm">{"40GB"}</td><td className="text-sm">{"遊べない"}</td><td className="text-sm">{"6,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-L00（クリアブラック）"}</td><td className="text-sm">{"80GB"}</td><td className="text-sm">{"遊べない"}</td><td className="text-sm">{"7,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-L00（セラミックホワイト）"}</td><td className="text-sm">{"80GB"}</td><td className="text-sm">{"遊べない"}</td><td className="text-sm">{"10,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-L00（サテンシルバー）"}</td><td className="text-sm">{"80GB"}</td><td className="text-sm">{"遊べない"}</td><td className="text-sm">{"14,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ジャンク品 CECH-A／B／C／E00"}</td><td className="text-sm">{"－"}</td><td className="text-sm">{"－"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CECH-A00&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CECH-B00&rankBy=purchase_price(int):descending', '同')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CECH-H00&rankBy=purchase_price(int):descending', '同')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CECH-L00&rankBy=purchase_price(int):descending', '同')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps3-models-differences/', 'PlayStation公式「PS3の型番ごとの違い」')}（2026年12月27日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>PS2のディスクが遊べる2機種が高い：</span>CECH-A00は28,000円、CECH-B00は19,000円で、次の型番のCECH-H00（6,800円）を大きく上回っていました。</li>
            <li>・<span className="font-bold" style={strong}>A00とB00の差：</span>60GBのCECH-A00は、20GBのCECH-B00より9,000円高い掲載価格です。A00はメディアスロットと無線LANを搭載しています（下の表）。</li>
            <li>・<span className="font-bold" style={strong}>型番を確かめる：</span>同じ見た目の初期の本体でも、型番によってPS2のディスクが遊べるかどうかが違います。申し込みの前に、型番を確かめます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>差は当サイトの計算です。</p>
        </section>
        <section className="mb-12" id="spec">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />初期型（CECH-A00・B00）と次の型番の違い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>CECH-A00</th><th>CECH-B00</th><th>CECH-H00</th><th>CECH-L00</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"HDD容量"}</td><td className="text-sm">{"60GB"}</td><td className="text-sm">{"20GB"}</td><td className="text-sm">{"40GB"}</td><td className="text-sm">{"80GB"}</td></tr>
                <tr><td className="font-bold text-sm">{"ディスク版PS2ゲーム"}</td><td className="text-sm">{"対応"}</td><td className="text-sm">{"対応"}</td><td className="text-sm">{"非対応"}</td><td className="text-sm">{"非対応"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパーオーディオCDの再生"}</td><td className="text-sm">{"対応"}</td><td className="text-sm">{"対応"}</td><td className="text-sm">{"非対応"}</td><td className="text-sm">{"非対応"}</td></tr>
                <tr><td className="font-bold text-sm">{"メディアスロット"}</td><td className="text-sm">{"あり"}</td><td className="text-sm">{"非搭載"}</td><td className="text-sm">{"非搭載"}</td><td className="text-sm">{"非搭載"}</td></tr>
                <tr><td className="font-bold text-sm">{"USB端子"}</td><td className="text-sm">{"4個"}</td><td className="text-sm">{"4個"}</td><td className="text-sm">{"2個"}</td><td className="text-sm">{"2個"}</td></tr>
                <tr><td className="font-bold text-sm">{"無線LAN"}</td><td className="text-sm">{"IEEE802.11b/g"}</td><td className="text-sm">{"非搭載"}</td><td className="text-sm">{"IEEE802.11b/g"}</td><td className="text-sm">{"IEEE802.11b/g"}</td></tr>
                <tr><td className="font-bold text-sm">{"消費電力"}</td><td className="text-sm">{"約380W"}</td><td className="text-sm">{"約380W"}</td><td className="text-sm">{"約280W"}</td><td className="text-sm">{"約280W"}</td></tr>
                <tr><td className="font-bold text-sm">{"重さ"}</td><td className="text-sm">{"約5kg"}</td><td className="text-sm">{"約5kg"}</td><td className="text-sm">{"約4.4kg"}</td><td className="text-sm">{"約4.4kg"}</td></tr>
                <tr><td className="font-bold text-sm">{"付属のコントローラ"}</td><td className="text-sm">{"SIXAXIS"}</td><td className="text-sm">{"SIXAXIS"}</td><td className="text-sm">{"SIXAXIS"}</td><td className="text-sm">{"DUALSHOCK 3"}</td></tr>
                <tr><td className="font-bold text-sm">{"LANケーブルの同梱"}</td><td className="text-sm">{"あり"}</td><td className="text-sm">{"あり"}</td><td className="text-sm">{"なし"}</td><td className="text-sm">{"なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"アフターサービス"}</td><td className="text-sm">{"2014年4月2日に終了"}</td><td className="text-sm">{"2014年4月2日に終了"}</td><td className="text-sm">{"2014年7月2日に終了"}</td><td className="text-sm">{"2016年7月31日に終了"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps3-models-differences/', 'PlayStation公式「PS3の型番ごとの違い」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation公式「アフターサービス受付終了製品」')}（2026年12月27日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            PlayStation公式は、ディスク版PS2ゲームが遊べるのはCECH-B00／CECH-A00シリーズのみで、タイトルによっては適切に動作しないものもあると説明しています。
          </p>
        </section>
        <section className="mb-12" id="ps2">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />初期型でPS2のゲームを遊ぶときの注意</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>セーブは仮想メモリーカードに：</span>PS2・初代PS規格のソフトのデータをセーブするには、ハードディスクに仮想メモリーカードを作り、差込口を割り当てる必要があります。</li>
            <li>・<span className="font-bold" style={strong}>PS2のメモリーカードのデータを使う：</span>PS2専用メモリーカード（8MB）に入っているセーブデータを使うには、別売りのメモリーカードアダプターで、仮想メモリーカードにコピーします。</li>
            <li>・<span className="font-bold" style={strong}>PS2本体のメモリーカードには戻せない：</span>ハードディスク内に保存したセーブデータを、PS2専用メモリーカード（8MB）にコピーすることはできないと書かれています。</li>
            <li>・<span className="font-bold" style={strong}>コントローラ番号の割り当て：</span>PS2規格のソフトの起動時と終了時には、コントローラ番号の割り当てが解除されます。起動時はゲームの画面が出たらPSボタンを押し、終了時はホームメニューでPSボタンを押します。</li>
            <li>・<span className="font-bold" style={strong}>付属のコントローラは振動しない：</span>初期型の取扱説明書には、振動機能に対応したソフトでも、本機のコントローラは振動機能を搭載していないため振動しないと書かれています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_PS3-00-1.0_2_WEB.pdf', '同 取扱説明書「ゲームで遊ぶ」')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_PS3-00-1.0_1_WEB.pdf', 'PS3（20GB／60GBモデル）取扱説明書「使用上のご注意／故障かな？と思ったら」')}（2026年12月27日確認）。</p>
        </section>
        <section className="mb-12" id="before">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に確かめること</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 型番を確かめる：</span>本体の型番がCECH-A00かCECH-B00かを確かめます。限定パック（CECH-AMGなど）は、別の商品として登録されています。</li>
            <li><span className="font-bold" style={strong}>2. PS2のディスクが動くかを確かめる：</span>PS2のディスクが遊べるかどうかは、初期型と後の型番の大きな違いです。手元にPS2のディスクがあれば、起動を確かめます。</li>
            <li><span className="font-bold" style={strong}>3. 付属品をそろえる：</span>初期型の内容物は、ワイヤレスコントローラ（SIXAXIS）、電源コード（3芯）、AVケーブル、USBケーブル、LANケーブルです。駿河屋の減額基準では、動作に必要な付属品が欠けると大幅な減額の対象になります。</li>
            <li><span className="font-bold" style={strong}>4. ディスクが取り出せない場合：</span>取扱説明書では、本体前面のイジェクトボタンに10秒以上ふれたままにすると、ディスクが強制排出されると案内しています。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps3-models-differences/', 'PlayStation公式「PS3の型番ごとの違い」')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_PS3-00-1.0_1_WEB.pdf', 'PS3（20GB／60GBモデル）取扱説明書「使用上のご注意／故障かな？と思ったら」')}、{ext('https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html', '駿河屋「減額基準リスト」')}（2026年12月27日確認）。売る前の順番は当サイトで整理しました。</p>
          <p className="text-sm mt-4" style={muted}>
            初期型は、メーカーの修理の受付が2014年4月2日に終了しています。PlayStation公式は、受付が終了した機種でも、ディスクが本体内部から取り出せない場合は有償で対応するとしています。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation公式「アフターサービス受付終了製品」')}（2026年12月27日確認）。</p>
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
            <Link href="/hardware/sixaxis/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>SIXAXISの買取価格</p>
              <p className="text-xs" style={muted}>初期型付属のコントローラ</p>
            </Link>
            <Link href="/knowledge/ps3-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の付属品一覧</p>
              <p className="text-xs" style={muted}>型番ごとの内容物の違い</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
