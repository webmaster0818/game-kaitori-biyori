import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "3DSの上画面が映らないときの対処｜3D表示の設定と液晶難ありの買取価格【2026年12月】";
const DESCRIPTION = "3DSの上画面が映らない・暗い・立体に見えないときの対処を、任天堂の取扱説明書3冊で確認しました。3Dボリュームと使用制限、故障ではない色の違い、修理の受付終了、液晶難あり（片面）の買取価格を掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["3ds 上画面 映らない", "3ds 上画面 真っ暗", "3ds 3d 見えない", "3ds 画面 黄ばみ", "3ds 液晶難あり 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/3ds-upper-screen/' },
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
  { q: "3DSの上画面だけが真っ暗です。", a: "電源を入れ直し、HOMEメニューでも映らないかを確かめます。取扱説明書には上画面だけが映らない場合の対処の記載がないため、変わらなければ部品の不具合が考えられます。任天堂の修理の受付は、3DS・2DSの全機種で終了しています。" },
  { q: "3DSの上画面が立体に見えません。", a: "3Dボリュームが一番下まで下がっていないか、3Dランプが点灯しているか、保護者による使用制限で「3D映像の表示」を制限していないかを確かめます。DS／DSiソフトは3D表示できません。" },
  { q: "3DSの上画面と下画面で色が違います。故障ですか？", a: "取扱説明書では、上画面と下画面の液晶は仕様が異なるため、色や明るさが異なる場合があるが故障ではないと説明されています。" },
  { q: "3DSの画面の色が勝手に変わります。", a: "省エネモードがONになっていると、映像に合わせて明るさや色合いが自動で調整されます。一定の色合いで使う場合はOFFにします。" },
  { q: "上画面が映らない3DSは売れますか？", a: "駿河屋の動作不良品の一覧では、「液晶難あり（片面）」が3DSで500円、3DS LLで800円、New 3DS LLで1,800円です（2026年12月25日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "3DSの上画面が映らないときの対処", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "3DSの上画面が映らないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            3DSの上画面が映らないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>電源の入れ直し、3D表示の設定、故障ではない症状、売る場合の価格【2026年12月25日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            3DSの上画面が映らないときは、電源ランプが消えるまで電源ボタンを押し続けて電源を入れ直し、ゲームカードの差し込みとスリープモードを確かめます。立体に見えないだけの場合は、3Dボリュームや保護者による使用制限の設定で2D表示になっていないかを見直します。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月25日（手順・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>電源の入れ直しと設定の確認で変わらなければ、部品の不具合と考えて修理か売却を選びます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に試すこと：</span>電源ランプが消えるまで電源ボタンを押し続け、入れ直します。</li>
            <li>・<span className="font-bold" style={strong}>立体に見えない：</span>3Dボリュームと、保護者による使用制限の「3D映像の表示」を確かめます。</li>
            <li>・<span className="font-bold" style={strong}>上下の色の違い：</span>上画面と下画面は液晶の仕様が異なり、故障ではないと説明されています。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋の「液晶難あり（片面）」は、3DSが500円、New 3DS LLが1,800円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />上画面が映らないときの手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 電源を入れ直す：</span>画面が真っ暗なまま操作できない場合は、電源ランプが消えるまで電源ボタンを押し続けて電源を切り、もう一度電源を入れます。</li>
            <li><span className="font-bold" style={strong}>2. ゲームカードとスリープモードを確かめる：</span>映像が出ない場合、取扱説明書はゲームカードがカチッと音がするまで差し込まれているかと、スリープモードになっていないかを確かめるよう案内しています。</li>
            <li><span className="font-bold" style={strong}>3. HOMEメニューで上画面を見る：</span>ソフトを起動していない状態で、上画面に表示が出るかを確かめます。特定のソフトだけで映らない場合は、そのソフトの表示の仕方を確かめます。</li>
            <li><span className="font-bold" style={strong}>4. 明るさと省エネモードを見直す：</span>省エネモードをONにすると、映像に合わせて明るさや色合いが自動で調整されます。暗く見える場合は、画面の明るさを上げ、省エネモードをOFFにします。</li>
            <li><span className="font-bold" style={strong}>5. 3D表示を切り替える：</span>立体に見えない、二重に見えるといった症状は、3Dボリュームや保護者による使用制限の設定で変わります（下の表）。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf', '任天堂「ニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf', '任天堂「Newニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf', '任天堂「Newニンテンドー2DS LL 取扱説明書」')}（2026年12月25日確認）。3冊の「故障かな？と思ったら」と各部の説明を、当サイトで試す順に並べました。3は当サイトで加えた確認です。</p>
          <p className="text-sm mt-4" style={muted}>
            下画面も含めて真っ暗な場合や、電源ランプがつかない場合は、<Link href="/knowledge/3ds-wont-start/" style={linkStyle}>3DSの電源がつかないときの対処</Link>をご確認ください。
          </p>
        </section>
        <section className="mb-12" id="3d">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />上画面が「立体に見えない」ときに確かめること</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>確かめること</th><th>取扱説明書の説明</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"3Dボリューム"}</td><td className="text-sm">{"一番下まで下げると2D（平面）表示になる。上げると立体感が強くなる"}</td></tr>
                <tr><td className="font-bold text-sm">{"3Dランプ"}</td><td className="text-sm">{"3D映像に対応しているときに点灯する。点灯しない映像は3Dで見ることはできない"}</td></tr>
                <tr><td className="font-bold text-sm">{"DS／DSiソフト"}</td><td className="text-sm">{"DS／DSiソフトは3D映像で表示できない"}</td></tr>
                <tr><td className="font-bold text-sm">{"保護者による使用制限"}</td><td className="text-sm">{"「3D映像の表示」を制限すると、すべての映像が2D表示になる。制限を解除する"}</td></tr>
                <tr><td className="font-bold text-sm">{"見る位置"}</td><td className="text-sm">{"目と画面の距離を25〜35cmにして、正面から見る"}</td></tr>
                <tr><td className="font-bold text-sm">{"保護シート・汚れ・強い光"}</td><td className="text-sm">{"市販の保護シートによっては3D映像が見えにくくなる。指紋などの汚れは乾いた柔らかい布でふく。強い光が当たる場所では見えにくい"}</td></tr>
                <tr><td className="font-bold text-sm">{"カメラを使うソフト（New 3DS）"}</td><td className="text-sm">{"内側カメラ・外側カメラの使用時は、3Dブレ防止機能が働かない"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf', '任天堂「ニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf', '任天堂「Newニンテンドー3DS 取扱説明書」')}（2026年12月25日確認）。Newニンテンドー2DS LLの取扱説明書では、上画面の仕様は「ワイド液晶」で、3DSやNew 3DSにある「裸眼立体視機能付き」の記載がありません（{ext('https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf', '任天堂「Newニンテンドー2DS LL 取扱説明書」')}）。</p>
          <p className="text-sm mt-4" style={muted}>
            3D映像の見え方には個人差があり、正しく調整しても二重に見える場合があると書かれています。その場合、取扱説明書は2D表示で使うよう案内しています。
          </p>
        </section>
        <section className="mb-12" id="normal">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />故障ではない画面の症状</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>取扱説明書の説明</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"上画面や下画面に、黒い点や常に点灯する点がある"}</td><td className="text-sm">{"液晶の特性上、点灯しない点や常に点灯する点が存在することがあるが、故障ではない"}</td></tr>
                <tr><td className="font-bold text-sm">{"画面の明るさにムラがある"}</td><td className="text-sm">{"液晶の特性上、明るさにムラが出ることがあるが、故障ではない"}</td></tr>
                <tr><td className="font-bold text-sm">{"上画面と下画面を見比べると、色や明るさが異なる"}</td><td className="text-sm">{"上画面と下画面の液晶は仕様が異なるため、色や明るさが異なる場合があるが、故障ではない"}</td></tr>
                <tr><td className="font-bold text-sm">{"勝手に画面の色合いが変わる・急に明るさが変わる"}</td><td className="text-sm">{"省エネモードがONになっている。一定の明るさや色合いで使う場合はOFFにする"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf', '任天堂「ニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf', '任天堂「Newニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf', '任天堂「Newニンテンドー2DS LL 取扱説明書」')}（2026年12月25日確認）。3冊とも同じ趣旨の記載です。</p>
          <p className="text-sm mt-4" style={muted}>
            上下の画面で色味が違って見える場合も、この記載に当てはまります。一方で、上画面だけが真っ暗になる、線が入る、一部だけ映らないといった症状は、確認した3冊の取扱説明書に対処の記載がありません。設定を見直しても変わらなければ、部品の不具合が考えられます。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の受付と、上画面が映らない3DSを売る場合の価格</h2>
          <p className="text-sm mt-4" style={muted}>
            任天堂サポートの「修理の受付が終了した商品」には、3DS・2DSシリーズの全機種が掲載されています。上画面だけが映らない本体は、駿河屋の動作不良品の一覧では「液晶難あり（片面）」の区分にあたると考えられます。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>動作品（買取検索）</th><th>動作不良品（区分なし）</th><th>液晶難あり（片面）</th><th>液晶難あり（両面）</th><th>電源落ち、通電不可</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ニンテンドー3DS（コスモブラック）"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドー3DS LL（ブラック）"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"1,400円"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー3DS LL（メタリックブラック）"}</td><td className="text-sm">{"25,000円"}</td><td className="text-sm">{"3,000円"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"1,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー2DS LL"}</td><td className="text-sm">{"－"}</td><td className="text-sm">{"600円"}</td><td className="text-sm">{"100円"}</td><td className="text-sm">{"50円"}</td><td className="text-sm">{"区分なし"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%8B%E3%83%B3%E3%83%86%E3%83%B3%E3%83%89%E3%83%BC3DS%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（本体単体）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://support.nintendo.com/jp/repair/syuryou.html', '任天堂サポート「修理の受付が終了した商品」')}（2026年12月25日確認）。New 2DS LLの動作品は、今回価格を確認していないため載せていません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>片面と両面：</span>3DS・3DS LL・New 3DS LLは、片面と両面の保証額が同じです。New 2DS LLだけは、片面が100円、両面が50円と分かれています。</li>
            <li>・<span className="font-bold" style={strong}>区分のない動作不良品との差：</span>液晶難ありは、区分のない動作不良品より低い保証額です。区分なしと片面の保証額は、3DSが800円と500円、New 3DS LLが3,000円と1,800円です。</li>
            <li>・<span className="font-bold" style={strong}>データを消してから：</span>下画面とボタンで操作できれば、上画面が映らなくても本体の初期化を進められる場合があります。手順は<Link href="/knowledge/data-delete/" style={linkStyle}>データの消去</Link>にまとめています。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの書き方：</span>上画面だけが映らないことを具体的に書きます。駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月25日確認）。区分の当てはめと3番目は当サイトの補足で、実際の区分は駿河屋の査定で決まります。</p>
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
            <Link href="/knowledge/3ds-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSの電源がつかないとき</p>
              <p className="text-xs" style={muted}>ランプの見方と症状別の手順</p>
            </Link>
            <Link href="/knowledge/3ds-touch-not-responding/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSのボタン・タッチパネル</p>
              <p className="text-xs" style={muted}>補正の手順と買取価格</p>
            </Link>
            <Link href="/hardware/3ds/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSの買取価格</p>
              <p className="text-xs" style={muted}>機種別の本体価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
