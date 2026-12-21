import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "3DSが充電できないときの対処｜ランプの見分け方と交換バッテリー2,619円〜【2026年12月】";
const DESCRIPTION = "3DSが充電できないときの確認手順を、任天堂の取扱説明書をもとに充電ランプの状態別に整理しました。任天堂が販売する交換用バッテリーは2,619円と3,300円です。機種別の対応と、売る場合の価格も2026年12月22日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["3ds 充電できない", "3ds 充電 ランプ つかない", "3ds 充電 点滅", "3dsll 充電できない", "3ds バッテリー 交換"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/3ds-not-charging/' },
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
  { q: "3DSの充電ランプがつきません。", a: "ACアダプターを一度抜いて30秒ほど待ち、本体とコンセントにしっかり差し込んでください。周囲の温度が5〜35℃の範囲から外れていると、充電できないことがあります。" },
  { q: "充電ランプがついてすぐに消えます。", a: "取扱説明書では、バッテリーパックが正しく接続されていない可能性があると案内されています。電源を切り、ACアダプターを抜いてから接続を確認してください。" },
  { q: "3DSのバッテリーはまだ買えますか？", a: "任天堂のパーツ販売で、3DS・2DS用が2,619円、3DS LL・New 3DS LL用が3,300円で販売されています（2026年12月22日確認・税込・送料別）。Newニンテンドー3DS用は一覧に見当たりませんでした。" },
  { q: "Newニンテンドー2DS LLのバッテリーは交換できますか？", a: "内蔵式のため、取り外しはできないと取扱説明書に記載されています。本体の修理受付も終了しています。" },
  { q: "充電できない3DSは売れますか？", a: "駿河屋は動作不良の3DSも買い取っています。買取検索では、ジャンク品のNew 3DS LLが8,700円、New 2DS LLが6,600円です。一方、動作不良品の一覧では、電源が入らないNew 3DS LLは1,000円、3DSは300円です（2026年12月22日確認）。適用される価格を申し込みの前に確認してください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "3DSが充電できないときの対処と交換用バッテリーの価格", datePublished: '2026-12-22', dateModified: '2026-12-22', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "3DSが充電できないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            3DSが充電できないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>充電ランプ別の確認、機種別の交換用バッテリー、売る場合の価格【2026年12月22日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            3DSが充電できないときは、ACアダプターを一度抜いて30秒ほど待ち、本体とコンセントに差し直します。ランプがすぐに消える場合は、バッテリーパックの接続を確認します。本体の修理受付は終了していますが、交換用バッテリーは任天堂のパーツ販売で3DS・2DS用が2,619円、LL用が3,300円で販売されています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月22日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>差し直しと温度を確かめ、寿命ならバッテリーを交換します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に試すこと：</span>ACアダプターを30秒ほど抜いてから差し直し、5〜35℃の場所で充電します。</li>
            <li>・<span className="font-bold" style={strong}>ランプがすぐ消える：</span>バッテリーパックの接続を確認します。点滅する場合は任天堂に問い合わせます。</li>
            <li>・<span className="font-bold" style={strong}>交換用バッテリー：</span>3DS・2DSは2,619円、3DS LL・New 3DS LLは3,300円です。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>3DSシリーズの本体の修理受付は終了しています。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋の買取検索では、ジャンク品のNew 3DS LLが8,700円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />3DSが充電できないときの確認手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ACアダプターを差し直す：</span>一度抜いて30秒ほど待ってから、本体とコンセントにしっかり差し込みます。</li>
            <li><span className="font-bold" style={strong}>2. 充電台を使わずにつなぐ：</span>ニンテンドー3DSの充電台を使っている場合は、本体の接続端子にACアダプターを直接つないで試します。</li>
            <li><span className="font-bold" style={strong}>3. 対応するACアダプターか確認する：</span>Newニンテンドー3DS ACアダプター（WAP-002）のほか、3DS・DSi・DSi LLに付属のACアダプターも使えると、Newニンテンドー3DSの取扱説明書に記載されています。</li>
            <li><span className="font-bold" style={strong}>4. 5〜35℃の場所で充電する：</span>この範囲から外れた場所では、充電できないことがあります。</li>
            <li><span className="font-bold" style={strong}>5. バッテリーパックを付け直す：</span>電源を切り、ACアダプターを抜いてから、バッテリーカバーを開けて接続を確認します。Newニンテンドー2DS LLは内蔵式のため、取り外せません。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf', '任天堂「ニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf', '任天堂「Newニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf', '任天堂「Newニンテンドー2DS LL 取扱説明書」')}（2026年12月22日確認）。2つ目は、直接つないで充電できるという説明をもとに、当サイトで手順に加えました。</p>
        </section>
        <section className="mb-12" id="lamp">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />充電ランプの状態から分かること</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>充電ランプ</th><th>考えられること</th><th>取扱説明書の案内</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"点灯しない"}</td><td className="text-sm">{"ACアダプターの差し込み、周囲の温度"}</td><td className="text-sm">{"差し直しと、5〜35℃の場所での充電"}</td></tr>
                <tr><td className="font-bold text-sm">{"点灯してすぐに消える"}</td><td className="text-sm">{"バッテリーパックが正しく接続されていない可能性"}</td><td className="text-sm">{"バッテリーパックの接続を確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"点滅している"}</td><td className="text-sm">{"取扱説明書に原因の記載なし"}</td><td className="text-sm">{"任天堂サービスセンターに問い合わせる"}</td></tr>
                <tr><td className="font-bold text-sm">{"遊びながら充電していて消えない"}</td><td className="text-sm">{"故障ではない"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"充電は終わるが、すぐに切れる"}</td><td className="text-sm">{"バッテリーパックの寿命"}</td><td className="text-sm">{"新しいバッテリーパックに交換する"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf', '任天堂「ニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf', '任天堂「Newニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf', '任天堂「Newニンテンドー2DS LL 取扱説明書」')}（2026年12月22日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            本体の電源がオフのとき、充電は約3時間30分で終わります。約500回の充電を繰り返すと、使える時間は購入時の約70％になるのが目安です。長く使わないまま放置すると過放電になり、ACアダプターをつないでも充電できなくなることがあるため、Newニンテンドー3DSの取扱説明書は、半年に一度は充電するよう案内しています。
          </p>
        </section>
        <section className="mb-12" id="battery">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />機種別の交換用バッテリーと価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>任天堂の交換用バッテリー</th><th>価格（税込）</th><th>自分での交換</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ニンテンドー3DS・2DS"}</td><td className="text-sm">{"3DS/2DS/Wii U PROコントローラー用バッテリーパック"}</td><td className="text-sm">{"2,619円"}</td><td className="text-sm">{"できる"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドー3DS LL"}</td><td className="text-sm">{"New 3DS LL/3DS LL用バッテリーパック"}</td><td className="text-sm">{"3,300円"}</td><td className="text-sm">{"できる"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー3DS LL"}</td><td className="text-sm">{"New 3DS LL/3DS LL用バッテリーパック"}</td><td className="text-sm">{"3,300円"}</td><td className="text-sm">{"できる"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー3DS"}</td><td className="text-sm">{"パーツ販売の一覧に掲載なし"}</td><td className="text-sm">{"－"}</td><td className="text-sm">{"できる（部品の入手が必要）"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー2DS LL"}</td><td className="text-sm">{"内蔵式のため販売なし"}</td><td className="text-sm">{"－"}</td><td className="text-sm">{"できない"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://onlineshop.nintendo.co.jp/item-list?categoryId=78238', '任天堂パーツ販売「ニンテンドー3DS/2DS」')}（12商品をすべて確認・2商品とも注文を受け付けている状態・2026年12月22日確認）、各機種の取扱説明書。送料は含みません。</p>
          <p className="text-sm mt-4" style={muted}>
            任天堂のパーツ販売には、充電できない症状は充電切れ以外の原因も考えられるため、任天堂サービスセンターに相談するよう注意書きがあります。バッテリーを買う前に、上の確認手順を試してください。
          </p>
          <p className="text-sm mt-4" style={muted}>
            3DSシリーズの本体の修理は、受付が終了しています。任天堂のお知らせでは、ニンテンドー2DS・Newニンテンドー3DS・Newニンテンドー3DS LL・Newニンテンドー2DS LLが「修理受付は終了しております」と記載されています。ニンテンドー3DS・3DS LLも、当サイトが2026年11月15日に任天堂のページで受付終了を確認しています。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/information/2024/0213.html', '任天堂「2DS・New 3DS・New 3DS LL本体の修理終了予定に関するお知らせ」')}、{ext('https://support.nintendo.com/jp/information/2024/0924_01.html', '任天堂「New 2DS LL本体の修理サービス終了予定に関するお知らせ」')}（2026年12月22日確認）。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />バッテリーを交換してから売る場合と、そのまま売る場合</h2>
          <p className="text-sm mt-4" style={muted}>
            駿河屋には、動作しない本体の価格が2種類あります。買取検索の「[状態：ジャンク品]」の商品と、動作不良品の一覧（電源が入らない本体の区分）です。金額が大きく異なるため、両方を並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>動作品</th><th>ジャンク品（買取検索）</th><th>電源が入らない本体（一覧）</th><th>バッテリー</th><th>交換してから売る場合の差引</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ニンテンドー3DS（コスモブラック）"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"300円"}</td><td className="text-sm">{"2,619円"}</td><td className="text-sm">{"＋10,081円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドー3DS LL（ブラック）"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"3,300円"}</td><td className="text-sm">{"＋12,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー3DS LL（メタリックブラック）"}</td><td className="text-sm">{"25,000円"}</td><td className="text-sm">{"8,700円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"3,300円"}</td><td className="text-sm">{"＋13,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%8B%E3%83%B3%E3%83%86%E3%83%B3%E3%83%89%E3%83%BC3DS%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（動作品・本体単体）、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E5%93%81%203DS&rankBy=purchase_price(int):descending', '同「ジャンク品 3DS」')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（「電源落ち、通電不可」の区分）、{ext('https://onlineshop.nintendo.co.jp/item-list?categoryId=78238', '任天堂パーツ販売「ニンテンドー3DS/2DS」')}（いずれも2026年12月22日確認）。差引は「動作品−動作しない本体−バッテリーの価格」で当サイトが計算しました。動作しない本体は、ジャンク品の価格がある機種ではその価格を使っています。送料は含めず、バッテリーの交換で直った場合の計算です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>原因がバッテリーのとき：</span>バッテリーの代金を払っても、動作品として売るほうが高い計算です。</li>
            <li>・<span className="font-bold" style={strong}>交換しても直らないとき：</span>本体側の不具合が考えられ、メーカーの修理は選べません。駿河屋の買取検索では、ジャンク品のNewニンテンドー3DSが5,900円、Newニンテンドー2DS LLが6,600円、ニンテンドー2DSが4,100円です。</li>
            <li>・<span className="font-bold" style={strong}>申し込む前の確認：</span>一覧の価格では、Newニンテンドー3DSの電源が入らない本体は900円、Newニンテンドー2DS LLの本体は600円です。どちらの価格が適用されるかは公式の記載から判断できなかったため、駿河屋に確認してから送ることをおすすめします。</li>
            <li>・<span className="font-bold" style={strong}>売る前の作業：</span>電源が入るうちに、データの移行と初期化を済ませます。方法は<Link href="/knowledge/data-delete/" style={linkStyle}>ゲーム機のデータ消去</Link>にまとめています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月22日確認）。</p>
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
            <Link href="/hardware/3ds/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSの買取価格</p>
              <p className="text-xs" style={muted}>機種別の本体価格</p>
            </Link>
            <Link href="/knowledge/3ds-card-not-reading/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSがソフトを読み込まないとき</p>
              <p className="text-xs" style={muted}>端子の掃除と売る場合の扱い</p>
            </Link>
            <Link href="/knowledge/psp-battery-swelling/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPのバッテリーの膨張</p>
              <p className="text-xs" style={muted}>取り外しと捨て方</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
