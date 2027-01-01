import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS5の熱暴走の対処｜温度上昇メッセージの意味と冷まし方・室温の目安【2026年12月】";
const DESCRIPTION = "PS5が熱くなりすぎたときの対処を、PlayStation公式の案内と型番別のセーフティーガイド6冊で整理しました。温度上昇のメッセージの意味、5〜35℃の動作温度、置き方、修理料金と買取価格も確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps5 熱暴走", "ps5 熱い", "ps5 温度上昇", "ps5 オーバーヒート", "ps5 電源 落ちる 熱"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps5-overheat/' },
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
  { q: "PS5の熱暴走とは何ですか？", a: "公式の用語ではありませんが、一般に、本体の内部が熱くなりすぎて正常に動かなくなる状態を指します。PS5は、冷却が追いつかないときに電源が切れる構造です。" },
  { q: "PS5は何℃まで使えますか？", a: "セーフティーガイドに記載された動作環境温度は5〜35℃です。確認した6つの型番で同じ値でした。本体内部の温度の上限は記載されていません。" },
  { q: "PS5のファンの音が大きいのは故障ですか？", a: "PlayStation公式は、効率よく冷やすためにファンが一時的に高速で回っているもので、正常と説明しています。通風孔がふさがっていないかを確認してください。" },
  { q: "外付けの冷却ファンは必要ですか？", a: "確認した公式の案内には、外付けの冷却ファンを使う方法は記載されていません。まず、周囲の空間、通風孔のほこり、室温を見直してください。" },
  { q: "熱で電源が落ちるPS5は売れますか？", a: "駿河屋の動作不良品の一覧に、PS5の掲載はありません（2026年12月23日確認）。症状を伝えたうえで、受け付けるかを買取店に確認してください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS5の熱暴走の対処と置き方・室温の目安", datePublished: '2026-12-23', dateModified: '2027-01-01', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS5の熱暴走" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS5の熱暴走の対処と置き方<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>温度上昇のメッセージの意味、型番別の動作温度、修理料金【2026年12月23日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS5に温度上昇のメッセージが出たときは、電源を切り、本体の温度が下がるまで置きます。そのまま使い続けると操作できなくなり、冷却が追いつかない場合は電源が切れます。動作環境温度は5〜35℃で、壁などから10cm以上離して置くことが条件です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2027年1月1日（SIEの年末年始の修理の案内は同日に確認。手順・料金・買取価格は2026年12月23日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>電源を切って冷まし、通風孔と置き場所を見直します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に行うこと：</span>電源を切り、温度が下がるまでしばらく置きます。</li>
            <li>・<span className="font-bold" style={strong}>室温の目安：</span>動作環境温度は5〜35℃です。</li>
            <li>・<span className="font-bold" style={strong}>置き方：</span>壁などから10cm以上離し、カーペットや密閉された場所を避けます。</li>
            <li>・<span className="font-bold" style={strong}>増設している場合：</span>M.2 SSDの放熱用の部品が外れていないかを確認します。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="sign">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS5が熱くなりすぎているときのサイン</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>PS5の状態</th><th>公式の説明</th><th>行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"温度上昇のメッセージが出る"}</td><td className="text-sm">{"本体内部の温度が高くなりすぎている。使い続けると操作できなくなる"}</td><td className="text-sm">{"電源を切り、温度が下がるまでしばらく置く"}</td></tr>
                <tr><td className="font-bold text-sm">{"使用中に電源が切れる"}</td><td className="text-sm">{"冷却が追いつかないときは電源が切れる構造"}</td><td className="text-sm">{"しばらく置いてから電源を入れ、表示されるメッセージを確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファンの音が大きくなる"}</td><td className="text-sm">{"効率よく冷やすために一時的に高速で回っている。正常な動作"}</td><td className="text-sm">{"通風孔のふさがりと、周囲の空間を確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"異常に熱い・変なにおいがする・煙が出る"}</td><td className="text-sm">{"異常が起きている状態"}</td><td className="text-sm">{"電源コードをコンセントから抜き、カスタマーサポートに連絡する"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：PlayStation「PS5 セーフティーガイド」（{ext('https://manuals.playstation.net/document/pdf/CFI-1000A-1.0_2.pdf', 'CFI-1000A')}・{ext('https://manuals.playstation.net/document/pdf/CFI-1200A_5.5_2.pdf', 'CFI-1200A')}・{ext('https://manuals.playstation.net/document/pdf/CFI-2000AB_10.6_2.pdf', 'CFI-2000')}・{ext('https://manuals.playstation.net/document/pdf/CFI-2200_11.6.pdf', 'CFI-2200')}・{ext('https://manuals.playstation.net/document/pdf/CFI-7000_9.0_2.pdf', 'CFI-7000')}・{ext('https://manuals.playstation.net/document/pdf/CFI-7100_11.2_2.pdf', 'CFI-7100')}）、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-console-noise/', 'PlayStation「PS5から音がする」')}（2026年12月23日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            電源ランプの赤い点滅は、公式の案内ではPS4のオーバーヒートを示す表示です。PS5の説明には、熱を示すランプの色はありません。PS5では、画面のメッセージと、電源が切れたあとの起動時の表示で確認します。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-ps4-power-indicator-lights/', 'PlayStation「PS5とPS4の電源ランプ」')}（2026年12月23日確認）。</p>
        </section>
        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS5を冷ます手順と置き場所の見直し</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 電源を切ってしばらく置く：</span>コントロールセンターから電源を切ります。公式の案内に、待つ時間の具体的な記載はありません。使用直後は本体の内部が熱いため、カバーは外さずに待ちます。</li>
            <li><span className="font-bold" style={strong}>2. 壁などから10cm以上離す：</span>側面と背面の通風孔をふさがないように置きます。</li>
            <li><span className="font-bold" style={strong}>3. カーペットや布団の上を避ける：</span>毛足の長い敷物の上、密閉された狭い場所、直射日光の当たる場所、熱器具の近くも避けます。</li>
            <li><span className="font-bold" style={strong}>4. 通風孔のほこりを取る：</span>電源コードを抜いてから、低電力の掃除機で吸い取ります。</li>
            <li><span className="font-bold" style={strong}>5. 他社製のほこりフィルターを外す：</span>付けている場合は外し、症状が変わるかを確認します。</li>
            <li><span className="font-bold" style={strong}>6. カバーとM.2 SSDを確認する：</span>カバーや拡張スロットカバーが外れていると、内部の温度が上がる原因になります。M.2 SSDを増設している場合は、放熱用の部品が外れていないかを確認します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：PlayStation「PS5 セーフティーガイド」（{ext('https://manuals.playstation.net/document/pdf/CFI-1000A-1.0_2.pdf', 'CFI-1000A')}・{ext('https://manuals.playstation.net/document/pdf/CFI-1200A_5.5_2.pdf', 'CFI-1200A')}・{ext('https://manuals.playstation.net/document/pdf/CFI-2000AB_10.6_2.pdf', 'CFI-2000')}・{ext('https://manuals.playstation.net/document/pdf/CFI-2200_11.6.pdf', 'CFI-2200')}・{ext('https://manuals.playstation.net/document/pdf/CFI-7000_9.0_2.pdf', 'CFI-7000')}・{ext('https://manuals.playstation.net/document/pdf/CFI-7100_11.2_2.pdf', 'CFI-7100')}）、{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-console-noise/', 'PlayStation「PS5から音がする」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（2026年12月23日確認）。順番は当サイトで整理しています。</p>
          <p className="text-sm mt-4" style={muted}>
            カバーの外し方は型番によって異なります。手順は<Link href="/knowledge/ps5-cleaning/" style={linkStyle}>PS5の掃除のやり方</Link>で説明しています。
          </p>
        </section>
        <section className="mb-12" id="model">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />型番別の動作温度と最大消費電力</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>動作環境温度</th><th>最大消費電力</th><th>温度上昇の項目でのM.2 SSDの記載</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PS5（CFI-1000A）"}</td><td className="text-sm">{"5〜35℃"}</td><td className="text-sm">{"350W"}</td><td className="text-sm">{"なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5（CFI-1200A）"}</td><td className="text-sm">{"5〜35℃"}</td><td className="text-sm">{"350W"}</td><td className="text-sm">{"あり"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5（CFI-2000）"}</td><td className="text-sm">{"5〜35℃"}</td><td className="text-sm">{"350W"}</td><td className="text-sm">{"あり"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5 デジタル・エディション（CFI-2200）"}</td><td className="text-sm">{"5〜35℃"}</td><td className="text-sm">{"350W"}</td><td className="text-sm">{"あり"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5 Pro（CFI-7000）"}</td><td className="text-sm">{"5〜35℃"}</td><td className="text-sm">{"390W"}</td><td className="text-sm">{"あり"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5 Pro（CFI-7100）"}</td><td className="text-sm">{"5〜35℃"}</td><td className="text-sm">{"390W"}</td><td className="text-sm">{"あり"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：PlayStation「PS5 セーフティーガイド」（{ext('https://manuals.playstation.net/document/pdf/CFI-1000A-1.0_2.pdf', 'CFI-1000A')}・{ext('https://manuals.playstation.net/document/pdf/CFI-1200A_5.5_2.pdf', 'CFI-1200A')}・{ext('https://manuals.playstation.net/document/pdf/CFI-2000AB_10.6_2.pdf', 'CFI-2000')}・{ext('https://manuals.playstation.net/document/pdf/CFI-2200_11.6.pdf', 'CFI-2200')}・{ext('https://manuals.playstation.net/document/pdf/CFI-7000_9.0_2.pdf', 'CFI-7000')}・{ext('https://manuals.playstation.net/document/pdf/CFI-7100_11.2_2.pdf', 'CFI-7100')}）（2026年12月23日確認）。6冊の記載を当サイトで1つの表にしました。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>室温の目安：</span>動作環境温度は、確認した6つの型番のすべてで5〜35℃です。夏に締め切った部屋などで35℃を超える場合は、使用を控えることをおすすめします。</li>
            <li>・<span className="font-bold" style={strong}>PS5 Proの場合：</span>最大消費電力は390Wで、PS5の350Wより40W大きい値です。ただし、置き方の条件は「壁などから10cm以上」で同じです。</li>
            <li>・<span className="font-bold" style={strong}>CFI-1000Aの場合：</span>確認した版のガイドには、M.2 SSDの放熱に関する記載がありません。増設している場合は、新しい型番のガイドの内容も参考になります。</li>
          </ul>
        </section>
        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />冷ましても直らないときの修理料金と買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>メイン基板の交換</th><th>動作品の買取価格（駿河屋）</th><th>買取価格に対する修理料金の割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PS5（CFI-2000A01）"}</td><td className="text-sm">{"30,800円"}</td><td className="text-sm">{"68,000円"}</td><td className="text-sm">{"約45％"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5 デジタル・エディション（CFI-2000B01）"}</td><td className="text-sm">{"30,250円"}</td><td className="text-sm">{"60,000円"}</td><td className="text-sm">{"約50％"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5 Pro（CFI-7000B01）"}</td><td className="text-sm">{"58,300円"}</td><td className="text-sm">{"130,000円"}</td><td className="text-sm">{"約45％"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（オンラインで申し込む場合・税込）、駿河屋 公式買取検索（{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CFI-2000A01&rankBy=purchase_price(int):descending', 'CFI-2000A01')}・{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CFI-2000B01&rankBy=purchase_price(int):descending', 'CFI-2000B01')}・{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CFI-7000B01&rankBy=purchase_price(int):descending', 'CFI-7000B01')}、本体単体）（2026年12月23日確認）。割合は当サイトの計算です。熱による症状の原因がメイン基板とは限らず、修理箇所と料金は診断後に決まります。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>保証期間内の場合：</span>正常な使い方での故障であれば、無料の修理の対象です。PS5には保証書がないため、購入日・販売店名・製品名が分かる購入証明書の原本を用意します。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋の動作不良品の一覧に、PS5の掲載はありません。電源が落ちる症状がある場合は、受け付けるかどうかを申し込みの前に確認します。</li>
            <li>・<span className="font-bold" style={strong}>年末年始の修理：</span>年内の返却は、2026年12月23日までに修理拠点へ到着した製品で締め切られました。2027年1月5日までは、オンライン修理の申し込みのキャンセルや変更を受け付けていません（2027年1月1日確認）。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月23日確認）。</p>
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
            <Link href="/knowledge/ps5-cleaning/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5の掃除のやり方</p>
              <p className="text-xs" style={muted}>通風孔のほこりの取り方</p>
            </Link>
            <Link href="/knowledge/ps5-freeze/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5がフリーズするとき</p>
              <p className="text-xs" style={muted}>ゲーム側と本体側の見分け方</p>
            </Link>
            <Link href="/knowledge/ps5-lifespan/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5の寿命</p>
              <p className="text-xs" style={muted}>保証と修理受付の状況</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
