import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "ゲームキューブ メモリーカードの買取価格｜59と251の違い・データの消し方【2026年12月】";
const DESCRIPTION = "ゲームキューブ用メモリーカードの買取価格を駿河屋の公式買取検索で確認しました。純正の59・251は見積もり、星のカービィのデザイン品は6,600円です。59と251の違い、Wiiでのデータの整理方法も掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ゲームキューブ メモリーカード", "ゲームキューブ メモリーカード 買取", "メモリーカード59", "メモリーカード251", "ゲームキューブ メモリーカード データ 消し方"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/gamecube-memory-card/' },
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
  { q: "ゲームキューブのメモリーカードは売れますか？", a: "駿河屋の公式買取検索に商品があります。任天堂の通常の59と251は「メールにてお見積」、ゲームの絵柄が入ったものは1,600円〜6,600円でした（2026年12月26日確認）。" },
  { q: "59と251はどちらを使えばよいですか？", a: "必要なブロック数はゲームによって異なります。多くのデータを保存する場合は251の方が余裕があります。ただし、ポケモンボックス ルビー＆サファイアは59専用です。" },
  { q: "Wiiでゲームキューブのメモリーカードは使えますか？", a: "使えます。Wii本体のゲームキューブ メモリーカードスロットに差し込みます。保存できるのはゲームキューブ用ソフトのセーブデータで、Wii専用ソフトのデータは保存できません。" },
  { q: "データを消さずに売っても大丈夫ですか？", a: "消去するとデータは元に戻せないため、残したいデータがないかを先に確かめます。名前などを入力したデータが残る場合があるため、当サイトでは消去してから売ることをおすすめします。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ゲームキューブ用メモリーカードの買取価格と59・251の違い", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: "ゲームキューブ メモリーカード" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲームキューブ メモリーカードの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>59と251の違い、売る前のデータの整理【2026年12月26日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲームキューブ用メモリーカードは、2026年12月26日の駿河屋の公式買取検索で、任天堂の通常の59と251が「メールにてお見積」、ゲームの絵柄が入ったデザイン品が1,600円〜6,600円でした。59と251の違いは保存できる量で、最大59ブロックと最大251ブロックです。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月26日（仕様・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>デザイン品は単品で、ソフトの付属品はソフトと一緒に売ります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>純正の59・251：</span>価格の掲載はなく、見積もりです。</li>
            <li>・<span className="font-bold" style={strong}>デザイン品：</span>星のカービィは6,600円、ファンタシースターオンラインIIIは5,800円です。</li>
            <li>・<span className="font-bold" style={strong}>59と251の違い：</span>保存できる量が異なります。59専用のソフトもあります。</li>
            <li>・<span className="font-bold" style={strong}>売る前：</span>Wiiの「データ管理」で、残すデータをコピーしてから消去できます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームキューブ用メモリーカードの買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>メモリーカード</th><th>発売日</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"任天堂 メモリーカード59（DOL-MLG）"}</td><td className="text-sm">{"2001年9月14日"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"任天堂 メモリーカード251（DOL-AM2K）"}</td><td className="text-sm">{"2002年7月19日"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"クラブニンテンドー オリジナルデザイン 251"}</td><td className="text-sm">{"2004年7月20日"}</td><td className="text-sm">{"2,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"星のカービィ メモリーカードキューブ251（HGC-24）"}</td><td className="text-sm">{"2003年7月11日"}</td><td className="text-sm">{"6,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファンタシースターオンラインIII 251（HGC-30）"}</td><td className="text-sm">{"2003年11月27日"}</td><td className="text-sm">{"5,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"テイルズ オブ シンフォニア 251（HGC-29）"}</td><td className="text-sm">{"2003年8月29日"}</td><td className="text-sm">{"2,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"FFクリスタルクロニクル メモリーカードキューブ251（HGC-20）"}</td><td className="text-sm">{"2003年8月8日"}</td><td className="text-sm">{"1,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"HORI製 251 オレンジ（HGC-28）"}</td><td className="text-sm">{"2003年7月25日"}</td><td className="text-sm">{"1,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"HORI製 251 ブラック（HGC-26）"}</td><td className="text-sm">{"2003年7月25日"}</td><td className="text-sm">{"400円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%A1%E3%83%A2%E3%83%AA%E3%83%BC%E3%82%AB%E3%83%BC%E3%83%89251&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「メモリーカード251」')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%A1%E3%83%A2%E3%83%AA%E3%83%BC%E3%82%AB%E3%83%BC%E3%83%8959&rankBy=purchase_price(int):descending', '「メモリーカード59」')}（2026年12月26日確認）。純正2種の発売日は{ext('https://www.nintendo.co.jp/ngc/acce/index.html', '任天堂「ニンテンドーゲームキューブ 周辺機器」')}、それ以外の発売日は駿河屋の記載です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>純正の59と251は見積もり：</span>任天堂の通常のメモリーカード59と251は、買取検索に商品はありますが、価格は「メールにてお見積」と表示されていました。金額は申し込んでから決まります。</li>
            <li>・<span className="font-bold" style={strong}>キャラクターデザイン品は価格がある：</span>星のカービィ6,600円、ファンタシースターオンラインIII5,800円など、ゲームの絵柄が入ったものは価格が掲載されています。シールや外箱を捨てずに一緒に送ります。</li>
            <li>・<span className="font-bold" style={strong}>同じ251でも差がある：</span>HORI製の無地のものは、オレンジが1,400円、ブラックが400円でした。</li>
          </ul>
        </section>
        <section className="mb-12" id="import">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />海外版や非純正品の価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>メモリーカード</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"韓国版 メモリーカード59（国内本体使用可）"}</td><td className="text-sm">{"1,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"北米版 メモリーカード1019 純正品（DOL-020）"}</td><td className="text-sm">{"2,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"北米版 メモリーカード251 純正品（DOL-014）"}</td><td className="text-sm">{"800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"メーカー不詳の59ブロック品（箱・説明書なし）"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%A1%E3%83%A2%E3%83%AA%E3%83%BC%E3%82%AB%E3%83%BC%E3%83%89251&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「メモリーカード251」')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%A1%E3%83%A2%E3%83%AA%E3%83%BC%E3%82%AB%E3%83%BC%E3%83%8959&rankBy=purchase_price(int):descending', '「メモリーカード59」')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A5%E3%83%BC%E3%83%96%20%E3%83%A1%E3%83%A2%E3%83%AA%E3%83%BC%E3%82%AB%E3%83%BC%E3%83%89&rankBy=purchase_price(int):descending', '「ゲームキューブ メモリーカード」')}（2026年12月26日確認）。「国内本体使用可」「純正品」は駿河屋の表記です。</p>
          <p className="text-sm mt-4" style={muted}>
            任天堂の日本の周辺機器ページに載っているメモリーカードは、59と251の2種類です。1019ブロックの製品を持っている場合は、裏面の型番と、任天堂の製品かどうかを確かめてから申し込みます。
          </p>
        </section>
        <section className="mb-12" id="diff">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />59と251の違い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>メモリーカード59</th><th>メモリーカード251</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"保存できる量"}</td><td className="text-sm">{"最大59ブロック"}</td><td className="text-sm">{"最大251ブロック"}</td></tr>
                <tr><td className="font-bold text-sm">{"発売日"}</td><td className="text-sm">{"2001年9月14日"}</td><td className="text-sm">{"2002年7月19日"}</td></tr>
                <tr><td className="font-bold text-sm">{"希望小売価格（税別）"}</td><td className="text-sm">{"1,400円"}</td><td className="text-sm">{"2,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"使えない例"}</td><td className="text-sm">{"－"}</td><td className="text-sm">{"ポケモンボックス ルビー＆サファイア（59専用）"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/ngc/acce/index.html', '任天堂「ニンテンドーゲームキューブ 周辺機器」')}、{ext('https://www.nintendo.co.jp/ngc/gpxj/index.html', '任天堂「ポケモンボックス ルビー＆サファイア」')}（2026年12月26日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            必要なブロック数は、ゲームによって異なります。容量は251が約4.3倍ですが、「ポケモンボックス ルビー＆サファイア」のように59専用のソフトもあります。このソフトを遊ぶ予定がある場合は、59を手元に残します。
          </p>
        </section>
        <section className="mb-12" id="data">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前にセーブデータを整理する方法</h2>
          <p className="text-sm mt-4" style={muted}>
            メモリーカードのセーブデータは、Wiiでも整理できます。Wii取扱説明書では、Wiiオプションの「データ管理」から、差し込んだゲームキューブ用メモリーカードのデータを移動・コピー・消去できると説明されています。
          </p>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. カードを差し込む：</span>Wii本体のゲームキューブ メモリーカードスロットのカバーを開き、ラベル面の向きを確かめて奥まで差し込みます。</li>
            <li><span className="font-bold" style={strong}>2. 残すデータをコピーする：</span>データ管理の画面で「スロットA」または「スロットB」を選び、データを選んで「コピー」または「移動」を選びます。移す先のカードも差し込んでおきます。</li>
            <li><span className="font-bold" style={strong}>3. 残ったデータを消去する：</span>コピーできたことを確かめてから、元のカードのデータを「消去」します。</li>
            <li><span className="font-bold" style={strong}>4. 処理中は抜かない：</span>読み込み・保存・消去の途中でカードを抜くと、本体やカードの故障、データの消失の原因になります。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/wii/support/pdf/wiimanual_functions.pdf', 'Wii取扱説明書 機能編')}（63〜64ページ・92ページ）（2026年12月26日確認）。売る前の順番は当サイトで整理しました。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>コピーできない場合：</span>移す先のカードの空き容量が足りない、データが127個ある、同じデータがすでにある場合は、移動やコピーができません。</li>
            <li>・<span className="font-bold" style={strong}>コピーできないデータ：</span>移動不可・コピー不可に指定されたデータもあります。そのデータを残したい場合は、カードごと手元に残します。</li>
            <li>・<span className="font-bold" style={strong}>Wiiのデータは保存できない：</span>ゲームキューブ用メモリーカードには、Wii専用ソフトのセーブデータを保存できません。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/wii/support/pdf/wiimanual_functions.pdf', 'Wii取扱説明書 機能編')}、{ext('https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Nintendo-GameCube/Accessories/Accessories-627135.html', '任天堂（欧州）「Nintendo GameCube Accessories」（英語）')}（2026年12月26日確認）。</p>
        </section>
        <section className="mb-12" id="bundle">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ソフトの付属品だった場合は、一緒に売る</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ポケモンコロシアム（メモリーカード付）"}</td><td className="text-sm">{"2,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポケモンコロシアム（メモリーカード欠）"}</td><td className="text-sm">{"1,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"どうぶつの森+ メモリーカード59同梱版［DXパック］"}</td><td className="text-sm">{"24,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A5%E3%83%BC%E3%83%96%20%E3%83%A1%E3%83%A2%E3%83%AA%E3%83%BC%E3%82%AB%E3%83%BC%E3%83%89&rankBy=purchase_price(int):descending', '「ゲームキューブ メモリーカード」')}（2026年12月26日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            ポケモンコロシアムは、メモリーカードがあるかどうかで1,000円の差がありました。ソフトに付いていたカードは、カードだけで売らず、ソフトとそろえて申し込みます。ほかのソフトの価格は<Link href="/software/gamecube-soft/" style={linkStyle}>ゲームキューブソフトの買取価格</Link>で確認できます。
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
            <Link href="/hardware/gamecube/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲームキューブの買取価格</p>
              <p className="text-xs" style={muted}>本体・限定パックの相場</p>
            </Link>
            <Link href="/hardware/gamecube-controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲームキューブ コントローラーの買取価格</p>
              <p className="text-xs" style={muted}>色別・限定品の相場</p>
            </Link>
            <Link href="/software/gamecube-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲームキューブソフトの買取価格</p>
              <p className="text-xs" style={muted}>高く売れるソフトと付属品の差</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
