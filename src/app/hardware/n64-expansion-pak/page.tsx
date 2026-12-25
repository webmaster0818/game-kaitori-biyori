import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "64のメモリー拡張パック（ハイレゾパック）の買取価格｜対応ソフトと外し方【2026年12月】";
const DESCRIPTION = "ニンテンドー64のメモリー拡張パック（旧ハイレゾパック）の買取価格を駿河屋で確認しました。単品は3,000円、ムジュラの仮面の同梱版は14,000円です。必須のソフト、付け方と外し方も任天堂の公式情報で整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["64 拡張パック", "ニンテンドー64 メモリー拡張パック", "ハイレゾパック", "64 拡張パック 買取", "64 拡張パック 対応ソフト"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/n64-expansion-pak/' },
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
  { q: "64の拡張パックはいくらで売れますか？", a: "駿河屋の公式買取検索では、メモリー拡張パックのみが3,000円でした（2026年12月26日確認）。状態や付属品によって変わります。" },
  { q: "ハイレゾパックとメモリー拡張パックは違うものですか？", a: "同じ商品です。任天堂の周辺機器のページに、旧商品名が「ハイレゾパック」と書かれています。" },
  { q: "拡張パックがないと遊べないソフトはどれですか？", a: "任天堂（欧州）の説明では、ドンキーコング64とゼルダの伝説 ムジュラの仮面は拡張パックが必要です。パーフェクトダークは、拡張パックがない場合、内容が制限された状態で動きます。" },
  { q: "拡張パックを付けたまま、ほかのソフトを遊べますか？", a: "遊べます。任天堂は、対応していないゲームでも接続したまま遊べるため、ターミネータパックに戻す必要はないと案内しています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ニンテンドー64のメモリー拡張パックの買取価格と対応ソフト", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: "64のメモリー拡張パック" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            64のメモリー拡張パックの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>旧ハイレゾパック。対応ソフトと外し方【2026年12月26日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ニンテンドー64のメモリー拡張パック（旧商品名ハイレゾパック）の買取価格は、2026年12月26日の駿河屋の公式買取検索で3,000円でした。拡張パックが付いたソフトの同梱版は、ムジュラの仮面が14,000円、パーフェクトダークが15,000円です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月26日（仕様・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>同梱版の箱があればソフトとそろえ、なければ単品で売ります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>単品の買取価格：</span>3,000円です。</li>
            <li>・<span className="font-bold" style={strong}>必要なソフト：</span>ドンキーコング64とムジュラの仮面は、拡張パックがないと遊べません。</li>
            <li>・<span className="font-bold" style={strong}>外すとき：</span>ターミネータパックを本体に戻します。</li>
            <li>・<span className="font-bold" style={strong}>売る前：</span>本体に付けたままになっていないかを確かめます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />メモリー拡張パックと同梱ソフトの買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品</th><th>拡張パック付き</th><th>ソフト単品</th><th>差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ゼルダの伝説 ムジュラの仮面"}</td><td className="text-sm">{"14,000円"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"8,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"パーフェクトダーク"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"5,600円"}</td><td className="text-sm">{"9,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドンキーコング64"}</td><td className="text-sm">{"5,500円"}</td><td className="text-sm">{"1,300円"}</td><td className="text-sm">{"4,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"メモリー拡張パックのみ"}</td><td className="text-sm">{"3,000円"}</td><td className="text-sm">{"－"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%A1%E3%83%A2%E3%83%AA%E3%83%BC%E6%8B%A1%E5%BC%B5%E3%83%91%E3%83%83%E3%82%AF&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「メモリー拡張パック」')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%A0%E3%82%B8%E3%83%A5%E3%83%A9%E3%81%AE%E4%BB%AE%E9%9D%A2&rankBy=purchase_price(int):descending', '「ムジュラの仮面」')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=4902370504361&rankBy=purchase_price(int):descending', '「ドンキーコング64 同梱版」')}（2026年12月26日確認）。差は当サイトの計算です。パーフェクトダークのソフト単品は2つの登録があり、高い方の価格を載せています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>単品の価格：</span>メモリー拡張パックのみは3,000円でした。発売時の希望小売価格は2,800円（税別）です。</li>
            <li>・<span className="font-bold" style={strong}>同梱版は箱ごとそろえる：</span>3本とも、同梱版とソフト単品の差が、拡張パック単品の3,000円より大きくなっています。同梱版の箱が残っている場合は、分けずに売る方が掲載価格の合計は高くなります。</li>
            <li>・<span className="font-bold" style={strong}>箱だけでも価格がある：</span>パーフェクトダーク同梱版は、外箱のみに900円の価格がありました。</li>
          </ul>
        </section>
        <section className="mb-12" id="what">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />メモリー拡張パック（ハイレゾパック）とは</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>任天堂の説明</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"型番"}</td><td className="text-sm">{"NUS-007"}</td></tr>
                <tr><td className="font-bold text-sm">{"発売日"}</td><td className="text-sm">{"1999年6月18日"}</td></tr>
                <tr><td className="font-bold text-sm">{"希望小売価格"}</td><td className="text-sm">{"2,800円（税別）"}</td></tr>
                <tr><td className="font-bold text-sm">{"旧商品名"}</td><td className="text-sm">{"ハイレゾパック"}</td></tr>
                <tr><td className="font-bold text-sm">{"付属品"}</td><td className="text-sm">{"ターミネータパックイジェクタ"}</td></tr>
                <tr><td className="font-bold text-sm">{"増えるメモリ容量"}</td><td className="text-sm">{"36Mbit（本体のメモリは36Mbit）"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/n01/n64/option/kakucyop/index.html', '任天堂「メモリー拡張パック」')}、{ext('https://www.nintendo.co.jp/n01/n64/option/index.html', '任天堂「NINTENDO64 周辺機器の紹介」')}、{ext('https://www.nintendo.co.jp/n01/n64/hardware/index.html', '任天堂「NINTENDO64 ハードウエア紹介」')}（2026年12月26日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            本体のメモリと同じ36Mbitを追加するため、合計の容量は2倍になります。「メモリー拡張パック」と「ハイレゾパック」は同じ商品で、ハイレゾパックが以前の名前です。コントローラーに差すコントローラパック（NUS-004）や振動パック（NUS-013）とは、差し込む場所も役割も異なります。
          </p>
        </section>
        <section className="mb-12" id="soft">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />対応ソフトと、拡張パックがないと遊べないソフト</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ソフト</th><th>発売日</th><th>任天堂の一覧の表示</th><th>拡張パックがない場合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ドンキーコング64"}</td><td className="text-sm">{"1999年12月10日"}</td><td className="text-sm">{"拡張パック同梱"}</td><td className="text-sm">{"遊べない"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゼルダの伝説 ムジュラの仮面"}</td><td className="text-sm">{"2000年4月27日"}</td><td className="text-sm">{"拡張パック同梱"}</td><td className="text-sm">{"遊べない"}</td></tr>
                <tr><td className="font-bold text-sm">{"パーフェクトダーク"}</td><td className="text-sm">{"2000年10月21日"}</td><td className="text-sm">{"拡張パック同梱"}</td><td className="text-sm">{"遊べる内容が制限される"}</td></tr>
                <tr><td className="font-bold text-sm">{"スター・ウォーズ エピソード1 レーサー"}</td><td className="text-sm">{"1999年7月21日"}</td><td className="text-sm">{"対応"}</td><td className="text-sm">{"確認した資料に記載なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"スター・ウォーズ 出撃！ローグ中隊"}</td><td className="text-sm">{"1999年8月27日"}</td><td className="text-sm">{"対応"}</td><td className="text-sm">{"確認した資料に記載なし"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/n01/index.html', '任天堂「NINTENDO64」ソフト一覧')}、{ext('https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Nintendo-64/Accessories/Accessories-627128.html', '任天堂（欧州）「Nintendo 64 Accessories」（英語）')}（2026年12月26日確認）。「拡張パックがない場合」は、任天堂（欧州）の英語の説明を当サイトで要約しました。</p>
          <p className="text-sm mt-4" style={muted}>
            この表は、任天堂の一覧に拡張パックの印が付いていた5本です。ほかの会社のソフトにも対応するものがあるため、手元のソフトはパッケージの対応マークで確かめてください。駿河屋では、パーフェクトダークのソフト単品も「メモリー拡張パック必須」と表示されています。
          </p>
        </section>
        <section className="mb-12" id="remove">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />付け方・外し方と、売る前の確認</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 電源を切る：</span>NINTENDO64の電源を切り、カセットを抜いてから作業します。</li>
            <li><span className="font-bold" style={strong}>2. ターミネータパックを外す：</span>付属のターミネータパックイジェクタで、本体に最初から入っているターミネータパックを取り出します。</li>
            <li><span className="font-bold" style={strong}>3. メモリー拡張パックを差し込む：</span>ターミネータパックがあった場所に差し込みます。</li>
            <li><span className="font-bold" style={strong}>4. 売るときは元に戻す：</span>拡張パックだけを売る場合は、外したあとの本体にターミネータパックを戻します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/n01/n64/option/kakucyop/index.html', '任天堂「メモリー拡張パック」')}（2026年12月26日確認）。1と4は当サイトの補足です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>付けたままで問題ない：</span>対応していないゲームも、拡張パックを付けたまま遊べます。任天堂は、むやみに抜き差しすると故障の原因になると案内しています。</li>
            <li>・<span className="font-bold" style={strong}>付け忘れに注意：</span>本体を売る前に、拡張パックが差し込まれていないかを確かめます。入っている場合は、付いていることを申し込みに書くか、外して単品で売ります。</li>
            <li>・<span className="font-bold" style={strong}>ターミネータパックを捨てない：</span>拡張パックを外すと、本体にはターミネータパックが必要になります。イジェクタと一緒に保管します。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/n01/n64/option/kakucyop/index.html', '任天堂「メモリー拡張パック」')}（2026年12月26日確認）。2番目と3番目は当サイトの補足です。</p>
          <p className="text-sm mt-4" style={muted}>
            本体の買取価格は<Link href="/hardware/n64/" style={linkStyle}>ニンテンドー64の買取価格</Link>、ソフトの買取価格は<Link href="/software/n64-soft/" style={linkStyle}>ニンテンドー64ソフトの買取価格</Link>にまとめています。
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
            <Link href="/hardware/n64/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ニンテンドー64の買取価格</p>
              <p className="text-xs" style={muted}>本体の色別の相場</p>
            </Link>
            <Link href="/software/n64-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ニンテンドー64ソフトの買取価格</p>
              <p className="text-xs" style={muted}>高く売れるソフトと同梱版の差</p>
            </Link>
            <Link href="/hardware/gamecube-memory-card/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲームキューブ メモリーカードの買取価格</p>
              <p className="text-xs" style={muted}>59と251の違い</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
