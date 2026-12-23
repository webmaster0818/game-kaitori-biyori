import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS3がテレビに映らないときの対処｜映像出力設定を戻す手順とBD・DVDが映らない原因【2026年12月】";
const DESCRIPTION = "PS3がテレビに映らないときの対処を、PS3の取扱説明書とPlayStation公式サポートで整理しました。映像出力設定を標準の解像度に戻す手順、BDやDVDだけ映らない原因、修理の受付終了日、映らない本体の買取価格も確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps3 映らない", "ps3 テレビ 映らない", "ps3 画面 映らない", "ps3 映像出力設定 リセット"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps3-no-picture/' },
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
  { q: "PS3の映像出力設定をリセットする方法を教えてください。", a: "CECH-H00の取扱説明書では、電源を切り、本体とテレビだけを接続した状態で、電源ボタンに5秒以上ふれたまま電源を入れ直すと、標準的な解像度に変わると案内しています。" },
  { q: "ゲームは映るのにBDが映りません。", a: "テレビがその解像度に対応していない、RGB入力だけのテレビにマルチAVケーブルでつないでいる、ビデオデッキを経由している、などが取扱説明書に挙げられています。" },
  { q: "PS3の電源ランプは緑なのに画面が真っ暗です。", a: "電源は入っています。テレビの入力、ケーブル、映像出力設定の順に確かめます。" },
  { q: "映らないPS3は修理できますか？", a: "SIEのアフターサービスは、最後のCECH-4300シリーズも2022年4月30日に終了しています（2026年12月23日確認）。" },
  { q: "映らないPS3は売れますか？", a: "駿河屋の動作不良品の保証額は、Superslimでシールとハードディスクがそろっている場合2,800円です（2026年12月23日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS3がテレビに映らないときの対処", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS3がテレビに映らないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS3がテレビに映らないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>映像出力設定の戻し方、BD・DVDが映らない原因【2026年12月23日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS3がテレビに映らないときは、テレビの入力切りかえとケーブルの差し込みを確かめます。設定を変えたあとに映らなくなった場合は、本体とテレビだけをつなぎ、電源ボタンに5秒以上ふれたまま電源を入れ直すと、映像出力設定が標準的な解像度に戻ります（CECH-H00の取扱説明書の手順）。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月23日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>テレビの入力とケーブルを確かめ、映像出力設定を標準に戻します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に行うこと：</span>テレビの入力を切りかえ、ケーブルを接続し直します。</li>
            <li>・<span className="font-bold" style={strong}>設定を変えたあとに映らない：</span>本体とテレビだけをつなぎ、電源ボタンに5秒以上ふれて電源を入れ直します。</li>
            <li>・<span className="font-bold" style={strong}>BDやDVDだけ映らない：</span>解像度、ケーブルの種類、ビデオデッキの経由を確かめます。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>SIEのアフターサービスは全シリーズで終了しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="first">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS3がテレビに映らないときに確かめること</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>確かめること</th><th>行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"テレビの入力"}</td><td className="text-sm">{"テレビの映像入力を、PS3をつないでいる端子に切りかえる"}</td></tr>
                <tr><td className="font-bold text-sm">{"ケーブルの差し込み"}</td><td className="text-sm">{"ケーブルを本体とテレビから一度外し、接続し直す"}</td></tr>
                <tr><td className="font-bold text-sm">{"ケーブルの不良"}</td><td className="text-sm">{"PS3に対応した別のケーブルがあれば交換する"}</td></tr>
                <tr><td className="font-bold text-sm">{"映像出力設定"}</td><td className="text-sm">{"本体の映像出力設定がケーブルやテレビと合っていないと映らなくなる（下の手順で標準の解像度に戻す）"}</td></tr>
                <tr><td className="font-bold text-sm">{"電源ランプ"}</td><td className="text-sm">{"緑色に点灯していれば電源は入っている。赤く点滅していれば本体の温度が上がっている"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECHH00-2.00_1_WEB.pdf', 'PS3（CECH-H00）取扱説明書「使用上のご注意／故障かな？と思ったら」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps3-power-indicator-lights/', 'PlayStation「PS3の各種ランプが示すステータスについて」')}（2026年12月23日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            電源ランプが消えている、または起動しない場合は<Link href="/knowledge/ps3-wont-start/" style={linkStyle}>PS3の電源がつかないとき</Link>の手順をご確認ください。
          </p>
        </section>
        <section className="mb-12" id="reset">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />映像出力設定を標準の解像度に戻す手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 電源を切る：</span>一度、本体の電源を切ります。</li>
            <li><span className="font-bold" style={strong}>2. テレビだけをつなぐ：</span>本体とテレビだけを接続した状態にします。アンプやセレクターは外します。</li>
            <li><span className="font-bold" style={strong}>3. 電源ボタンを5秒以上：</span>本体前面の電源ボタンに5秒以上ふれたままにして、電源を入れ直します。</li>
            <li><span className="font-bold" style={strong}>4. 映像を確かめる：</span>映像出力設定が標準的な解像度に変わり、画面が映るかを確かめます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECHH00-2.00_1_WEB.pdf', 'PS3（CECH-H00）取扱説明書「使用上のご注意／故障かな？と思ったら」')}（2026年12月23日確認）。CECH-H00の取扱説明書の手順です。ボタンの形は型番によって異なるため、ほかの型番は本体の取扱説明書もご確認ください。</p>
          <p className="text-sm mt-4" style={muted}>
            映ったあとは、［設定］＞［ディスプレイ設定］＞［映像出力設定］で、お使いのケーブルとテレビに合う設定を選び直します。取扱説明書は、テレビが対応している解像度をすべて選ぶよう案内しています。
          </p>
        </section>
        <section className="mb-12" id="video">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームは映るのにBDやDVDが映らない・乱れるとき</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>解像度：</span>テレビが映像コンテンツの解像度に対応していないと、再生時に映らなくなります。映像出力設定で、テレビが対応している解像度をすべて選びます。</li>
            <li>・<span className="font-bold" style={strong}>SDの解像度で出力している場合：</span>DVDとPS3規格のソフトは、NTSC方式で記録されたディスクだけを再生できます。</li>
            <li>・<span className="font-bold" style={strong}>RGB入力だけのテレビ：</span>マルチAVケーブル（VMC-AVM250）でつなぐと、BDやDVDの映像が正常に映りません。PS3に対応したほかのケーブルに交換します。</li>
            <li>・<span className="font-bold" style={strong}>ビデオデッキを経由している場合：</span>コピープロテクションの信号で映像が乱れることがあります。本体とテレビを直接つなぎます。</li>
            <li>・<span className="font-bold" style={strong}>視聴年齢制限：</span>DVDやBDによっては視聴年齢制限があり、セキュリティ設定の暗証番号で制限のレベルを変更します。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECHH00-2.00_1_WEB.pdf', 'PS3（CECH-H00）取扱説明書「使用上のご注意／故障かな？と思ったら」')}（2026年12月23日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            セーフモードが起動しない場合も、公式サポートはケーブルの差し直しと、PS3とテレビの直接接続を案内しています。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />直らない場合の修理受付と買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>シリーズ</th><th>SIEのアフターサービス受付終了日</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CECH-3000シリーズ"}</td><td className="text-sm">{"2019年5月31日"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-4000シリーズ"}</td><td className="text-sm">{"2018年11月30日"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-4200シリーズ"}</td><td className="text-sm">{"2019年9月30日"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-4300シリーズ"}</td><td className="text-sm">{"2022年4月30日"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}（2026年12月23日確認）。それ以前のシリーズも終了しています。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>動作品の買取価格（駿河屋）</th><th>動作不良品の保証額（駿河屋）</th><th>差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CECH-4300C（チャコール・ブラック 500GB）"}</td><td className="text-sm">{"17,000円"}</td><td className="text-sm">{"2,800円"}</td><td className="text-sm">{"14,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-3000A（チャコール・ブラック 160GB）"}</td><td className="text-sm">{"8,800円"}</td><td className="text-sm">{"2,400円"}</td><td className="text-sm">{"6,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-2000A（チャコール・ブラック 120GB）"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"2,400円"}</td><td className="text-sm">{"5,600円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：駿河屋 公式買取検索（{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CECH-4300C&rankBy=purchase_price(int):descending', 'CECH-4300C')}・{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CECH-3000A&rankBy=purchase_price(int):descending', 'CECH-3000A')}・{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CECH-2000A&rankBy=purchase_price(int):descending', 'CECH-2000A')}、本体単体の掲載価格）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月23日確認）。動作不良品の価格は、シールとHDDがそろっている場合の保証額です。差は当サイトの計算で、送料などは含みません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>テレビ側の故障を見分ける：</span>別のテレビや別の端子で映るかを確かめてから、本体の故障と判断します。</li>
            <li>・<span className="font-bold" style={strong}>映らない本体を売る場合：</span>駿河屋は、一覧に載っている機種は動作不良でも買い取ると案内しています。申し込みのフォームに動作不良品であることを書きます。</li>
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
            <Link href="/knowledge/ps3-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の電源がつかないとき</p>
              <p className="text-xs" style={muted}>ランプの意味とセーフモード</p>
            </Link>
            <Link href="/knowledge/ps3-disc-not-reading/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3がディスクを読み込まないとき</p>
              <p className="text-xs" style={muted}>公式の手順と読める形式</p>
            </Link>
            <Link href="/hardware/ps3/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
