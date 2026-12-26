import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "SIXAXIS（PS3初期のコントローラ）の買取価格｜DUALSHOCK 3との違い【2026年12月】";
const DESCRIPTION = "SIXAXISの買取価格を駿河屋の公式買取検索で確認しました。ブラックは1,200円で、ほかの色は見積もりでした。振動機能がないなどDUALSHOCK 3との違い、付属していたPS3の型番、動かないときの確認もまとめました。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["sixaxis", "sixaxis 買取", "sixaxis dualshock3 違い", "ps3 コントローラー 初期", "CECHZC1J"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/sixaxis/' },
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
  { q: "SIXAXISはいくらで売れますか？", a: "駿河屋の買取価格は、ブラックが1,200円です。セラミックホワイトとサテンシルバーは「メールにてお見積」でした（2026年12月27日確認）。" },
  { q: "SIXAXISとDUALSHOCK 3の違いは何ですか？", a: "SIXAXISは振動機能を搭載していません。初期型PS3の取扱説明書には、振動機能に対応したソフトでも振動しないと書かれています。" },
  { q: "SIXAXISが付いていたPS3はどの型番ですか？", a: "PlayStation公式の型番ごとの違いでは、CECH-A00、CECH-B00、CECH-H00の内容物がワイヤレスコントローラ（SIXAXIS）です。CECH-L00以降はDUALSHOCK 3です。" },
  { q: "SIXAXISが充電できません。", a: "本体の電源が入っているとき（電源ランプが緑色に点灯しているとき）だけ充電できます。USBケーブルの端子の汚れもふいてください。" },
  { q: "SIXAXISが反応しないときは？", a: "本体の電源を入れた状態でUSBケーブルでつなぎ、PSボタンを押します。直らない場合は、背面のリセットボタンを先の細いペンなどで押します。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "SIXAXISの買取価格とDUALSHOCK 3との違い", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: "SIXAXISの買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            SIXAXISの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>DUALSHOCK 3との違い・付属していたPS3の型番【2026年12月27日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            SIXAXIS（シックスアクシス）は、PS3の初期の型番に付属していたワイヤレスコントローラです。2026年12月27日の駿河屋の公式買取検索では、ブラックが1,200円で、セラミックホワイトとサテンシルバーは「メールにてお見積」でした。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月27日（仕様・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>SIXAXISは振動機能のない、PS3初期のコントローラです</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>買取価格：</span>駿河屋ではブラックが1,200円です。ほかの色は見積もりです。</li>
            <li>・<span className="font-bold" style={strong}>DUALSHOCK 3との違い：</span>SIXAXISは振動機能を搭載していません。</li>
            <li>・<span className="font-bold" style={strong}>付属していたPS3：</span>CECH-A00、CECH-B00、CECH-H00です。</li>
            <li>・<span className="font-bold" style={strong}>動かないとき：</span>本体の電源を入れた状態でUSBケーブルでつなぎ、PSボタンを押します。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />SIXAXISの買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（駿河屋の記載）</th><th>型番</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ワイヤレスコントローラ SIXAXIS［ブラック］"}</td><td className="text-sm">{"CECHZC1J"}</td><td className="text-sm">{"1,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ワイヤレスコントローラ SIXAXIS［セラミックホワイト］"}</td><td className="text-sm">{"CECHZC1J"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"ワイヤレスコントローラ SIXAXIS（サテンシルバー）"}</td><td className="text-sm">{"CECH-ZC1J"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"アジア版 ワイヤレスコントローラ SIXAXIS［ブラック］"}</td><td className="text-sm">{"CECHZC1T"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=SIXAXIS&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（2026年12月27日確認）。「SIXAXIS」で検索した6件のうち、コントローラ単品の4件を載せています。</p>
          <p className="text-sm mt-4" style={muted}>
            価格が掲載されていたのはブラックの1件だけで、ほかの色は「メールにてお見積」でした。PS3本体とのセットでは、みんなのGOLF5 プレイステーション3本体 ビギナーズパック（HDD60GB）が24,000円でした。
          </p>
        </section>
        <section className="mb-12" id="ds3">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />DUALSHOCK 3との違いと価格の比較</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>SIXAXIS</th><th>DUALSHOCK 3</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"振動機能"}</td><td className="text-sm">{"搭載していない"}</td><td className="text-sm">{"搭載"}</td></tr>
                <tr><td className="font-bold text-sm">{"付属していたPS3"}</td><td className="text-sm">{"CECH-A00、CECH-B00、CECH-H00"}</td><td className="text-sm">{"CECH-L00以降"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_PS3-00-1.0_1_WEB.pdf', 'PS3（20GB／60GBモデル）取扱説明書「使用上のご注意／故障かな？と思ったら」')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECHL00-2.40_1_WEB.pdf', 'PS3（CECH-L00）取扱説明書「故障かな？と思ったら」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps3-models-differences/', 'PlayStation公式「PS3の型番ごとの違い」')}（2026年12月27日確認）。CECH-L00の取扱説明書には、振動しないときは「コントローラ振動機能」を「入」に設定するよう書かれています。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>DUALSHOCK 3（駿河屋の記載）</th><th>駿河屋の買取価格</th><th>SIXAXIS ブラックとの差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ワイヤレスコントローラDUALSHOCK3 クラウドブラック"}</td><td className="text-sm">{"1,600円"}</td><td className="text-sm">{"400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ワイヤレスコントローラDUALSHOCK3 ブラック"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=DUALSHOCK3%20%E3%83%96%E3%83%A9%E3%83%83%E3%82%AF&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（2026年12月27日確認）。同梱版・海外版を除いたコントローラ単品のブラックです。差は当サイトの計算です。</p>
          <p className="text-sm mt-4" style={muted}>
            初期型PS3の取扱説明書には、振動機能に対応したソフトを使っても、本機のコントローラは振動機能を搭載していないため振動しないと書かれています。DUALSHOCK 3の色別の価格は、<Link href="/knowledge/ps3-accessories/" style={linkStyle}>PS3の付属品（内容物）一覧</Link>で全色を載せています。
          </p>
        </section>
        <section className="mb-12" id="trouble">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />SIXAXISが動かないときに確かめること</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>初期型PS3の取扱説明書の案内</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"操作できない"}</td><td className="text-sm">{"本体の電源が入っているときに、本体とコントローラをUSBケーブルでつなぎ、PSボタンを押してペアリングとコントローラ番号の割り当てをする。本体と離れすぎていないかも確かめる"}</td></tr>
                <tr><td className="font-bold text-sm">{"バッテリーがない"}</td><td className="text-sm">{"ワイヤレスで使っているときは、残量がなくなると操作できない。USBケーブルで本体につないで充電する"}</td></tr>
                <tr><td className="font-bold text-sm">{"充電できない"}</td><td className="text-sm">{"本体の電源が入っているとき（電源ランプが緑色に点灯しているとき）だけ充電できる。USBケーブルの端子の汚れを乾いた布でふく"}</td></tr>
                <tr><td className="font-bold text-sm">{"バッテリーの持ちが短い"}</td><td className="text-sm">{"使用回数や時間の経過で、持続時間は少しずつ短くなる。寿命の可能性がある"}</td></tr>
                <tr><td className="font-bold text-sm">{"それでも動かない"}</td><td className="text-sm">{"先の細いペンなどで背面のリセットボタンを押し、コントローラをリセットする"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_PS3-00-1.0_1_WEB.pdf', 'PS3（20GB／60GBモデル）取扱説明書「使用上のご注意／故障かな？と思ったら」')}（2026年12月27日確認）。文章は当サイトで短くまとめました。</p>
          <p className="text-sm mt-4" style={muted}>
            充電の手順は、<Link href="/knowledge/ps3-controller-not-charging/" style={linkStyle}>PS3のコントローラーが充電できないときの対処</Link>でも説明しています。
          </p>
        </section>
        <section className="mb-12" id="before">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に確かめること</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>型番を確かめる：</span>SIXAXISの型番は、駿河屋ではCECHZC1J（CECH-ZC1J）、アジア版はCECHZC1Tとして登録されています。DUALSHOCK 3と見た目が似ているため、商品名と型番で確かめます。</li>
            <li>・<span className="font-bold" style={strong}>充電と操作を確かめる：</span>上の表の手順で充電し、全部のボタンが反応するかを確かめます。</li>
            <li>・<span className="font-bold" style={strong}>付属品：</span>USBケーブルが付いている場合は一緒に送ります。駿河屋の減額基準では、付属品の欠品や純正品以外の付属品は減額の対象になります。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=SIXAXIS&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}、{ext('https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html', '駿河屋「減額基準リスト」')}（2026年12月27日確認）。</p>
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
            <Link href="/hardware/ps3-first-model/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3初期型の買取価格</p>
              <p className="text-xs" style={muted}>CECH-A00・B00の相場</p>
            </Link>
            <Link href="/knowledge/ps3-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の付属品一覧</p>
              <p className="text-xs" style={muted}>DUALSHOCK 3の色別の価格</p>
            </Link>
            <Link href="/knowledge/ps3-controller-not-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3のコントローラーが充電できない</p>
              <p className="text-xs" style={muted}>本体の電源と残量の確認</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
