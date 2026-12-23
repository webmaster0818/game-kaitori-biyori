import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "Wiiがディスクを読み込まないときの対処｜エラー別の手順とレンズの掃除【2026年12月】";
const DESCRIPTION = "Wiiがディスクを読み込まないときの対処を、任天堂の取扱説明書で整理しました。「ディスクを読めませんでした。」と出るときの手順、レンズのクリーニングに使えるもの、修理の受付終了、本体の買取価格も確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["wii ディスク 読み込まない", "wii ディスクを読めませんでした", "wii レンズクリーナー", "wii ディスク 認識しない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/wii-disc-not-reading/' },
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
  { q: "Wiiに「ディスクを読めませんでした。」と表示されます。", a: "ディスクか、本体内部のレンズが汚れている可能性があります。ディスクを柔らかい布でふくか、Wii専用レンズクリーナーセットでクリーニングしてから、もう一度セットします。" },
  { q: "市販のDVD用レンズクリーナーを使えますか？", a: "取扱説明書は、Wii専用レンズクリーナーセット［RVL-030］以外のレンズクリーナーを使うと、故障の原因になるとしています。" },
  { q: "海外版のWiiソフトは読み込めますか？", a: "日本向けのWii本体では、海外向けのWiiディスクとゲームキューブディスクは使用できないと、取扱説明書に書かれています。" },
  { q: "ディスクを読み込まないWiiは修理できますか？", a: "任天堂は、Wii［RVL-001］の修理の受付を終了しています（2026年12月24日確認）。" },
  { q: "ディスクを読み込まないWiiは売れますか？", a: "駿河屋の動作不良品の一覧に、Wiiは載っていません（2026年12月24日確認）。申し込みの前に扱いを確認します。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Wiiがディスクを読み込まないときの対処", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "Wiiがディスクを読み込まないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Wiiがディスクを読み込まないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>エラーメッセージ別の手順、レンズのクリーニング、修理と売却【2026年12月24日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Wiiがディスクを読み込まないときは、ディスクの向きを確かめ、柔らかい布で中心から外へ向けてふきます。それでも「ディスクを読めませんでした。」と表示される場合は、本体内部のレンズが汚れている可能性があります。取扱説明書は、Wii専用のレンズクリーナーセット［RVL-030］を使うよう案内しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月24日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>ディスクをふいて入れ直し、直らなければレンズの汚れを疑います</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に行うこと：</span>ディスクの向きを確かめ、柔らかい布でふきます。</li>
            <li>・<span className="font-bold" style={strong}>レンズの汚れ：</span>専用のレンズクリーナーセット以外は使いません。</li>
            <li>・<span className="font-bold" style={strong}>使えるディスク：</span>日本国内向けのWiiディスクとゲームキューブディスクだけです。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>任天堂はWii［RVL-001］の修理の受付を終了しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Wiiがディスクを読み込まないときに確かめる順番</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ディスクの向き：</span>ディスクを取り出し、レーベル面の向きを確かめて入れ直します。</li>
            <li><span className="font-bold" style={strong}>2. ディスクの汚れと傷：</span>柔らかい布で、ディスクの中心から外の方向へ軽くふきます。</li>
            <li><span className="font-bold" style={strong}>3. ディスクの種類：</span>日本向けのWiiで使えるのは、日本国内向けのWiiディスクとゲームキューブディスクだけです。</li>
            <li><span className="font-bold" style={strong}>4. 電源の入れ直し：</span>ディスクを取り出して電源を切り、ACアダプタのプラグをコンセントから抜いてから、もう一度電源を入れます。</li>
            <li><span className="font-bold" style={strong}>5. レンズの汚れ：</span>Wii専用レンズクリーナーセット［RVL-030］で、本体内部のレンズをクリーニングします。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/wii/support/pdf/wiimanual_functions.pdf', 'Wii本体取扱説明書 機能編')}（2026年12月24日確認）。症状とエラーメッセージの表に書かれている対処を、当サイトで試す順に並べました。</p>
          <p className="text-sm mt-4" style={muted}>
            別のWiiディスクで読み込める場合は、ディスク側の傷や汚れが考えられます。どのディスクも読み込まない場合は、レンズの汚れか本体の不具合が考えられます。
          </p>
        </section>
        <section className="mb-12" id="message">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />エラーメッセージ別の対処</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>表示されるメッセージ</th><th>取扱説明書の対処</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ディスクを読めませんでした。"}</td><td className="text-sm">{"ディスクかレンズが汚れている可能性がある。ディスクをふくか、専用のレンズクリーナーセットでクリーニングし、もう一度セットする"}</td></tr>
                <tr><td className="font-bold text-sm">{"エラーが発生しました。イジェクトボタンを押して、ディスクを取り出してから、Wii本体の電源をOFFにして…"}</td><td className="text-sm">{"ディスクを取り出して電源を切り、プラグを抜く。ディスクの傷や汚れを確かめてふき、もう一度電源を入れる"}</td></tr>
                <tr><td className="font-bold text-sm">{"同じメッセージがくり返し出る"}</td><td className="text-sm">{"本体の検査が必要、または任天堂へ問い合わせ"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/wii/support/pdf/wiimanual_functions.pdf', 'Wii本体取扱説明書 機能編')}（2026年12月24日確認）。メッセージの一部を省略しています。</p>
          <p className="text-sm mt-4" style={muted}>
            Wiiの修理の受付は終了しているため、同じメッセージがくり返し出る場合でも、任天堂に検査や修理を依頼することはできません。
          </p>
        </section>
        <section className="mb-12" id="lens">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />レンズのクリーニングで注意すること</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>使えるもの：</span>取扱説明書は、別売のWii専用レンズクリーナーセット［RVL-030］を使うよう案内しています。それ以外のレンズクリーナーは、本体の故障の原因になるとしています。</li>
            <li>・<span className="font-bold" style={strong}>任天堂での販売：</span>任天堂パーツ販売のWiiの一覧（9商品）に、レンズクリーナーセットはありません。購入する場合は、中古品などから任天堂製の専用セットであることを確かめて選びます。</li>
            <li>・<span className="font-bold" style={strong}>手元にある場合の買取価格：</span>使わなくなった任天堂製の「Wii専用レンズクリーナーセット」は、駿河屋の買取検索で1,500円です（{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=Wii%20%E3%83%AC%E3%83%B3%E3%82%BA%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%8A%E3%83%BC&rankBy=purchase_price(int):descending', '検索結果')}）。</li>
            <li>・<span className="font-bold" style={strong}>CDやDVDを入れない：</span>指定されたディスク以外のものや、異物を入れると、故障の原因になります。一般のCD・DVD用クリーナーも使いません。</li>
            <li>・<span className="font-bold" style={strong}>分解しない：</span>取扱説明書は、分解や改造、自分での修理をしないよう注意しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/wii/support/index.html', 'Wii本体取扱説明書 準備編（任天堂「Wii サポート情報」から開けます）')}、{ext('https://onlineshop.nintendo.co.jp/item-list?categoryId=78237', '任天堂パーツ販売「Wii」')}（2026年12月24日確認）。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />直らないときの修理受付と買取価格</h2>
          <p className="text-sm mt-4" style={muted}>
            任天堂サポートの「修理の受付が終了した商品」に、Wii［RVL-001］が掲載されています。直らない場合は、修理店に依頼するか、売却や処分を選ぶことになります。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（駿河屋の記載）</th><th>買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Wii本体（2006年発売）"}</td><td className="text-sm">{"2,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii本体［リモコンジャケット同梱版］（白）"}</td><td className="text-sm">{"3,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii本体［リモコンジャケット同梱版］（クロ）"}</td><td className="text-sm">{"4,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii本体（シロ）「Wiiリモコンプラス」同梱"}</td><td className="text-sm">{"4,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii本体 Wiiスポーツリゾート同梱版（シロ）"}</td><td className="text-sm">{"4,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii本体 Wiiスポーツリゾート同梱版（クロ）"}</td><td className="text-sm">{"5,500円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=Wii%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「Wii本体」')}、{ext('https://support.nintendo.com/jp/repair/closed/index.html', '任天堂サポート「修理の受付が終了した商品」')}（2026年12月24日確認）。本体単体の主な商品で、動作する場合の価格です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>読み込まないWii本体：</span>駿河屋の「動作不良ゲームハード買取保証」の一覧に、Wiiの記載はありません。一覧に載っている機種に限って動作不良の本体を買い取ると案内しているため、申し込みの前に扱いを確認します。</li>
            <li>・<span className="font-bold" style={strong}>ディスク以外で遊べる状態の場合：</span>本体の電源が入るうちに、<Link href="/knowledge/wii-data-transfer/" style={linkStyle}>データの移行</Link>や<Link href="/knowledge/wii-reset/" style={linkStyle}>初期化</Link>を済ませます。</li>
            <li>・<span className="font-bold" style={strong}>ソフト：</span>ディスクに問題がなければ、ソフトだけを売ることもできます。価格は<Link href="/software/wii-soft/" style={linkStyle}>Wiiソフトの買取価格</Link>で集計しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月24日確認）。</p>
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
            <Link href="/knowledge/wii-repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiの修理</p>
              <p className="text-xs" style={muted}>受付終了と症状別の確認</p>
            </Link>
            <Link href="/hardware/wii/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiの買取価格</p>
              <p className="text-xs" style={muted}>本体・限定版の価格</p>
            </Link>
            <Link href="/software/wii-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiソフトの買取価格</p>
              <p className="text-xs" style={muted}>価格の分布と上位のソフト</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
