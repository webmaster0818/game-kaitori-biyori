import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS4がうるさいときの対処｜ファンの音の原因と掃除のしかた・買取への影響【2026年12月】";
const DESCRIPTION = "PS4がうるさいときの原因と対処を、PlayStation公式の案内とセーフティーガイドで整理しました。通風孔の掃除、置き場所、分解してはいけない理由、型番別の買取価格と動作不良品との差も2026年12月22日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps4 うるさい", "ps4 ファン うるさい", "ps4 掃除", "ps4 熱い", "ps4 異音"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps4-noise/' },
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
  { q: "PS4のファンの音が大きいのは故障ですか？", a: "故障とは限りません。PlayStation公式は、熱がこもると温度を下げるために冷却ファンが高速回転すると説明しています。通風孔のほこりと置き場所を確認してください。" },
  { q: "PS4の掃除に掃除機を使ってもよいですか？", a: "セーフティーガイドは、通風孔にほこりがたまっているときは、掃除機などで取り除くよう案内しています。手入れの前に、電源コードをコンセントから抜きます。" },
  { q: "PS4を分解してファンを掃除してもよいですか？", a: "セーフティーガイドは、分解や改造をしないよう警告しています。公式の案内に、内部のファンを掃除する手順は見当たりませんでした。" },
  { q: "PS4のランプが赤く点滅しました。", a: "本体がオーバーヒートしています。電源を切って冷めるまで待ち、風通しのよい場所に移して、通風孔がふさがっていないかを確認します。" },
  { q: "ファンの音がうるさいPS4は売れますか？", a: "正常に動くPS4は、駿河屋で型番により9,700〜15,000円です（ジェット・ブラック・2026年12月22日確認）。動作音の扱いは減額基準に記載がないため、申し込みのときに症状を伝えてください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS4がうるさいときの原因と、公式の手入れ方法", datePublished: '2026-12-22', dateModified: '2026-12-22', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS4がうるさいとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS4がうるさいときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>ファンの音の原因、通風孔の掃除、修理と買取価格【2026年12月22日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS4がうるさいのは、本体にこもった熱を下げるために、冷却ファンが高速で回転しているためです。電源コードを抜いて通風孔のほこりを掃除機で取り、壁から10cm以上離して置き直します。分解しての掃除は、セーフティーガイドで禁止されています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月22日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>通風孔のほこりを取り、壁から10cm以上離して置きます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>原因：</span>熱がこもると、冷却ファンが高速で回転します。</li>
            <li>・<span className="font-bold" style={strong}>手入れ：</span>電源コードを抜き、通風孔のほこりを掃除機などで取り除きます。</li>
            <li>・<span className="font-bold" style={strong}>危険な状態：</span>赤いランプの点滅はオーバーヒートです。電源を切って冷まします。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>動作品と動作不良品の差は、駿河屋で3,700〜8,000円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="cause">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS4がうるさくなる理由</h2>
          <p className="text-sm mt-4" style={muted}>
            PlayStation公式は、PS4を通気性の悪い場所で使うと本体に熱がこもり、温度を下げるために冷却ファンが高速回転すると説明しています。冷却が追いつかないと、電源が切れる構造です。ファンの音が大きいときは、置き場所と通風孔のほこりを先に確認します。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-power-troubleshooting/', 'PlayStation「PS4の電源が勝手に落ちる／電源が入らない場合」')}（2026年12月22日確認）。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>PS4の状態</th><th>意味</th><th>公式の対処</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ファンの音が大きい"}</td><td className="text-sm">{"熱を下げるために高速で回転している"}</td><td className="text-sm">{"風通しのよい場所に移し、通風孔のほこりを取る"}</td></tr>
                <tr><td className="font-bold text-sm">{"起動時に温度上昇のメッセージが出る"}</td><td className="text-sm">{"本体の内部が熱くなっている"}</td><td className="text-sm">{"電源を切ってしばらく置き、もう一度電源を入れる"}</td></tr>
                <tr><td className="font-bold text-sm">{"電源ランプが赤く点滅する"}</td><td className="text-sm">{"本体のオーバーヒート"}</td><td className="text-sm">{"電源を切って冷まし、風通しのよい場所に移す"}</td></tr>
                <tr><td className="font-bold text-sm">{"使用中に電源が切れる"}</td><td className="text-sm">{"冷却が追いつかず停止した可能性"}</td><td className="text-sm">{"置き場所、通風孔、他社製のほこりフィルターを確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"変な音がする・異常に熱い・煙が出る"}</td><td className="text-sm">{"異常が起きている状態"}</td><td className="text-sm">{"電源コードをコンセントから抜き、カスタマーサポートに連絡する"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-power-troubleshooting/', 'PlayStation「PS4の電源が勝手に落ちる／電源が入らない場合」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-ps4-power-indicator-lights/', 'PlayStation「PS5とPS4の電源ランプ」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}、PlayStation「PS4 セーフティーガイド」（{ext('https://manuals.playstation.net/document/pdf/CUH-1000A-1.5_2.pdf', 'CUH-1000A')}・{ext('https://manuals.playstation.net/document/pdf/CUH-2200A-6.5_2.pdf', 'CUH-2200A')}・{ext('https://manuals.playstation.net/document/pdf/CUH-7200B-6.5_2.pdf', 'CUH-7200B')}）（2026年12月22日確認）。「ファンの音が大きい」の対処は、熱がこもる場合の案内を当サイトで対応させたものです。</p>
        </section>
        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ファンの音を抑えるための手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 電源を切り、電源コードを抜く：</span>セーフティーガイドは、安全のため、手入れの前に電源コードのプラグをコンセントから抜くよう案内しています。</li>
            <li><span className="font-bold" style={strong}>2. 通風孔のほこりを取る：</span>ほこりがたまっているときは、掃除機などで取り除きます。</li>
            <li><span className="font-bold" style={strong}>3. 外側をふく：</span>本体のプラスチック部分は、乾いた柔らかい布でふきます。</li>
            <li><span className="font-bold" style={strong}>4. 壁から10cm以上離して置く：</span>毛足の長いじゅうたんや布団の上、密閉式のAVラックの中は避けます。布などで包むことも禁止されています。</li>
            <li><span className="font-bold" style={strong}>5. HDDベイカバーを確認する：</span>カバーが外れていると、本体内部の温度上昇の原因になります。HDDを交換したことがある場合は、取り付けを確認します。</li>
            <li><span className="font-bold" style={strong}>6. ほこりフィルターを外す：</span>他社製のフィルターを付けている場合は、外して音や熱が変わるかを試します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：PlayStation「PS4 セーフティーガイド」（{ext('https://manuals.playstation.net/document/pdf/CUH-1000A-1.5_2.pdf', 'CUH-1000A')}・{ext('https://manuals.playstation.net/document/pdf/CUH-2200A-6.5_2.pdf', 'CUH-2200A')}・{ext('https://manuals.playstation.net/document/pdf/CUH-7200B-6.5_2.pdf', 'CUH-7200B')}）、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（2026年12月22日確認）。順番は当サイトで整理しています。</p>
          <p className="text-sm mt-4" style={muted}>
            手入れの方法と、壁から10cm以上離す点は、確認した3つの型番（初期型・薄型・Pro）で共通でした。動作環境温度は、CUH-1000・2200・7200のいずれも5〜35℃です。暖房器具の近くや直射日光の当たる場所では、室温が範囲内でも本体が熱くなりやすいため、置き場所を変えることをおすすめします。
          </p>
        </section>
        <section className="mb-12" id="open">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />本体を分解して掃除してもよいか</h2>
          <p className="text-sm mt-4" style={muted}>
            セーフティーガイドは、分解や改造をしないよう警告しています。公式の案内で確認できた手入れは、通風孔のほこりを掃除機などで取ることまでで、内部のファンの掃除や、グリスの塗り直しの手順は見当たりませんでした。
          </p>
          <p className="text-sm mt-4" style={muted}>
            PS5では、上カバーを外して内側の通風孔を掃除する手順が公式に案内されています。PS4には同じ案内がないため、PS5の方法をそのまま当てはめないようご注意ください。PS5の手順は<Link href="/knowledge/ps5-cleaning/" style={linkStyle}>PS5の掃除のやり方</Link>で説明しています。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：PlayStation「PS4 セーフティーガイド」（{ext('https://manuals.playstation.net/document/pdf/CUH-1000A-1.5_2.pdf', 'CUH-1000A')}・{ext('https://manuals.playstation.net/document/pdf/CUH-2200A-6.5_2.pdf', 'CUH-2200A')}・{ext('https://manuals.playstation.net/document/pdf/CUH-7200B-6.5_2.pdf', 'CUH-7200B')}）、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（2026年12月22日確認）。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />音が直らないときの修理と買取価格</h2>
          <p className="text-sm mt-4" style={muted}>
            PS4の修理料金表に、冷却ファンだけの項目はありません。料金は故障した箇所によって決まるため、修理を申し込むと、診断のあとで確定します。修理を受け付けているのは、CUH-2200シリーズだけです。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番（ジェット・ブラック）</th><th>修理の受付</th><th>動作品の買取価格</th><th>動作不良品の買取価格</th><th>差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CUH-1000AB01"}</td><td className="text-sm">{"終了"}</td><td className="text-sm">{"9,700円"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"3,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-1100AB01"}</td><td className="text-sm">{"終了"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"5,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-1200AB01"}</td><td className="text-sm">{"終了"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"6,000円"}</td><td className="text-sm">{"7,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2000AB01"}</td><td className="text-sm">{"終了"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"7,000円"}</td><td className="text-sm">{"6,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2100AB01"}</td><td className="text-sm">{"終了"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"7,000円"}</td><td className="text-sm">{"6,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2200AB01"}</td><td className="text-sm">{"受付中"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"7,000円"}</td><td className="text-sm">{"8,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-2200AB01&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（各型番・500GB・本体単体）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（いずれも2026年12月22日確認）。「受付中」は、受付終了の一覧に記載がないことを示します。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>音が大きいだけで動く場合：</span>駿河屋の減額基準のゲーム機の欄には、動作音についての記載が見当たりませんでした。動作不良品として扱われるかは判断できないため、申し込みのときに症状を伝えて確認してください。</li>
            <li>・<span className="font-bold" style={strong}>電源が落ちる場合：</span>正常に使えない状態のため、動作不良品として伝えます。差は型番により3,700〜8,000円あり、熱による停止が起きる前に売るほうが有利です。</li>
            <li>・<span className="font-bold" style={strong}>たばこのヤニ・におい：</span>駿河屋は、ペットやたばこのにおいが付いた商品を大幅な減額の対象としています。ほこりやヤニは、故障の原因になるともセーフティーガイドに書かれています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html', '駿河屋 減額基準リスト')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、PlayStation「PS4 セーフティーガイド」（{ext('https://manuals.playstation.net/document/pdf/CUH-1000A-1.5_2.pdf', 'CUH-1000A')}・{ext('https://manuals.playstation.net/document/pdf/CUH-2200A-6.5_2.pdf', 'CUH-2200A')}・{ext('https://manuals.playstation.net/document/pdf/CUH-7200B-6.5_2.pdf', 'CUH-7200B')}）（2026年12月22日確認）。</p>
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
            <Link href="/knowledge/ps4-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4の電源がつかないとき</p>
              <p className="text-xs" style={muted}>ランプ別の確認と修理できる型番</p>
            </Link>
            <Link href="/knowledge/ps4-lifespan/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4の寿命</p>
              <p className="text-xs" style={muted}>型番別の修理受付の終了日</p>
            </Link>
            <Link href="/knowledge/ps4-disc-not-reading/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4がディスクを読み込まないとき</p>
              <p className="text-xs" style={muted}>原因の見分け方と修理料金</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
