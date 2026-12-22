import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS3のコントローラーが充電できないときの対処｜本体の電源と残量の確認方法【2026年12月】";
const DESCRIPTION = "PS3のコントローラーが充電できないときの確認手順を、PS3の取扱説明書で整理しました。本体の電源を入れて充電する条件、残量の見方、バッテリーの寿命、修理受付の終了、DUALSHOCK 3の買取価格も確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps3 コントローラー 充電できない", "dualshock3 充電できない", "ps3 コントローラー 充電 ランプ", "ps3 コントローラー 電池", "ps3 コントローラー つながらない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps3-controller-not-charging/' },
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
  { q: "PS3の電源を切ったままコントローラーを充電できますか？", a: "PS3の取扱説明書は、本体の電源が入っているときに充電できると説明しています。電源を切った状態での充電方法は記載されていません。" },
  { q: "充電できているかはどこで分かりますか？", a: "PSボタンを1秒以上押し続けると、画面にバッテリーの残量が表示されます。" },
  { q: "PS3のコントローラーは何台までつなげますか？", a: "同時に最大7台まで接続できます。2台以上を使うときは、1台ずつペアリングします。" },
  { q: "PS3のコントローラーの電池は交換できますか？", a: "取扱説明書は、廃棄するとき以外はネジを外さないよう案内しています。メーカーの修理受付も終了しているため、買い替えが主な選択肢になります。" },
  { q: "充電できないPS3のコントローラーは売れますか？", a: "駿河屋の動作不良品の一覧に、PS3のコントローラーは掲載されていません（2026年12月23日確認）。受け付けるかを、申し込みの前に確認してください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS3のコントローラーが充電できないときの対処", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS3のコントローラーが充電できないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS3のコントローラーが充電できないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>充電の条件、残量の見方、買取価格【2026年12月23日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS3のコントローラーは、PS3本体の電源が入っているときに、USBケーブルでつなぐと充電できます。PSボタンを1秒以上押すと、画面で残量を確認できます。充電してもすぐに切れる場合は、内蔵バッテリーの寿命が考えられます。メーカーの修理受付は終了しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月23日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>PS3本体の電源を入れ、USBケーブルで直接つないで充電します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>充電の条件：</span>PS3本体の電源が入っている必要があります。</li>
            <li>・<span className="font-bold" style={strong}>残量の確認：</span>PSボタンを1秒以上押すと、画面に表示されます。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>SIEは、PS3と専用の周辺機器の修理受付を終了しています。</li>
            <li>・<span className="font-bold" style={strong}>買取価格：</span>駿河屋では、国内版のDUALSHOCK 3が1,400〜6,400円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS3のコントローラーが充電できないときの確認手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. PS3本体の電源を入れてからつなぐ：</span>取扱説明書は、本体の電源が入っているときに充電できると説明しています。電源ランプが赤色のスタンバイ状態ではなく、緑色に点灯していることを確認します。</li>
            <li><span className="font-bold" style={strong}>2. PS3本体のUSB端子に直接つなぐ：</span>USBハブに多くの機器をつないでいると、機器を認識できないことがあります。ハブを外して試します。</li>
            <li><span className="font-bold" style={strong}>3. PSボタンを押す：</span>はじめて使うコントローラーや、ほかの機器で使っていたコントローラーは、USBケーブルでつないでPSボタンを押し、ペアリングします。</li>
            <li><span className="font-bold" style={strong}>4. PSボタンを1秒以上押す：</span>画面にバッテリーの残量が表示されます。充電が進んでいるかを、時間を置いて確認します。</li>
            <li><span className="font-bold" style={strong}>5. 10〜30℃の場所で充電する：</span>この範囲から外れると、効率よく充電できないことがあります。</li>
            <li><span className="font-bold" style={strong}>6. 別のUSBケーブルで試す：</span>ケーブルを替えて充電できれば、コントローラーではなくケーブルの不具合と考えられます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://manuals.playstation.net/document/pdf/CECH-4300C-4.6_2.pdf', 'PlayStation「PS3 CECH-4300C 取扱説明書」')}（9〜10ページ）（2026年12月23日確認）。「直接つなぐ」は、USB機器の項目の説明をもとに当サイトで加えました。最後の項目は、一般的な切り分けの方法として当サイトで加えたもので、取扱説明書の記載ではありません。CECH-4300Cの取扱説明書をもとにしているため、ほかの型番では説明が異なる場合があります。</p>
        </section>
        <section className="mb-12" id="cause">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />症状から考えられること</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>考えられること</th><th>行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"本体の電源を切ると充電が止まる"}</td><td className="text-sm">{"取扱説明書の充電条件（本体の電源が入っていること）から外れている"}</td><td className="text-sm">{"本体の電源を入れたまま充電する"}</td></tr>
                <tr><td className="font-bold text-sm">{"USBでつなぐと使えるが、外すと切れる"}</td><td className="text-sm">{"バッテリーが充電されていない、または寿命"}</td><td className="text-sm">{"本体につないで充電し、残量の表示を確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"充電はできるが、すぐに切れる"}</td><td className="text-sm">{"バッテリーの寿命"}</td><td className="text-sm">{"USBケーブルをつないだまま使えるかを試し、難しければ買い替えを検討する"}</td></tr>
                <tr><td className="font-bold text-sm">{"長期間使っていなかった"}</td><td className="text-sm">{"取扱説明書は、1年に1度は満充電するよう案内している"}</td><td className="text-sm">{"充電して、残量の表示が増えるかを確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"「不明なUSB機器が接続されました。」と出る"}</td><td className="text-sm">{"機器が本体に対応していない、またはUSBハブに多数の機器をつないでいる"}</td><td className="text-sm">{"ハブを外して直接つなぐ"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://manuals.playstation.net/document/pdf/CECH-4300C-4.6_2.pdf', 'PlayStation「PS3 CECH-4300C 取扱説明書」')}（2026年12月23日確認）。考えられることは、取扱説明書の記載をもとに当サイトで整理しました。</p>
          <p className="text-sm mt-4" style={muted}>
            DUALSHOCK 3は、内蔵型のリチウムイオン電池（3.7V・610mAh）を使っています。取扱説明書は、廃棄するとき以外はコントローラーのネジを外さないよう案内しているため、自分で電池を交換する方法は紹介していません。モーションコントローラー（CECH-ZCM2J）は別の製品で、背面にリセットボタンがあります。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://manuals.playstation.net/document/pdf/CECH-4300C-4.6_2.pdf', 'PlayStation「PS3 CECH-4300C 取扱説明書」')}、{ext('https://manuals.playstation.net/document/pdf/CECH-ZCM2J_1.pdf', 'PlayStation「モーションコントローラー CECH-ZCM2J 取扱説明書」')}（2026年12月23日確認）。</p>
        </section>
        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />メーカーの修理は受付を終了</h2>
          <p className="text-sm mt-4" style={muted}>
            SIEは、PS3のアフターサービスを全シリーズで終了しています。最後のCECH-4300シリーズの終了日は2022年4月30日です。専用の周辺機器も同じように受付を終了したと案内しているため、DUALSHOCK 3やSIXAXISも修理に出せません。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}（2026年12月23日確認）。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS3のコントローラーの買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>区分</th><th>内容</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"価格の掲載がある国内版の純正品"}</td><td className="text-sm">{"26商品"}</td></tr>
                <tr><td className="font-bold text-sm">{"最低額"}</td><td className="text-sm">{"1,400円（ディープ・レッド）"}</td></tr>
                <tr><td className="font-bold text-sm">{"中央値"}</td><td className="text-sm">{"2,250円"}</td></tr>
                <tr><td className="font-bold text-sm">{"最高額"}</td><td className="text-sm">{"6,400円（ダークブルースケルトン）"}</td></tr>
                <tr><td className="font-bold text-sm">{"メールにてお見積"}</td><td className="text-sm">{"1商品"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=DUALSHOCK3&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「DUALSHOCK3」')}（2026年12月23日確認）。単品のDUALSHOCK 3を当サイトで集計し、海外版、同梱版、周辺アクセサリーは除いています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>充電できないコントローラーを売る場合：</span>駿河屋の動作不良品の一覧に、PS3のコントローラーの掲載はありません。PS4のDUALSHOCK 4は100円で掲載されています。PS3用は、受け付けるかを申し込みの前に確認してください。</li>
            <li>・<span className="font-bold" style={strong}>本体と一緒に売る場合：</span>コントローラーは、PS3本体の動作に必要な付属品です。動作不良品としてPS3本体を売る場合は、一覧にある機種であれば、コントローラーがなくても受け付けています。</li>
            <li>・<span className="font-bold" style={strong}>捨てる場合：</span>内蔵の電池はリサイクルの対象です。取扱説明書は、バッテリーを取り外して、リサイクル協力店へ持ち込むよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://manuals.playstation.net/document/pdf/CECH-4300C-4.6_2.pdf', 'PlayStation「PS3 CECH-4300C 取扱説明書」')}（2026年12月23日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            色別の買取価格とPS3の付属品は<Link href="/knowledge/ps3-accessories/" style={linkStyle}>PS3の付属品</Link>、捨て方は<Link href="/knowledge/controller-disposal/" style={linkStyle}>コントローラーの捨て方</Link>で説明しています。
          </p>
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
            <Link href="/knowledge/ps3-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の付属品</p>
              <p className="text-xs" style={muted}>DUALSHOCK 3の色別の買取価格</p>
            </Link>
            <Link href="/hardware/ps3/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体価格</p>
            </Link>
            <Link href="/knowledge/ps4-controller-not-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4のコントローラーが充電できないとき</p>
              <p className="text-xs" style={muted}>確認手順と修理料金</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
