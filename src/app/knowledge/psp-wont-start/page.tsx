import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PSPの電源が入らないときの対処｜ランプの色と型番別の手順・買取価格【2026年12月】";
const DESCRIPTION = "PSPの電源が入らないときの対処を、PSP-1000・3000・goの取扱説明書で比べて整理しました。POWERランプの色の見方、バッテリーを外して30秒置く手順、修理の受付終了日、電源が入らない本体の買取価格も確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["psp 電源 入らない", "psp 電源 つかない", "psp 起動しない", "psp 緑ランプ 点滅", "psp-3000 電源 入らない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/psp-wont-start/' },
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
  { q: "PSPのランプはつくのに画面が映りません。", a: "PSP-1000の取扱説明書は、液晶画面のバックライトが消えていないかを確かめるため、本体のボタンのどれかを押すよう案内しています。" },
  { q: "PSPの緑色のランプが点滅しています。", a: "バッテリーの残量が少ない状態です。ACアダプターで充電します。" },
  { q: "PSPの電源は入っているのに操作できません。", a: "ホールド状態になっている可能性があります。POWER/HOLDスイッチを上方向にスライドして解除します。" },
  { q: "電源が入らないPSPは修理できますか？", a: "SIEのアフターサービスは、最後のPSP-3000シリーズも2019年9月30日に終了しています（2026年12月24日確認）。" },
  { q: "電源が入らないPSPは売れますか？", a: "駿河屋の動作不良品の一覧では、電源が入らない本体はPSP-1000が100円、PSP-2000が200円、PSP-3000とPSP goが500円です（2026年12月24日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PSPの電源が入らないときの対処", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PSPの電源が入らないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PSPの電源が入らないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>ランプの色の見方、型番別の手順、修理と売却【2026年12月24日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PSPの電源が入らないときは、ACアダプターで充電し、バッテリーパックが正しく取り付けられているかを確かめます。それでも動かない場合は、ケーブルとバッテリーパックを外して30秒ほど置いてから、電源を入れ直します。メーカーの修理は全型番で終了しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月24日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>充電とバッテリーの取り付けを確かめ、外して30秒置いてから入れ直します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に行うこと：</span>USBではなく、ACアダプターで充電します。</li>
            <li>・<span className="font-bold" style={strong}>ランプがついている場合：</span>ホールドを解除し、スイッチを3秒以上スライドして電源を入れ直します。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>SIEのアフターサービスは全型番で終了しています。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋の一覧では、電源が入らないPSP-1000は100円、PSP-3000は500円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PSPの電源が入らないときに確かめる順番</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ACアダプターで充電する：</span>バッテリーの残量がない可能性があります。PSP-3000は残量がない状態ではUSBから充電できないため、ACアダプターを使います。</li>
            <li><span className="font-bold" style={strong}>2. ランプを見る：</span>POWERランプがオレンジ色に点灯すれば充電中です。PSP-1000は、充電を始めてもすぐに点灯しないことがあります。</li>
            <li><span className="font-bold" style={strong}>3. バッテリーパックを付け直す：</span>PSP-1000〜3000は、電源コードとケーブルを抜き、バッテリーパックが正しく取り付けられているかを確かめます。</li>
            <li><span className="font-bold" style={strong}>4. 30秒ほど放置する：</span>ケーブルを抜き、バッテリーパックを外した状態で30秒ほど置いてから、もう一度電源を入れます。</li>
            <li><span className="font-bold" style={strong}>5. スイッチを3秒以上スライドする：</span>ランプがついているのに動かない場合は、POWER/HOLDスイッチを上方向に3秒以上スライドして電源を切り、入れ直します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_1_WEB.pdf', 'PSP-1000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_2_WEB.pdf', 'PSP-3000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-N1000-5.70_WEB.pdf', 'PSP go 取扱説明書')}（2026年12月24日確認）。「電源が入らない。」「正常に動作しない。」などの項目を、当サイトで試す順に並べました。</p>
          <p className="text-sm mt-4" style={muted}>
            充電ランプがつかない場合や、USBで充電できない場合は、<Link href="/knowledge/psp-not-charging/" style={linkStyle}>PSPが充電できないときの対処</Link>で型番別の充電条件を説明しています。
          </p>
        </section>
        <section className="mb-12" id="lamp">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ランプの色で状態を見分ける</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ランプ</th><th>本体の状態</th><th>行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"POWERランプが緑色に点灯"}</td><td className="text-sm">{"電源が入っている"}</td><td className="text-sm">{"画面が暗い場合は、本体のボタンのどれかを押す"}</td></tr>
                <tr><td className="font-bold text-sm">{"POWERランプが緑色に点滅"}</td><td className="text-sm">{"バッテリー残量が少ない"}</td><td className="text-sm">{"充電する"}</td></tr>
                <tr><td className="font-bold text-sm">{"POWERランプがオレンジ色に点灯"}</td><td className="text-sm">{"充電中"}</td><td className="text-sm">{"充電が終わるまで待つ"}</td></tr>
                <tr><td className="font-bold text-sm">{"HOLDインジケーターが黄色に点灯"}</td><td className="text-sm">{"ホールド状態（ボタン操作を受け付けない）"}</td><td className="text-sm">{"POWER/HOLDスイッチを上方向にスライドする"}</td></tr>
                <tr><td className="font-bold text-sm">{"消灯"}</td><td className="text-sm">{"電源が切れている、またはスリープモード"}</td><td className="text-sm">{"スイッチを上方向にスライドする。つかない場合は充電する"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_2_WEB.pdf', 'PSP-1000 クイックリファレンス')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_1_WEB.pdf', 'PSP-1000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_1_WEB.pdf', 'PSP-3000 クイックリファレンス')}（2026年12月24日確認）。「行うこと」は、取扱説明書の案内をもとに当サイトで整理しました。</p>
          <p className="text-sm mt-4" style={muted}>
            POWERランプがついているのに画面が表示されないときは、バックライトが消えている場合があります。取扱説明書では、一定時間操作しなかったときに自動でバックライトを消す設定と、スリープモードにする設定が説明されています。
          </p>
        </section>
        <section className="mb-12" id="model">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />型番別の「電源が入らない」の対処</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>電源が入らないとき</th><th>操作できない・動作しないとき</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PSP-1000"}</td><td className="text-sm">{"バッテリー残量と、バッテリーパックの取り付けを確かめる"}</td><td className="text-sm">{"ホールドを解除する。ランプが消えるまでスイッチを上にスライドして、電源を入れ直す。バッテリーとACアダプターを外して30秒ほど放置する"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-3000"}</td><td className="text-sm">{"充電する。バッテリーパックの取り付けを確かめる"}</td><td className="text-sm">{"ホールドを解除する。ケーブルとバッテリーパックを外して30秒ほど放置する。スイッチを3秒以上スライドして、電源を入れ直す"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP go"}</td><td className="text-sm">{"充電する（バッテリーは内蔵式）"}</td><td className="text-sm">{"ホールドを解除する。スイッチを3秒以上スライドして、電源を入れ直す。結露の場合は電源を切って数時間置く"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_1_WEB.pdf', 'PSP-1000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_2_WEB.pdf', 'PSP-3000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-N1000-5.70_WEB.pdf', 'PSP go 取扱説明書')}（2026年12月24日確認）。PSP-2000は、当サイトで確認したクイックリファレンスに「故障かな？と思ったら」の項目がないため、表に含めていません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>バッテリーが寿命の場合：</span>持続時間が大幅に短くなったり、バッテリーパックがふくらんだりしたときは、交換するよう取扱説明書に書かれています。ふくらんだ場合の扱いは<Link href="/knowledge/psp-battery-swelling/" style={linkStyle}>PSPのバッテリーの膨張</Link>で説明しています。</li>
            <li>・<span className="font-bold" style={strong}>日付がリセットされる場合：</span>バッテリーがなくなった状態で放置すると、日付と時刻の設定がリセットされることがあります。次に電源を入れたときに設定画面が出ても、故障ではありません。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_2_WEB.pdf', 'PSP-3000 取扱説明書')}（2026年12月24日確認）。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の受付と、電源が入らないPSPを売る場合の価格</h2>
          <p className="text-sm mt-4" style={muted}>
            SIEのPSPのアフターサービスは、すべての型番で終了しています。終了日は、PSP-1000・2000シリーズが2014年3月31日、PSP go（PSP-N1000）が2016年7月31日、PSP-3000シリーズが2019年9月30日です。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>動作品（買取検索）</th><th>電源落ち、通電不可</th><th>差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PSP-1000（ブラック）"}</td><td className="text-sm">{"9,600円"}</td><td className="text-sm">{"100円"}</td><td className="text-sm">{"9,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-2000（ピアノ・ブラック）"}</td><td className="text-sm">{"10,000円"}</td><td className="text-sm">{"200円"}</td><td className="text-sm">{"9,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-3000（ピアノ・ブラック）"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"15,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP go（ピアノ・ブラック）"}</td><td className="text-sm">{"18,000円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"17,500円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（本体単体）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}（2026年12月24日確認）。差は当サイトの計算で、送料などは含みません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ほかの不具合との違い：</span>動作不良品の一覧で「電源落ち、通電不可」の区分がない本体は、PSP-1000が200円、PSP-2000が400円、PSP-3000とPSP goが1,000円です。電源が入らない本体の保証額は、それぞれの半額です。</li>
            <li>・<span className="font-bold" style={strong}>ジャンク品の別の掲載価格：</span>駿河屋の買取検索には「[状態：ジャンク品]PSP-1000 本体」が1,300円で載っており、一覧の金額と異なります（{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E5%93%81%20PSP&rankBy=purchase_price(int):descending', '検索結果')}）。どちらが適用されるかは、申し込みの前に確認します。PSP-2000・3000・goのジャンク品は「メールにてお見積」です。</li>
            <li>・<span className="font-bold" style={strong}>バッテリーの扱い：</span>PSP-1000・2000・3000の欄には、バッテリーは査定対象外と書かれています。バッテリーがない場合は、電源を入れて確かめられないことを申し込みの際に書き添えます。</li>
            <li>・<span className="font-bold" style={strong}>メモリースティック：</span>セーブデータや写真が入ったメモリースティック デュオは、売る前に抜き取ります。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの書き方：</span>駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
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
            <Link href="/knowledge/psp-not-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPが充電できないとき</p>
              <p className="text-xs" style={muted}>型番別の充電条件とランプ</p>
            </Link>
            <Link href="/knowledge/psp-battery-swelling/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPのバッテリーの膨張</p>
              <p className="text-xs" style={muted}>取り外しと捨て方</p>
            </Link>
            <Link href="/hardware/psp/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPの買取価格</p>
              <p className="text-xs" style={muted}>型番・色別の本体価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
