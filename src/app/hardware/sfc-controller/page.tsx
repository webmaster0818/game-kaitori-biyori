import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "スーパーファミコン コントローラーの買取価格｜純正7種の比較とSwitch用の登録・充電方法【2026年12月】";
const DESCRIPTION = "スーパーファミコンのコントローラーの買取価格を、駿河屋の公式買取検索98商品から純正・任天堂製の7種に絞って比較しました。Switch用スーパーファミコン コントローラーの登録・充電方法と、遊べるソフトも任天堂サポートで確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["スーパーファミコン コントローラー", "スーファミ コントローラー", "スーパーファミコン コントローラー 買取", "switch スーパーファミコン コントローラー", "shvc-005", "hac-a-lrksh"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/sfc-controller/' },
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
  { q: "スーパーファミコンのコントローラーはいくらで売れますか？", a: "2026年12月29日の駿河屋の公式買取検索では、Switch用（HAC-A-LRKSH）が3,500円、スーパーファミコンJr.用（SNS-102）が1,700円、クラシックミニ用が1,500円、Wii用（RVL-A-RGSH）が1,000円でした。当時の本体用（SHVC-005）は「メールにてお見積」でした。" },
  { q: "Switch用のスーパーファミコン コントローラーで何が遊べますか？", a: "任天堂サポートによると、『スーパーファミコン Nintendo Classics』で遊べます。ボタンの割り当ての変更には対応していません。" },
  { q: "Switch用のスーパーファミコン コントローラーの充電時間は？", a: "任天堂サポートによると、フル充電にかかる時間は約3時間30分です。登録方法と充電方法はNintendo Switch Proコントローラーと同じです。" },
  { q: "当時のスーパーファミコンのコントローラーは修理できますか？", a: "任天堂の「修理の受付が終了した商品」に、スーパーファミコンとスーパーファミコンJr.が載っており、任天堂の修理は受けられません。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "スーパーファミコン コントローラーの買取価格とSwitch用の使い方", datePublished: '2026-12-29', dateModified: '2026-12-29', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "ハード別", href: '/' }, { name: "スーパーファミコン コントローラー" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>周辺機器</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            スーパーファミコン コントローラー<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>純正7種の買取価格・Switch用の登録と充電【2026年12月29日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            「スーパーファミコン コントローラー」には、1990年代の本体用の純正品（SHVC-005）のほかに、スーパーファミコンJr.用、ニンテンドークラシックミニ用、Wii用、Nintendo Switch用があります。2026年12月29日の駿河屋の公式買取検索では、Switch用（HAC-A-LRKSH）が3,500円で最も高く、当時の純正品（SHVC-005）は「メールにてお見積」でした。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月29日（買取価格は駿河屋の公式買取検索、Switch用の使い方は任天堂サポートで同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>価格が付きやすいのはSwitch用、当時の純正品は見積もりです</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>Switch用（HAC-A-LRKSH）：</span>3,500円。『スーパーファミコン Nintendo Classics』で使う無線のコントローラーです。</li>
            <li>・<span className="font-bold" style={strong}>当時の純正品（SHVC-005）：</span>「メールにてお見積」で、検索結果に価格の掲載はありませんでした。</li>
            <li>・<span className="font-bold" style={strong}>Jr.用・クラシックミニ用・Wii用：</span>1,700円・1,500円・1,000円でした。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>スーパーファミコンとスーパーファミコンJr.は、任天堂の修理の受付が終了しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>価格は状態による減額前の金額で、2026年12月29日時点の掲載値です。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />純正・任天堂製のコントローラーの買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（駿河屋の記載）</th><th>型番</th><th>種類</th><th>買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Swich用 スーパーファミコン コントローラ"}</td><td className="text-sm">{"HAC-A-LRKSH(JPN)"}</td><td className="text-sm">{"Nintendo Switch用"}</td><td className="text-sm">{"3,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SUPER NES CONTROLLER（純正品・国内本体可）"}</td><td className="text-sm">{"SNS-005"}</td><td className="text-sm">{"北米の本体用"}</td><td className="text-sm">{"2,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパーファミコンJr純正コントローラー"}</td><td className="text-sm">{"SNS-102"}</td><td className="text-sm">{"スーパーファミコンJr.用"}</td><td className="text-sm">{"1,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドークラシックミニ スーパーファミコン コントローラ"}</td><td className="text-sm">{"—"}</td><td className="text-sm">{"クラシックミニ用"}</td><td className="text-sm">{"1,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"北米版 NINTENDO CLASSIC MINI：SuperNES Controller"}</td><td className="text-sm">{"—"}</td><td className="text-sm">{"北米のクラシックミニ用"}</td><td className="text-sm">{"1,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii スーパーファミコン クラシックコントローラー"}</td><td className="text-sm">{"RVL-A-RGSH"}</td><td className="text-sm">{"Wii用"}</td><td className="text-sm">{"1,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパーファミコン コントローラー"}</td><td className="text-sm">{"SHVC-005"}</td><td className="text-sm">{"当時の本体用"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>当サイトが2026年12月29日に{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B9%E3%83%BC%E3%83%91%E3%83%BC%E3%83%95%E3%82%A1%E3%83%9F%E3%82%B3%E3%83%B3%20%E3%82%B3%E3%83%B3%E3%83%88%E3%83%AD%E3%83%BC%E3%83%A9%E3%83%BC", "駿河屋の公式買取検索「スーパーファミコン コントローラー」")}の結果99件（5ページ・同じ商品の重複1件を含む）をすべて確認し、任天堂製・純正と記載された商品を抜き出しました。商品名は駿河屋の表記のままです。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>残りの91件：</span>互換機の付属品、レトロフリークのコントローラーアダプター、他社製の連射コントローラー、延長ケーブル、本体セットなどです。このうち価格の掲載があった66件は300円から63,000円まで幅があり、高いものはレトロフリークの限定セットでした。</li>
            <li>・<span className="font-bold" style={strong}>当時の純正品：</span>SHVC-005は単品では「メールにてお見積」でした。本体と一緒に出す場合は、<Link href="/hardware/retro/" style={linkStyle}>レトロゲーム機の買取価格</Link>の本体の相場もあわせて確認します。</li>
            <li>・<span className="font-bold" style={strong}>クラシックミニ用：</span>2026年11月16日に当サイトが確認した1,300円から、12月29日は1,500円になっていました（<Link href="/hardware/sfc-mini/" style={linkStyle}>スーパーファミコンミニの買取価格</Link>）。</li>
          </ul>
        </section>
        <section className="mb-12" id="switch">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Switch用スーパーファミコン コントローラーの登録と充電</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>遊べるソフト：</span>『スーパーファミコン Nintendo Classics』です。Nintendo Switch Onlineの加入者限定で、Nintendo Storeで購入できると案内されています。</li>
            <li>・<span className="font-bold" style={strong}>登録方法・充電方法：</span>Nintendo Switch Proコントローラーと同じです。シンクロボタンの位置はProコントローラーと異なります。</li>
            <li>・<span className="font-bold" style={strong}>フル充電にかかる時間：</span>約3時間30分です。</li>
            <li>・<span className="font-bold" style={strong}>ボタンの割り当て：</span>「ボタンの割り当てを変える」には対応していません。操作方法は、ソフトの「中断メニュー」の「操作ガイド」で確認します。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/switch/controller/superfamicom.html", "任天堂サポート「スーパーファミコン コントローラーの使いかた」")}（2026年12月29日確認）。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>登録のしかた</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Nintendo Switch（TVモード）"}</td><td className="text-sm">{"USB充電ケーブル［HAC-010］でNintendo Switchドックとつなぐと、登録と充電ができる"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nintendo Switch Lite"}</td><td className="text-sm">{"HOMEメニューの「コントローラー」→「持ちかた/順番を変える」を開き、コントローラーのシンクロボタンを長押しする。「登録しました」と表示されたら完了"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/switch/controller/nintendoswitchpro.html", "任天堂サポート「Nintendo Switch Proコントローラー」")}（2026年12月29日確認）。スーパーファミコン コントローラーの登録方法は、このページと同じと案内されています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>別の本体で使うとき：</span>Proコントローラーは、登録できる本体が1台だけと案内されています。別の本体で使うたびに登録し直します。</li>
            <li>・<span className="font-bold" style={strong}>充電のしかた：</span>Proコントローラーの充電については、<Link href="/knowledge/procon-charging/" style={linkStyle}>Proコントローラーの充電方法</Link>で説明しています。</li>
          </ul>
        </section>
        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />当時のスーパーファミコン用コントローラーの修理</h2>
          <p className="text-sm mt-4" style={muted}>任天堂の{ext("https://support.nintendo.com/jp/repair/closed/index.html", "「修理の受付が終了した商品」")}には、「スーパーファミコン」と「スーパーファミコンＪｒ．」が載っています（2026年12月29日確認）。この一覧は、本体・ソフト・周辺機器の修理の受付を終了した商品の一覧です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>動かないとき：</span>任天堂に修理を依頼することはできません。当時のコントローラーの取扱説明書は、任天堂サポートの「取扱説明書ダウンロード」に掲載されていませんでした（Wii U・3DS・amiiboのみ）。</li>
            <li>・<span className="font-bold" style={strong}>売るとき：</span>動作に不具合がある場合は、申込時にその旨を伝えます。駿河屋の動作不良品の扱いは<Link href="/knowledge/broken/" style={linkStyle}>壊れたゲーム機の買取</Link>で説明しています。</li>
          </ul>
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
            <Link href="/hardware/sfc-mini/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>スーパーファミコンミニ</p>
              <p className="text-xs" style={muted}>本体とコントローラーの価格</p>
            </Link>
            <Link href="/software/super-famicom-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>スーパーファミコンソフト</p>
              <p className="text-xs" style={muted}>1,571件の価格分布</p>
            </Link>
            <Link href="/hardware/retro/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>レトロゲーム機の買取価格</p>
              <p className="text-xs" style={muted}>本体の相場</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
