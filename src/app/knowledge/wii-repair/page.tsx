import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "Wiiの修理はできる？任天堂の受付終了と修理前に確かめること・買取価格【2026年12月】";
const DESCRIPTION = "Wiiの修理について、任天堂サポートの修理受付終了の一覧と、Wii取扱説明書の「故障かな？と思ったら」で整理しました。電源が切れる・映らない・音が出ないときに確かめること、本体とテレビの故障の見分け方、買取価格も確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["wii 修理", "wii 修理 任天堂", "wii 修理 終了", "wii 映らない", "wii 故障"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/wii-repair/' },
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
  { q: "Wiiは任天堂で修理できますか？", a: "できません。任天堂サポートの「修理の受付が終了した商品」に、Wii［RVL-001］が掲載されています（2026年12月23日確認）。" },
  { q: "Wiiの電源がすぐに切れます。", a: "取扱説明書は、排気口にホコリがたまっていないか、熱のこもる場所やAV機器の上に置いていないかを確かめるよう案内しています。" },
  { q: "Wiiがテレビに映りません。", a: "テレビのビデオ入力の切りかえ、電源ランプの色、AVケーブルの接続、ディスクの向きと汚れを確かめます。" },
  { q: "Wiiが壊れたのか、テレビが壊れたのか分かりません。", a: "取扱説明書では、テレビ放送が正しく映る・聞こえる場合はWii本体かケーブル、映らない・聞こえない場合はテレビの故障と考えられると案内しています。" },
  { q: "壊れたWiiは売れますか？", a: "駿河屋の動作不良品の買取保証の一覧に、Wiiは載っていません（2026年12月23日確認）。申し込みの前に扱いを確認します。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Wiiの修理受付の終了と修理前に確かめること", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "Wiiの修理" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Wiiの修理はできる？<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>任天堂の受付終了、修理前に確かめること、買取価格【2026年12月23日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            任天堂は、Wii［RVL-001］の修理の受付を終了しています。修理店に依頼する前に、取扱説明書の「故障かな？と思ったら」で、テレビの入力、ケーブル、排気口のホコリ、ディスクの汚れを確かめます。テレビ放送の映り方で、本体の故障かテレビの故障かを見分けられます。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月23日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>任天堂の修理は受けられないため、取扱説明書の手順で確かめてから判断します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>任天堂の修理：</span>Wii［RVL-001］は修理の受付を終了しています。</li>
            <li>・<span className="font-bold" style={strong}>電源が切れる：</span>排気口のホコリと、置き場所の風通しを確かめます。</li>
            <li>・<span className="font-bold" style={strong}>映らない：</span>テレビの入力、電源ランプ、ディスクの向きと汚れを確かめます。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋の「Wii本体」は2,800円です。動作不良品の一覧にWiiは載っていません。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="closed">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />任天堂のWiiの修理受付は終了しています</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>Wii本体：</span>任天堂サポートの「修理の受付が終了した商品」に、Wii［RVL-001］が掲載されています。同じ一覧には、Wii U、ニンテンドー3DSシリーズ、ニンテンドーDSシリーズ、ニンテンドーゲームキューブなども載っています。</li>
            <li>・<span className="font-bold" style={strong}>一覧に載っていない商品：</span>任天堂は、一覧以外にも修理の受付を終了している商品があるとして、周辺機器や古い商品はオンラインお問い合わせ窓口で事前に確認するよう案内しています。</li>
            <li>・<span className="font-bold" style={strong}>終了日と型番：</span>当サイトで確認した一覧のページには、それぞれの終了日の記載はありません。Wiiの欄に書かれている型番はRVL-001だけです。本体の型番が異なる場合は、任天堂の窓口で確認します。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/closed/index.html', '任天堂サポート「修理の受付が終了した商品」')}（2026年12月23日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            任天堂の修理が受けられないため、直す場合は修理店に依頼するか、取扱説明書の手順で直るかを確かめることになります。下の表は、取扱説明書が「修理を依頼する前に確認してください」と案内している項目です。
          </p>
        </section>
        <section className="mb-12" id="check">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理に出す前に確かめること（取扱説明書の手順）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>確かめること</th><th>行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"（最初に）"}</td><td className="text-sm">{"テレビの電源、ACアダプタのプラグ、AVケーブルの接続"}</td><td className="text-sm">{"テレビの電源を入れ、各プラグを奥まで差し込み、AVケーブルを正しい入力端子につなぐ"}</td></tr>
                <tr><td className="font-bold text-sm">{"電源が突然切れる"}</td><td className="text-sm">{"排気口のホコリ"}</td><td className="text-sm">{"ACプラグを抜き、掃除機などでホコリを吸い取る"}</td></tr>
                <tr><td className="font-bold text-sm">{"電源が突然切れる"}</td><td className="text-sm">{"熱のこもる場所やAV機器の上に置いていないか"}</td><td className="text-sm">{"置き場所を変えるか、吸気口・排気口の周りにすき間をあけて風通しを良くする"}</td></tr>
                <tr><td className="font-bold text-sm">{"映像や音声が出ない"}</td><td className="text-sm">{"テレビの入力、電源ランプが赤色かオレンジ色になっていないか"}</td><td className="text-sm">{"テレビをビデオ入力に切りかえる。電源ボタンを押して電源を入れる"}</td></tr>
                <tr><td className="font-bold text-sm">{"映像や音声が出ない"}</td><td className="text-sm">{"海外向けのディスク、ディスクの向き・汚れ"}</td><td className="text-sm">{"日本国内向けのディスクを使う。向きを確かめ、汚れは柔らかい布で中心から外へ向けて軽くふく"}</td></tr>
                <tr><td className="font-bold text-sm">{"映像や音声が出ない"}</td><td className="text-sm">{"本体の分解・改造や、任天堂のライセンスを受けていない周辺機器の接続"}</td><td className="text-sm">{"本体に取り付けた部品や周辺機器を取り外す"}</td></tr>
                <tr><td className="font-bold text-sm">{"映像は出るが音声が出ない"}</td><td className="text-sm">{"テレビの音量・消音、テレビ放送の音声"}</td><td className="text-sm">{"テレビ放送の音声が聞こえるなら本体かケーブル、聞こえないならテレビの故障と考えられる"}</td></tr>
                <tr><td className="font-bold text-sm">{"映像の色がうすい・乱れる"}</td><td className="text-sm">{"テレビ放送が正しく映るか、映像出力設定"}</td><td className="text-sm">{"テレビ放送が正しく映るなら本体かケーブル、映らないならテレビの故障と考えられる"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/wii/support/pdf/wiimanual_functions.pdf', 'Wii本体取扱説明書 機能編「故障かな？と思ったら」（98〜99ページ）')}（2026年12月23日確認）。症状ごとの項目を当サイトで1つの表にまとめました。取扱説明書の一覧は{ext('https://www.nintendo.co.jp/wii/support/index.html', '任天堂「Wii サポート情報」')}から開けます。</p>
          <p className="text-sm mt-4" style={muted}>
            取扱説明書は、テレビ放送の映り方や音で、Wii本体の故障かテレビの故障かを見分ける方法を示しています。修理店に依頼する前に、別のテレビやケーブルで確かめると、本体の故障かどうかが分かります。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理せずに売る場合の買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（駿河屋の記載）</th><th>買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Wii本体（2006年発売）"}</td><td className="text-sm">{"2,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii本体［リモコンジャケット同梱版］（白）"}</td><td className="text-sm">{"3,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii本体［リモコンジャケット同梱版］（クロ）"}</td><td className="text-sm">{"4,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii本体（シロ）「Wiiリモコンプラス」同梱"}</td><td className="text-sm">{"4,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii本体（クロ）「Wiiリモコンプラス」同梱"}</td><td className="text-sm">{"4,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii本体 Wiiスポーツリゾート同梱版（シロ）"}</td><td className="text-sm">{"4,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii本体 Wiiスポーツリゾート同梱版（クロ）"}</td><td className="text-sm">{"5,500円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=Wii%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「Wii本体」')}（2026年12月23日確認・本体単体の主な商品）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>動作しないWii：</span>駿河屋の「動作不良ゲームハード買取保証」の一覧に、Wiiの記載はありません。駿河屋は、一覧に載っている機種に限って動作不良の本体を買い取ると案内しているため、動かないWiiは申し込みの前に扱いを確認します。</li>
            <li>・<span className="font-bold" style={strong}>動くWiiを売る前に：</span>本体の初期化の手順は<Link href="/knowledge/wii-reset/" style={linkStyle}>Wiiの初期化</Link>で説明しています。Wii Uへデータを移す場合は、先に<Link href="/knowledge/wii-data-transfer/" style={linkStyle}>Wiiのデータ移行</Link>を済ませます。</li>
            <li>・<span className="font-bold" style={strong}>ソフト：</span>Wiiソフトの買取価格は<Link href="/software/wii-soft/" style={linkStyle}>Wiiソフトの買取価格</Link>で集計しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月23日確認）。</p>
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
            <Link href="/knowledge/wii-reset/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiの初期化</p>
              <p className="text-xs" style={muted}>売る前のデータ消去</p>
            </Link>
            <Link href="/hardware/wii/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiの買取価格</p>
              <p className="text-xs" style={muted}>本体・限定版の価格</p>
            </Link>
            <Link href="/knowledge/ds-repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>DSの修理</p>
              <p className="text-xs" style={muted}>任天堂の受付終了と症状別の対処</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
