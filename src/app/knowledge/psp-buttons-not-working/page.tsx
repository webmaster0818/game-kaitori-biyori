import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PSPのボタンが反応しないときの対処｜ホールドの解除とアナログパッドの調整【2026年12月】";
const DESCRIPTION = "PSPのボタンが反応しないときの対処を、PSP-1000・3000・goの取扱説明書で確認しました。ホールドの解除、電源の入れ直し、アナログパッドの調整、修理の受付終了、動作不良のPSPの買取価格も掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["psp ボタン 反応しない", "psp 操作できない", "psp アナログパッド 調整", "psp ホールド 解除"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/psp-buttons-not-working/' },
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
  { q: "PSPのホールドを解除するにはどうしますか？", a: "POWER/HOLDスイッチを上方向にスライドします。ホールド中は、HOLDインジケーターが黄色に点灯します。" },
  { q: "PSPのアナログパッドが勝手に動きます。", a: "PSP-3000とPSP goの取扱説明書は、症状が出ている場面で、アナログパッドを円を描くように動かすよう案内しています。稼働範囲を最適な状態に調整できます。" },
  { q: "PSPが固まって操作できません。", a: "POWER/HOLDスイッチを上方向に3秒以上スライドすると、電源が完全に切れます。その後、もう一度電源を入れます。" },
  { q: "PSPのボタンはメーカーで修理できますか？", a: "できません。SIEのアフターサービスは、最後のPSP-3000シリーズも2019年9月30日に終了しています（2026年12月25日確認）。" },
  { q: "ボタンが反応しないPSPは売れますか？", a: "駿河屋の動作不良品の一覧では、PSP-1000が200円、PSP-2000が400円、PSP-3000とPSP goが1,000円です（2026年12月25日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PSPのボタンが反応しないときの対処", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PSPのボタンが反応しないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PSPのボタンが反応しないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>ホールドの解除、電源の入れ直し、アナログパッドの調整【2026年12月25日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PSPの電源が入っているのにボタンが反応しないときは、ホールド状態になっていないかを最初に確かめます。HOLDインジケーターが黄色なら、POWER/HOLDスイッチを上方向にスライドして解除します。解除しても動かない場合は、同じスイッチを3秒以上スライドして電源を切り、入れ直します。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月25日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>ホールドの解除、電源の入れ直し、アナログパッドの調整の順に試します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>ホールド：</span>HOLDインジケーターが黄色のときは、ボタン操作を受け付けません。</li>
            <li>・<span className="font-bold" style={strong}>電源の入れ直し：</span>スイッチを上方向に3秒以上スライドして、完全に切ります。</li>
            <li>・<span className="font-bold" style={strong}>アナログパッド：</span>円を描くように動かすと、稼働範囲を調整できます。</li>
            <li>・<span className="font-bold" style={strong}>修理と売却：</span>メーカーの修理は全型番で終了しています。駿河屋の一覧では、動作不良のPSP-3000は1,000円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PSPのボタンが反応しないときの手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. HOLDインジケーターを見る：</span>黄色に点灯している場合は、ボタン操作を受け付けないホールド状態です。POWER/HOLDスイッチを上方向にスライドして解除します。</li>
            <li><span className="font-bold" style={strong}>2. 電源を完全に切って入れ直す：</span>POWER/HOLDスイッチを上方向に3秒以上スライドし、POWERランプが消えてから、もう一度電源を入れます。</li>
            <li><span className="font-bold" style={strong}>3. バッテリーパックを外して30秒ほど置く：</span>PSP-1000〜3000は、電源コードとケーブルを抜き、バッテリーパックを外した状態で30秒ほど放置します。静電気の影響で動作しなくなった場合の手順です。</li>
            <li><span className="font-bold" style={strong}>4. アナログパッドを調整する：</span>アナログパッドだけがおかしい場合は、円を描くように動かして、稼働範囲を調整します。</li>
            <li><span className="font-bold" style={strong}>5. 別のゲームとホームメニューで試す：</span>どの画面でも同じボタンが反応しない場合は、本体側の不具合と考えられます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_2_WEB.pdf', 'PSP-1000 クイックリファレンス')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_1_WEB.pdf', 'PSP-1000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_2_WEB.pdf', 'PSP-3000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-N1000-5.70_WEB.pdf', 'PSP go 取扱説明書')}（2026年12月25日確認）。取扱説明書の別々の項目の手順を、当サイトで試す順に並べました。5は当サイトで加えた確認です。</p>
        </section>
        <section className="mb-12" id="model">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />型番別の「操作できない」の対処</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>取扱説明書に書かれている対処</th><th>アナログパッドの調整</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PSP-1000"}</td><td className="text-sm">{"ホールドを解除する。ランプが消えるまでスイッチを上にスライドし、電源を入れ直す"}</td><td className="text-sm">{"「本体設定」の「本体情報」を表示し、円を描くように動かす"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-3000"}</td><td className="text-sm">{"ホールドを解除する。スイッチを3秒以上スライドして電源を切り、入れ直す。ケーブルとバッテリーパックを外して30秒ほど放置する"}</td><td className="text-sm">{"症状が出ている場面、または「本体情報」の表示中に、円を描くように動かす"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP go"}</td><td className="text-sm">{"ホールドを解除する。スイッチを3秒以上スライドして電源を切り、入れ直す。結露の場合は、電源を切って数時間置く"}</td><td className="text-sm">{"症状が出ている場面、または「本体情報」の表示中に、円を描くように動かす"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_1_WEB.pdf', 'PSP-1000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_2_WEB.pdf', 'PSP-3000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-N1000-5.70_WEB.pdf', 'PSP go 取扱説明書')}（2026年12月25日確認）。3冊を比べて、当サイトで表にしました。PSP-2000は、確認したクイックリファレンスに「故障かな？と思ったら」の項目がないため、含めていません。</p>
          <p className="text-sm mt-4" style={muted}>
            アナログパッドは取り外せない部品です。PSP-3000とPSP goの取扱説明書は、無理に取り外そうとすると、けがや故障の原因になると注意しています。
          </p>
        </section>
        <section className="mb-12" id="other">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ボタンの故障と間違えやすい状態</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>画面だけが消えている：</span>電源が入っていても、設定によってバックライトが消えることがあります。本体のボタンのどれかを押すと戻ります。</li>
            <li>・<span className="font-bold" style={strong}>リモコンがホールド状態になっている：</span>PSP-1000のリモコン付きヘッドホンで操作できない場合は、リモコン側のホールドも確かめます。</li>
            <li>・<span className="font-bold" style={strong}>音量ボタンで音量が変わらない：</span>PSP-3000は、映像出力ケーブルをつないでいる間、音量ボタンで音量を変えられません。「AVLS」を「入」にしている場合は、最大音量が制限されます。</li>
            <li>・<span className="font-bold" style={strong}>電源が入らない：</span>ランプがつかない場合は、<Link href="/knowledge/psp-wont-start/" style={linkStyle}>PSPの電源が入らないときの対処</Link>をご確認ください。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_1_WEB.pdf', 'PSP-1000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_2_WEB.pdf', 'PSP-3000 取扱説明書')}（2026年12月25日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            特定のボタンだけが反応しない場合の直し方は、確認した3冊の取扱説明書には書かれていません。電源を入れ直しても変わらなければ、部品の不具合が考えられます。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の受付と、ボタンが反応しないPSPを売る場合の価格</h2>
          <p className="text-sm mt-4" style={muted}>
            SIEのPSPのアフターサービスは、すべての型番で終了しています。終了日は、PSP-1000・2000シリーズが2014年3月31日、PSP goが2016年7月31日、PSP-3000シリーズが2019年9月30日です。取扱説明書には、部品単品の販売は行っていないと書かれています。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>動作品（買取検索）</th><th>動作不良品（区分なし）</th><th>差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PSP-1000（ブラック）"}</td><td className="text-sm">{"9,600円"}</td><td className="text-sm">{"200円"}</td><td className="text-sm">{"9,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-2000（ピアノ・ブラック）"}</td><td className="text-sm">{"10,000円"}</td><td className="text-sm">{"400円"}</td><td className="text-sm">{"9,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-3000（ピアノ・ブラック）"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"15,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP go（ピアノ・ブラック）"}</td><td className="text-sm">{"18,000円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"17,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：駿河屋 公式買取検索（{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP-1000%20%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', 'PSP-1000')}・{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP-2000%20%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', 'PSP-2000')}・{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP-3000%20%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', 'PSP-3000')}・{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP%20go%20%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', 'PSP go')}、本体単体）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}（2026年12月25日確認）。差は当サイトの計算で、送料などは含みません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>表の「動作不良品」の区分：</span>駿河屋の一覧の区分は、「液晶難あり」「電源落ち、通電不可」と、区分のない「本体」です。ボタンの不具合がどれになるかは書かれていないため、区分のない「本体」の保証額を載せました。</li>
            <li>・<span className="font-bold" style={strong}>ジャンク品の別の掲載価格：</span>駿河屋の買取検索には「[状態：ジャンク品]PSP-1000 本体」が1,300円で載っており、一覧の金額と異なります（{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E5%93%81%20PSP&rankBy=purchase_price(int):descending', '検索結果')}）。どちらが適用されるかは、申し込みの前に確認します。</li>
            <li>・<span className="font-bold" style={strong}>売る前に：</span>メモリースティック デュオを抜き取り、「設定の初期化」を行います。初期化の手順は<Link href="/knowledge/data-delete/" style={linkStyle}>データの消去</Link>にまとめています。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの書き方：</span>どのボタンが反応しないかを具体的に書きます。駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月25日確認）。</p>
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
            <Link href="/knowledge/psp-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPの電源が入らないとき</p>
              <p className="text-xs" style={muted}>ランプの色と型番別の手順</p>
            </Link>
            <Link href="/knowledge/psp-screen-replacement/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPの液晶交換</p>
              <p className="text-xs" style={muted}>故障ではない症状と買取価格</p>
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
