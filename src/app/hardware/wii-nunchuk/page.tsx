import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "Wiiのヌンチャク（RVL-004）の接続方法と使えないときの対処｜勝手に動くときの再設定・買取価格【2026年12月】";
const DESCRIPTION = "Wiiのヌンチャク（RVL-004）のつなぎ方、外し方、仕様を任天堂の取扱説明書で確認しました。操作できないときの3つの確認、画面が勝手に動くときのスティックの再設定、Wii Uでの対応、買取価格の目安も載せています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["wii ヌンチャク", "ヌンチャク rvl-004", "wii ヌンチャク 接続", "wii ヌンチャク 反応しない", "wii ヌンチャク 勝手に動く", "ヌンチャク 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/wii-nunchuk/' },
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
  { q: "Wiiのヌンチャクだけで遊べますか？", a: "遊べません。ヌンチャクは、Wiiリモコン（またはWiiリモコンプラス）の外部拡張コネクタにつないで使います。取扱説明書にも、単体では動作しないと書かれています。" },
  { q: "操作していないのにキャラクターが動きます。", a: "スティックの基準の位置がずれている場合があります。スティックから指を離し、WiiリモコンのA・B・＋・−ボタンを同時に約3秒間押し続けると、再設定できます。" },
  { q: "WiiのヌンチャクはWii Uでも使えますか？", a: "使えます。Wii Uの電子説明書で、対応しているWiiの周辺機器にヌンチャク［RVL-004］が載っています。ソフトがヌンチャクに対応している必要があります。" },
  { q: "ヌンチャクは売れますか？", a: "2026年12月8日の駿河屋の公式買取検索では、ブルーが500円、白・黒などは「メールにてお見積」でした。単品よりも、Wii本体の付属品としてそろえて出すことをおすすめします。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Wiiのヌンチャクの接続方法と使えないときの対処", datePublished: '2026-12-29', dateModified: '2026-12-29', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "ハード別", href: '/' }, { name: "Wiiのヌンチャク" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>周辺機器</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Wiiのヌンチャク［RVL-004］<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>接続方法・使えないときの対処・Wii Uでの対応と買取価格【2026年12月29日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Wiiのヌンチャク［RVL-004］は、Wiiリモコンの外部拡張コネクタにつないで使うコントローラーで、単体では動作しません。操作していないのに画面が動くときは、スティックから指を離し、WiiリモコンのA・B・＋・−ボタンを同時に約3秒間押し続けると、スティックの位置を再設定できます。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月29日（接続方法と仕様は同日に取扱説明書で確認。買取価格の確認日は本文に記載）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>Wiiリモコンにつないで使い、ずれたら4つのボタンで再設定します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>つなぎ方：</span>ヌンチャクのプラグを、Wiiリモコン（またはWiiリモコンプラス）の外部拡張コネクタにカチッと音がするまで差し込みます。</li>
            <li>・<span className="font-bold" style={strong}>操作できないとき：</span>Wiiリモコンの登録、プラグの差し込み、ソフトの対応の3点を確かめます。</li>
            <li>・<span className="font-bold" style={strong}>勝手に動くとき：</span>スティックから指を離し、WiiリモコンのA・B・＋・−を同時に約3秒間押し続けます。</li>
            <li>・<span className="font-bold" style={strong}>Wii U：</span>日本仕様のWii U本体でも、ヌンチャク対応のソフトで使えます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>ヌンチャクは日本国内専用で、日本仕様のWii U本体とWii本体でのみ使えると取扱説明書に書かれています。</p>
        </section>

        <section className="mb-12" id="how">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ヌンチャクのつなぎ方と外し方</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ひもを通す：</span>ヌンチャクのプラグにあるコネクタフックに、Wiiリモコンのストラップのひもを通します。</li>
            <li><span className="font-bold" style={strong}>2. Wiiリモコンにつなぐ：</span>そのままの状態で、Wiiリモコンの外部拡張コネクタにプラグを差し込みます。</li>
            <li><span className="font-bold" style={strong}>3. ストラップを調整する：</span>ストラップに手を通してWiiリモコンを握り、抜けないようにストッパーで調整します。</li>
            <li><span className="font-bold" style={strong}>4. ヌンチャクを持つ：</span>もう一方の手でヌンチャクを持ちます。</li>
          </ol>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>外すとき：</span>プラグの両側にあるロック解除つまみを内側に押しながら抜きます。</li>
            <li>・<span className="font-bold" style={strong}>つなぐときの注意：</span>スティックを傾けたままつなぐと、傾いた位置が基準になり、正常に操作できなくなります。スティックには触らずにつなぎます。</li>
            <li>・<span className="font-bold" style={strong}>Wiiリモコンの登録：</span>つなぐWiiリモコンを本体に登録していないと、ヌンチャクも使えません。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/MAA-RVL-A-F-JPN.pdf", "任天堂「ヌンチャク 取扱説明書」（PDF）")}（2026年12月29日確認）。</p>
        </section>
        <section className="mb-12" id="trouble">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ヌンチャクが使えないときの確認</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>確かめること</th><th>取扱説明書の対処</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"操作できない"}</td><td className="text-sm">{"Wiiリモコンは本体に登録されているか"}</td><td className="text-sm">{"使う本体にWiiリモコンを登録する"}</td></tr>
                <tr><td className="font-bold text-sm">{"操作できない"}</td><td className="text-sm">{"プラグは奥まで差し込まれているか"}</td><td className="text-sm">{"カチッと音がするまで差し込む"}</td></tr>
                <tr><td className="font-bold text-sm">{"操作できない"}</td><td className="text-sm">{"ソフトはヌンチャクに対応しているか"}</td><td className="text-sm">{"パッケージ裏面などに対応アイコンがないソフトでは使えない"}</td></tr>
                <tr><td className="font-bold text-sm">{"操作していないのに画面やキャラクターが動く"}</td><td className="text-sm">{"スティックの基準の位置がずれていないか"}</td><td className="text-sm">{"スティックから指を離し、WiiリモコンのA・B・＋・−を同時に約3秒間押し続ける"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/MAA-RVL-A-F-JPN.pdf", "任天堂「ヌンチャク 取扱説明書」（PDF）")}（2026年12月29日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>基準の位置とは：</span>取扱説明書は、スティックが傾いていない状態の位置を「ニュートラルポジション」と呼んでいます。</li>
            <li>・<span className="font-bold" style={strong}>ずれやすい場面：</span>本体の電源を入れるとき、Wiiリモコンにつなぐとき、ソフトを起動するとき、メニューに戻るときは、スティックに触らないよう書かれています。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>Wiiリモコン自体が反応しない場合は、<Link href="/knowledge/wii-remote-not-responding/" style={linkStyle}>Wiiリモコンが反応しないときの対処</Link>で登録のやり直しを説明しています。</p>
        </section>
        <section className="mb-12" id="spec">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ヌンチャクの仕様と対応する本体</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>内容</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"型名"}</td><td className="text-sm">{"RVL-004"}</td></tr>
                <tr><td className="font-bold text-sm">{"外形寸法"}</td><td className="text-sm">{"横38.2mm×縦113mm×厚さ37.5mm"}</td></tr>
                <tr><td className="font-bold text-sm">{"コードの長さ"}</td><td className="text-sm">{"90cm"}</td></tr>
                <tr><td className="font-bold text-sm">{"質量"}</td><td className="text-sm">{"約73g"}</td></tr>
                <tr><td className="font-bold text-sm">{"ボタン"}</td><td className="text-sm">{"コントロールスティック・Cボタン・Zボタン"}</td></tr>
                <tr><td className="font-bold text-sm">{"セット内容（単品）"}</td><td className="text-sm">{"ヌンチャク1個・取扱説明書1枚"}</td></tr>
                <tr><td className="font-bold text-sm">{"使える本体"}</td><td className="text-sm">{"日本仕様のWii・Wii U"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/MAA-RVL-A-F-JPN.pdf", "任天堂「ヌンチャク 取扱説明書」（PDF）")}（2026年12月29日確認）。Wii Uへの対応は{ext("https://support.nintendo.com/jp/wiiu/pdf/wiiu_emanual.pdf", "Wii U 電子説明書")}の「Wii Uに対応しているWiiの周辺機器」でも確認しました。</p>
          <p className="text-sm mt-4" style={muted}>型名はWii本体セットに付属するヌンチャクと同じRVL-004です。本体セットのほかの付属品は<Link href="/knowledge/wii-accessories/" style={linkStyle}>Wiiの付属品一覧</Link>で型番つきで説明しています。</p>
        </section>
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ヌンチャクの買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（駿河屋の記載）</th><th>買取価格（2026年12月8日確認）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ヌンチャク（ブルー）"}</td><td className="text-sm">{"500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ヌンチャク（白・黒など）"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"参考：Wiiリモコンプラス（クロ）"}</td><td className="text-sm">{"1,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"参考：Wii本体（クロ）「Wiiリモコンプラス」同梱"}</td><td className="text-sm">{"4,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>当サイトが2026年12月8日に駿河屋の公式買取検索で確認した価格で、状態による減額前の金額です。現在の価格とは異なる場合があります。同じ日のゲオの宅配買取では、ヌンチャク単品の掲載がありませんでした。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>単品より本体と一緒に：</span>白や黒のヌンチャクは価格の掲載がなく、単品では値段が付きにくいと考えられます。Wii本体をお持ちの場合は、付属品としてそろえて出すことをおすすめします。</li>
            <li>・<span className="font-bold" style={strong}>売る前の確認：</span>スティックが戻るか、C・Zボタンが反応するか、コードに傷みがないかを確かめておくと、状態を説明しやすくなります。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>本体の価格は<Link href="/hardware/wii/" style={linkStyle}>Wiiの買取価格</Link>で説明しています。</p>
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
            <Link href="/knowledge/wii-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiの付属品一覧</p>
              <p className="text-xs" style={muted}>型番と付属品別の価格</p>
            </Link>
            <Link href="/hardware/balance-wii-board/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>バランスWiiボード</p>
              <p className="text-xs" style={muted}>仕様・登録と買取価格</p>
            </Link>
            <Link href="/hardware/wii/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiの買取価格</p>
              <p className="text-xs" style={muted}>本体・同梱版の相場</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
