import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PSPのバッテリーが膨張したときの対処と捨て方｜回収ボックスは対象外【2026年12月】";
const DESCRIPTION = "PSPのバッテリーが膨張したときの対処を、取扱説明書とPlayStation公式の案内で整理しました。膨らんだ電池はJBRCの回収ボックスの対象外です。捨て方、交換用の型番、膨張した本体の買取価格も2026年12月22日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["psp バッテリー 膨張", "psp バッテリー 膨らむ", "psp バッテリー 捨て方", "psp バッテリー 交換", "psp-3000 バッテリー"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/psp-battery-swelling/' },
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
  { q: "PSPのバッテリーが膨らんだまま使ってもよいですか？", a: "使用と充電をやめることをおすすめします。PSP-3000の取扱説明書は、バッテリーパックが膨らんだときは新しいものに交換するよう案内しています。" },
  { q: "膨らんだPSPのバッテリーはどこに捨てればよいですか？", a: "お住まいの自治体に確認してください。膨張した電池は、家電量販店などに設置されたJBRCの回収ボックスの対象外です。SIEも、膨張・破損した電池を回収している自治体があるとして、自治体への相談を案内しています。" },
  { q: "バッテリーが本体から外れません。", a: "無理に外さず、プレイステーション カスタマーサポートへ連絡します。取り外したあとの本体は返却されないと案内されています。" },
  { q: "PSPのバッテリー交換をメーカーに頼めますか？", a: "SIEによるPSPのアフターサービスは全機種で受付を終了しています。PSP-1000〜3000はバッテリーパックを自分で交換できる構造です。" },
  { q: "バッテリーが膨らんだPSPは売れますか？", a: "駿河屋は動作不良のPSPも買い取っています。2026年12月22日の確認では、PSP-3000が1,000円、電源が入らない場合は500円で、バッテリーは査定の対象外です。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PSPのバッテリーが膨張したときの対処と捨て方", datePublished: '2026-12-22', dateModified: '2026-12-22', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PSPのバッテリーの膨張" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PSPのバッテリーが膨張したときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>取り外し、捨て方、交換用の型番、本体の買取価格【2026年12月22日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PSPのバッテリーが膨らんだときは、使用と充電をやめ、電源を切ってバッテリーパックを取り外します。取扱説明書は、寿命により膨らむことがあるとして、新しいものへの交換を案内しています。膨らんだ電池は家電量販店などの回収ボックスの対象外のため、お住まいの自治体に確認して処分します。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月22日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>使用をやめて取り外し、処分は自治体に確認します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初にすること：</span>電源を切り、ケーブルを外してからバッテリーパックを取り出します。外れない場合はSIEの窓口に連絡します。</li>
            <li>・<span className="font-bold" style={strong}>捨て方：</span>膨らんだ電池はJBRCの回収対象外です。自治体の回収方法を確認します。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>SIEによるPSPの修理受付は全機種で終了しています。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋の動作不良品の買取はPSP-3000で1,000円、バッテリーは査定の対象外です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="first">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PSPのバッテリーが膨らんだときの手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 使用と充電をやめ、電源を切る：</span>PSP-3000の取扱説明書は、バッテリーパックを交換するときに、電源を切り、電源コードや接続しているケーブルを外すよう案内しています。</li>
            <li><span className="font-bold" style={strong}>2. バッテリーパックを取り外す：</span>PSP-1000・2000・3000は、バッテリーカバーを外すとバッテリーパックを取り出せます。引っかかって外れない場合は、無理に力をかけず、次の項目の窓口に相談してください。</li>
            <li><span className="font-bold" style={strong}>3. 外れない場合は問い合わせる：</span>SIEは、膨張により取り外しができなくなっている場合はプレイステーション カスタマーサポートへ連絡するよう案内しています。取り外したあとの本体は返却されません。</li>
            <li><span className="font-bold" style={strong}>4. 熱・水・金属を避けて保管する：</span>火のそば、直射日光の当たる場所、炎天下の車内などの高温の場所に置かないこと、金属類と一緒に保管しないこと、液体でぬらさないことが注意事項に挙げられています。</li>
            <li><span className="font-bold" style={strong}>5. 新しいバッテリーに交換するか、本体を手放す：</span>取扱説明書は、膨らんだバッテリーパックを新しいものに交換するよう案内しています。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_2_WEB.pdf', 'PlayStation「PSP-3000 取扱説明書（安全のために／サポートガイド）」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/recycling-lithium-ion-battery/', 'PlayStation「リチウムイオン電池を内蔵したPlayStation製品を廃棄する方法」')}（2026年12月22日確認）。手順の順番は当サイトで整理しています。</p>
          <p className="text-sm mt-4" style={muted}>
            膨らむ原因について、取扱説明書は「バッテリーパックは寿命により膨らむことがあります」と記載しています。寿命は、使用回数や時間の経過、保管方法、使用環境によって変わります。長期間使わないときは、バッテリーパックを本体から外し、湿度の低い涼しい場所に保管するよう案内されています。
          </p>
        </section>
        <section className="mb-12" id="dispose">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />膨らんだバッテリーの捨て方</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>状態</th><th>捨て方</th><th>確認先</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"膨らんでいる・破損している"}</td><td className="text-sm">{"家電量販店などの回収ボックス（JBRC）は対象外。回収している自治体に出す"}</td><td className="text-sm">{"お住まいの自治体のホームページ・窓口"}</td></tr>
                <tr><td className="font-bold text-sm">{"膨らんで本体から外れない"}</td><td className="text-sm">{"プレイステーション カスタマーサポートへ連絡する（本体は返却されない）"}</td><td className="text-sm">{"プレイステーション カスタマーサポート"}</td></tr>
                <tr><td className="font-bold text-sm">{"膨らんでいない"}</td><td className="text-sm">{"端子に絶縁テープを貼り、「充電式電池リサイクル協力店」の回収ボックスか、自治体の指定する方法で出す"}</td><td className="text-sm">{"JBRCのホームページ・自治体"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/recycling-lithium-ion-battery/', 'PlayStation「リチウムイオン電池を内蔵したPlayStation製品を廃棄する方法」')}、{ext('https://www.jbrc.com/contact/qa/', '一般社団法人JBRC「よくあるご質問」')}（2026年12月22日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            回収ボックスを運営するJBRCは、膨張した電池や破損した電池を回収の対象外とし、処分は自治体またはメーカーに相談するよう案内しています。膨らんだバッテリーを店頭の回収ボックスに入れないようご注意ください。
          </p>
          <p className="text-sm mt-4" style={muted}>
            PSP go（PSP-N1000）は、カバーをネジで固定した内蔵式です。SIEは廃棄するときの取り外し方として、ネジ6か所を外す手順を公開しています。交換のための手順としては案内されていません。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />バッテリーが膨らんだPSPを売る場合の価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>動作品の本体（駿河屋）</th><th>動作不良の本体（駿河屋）</th><th>電源が入らない本体（駿河屋）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PSP-1000"}</td><td className="text-sm">{"9,600円（ブラック）"}</td><td className="text-sm">{"200円"}</td><td className="text-sm">{"100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-2000"}</td><td className="text-sm">{"10,000円（ピアノ・ブラック）"}</td><td className="text-sm">{"400円"}</td><td className="text-sm">{"200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-3000"}</td><td className="text-sm">{"16,000円（ピアノ・ブラック）"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP go"}</td><td className="text-sm">{"18,000円（ピアノ・ブラック）"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"500円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（動作品・本体単体の商品）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（動作不良品）（いずれも2026年12月22日確認）。動作品の価格は色によって異なります。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>バッテリーは査定の対象外：</span>駿河屋の動作不良品の一覧では、PSP-1000〜3000の本体に「※バッテリーは査定対象外」と書かれています。膨らんだバッテリーを付けたまま送る必要があるかどうかは記載がないため、申し込む前にお問い合わせください。</li>
            <li>・<span className="font-bold" style={strong}>動作を確認できると差が大きい：</span>PSP-3000では、動作品16,000円に対して動作不良の本体は1,000円です。膨らんでいない対応バッテリーが手元にあれば、取り付けて動くことを確かめてから申し込むと、状態を正確に伝えられます。取扱説明書は、バッテリーパックを付けない状態でACアダプターをつないで使わないよう案内しています。</li>
            <li>・<span className="font-bold" style={strong}>ジャンク品としての検索価格：</span>駿河屋の買取検索には、上の一覧とは別に「[状態：ジャンク品]PSP-1000 本体」が1,300円で掲載されています。PSP-2000・3000・goのジャンク品は「メールにてお見積」です（{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E5%93%81%20PSP&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「ジャンク品 PSP」')}）。申し込みの前に、どちらの扱いになるかを確認してください。</li>
            <li>・<span className="font-bold" style={strong}>バッテリーなしの本体：</span>駿河屋の検索では、バッテリーが欠品したPSP-3000（限定仕様）は価格が出ず「メールにてお見積」の扱いでした。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>
            通常品の買取価格の一覧は<Link href="/hardware/psp/" style={linkStyle}>PSPの買取価格</Link>にまとめています。
          </p>
        </section>
        <section className="mb-12" id="battery">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />交換用バッテリーの型番と、未使用・予備品の買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>バッテリー（駿河屋の記載）</th><th>型番</th><th>買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"バッテリーパック PSP-3000 パール・ホワイト"}</td><td className="text-sm">{"PSPJ-15018"}</td><td className="text-sm">{"7,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"バッテリーパック PSP-3000 ミスティック・シルバー"}</td><td className="text-sm">{"PSPJ-15019"}</td><td className="text-sm">{"2,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"バッテリーパック 2200mAh"}</td><td className="text-sm">{"PSP-280"}</td><td className="text-sm">{"2,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"バッテリーパック PSP-2000 ピアノ・ブラック"}</td><td className="text-sm">{"PSPJ-15007"}</td><td className="text-sm">{"1,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"バッテリーパック 1200mAh（PSP-2000・3000用 純正品）"}</td><td className="text-sm">{"PSP-S110"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"バッテリーパック（PSP-1000用）"}</td><td className="text-sm">{"PSP-110"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-2000・3000用の互換品 1200mAh"}</td><td className="text-sm">{"PSP-S110の互換"}</td><td className="text-sm">{"900円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP%20%E3%83%90%E3%83%83%E3%83%86%E3%83%AA%E3%83%BC&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「PSP バッテリー」')}（該当112件を2026年12月22日に全件確認し、主な商品を抜粋）。</p>
          <p className="text-sm mt-4" style={muted}>
            PSP-1000用と、PSP-2000・3000用ではバッテリーの型番が分かれています。購入するときは本体の型番と対応機種を確認してください。取扱説明書は、指定のバッテリーパックを使うよう案内しています。SIEによるPSPのアフターサービスは、PSP-1000・2000が2014年3月31日、PSP goが2016年7月31日、PSP-3000が2019年9月30日に受付を終了しています。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}（2026年12月22日確認）。</p>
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
            <Link href="/hardware/psp/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPの買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体価格とソフトの価格</p>
            </Link>
            <Link href="/knowledge/switch-battery-swelling/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchのバッテリーの膨張</p>
              <p className="text-xs" style={muted}>交換料金と売るときの注意</p>
            </Link>
            <Link href="/knowledge/disposal/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲーム機の処分方法</p>
              <p className="text-xs" style={muted}>売れない場合の捨て方</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
