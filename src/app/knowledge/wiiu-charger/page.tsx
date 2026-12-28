import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "Wii Uの充電器（ACアダプター）の型番｜GamePadはWUP-011・本体はWUP-002、充電時間は約2.5時間【2026年12月】";
const DESCRIPTION = "Wii U GamePadの充電器と本体のACアダプターの型番・出力を、任天堂の取扱説明書と電子説明書で確認しました。GamePadはWUP-011、本体はWUP-002で出力が違います。充電できないときの確認と駿河屋の買取価格も載せています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["wiiu 充電器", "wii u gamepad 充電器", "wup-011", "wup-002", "wiiu 充電できない", "wii u 充電スタンド"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/wiiu-charger/' },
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
  { q: "Wii U GamePadの充電器の型番は何ですか？", a: "Wii U GamePad ACアダプター［WUP-011(JPN)］です。出力はDC4.75V 1.6Aで、本体用のACアダプター［WUP-002(JPN)］（DC15V 5.0A）とは別の製品です。" },
  { q: "GamePadの充電時間はどれくらいですか？", a: "取扱説明書では約2.5時間（目安）です。充電中はバッテリーランプがオレンジ色に点灯し、消えたら充電完了です。" },
  { q: "GamePadが充電できません。", a: "取扱説明書は、WUP-011(JPN)を使っているか、ACアダプターを抜いて約20秒待ってから差し直したか、カバーを外したか、室温が10〜35℃かを確かめるよう書いています。ランプがオレンジ色に点滅する場合は、バッテリーパックの取り付けを確認します。" },
  { q: "Wii UのACアダプターは売れますか？", a: "2026年12月28日の駿河屋の公式買取検索では、本体用ACアダプター（WUP-HA）が1,500円でした。GamePad用のACアダプターと充電スタンドは「メールにてお見積」でした。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Wii Uの充電器（ACアダプター）の型番と充電のしかた", datePublished: '2026-12-28', dateModified: '2026-12-28', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "お役立ち", href: '/' }, { name: "Wii Uの充電器" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Wii Uの充電器（ACアダプター）の型番<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>GamePadと本体のACアダプター・充電スタンドと買取価格【2026年12月28日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Wii U GamePadの充電に使うのは、Wii U GamePad ACアダプター［WUP-011(JPN)］です。Wii U本体のACアダプター［WUP-002(JPN)］とは出力が違い、取扱説明書の「故障かな？と思ったら」も、GamePadが充電できないときはWUP-011(JPN)を使うよう書いています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月28日（取扱説明書の記載と買取価格は同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>Wii Uの充電器は、GamePad用と本体用で型番が違います</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>GamePad用：</span>Wii U GamePad ACアダプター［WUP-011(JPN)］。出力はDC4.75V 1.6Aです。</li>
            <li>・<span className="font-bold" style={strong}>本体用：</span>Wii U本体ACアダプター［WUP-002(JPN)］。出力はDC15V 5.0Aです。</li>
            <li>・<span className="font-bold" style={strong}>充電スタンド：</span>Wii U GamePad充電スタンド［WUP-014］。取扱説明書には、プレミアムセットに付属し、ベーシックセットには付属しないと書かれています。</li>
            <li>・<span className="font-bold" style={strong}>充電時間：</span>GamePadは約2.5時間、バッテリー持続時間は約3〜5時間（いずれも目安）です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>他社製の充電器が使えるかどうかは任天堂の説明書には書かれていないため、各メーカーの説明をご確認ください。</p>
        </section>

        <section className="mb-12" id="spec">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Wii UのACアダプターと充電スタンドの仕様（電子説明書の仕様一覧）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>製品</th><th>型名</th><th>入力・出力</th><th>寸法・質量</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Wii U GamePad ACアダプター"}</td><td className="text-sm">{"WUP-011(JPN)"}</td><td className="text-sm">{"入力 AC100V 50/60Hz／出力 DC4.75V 1.6A"}</td><td className="text-sm">{"縦35mm×横100mm×厚さ28mm・約120g"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii U 本体ACアダプター"}</td><td className="text-sm">{"WUP-002(JPN)"}</td><td className="text-sm">{"入力 AC100V 50/60Hz／出力 DC15V 5.0A"}</td><td className="text-sm">{"縦70mm×横150mm×厚さ49mm・約570g"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii U GamePad充電スタンド"}</td><td className="text-sm">{"WUP-014"}</td><td className="text-sm">{"入出力 DC4.75V 1.6A"}</td><td className="text-sm">{"縦85mm×横111.3mm×高さ41.1mm・約80g"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii U GamePad バッテリーパック"}</td><td className="text-sm">{"WUP-012（1500mAh）／WUP-013（2550mAh・別売）"}</td><td className="text-sm">{"リチウムイオン電池（WUP-012は5.6Wh）"}</td><td className="text-sm">{"—"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/wiiu/pdf/wiiu-manual.pdf", "Wii U 取扱説明書")}、{ext("https://support.nintendo.com/jp/wiiu/pdf/wiiu_emanual.pdf", "Wii U 電子説明書")}（いずれも任天堂サポートのPDF・2026年12月28日確認）。GamePadの使用電源は、WUP-011(JPN)とバッテリーパック［WUP-012］・［WUP-013］と記載されています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>本体とGamePadで共用しない：</span>本体用（DC15V 5.0A）とGamePad用（DC4.75V 1.6A）は出力が違う別の製品です。取扱説明書は、GamePadの充電にはWUP-011(JPN)を使うよう書いています。</li>
            <li>・<span className="font-bold" style={strong}>WiiのACアダプターは使えない：</span>電子説明書の「Wii U本体やソフトで使用できないもの」に、Wii専用ACアダプタ［RVL-002(JPN)］が載っています。</li>
            <li>・<span className="font-bold" style={strong}>定格の確かめ方：</span>取扱説明書には、定格情報はACアダプターの底面に表示していると書かれています。</li>
            <li>・<span className="font-bold" style={strong}>充電スタンドの電源：</span>充電スタンドの入出力はDC4.75V 1.6Aで、GamePad ACアダプターの出力と同じ値です。取扱説明書は、GamePad ACアダプターを接続して充電すると書き、その方法として充電スタンドを使う場合と直接つなぐ場合を示しています。</li>
          </ul>
        </section>
        <section className="mb-12" id="how">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />GamePadの充電のしかた</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ACアダプターをつなぐ：</span>GamePad ACアダプターを、GamePadのACアダプター接続端子か充電スタンドにつなぎます。プラグの向きに注意し、奥まで差し込みます。</li>
            <li><span className="font-bold" style={strong}>2. ランプで確かめる：</span>充電中はバッテリーランプがオレンジ色に点灯し、消えたら充電完了です。使いながら充電している場合は、ランプが消えないことがあります。</li>
            <li><span className="font-bold" style={strong}>3. 抜くとき：</span>直接つないだ場合は、ACプラグをコンセントから抜いてから、GamePadとプラグを持ってまっすぐ抜きます。</li>
          </ol>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>充電する温度：</span>10〜35℃の場所で充電するよう書かれています。</li>
            <li>・<span className="font-bold" style={strong}>長く使わないとき：</span>長期間使わないと充電できなくなることがあるため、半年に一度は充電するよう書かれています。</li>
            <li>・<span className="font-bold" style={strong}>電池の劣化：</span>繰り返し充電すると、500回の充電で満充電時に使える時間が約70%になると書かれています。</li>
            <li>・<span className="font-bold" style={strong}>充電スタンドとカバー：</span>市販のカバーなどを付けている場合は、取り外してから充電するよう書かれています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/wiiu/pdf/wiiu-manual.pdf", "Wii U 取扱説明書")}、{ext("https://support.nintendo.com/jp/wiiu/pdf/wiiu_emanual.pdf", "Wii U 電子説明書")}（いずれも任天堂サポートのPDF・2026年12月28日確認）。</p>
        </section>
        <section className="mb-12" id="trouble">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />GamePadが充電できないときの確認（取扱説明書の「故障かな？と思ったら」）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>確かめること</th><th>取扱説明書の対処</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"対応した機器を使っているか"}</td><td className="text-sm">{"Wii U GamePad ACアダプター［WUP-011(JPN)］を使う。"}</td></tr>
                <tr><td className="font-bold text-sm">{"ACアダプターが奥まで差し込まれているか"}</td><td className="text-sm">{"コンセントから抜いて約20秒待ち、接続端子や充電スタンドにつなぎ直してから、コンセントにしっかり差し込む。"}</td></tr>
                <tr><td className="font-bold text-sm">{"カバーなどを付けていないか"}</td><td className="text-sm">{"市販のカバーを外してから充電する。"}</td></tr>
                <tr><td className="font-bold text-sm">{"室温は10〜35℃か"}</td><td className="text-sm">{"範囲外の場所では正しく充電できないことがある。"}</td></tr>
                <tr><td className="font-bold text-sm">{"ランプがオレンジ色に点滅していないか"}</td><td className="text-sm">{"バッテリーパックが正しく取り付けられているかを確認し、それでも点滅する場合は任天堂サービスセンターに問い合わせる。"}</td></tr>
                <tr><td className="font-bold text-sm">{"電源が入らない"}</td><td className="text-sm">{"充電しても症状が続く場合は、バッテリーパックを取り外して10秒以上待ってから取り付け直す。"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/wiiu/pdf/wiiu-manual.pdf", "Wii U 取扱説明書")}、{ext("https://support.nintendo.com/jp/wiiu/pdf/wiiu_emanual.pdf", "Wii U 電子説明書")}（いずれも任天堂サポートのPDF・2026年12月28日確認）。長期間使わずに過放電の状態になると、ACアダプターをつないでも充電できなくなることがあると書かれています。</p>
          <p className="text-sm mt-4" style={muted}>バッテリーパックの交換は、GamePadにACアダプターをつないでいる場合は必ず外してから行い、保護者の方が行うよう書かれています。</p>
        </section>
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Wii UのACアダプター・充電用品の買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（駿河屋の記載）</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"WiiU本体用 ACアダプター（2015/06/01・WUP-HA）"}</td><td className="text-sm">{"1,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii U本体用 ACアダプター(純正) [WUP-002]"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"WiiU GamePad用 ACアダプター（2015/06/01・WUP-DA）"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii U GamePad ACアダプター (純正) [WUP-011]"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii U GamePad充電スタンド [WUP-014]"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"WiiU本体用ACアダプター（他社製2商品）"}</td><td className="text-sm">{"1,200円・1,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ツインチャージスタンドWU ブラック／ホワイト（他社製）"}</td><td className="text-sm">{"2,000円／1,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"GamePad用の充電ケーブル（他社製2商品）"}</td><td className="text-sm">{"600円・400円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=Wii%20U%20AC%E3%82%A2%E3%83%80%E3%83%97%E3%82%BF%E3%83%BC&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「Wii U ACアダプター」）")}・{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=Wii%20U%20GamePad%20%E5%85%85%E9%9B%BB&rankBy=purchase_price(int):descending", "同（「Wii U GamePad 充電」）")}（2026年12月28日確認）。該当22件・16件をすべて確認し、本体の同梱セットと保護カバー類を除いて載せています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格が出ていたのは本体用：</span>この日の駿河屋で価格が表示された任天堂の製品は、本体用ACアダプター（WUP-HA）の1,500円だけでした。GamePad用のACアダプターと充電スタンドは「メールにてお見積」でした。</li>
            <li>・<span className="font-bold" style={strong}>本体セットと一緒に売る場合：</span>Wii U本体の同梱セットは、6,000〜13,000円の掲載でした（同じ検索結果に含まれた6商品）。本体の型番別の価格は<Link href="/hardware/wii-u/" style={linkStyle}>Wii Uの買取価格</Link>で説明しています。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>売る前の本体の初期化は<Link href="/knowledge/wiiu-reset/" style={linkStyle}>Wii Uの初期化</Link>で説明しています。</p>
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
            <Link href="/hardware/wii-u/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wii Uの買取価格</p>
              <p className="text-xs" style={muted}>本体の相場</p>
            </Link>
            <Link href="/knowledge/wiiu-reset/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wii Uの初期化</p>
              <p className="text-xs" style={muted}>売る前のデータ消去</p>
            </Link>
            <Link href="/knowledge/3ds-charger-alternative/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSの充電器の代用</p>
              <p className="text-xs" style={muted}>使えるACアダプター</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
