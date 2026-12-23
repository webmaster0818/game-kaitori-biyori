import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "3DSの電源がつかないときの対処｜ランプの見方と症状別の手順・買取価格【2026年12月】";
const DESCRIPTION = "3DSの電源がつかない・画面が真っ暗なときの対処を、任天堂の取扱説明書で整理しました。電源ランプの色の見方、バッテリーパックの付け直し方、修理の受付終了、電源が入らない本体の買取価格も確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["3ds 電源つかない", "3ds 電源 入らない", "3ds 画面 真っ暗", "3ds 起動しない", "3dsll 電源つかない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/3ds-wont-start/' },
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
  { q: "3DSの電源ランプはつくのに画面が真っ暗です。", a: "取扱説明書は、電源ボタンを電源ランプが消えるまで押し続けて電源を切り、もう一度電源を入れるよう案内しています。" },
  { q: "3DSを充電してもすぐに充電ランプが消え、電源が入りません。", a: "バッテリーパックが正しく接続されていない可能性があると、取扱説明書に書かれています。電源を切り、ACアダプターを抜いてから接続を確かめます。" },
  { q: "3DSの電源ランプが赤くなりました。", a: "バッテリー残量が少ない状態です。赤色の点滅は残りわずかを示します。セーブして充電します。" },
  { q: "電源がつかない3DSは任天堂で修理できますか？", a: "できません。3DS・2DSの全機種が、任天堂サポートの「修理の受付が終了した商品」に掲載されています（2026年12月24日確認）。" },
  { q: "電源がつかない3DSは売れますか？", a: "駿河屋の動作不良品の一覧では、電源が入らない本体は3DSが300円、3DS LLが500円、New 3DSが900円、New 3DS LLが1,000円です（2026年12月24日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "3DSの電源がつかないときの対処と症状別の手順", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "3DSの電源がつかないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            3DSの電源がつかないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>電源ランプの見方、症状別の手順、売る場合の価格【2026年12月24日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            3DSの電源がつかないときは、まず電源ランプが点灯するかを確かめます。点灯しない場合は、充電とバッテリーパックの接続を確認します。点灯しているのに画面が真っ暗な場合は、電源ボタンをランプが消えるまで押し続けて電源を切り、入れ直します。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月24日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>電源ランプがつくかどうかで、確かめる場所が変わります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>ランプがつかない：</span>30秒ほどACアダプターを抜いてから充電し、バッテリーパックの接続を確かめます。</li>
            <li>・<span className="font-bold" style={strong}>ランプはつくが画面が真っ暗：</span>電源ボタンをランプが消えるまで押し続け、電源を入れ直します。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>3DSシリーズは全機種で、任天堂の修理受付が終了しています。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋の一覧では、電源が入らない3DSは300円、New 3DS LLは1,000円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />3DSの電源がつかないときに確かめる順番</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 電源ランプを見る：</span>電源ボタンを押して、電源ランプが点灯するかを確かめます。点灯する場合は電源が入っているため、画面側の確認に進みます。</li>
            <li><span className="font-bold" style={strong}>2. 充電する：</span>ACアダプターを一度抜いて30秒ほど待ち、本体とコンセントにしっかり差し込みます。周囲の温度が5〜35℃の場所で行います。</li>
            <li><span className="font-bold" style={strong}>3. 充電ランプを見る：</span>充電ランプが点灯してすぐに消える場合は、バッテリーパックが正しく接続されていない可能性があります。</li>
            <li><span className="font-bold" style={strong}>4. バッテリーパックを付け直す：</span>電源を切り、ACアダプターを抜いてから、バッテリーカバーを開けて接続を確かめます。Newニンテンドー2DS LLは内蔵式のため、この手順は行えません。</li>
            <li><span className="font-bold" style={strong}>5. 電源を入れ直す：</span>電源ランプは点灯しているのに画面が真っ暗な場合は、電源ボタンを電源ランプが消えるまで押し続けて電源を切り、もう一度電源を入れます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf', '任天堂「ニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf', '任天堂「Newニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf', '任天堂「Newニンテンドー2DS LL 取扱説明書」')}（2026年12月24日確認）。取扱説明書の別々の項目に書かれている手順を、当サイトで試す順に並べました。</p>
          <p className="text-sm mt-4" style={muted}>
            充電ランプがまったくつかない、点滅するといった充電側の症状は、<Link href="/knowledge/3ds-not-charging/" style={linkStyle}>3DSが充電できないときの対処</Link>で、ランプの状態別に説明しています。
          </p>
        </section>
        <section className="mb-12" id="symptom">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />症状別の原因と対処</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>考えられること</th><th>行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"電源ランプがつかず、充電ランプはすぐに消える"}</td><td className="text-sm">{"バッテリーパックの接続不良"}</td><td className="text-sm">{"バッテリーパックが正しく接続されているかを確かめる"}</td></tr>
                <tr><td className="font-bold text-sm">{"電源ランプがつかない（充電はしていない）"}</td><td className="text-sm">{"充電切れ"}</td><td className="text-sm">{"本体を充電する"}</td></tr>
                <tr><td className="font-bold text-sm">{"電源ランプはつくが、映像や音声が出ない"}</td><td className="text-sm">{"ゲームカードの差し込み不足、スリープモード"}</td><td className="text-sm">{"ゲームカードをカチッと音がするまで差し込む。スリープモードを解除する"}</td></tr>
                <tr><td className="font-bold text-sm">{"画面が真っ暗になり、操作できない"}</td><td className="text-sm">{"本体のフリーズ"}</td><td className="text-sm">{"電源ボタンを電源ランプが消えるまで押し続け、電源を入れ直す"}</td></tr>
                <tr><td className="font-bold text-sm">{"起動してすぐに電源が切れる"}</td><td className="text-sm">{"バッテリー残量の不足、バッテリーパックの寿命"}</td><td className="text-sm">{"充電する。使える時間が極端に短い場合はバッテリーパックを交換する"}</td></tr>
                <tr><td className="font-bold text-sm">{"「エラーが発生しました。本体の電源をOFFにし…」と表示される"}</td><td className="text-sm">{"DS・DSiソフトの使用中のエラー"}</td><td className="text-sm">{"電源を入れ直して同じ操作をする。くり返す場合は本体の検査が必要"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf', '任天堂「ニンテンドー3DS 取扱説明書」')}（2026年12月24日確認）。「起動してすぐに電源が切れる」は、画面の明るさとバッテリー残量に関する記載とバッテリーパックの寿命の記載をもとに、当サイトで整理しました。</p>
          <p className="text-sm mt-4" style={muted}>
            Newニンテンドー2DS LLの取扱説明書には、電源ランプが点灯してから画面が表示されるまで数秒かかると書かれています。電源を入れた直後は、少し待ってから判断します。
          </p>
        </section>
        <section className="mb-12" id="lamp">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />電源ランプの色の見方</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>電源ランプ</th><th>本体の状態</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"青色に点灯"}</td><td className="text-sm">{"電源が入っている（バッテリー残量は多い）"}</td></tr>
                <tr><td className="font-bold text-sm">{"赤色に点灯"}</td><td className="text-sm">{"電源が入っている（バッテリー残量は少ない）"}</td></tr>
                <tr><td className="font-bold text-sm">{"赤色に点滅"}</td><td className="text-sm">{"バッテリー残量が残りわずか（おしらせランプも赤色で点滅する）"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゆっくり明るくなる・暗くなるをくり返す"}</td><td className="text-sm">{"スリープモード"}</td></tr>
                <tr><td className="font-bold text-sm">{"消灯"}</td><td className="text-sm">{"電源が切れている"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf', '任天堂「ニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf', '任天堂「Newニンテンドー2DS LL 取扱説明書」')}（2026年12月24日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            赤色になったら、ゲームをセーブして充電します。ゲームの途中でバッテリーがなくなると、以前にセーブしたところからやり直しになります。
          </p>
        </section>
        <section className="mb-12" id="battery">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />バッテリーパックを付け直すときの注意</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>必要な工具：</span>ニンテンドー3DSの取扱説明書では、サイズが0番のプラスドライバーで、4か所のねじをゆるめてバッテリーカバーを外すと案内しています。</li>
            <li>・<span className="font-bold" style={strong}>10秒以上あける：</span>バッテリーパックを取り出したあと、すぐに入れ直すと、電源ランプが正しく点灯・点滅しなくなる可能性があります。10秒以上たってから入れます。</li>
            <li>・<span className="font-bold" style={strong}>ふくらんでいる場合：</span>取扱説明書は、ふくらんで使用できる時間が短くなったバッテリーパックは寿命として、交換するよう案内しています。液漏れしている場合は、液に触れずに任天堂へ問い合わせます。</li>
            <li>・<span className="font-bold" style={strong}>交換用の価格：</span>任天堂のパーツ販売では、3DS・2DS用が2,619円、3DS LL・New 3DS LL用が3,300円です。Newニンテンドー3DS用は一覧にありません。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf', '任天堂「ニンテンドー3DS 取扱説明書」')}、{ext('https://onlineshop.nintendo.co.jp/item-list?categoryId=78238', '任天堂パーツ販売「ニンテンドー3DS/2DS」')}（2026年12月24日確認）。価格は税込で、送料は含みません。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の受付と、電源がつかない3DSを売る場合の価格</h2>
          <p className="text-sm mt-4" style={muted}>
            任天堂サポートの「修理の受付が終了した商品」には、ニンテンドー3DS・3DS LL・2DS、Newニンテンドー3DS・3DS LL・2DS LLの全機種が掲載されています。取扱説明書の手順で直らない場合、任天堂の修理は受けられません。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>動作品（買取検索）</th><th>電源落ち、通電不可（動作不良品の一覧）</th><th>差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ニンテンドー3DS（コスモブラック）"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"300円"}</td><td className="text-sm">{"12,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドー3DS LL（ブラック）"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"15,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー3DS（ブラック）"}</td><td className="text-sm">{"22,000円"}</td><td className="text-sm">{"900円"}</td><td className="text-sm">{"21,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー3DS LL（メタリックブラック）"}</td><td className="text-sm">{"25,000円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"24,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%8B%E3%83%B3%E3%83%86%E3%83%B3%E3%83%89%E3%83%BC3DS%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（本体単体）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://support.nintendo.com/jp/repair/closed/index.html', '任天堂サポート「修理の受付が終了した商品」')}（2026年12月24日確認）。差は当サイトの計算で、送料などは含みません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ジャンク品の別の掲載価格：</span>駿河屋の買取検索には「[状態：ジャンク品]」の商品もあり、New 3DS LL本体は8,700円と、一覧より高い価格です。どちらが適用されるかは公式の記載から判断できないため、申し込みの前に確認します。</li>
            <li>・<span className="font-bold" style={strong}>電源が入るうちに行うこと：</span>電源がつかない本体は、データの引っ越しも初期化もできません。一時的に起動した場合は、先に<Link href="/knowledge/data-delete/" style={linkStyle}>データの消去</Link>を済ませます。</li>
            <li>・<span className="font-bold" style={strong}>SDカード：</span>写真やセーブデータが入ったSDカード（New 3DSシリーズはmicroSDカード）は、売る前に抜き取ります。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの書き方：</span>駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E5%93%81%203DS&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「ジャンク品 3DS」')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月24日確認）。</p>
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
            <Link href="/knowledge/3ds-not-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSが充電できないとき</p>
              <p className="text-xs" style={muted}>充電ランプ別の確認と交換バッテリー</p>
            </Link>
            <Link href="/knowledge/3ds-circle-pad/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSのスライドパッドの不具合</p>
              <p className="text-xs" style={muted}>補正の手順と修理の受付</p>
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
