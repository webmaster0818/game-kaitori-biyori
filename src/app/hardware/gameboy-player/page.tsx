import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "ゲームボーイプレーヤーの買取価格｜色別の相場・ディスクなし・使えないソフト【2026年12月】";
const DESCRIPTION = "ゲームボーイプレーヤーの買取価格を駿河屋の公式買取検索で確認しました。5色は4,800円〜10,500円、スタートアップディスクのみは2,300円です。使えないソフト、ゲームキューブからの取り外し方も公式情報で整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ゲームボーイプレーヤー", "ゲームボーイプレーヤー 買取", "ゲームボーイプレーヤー ディスクなし", "ゲームボーイプレーヤー 使えないソフト"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/gameboy-player/' },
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
  { q: "ゲームボーイプレーヤーはいくらで売れますか？", a: "駿河屋の公式買取検索では、色によって4,800円〜10,500円でした（2026年12月26日確認）。状態や付属品によって変わります。" },
  { q: "スタートアップディスクがなくても使えますか？", a: "任天堂（米国）の取扱説明書には、正しく動作させるにはスタートアップディスクをゲームキューブに入れる必要があると書かれています。" },
  { q: "ゲームボーイプレーヤーで使えないソフトはありますか？", a: "動きセンサーカートリッジのゲームは遊べません。振動カートリッジは使用しないよう案内されています。ゲームボーイ用とカラー用の一部にも、正常に動作しないものがあります。" },
  { q: "パナソニックの「Q」でも使えますか？", a: "「Q」（SL-GC10）には専用のゲームボーイプレーヤーがあり、任天堂はその専用品を買うよう案内しています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ゲームボーイプレーヤーの買取価格と使えるソフト", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: "ゲームボーイプレーヤーの買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲームボーイプレーヤーの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>色別の相場、ディスクの有無、使えないソフト【2026年12月26日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲームボーイプレーヤーの買取価格は、2026年12月26日の駿河屋の公式買取検索で、色によって4,800円〜10,500円でした。動作に必要なスタートアップディスクは、ディスクだけでも2,300円の価格が付いています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月26日（仕様・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>色を確かめ、スタートアップディスクを一緒にそろえます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>買取価格：</span>シルバー4,800円、ブラック6,400円、バイオレット6,700円、オレンジ7,400円、シンフォニックグリーン10,500円です。</li>
            <li>・<span className="font-bold" style={strong}>ゲームボーイプレーヤーとは：</span>ゲームキューブの底に付け、ゲームボーイ・カラー・アドバンスのソフトをテレビで遊ぶ周辺機器です。2003年3月21日に発売されました。</li>
            <li>・<span className="font-bold" style={strong}>必要なもの：</span>ゲームキューブ本体と、スタートアップディスクが必要です。</li>
            <li>・<span className="font-bold" style={strong}>使えないソフト：</span>動きセンサー付きのソフトは遊べません。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />色別の買取価格と12月3日からの変化</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>色</th><th>型番（駿河屋の記載）</th><th>12月26日</th><th>12月3日</th><th>変化</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"シルバー"}</td><td className="text-sm">{"DOL-A-GPPL"}</td><td className="text-sm">{"4,800円"}</td><td className="text-sm">{"4,800円"}</td><td className="text-sm">{"変化なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"ブラック"}</td><td className="text-sm">{"DOL-A-GPK"}</td><td className="text-sm">{"6,400円"}</td><td className="text-sm">{"6,400円"}</td><td className="text-sm">{"変化なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"バイオレット"}</td><td className="text-sm">{"DOL-A-GPVT"}</td><td className="text-sm">{"6,700円"}</td><td className="text-sm">{"6,500円"}</td><td className="text-sm">{"+200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"オレンジ"}</td><td className="text-sm">{"DOL-A-GPO"}</td><td className="text-sm">{"7,400円"}</td><td className="text-sm">{"7,400円"}</td><td className="text-sm">{"変化なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"シンフォニックグリーン"}</td><td className="text-sm">{"DOL-A-GP-1"}</td><td className="text-sm">{"10,500円"}</td><td className="text-sm">{"10,500円"}</td><td className="text-sm">{"変化なし"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%83%9C%E3%83%BC%E3%82%A4%E3%83%97%E3%83%AC%E3%83%BC%E3%83%A4%E3%83%BC&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「ゲームボーイプレーヤー」')}（2026年12月26日確認）。12月3日の価格は、当サイトが同じ検索で確認した金額です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>色で差が出ます：</span>同じ機能でも、最も低いシルバーと最も高いシンフォニックグリーンでは5,700円の差がありました。任天堂の製品ページに載っている通常の4色は、バイオレット・オレンジ・ブラック・シルバーです。</li>
            <li>・<span className="font-bold" style={strong}>パナソニック「Q」専用品：</span>「DVD/ゲームプレーヤー Q」専用のゲームボーイプレーヤー（SH-GB10）は110,000円でした。通常のゲームキューブ用とは別の商品です。</li>
            <li>・<span className="font-bold" style={strong}>希望小売価格との比較：</span>発売時の希望小売価格は5,000円（税別）です。シルバー以外の色は、これを上回る掲載価格でした。</li>
          </ul>
        </section>
        <section className="mb-12" id="disc">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />スタートアップディスクがない場合</h2>
          <p className="text-sm mt-4" style={muted}>
            ゲームボーイプレーヤーのセット内容は、本体1台とスタートアップディスク1枚です。任天堂（米国）の取扱説明書には、正しく動作させるにはスタートアップディスクをゲームキューブに入れる必要があると書かれています。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>売り方</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"スタートアップディスクのみ"}</td><td className="text-sm">{"2,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイプレーヤー（シルバー）"}</td><td className="text-sm">{"4,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"「Q」専用品の説明書のみ"}</td><td className="text-sm">{"4,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"外箱のみ（オレンジ）"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%83%9C%E3%83%BC%E3%82%A4%E3%83%97%E3%83%AC%E3%83%BC%E3%83%A4%E3%83%BC&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「ゲームボーイプレーヤー」')}、{ext('https://www.nintendo.co.jp/ngc/acce/gbplayer/index.html', '任天堂「ゲームボーイプレーヤー詳細情報」')}、{ext('https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/gbplayer_trilingual?_a=DATC1RAAZAA0', '任天堂（米国）「Game Boy Player 取扱説明書」（英語）')}（2026年12月26日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            ディスクだけでも2,300円の価格が付いています。シルバーの掲載価格の約48%にあたるため、ゲームキューブの中や、ほかのソフトのケースに残っていないかを先に探します。検索結果には「ディスクなしの本体」という商品はありませんでした。ディスクがない場合は、そのことを申し込みの際に書いて査定を受けます。
          </p>
        </section>
        <section className="mb-12" id="soft">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />使えるソフトと使えないソフト</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>カートリッジ</th><th>使えるか</th><th>公式の説明</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ゲームボーイアドバンス専用"}</td><td className="text-sm">{"使える"}</td><td className="text-sm">{"テレビ画面で遊べる"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイカラー専用・対応"}</td><td className="text-sm">{"使える"}</td><td className="text-sm">{"一部に、画面や音声の乱れなど正常に動作しないものがある"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイ用"}</td><td className="text-sm">{"使える"}</td><td className="text-sm">{"同上"}</td></tr>
                <tr><td className="font-bold text-sm">{"動きセンサー付き"}</td><td className="text-sm">{"使えない"}</td><td className="text-sm">{"動きセンサーカートリッジを使用したゲームは遊べない"}</td></tr>
                <tr><td className="font-bold text-sm">{"振動カートリッジ"}</td><td className="text-sm">{"使用しない"}</td><td className="text-sm">{"使用しないよう案内されている"}</td></tr>
                <tr><td className="font-bold text-sm">{"赤外線機能付き"}</td><td className="text-sm">{"機能しない"}</td><td className="text-sm">{"米国の取扱説明書に、動作しないカートリッジとして記載"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/ngc/acce/gbplayer/index.html', '任天堂「ゲームボーイプレーヤー詳細情報」')}、{ext('https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/gbplayer_trilingual?_a=DATC1RAAZAA0', '任天堂（米国）「Game Boy Player 取扱説明書」（英語）')}（2026年12月26日確認）。英語の説明書の内容は、当サイトで要約しました。</p>
          <p className="text-sm mt-4" style={muted}>
            1台のゲームボーイプレーヤーだけで、複数の人が同時に遊ぶことはできません。対戦や通信には、通信ケーブルなどでほかの本体をつなぎます。
          </p>
        </section>
        <section className="mb-12" id="remove">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームキューブからの取り外し方と、売る前の確認</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ディスクを取り出す：</span>電源が入っている間にディスクカバーを開け、スタートアップディスクを取り出します。電源を切った直後は、ディスクの回転が止まってから取り出します。</li>
            <li><span className="font-bold" style={strong}>2. カートリッジを抜く：</span>電源を切り、カートリッジを取り出すレバーを手前に動かして抜きます。</li>
            <li><span className="font-bold" style={strong}>3. 底のネジをゆるめる：</span>ゲームボーイプレーヤーは、ゲームキューブの底面のハイスピードポートに差し込み、ネジで固定されています。平らなドライバーか硬貨で、取り付けと反対の方向に回します。</li>
            <li><span className="font-bold" style={strong}>4. ゲームキューブのカバーを戻す：</span>取り付けの際に外したハイスピードポートのカバーがあれば、ゲームキューブの底に戻します。カバーは、本体を売る場合の付属品にもなります。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/gbplayer_trilingual?_a=DATC1RAAZAA0', '任天堂（米国）「Game Boy Player 取扱説明書」（英語）')}（2026年12月26日確認）。取り付けと取り出しの手順をもとに、当サイトで取り外しの順に並べ直しました。</p>
          <p className="text-sm mt-4" style={muted}>
            ゲームキューブに付けたまま忘れやすい周辺機器です。本体とまとめて売る場合は、ゲームボーイプレーヤーが付いていることを申し込みに書きます。本体の相場は<Link href="/hardware/gamecube/" style={linkStyle}>ゲームキューブの買取価格</Link>にまとめています。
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
            <Link href="/hardware/gamecube-memory-card/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲームキューブ メモリーカードの買取価格</p>
              <p className="text-xs" style={muted}>純正・ライセンス品の違い</p>
            </Link>
            <Link href="/hardware/gameboy/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲームボーイの買取価格</p>
              <p className="text-xs" style={muted}>本体の色・機種別の相場</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
