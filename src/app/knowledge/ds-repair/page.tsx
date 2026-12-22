import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "DSの修理はできる？任天堂の受付終了と症状別の対処・壊れたDSの買取価格【2026年12月】";
const DESCRIPTION = "ニンテンドーDS・DS Lite・DSi・DSi LLの修理について、任天堂の受付状況を確認しました。充電できない、タッチがずれるなどの症状別の対処と、壊れたDSの買取価格も、公式の取扱説明書と買取ページで整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ds 修理", "ds lite 修理", "dsi 修理", "ds 充電できない", "ds タッチパネル ずれる"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ds-repair/' },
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
  { q: "ニンテンドーDSは任天堂で修理できますか？", a: "できません。任天堂の「修理の受付が終了した商品」に、DS、DS Lite、DSi、DSi LLの4機種が掲載されています（2026年12月23日確認）。" },
  { q: "DSのバッテリーは自分で交換できますか？", a: "DS LiteとDSiの取扱説明書には、電池蓋のネジを外してバッテリーパックを交換する手順が載っています。小さなお子様が使う場合は、保護者が交換するよう案内されています。" },
  { q: "DSのタッチスクリーンがずれるときはどうすればよいですか？", a: "本体設定の「タッチスクリーン」で補正します。DSiとDSi LLは、L・R・STARTボタンを押しながら電源を入れると、調整画面から始められます。" },
  { q: "壊れたDSは売れますか？", a: "駿河屋は動作不良品を受け付けています。保証額は、DSとDS Liteが50円、DSiが150円、DSi LLが200円です（2026年12月23日確認）。" },
  { q: "DS Liteの充電ランプがつきません。", a: "専用のACアダプターかどうかと、本体とコンセントの奥まで差し込まれているかを確認します。取扱説明書は、一度抜いて最初からやり直すよう案内しています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "DSの修理の受付状況と症状別の対処", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "DSの修理" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            DSの修理はできる？受付状況と症状別の対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>任天堂の受付状況、自分でできる確認、壊れた本体の買取価格【2026年12月23日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            任天堂は、ニンテンドーDS、DS Lite、DSi、DSi LLの修理受付をすべて終了しています。充電やタッチスクリーンの不具合は、ACアダプターの確認や補正で直る場合があります。直らない場合は、民間の修理店、買い替え、動作不良品としての売却から選びます。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月23日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>メーカー修理は終了しています。先に取扱説明書の対処を試します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>任天堂の修理：</span>DS・DS Lite・DSi・DSi LLのすべてで受付が終了しています。</li>
            <li>・<span className="font-bold" style={strong}>自分でできること：</span>ACアダプターの確認、タッチスクリーンの補正、バッテリーパックの交換です。</li>
            <li>・<span className="font-bold" style={strong}>動作不良品の買取：</span>駿河屋の保証額は、DSとDS Liteが50円、DSiが150円、DSi LLが200円です。</li>
            <li>・<span className="font-bold" style={strong}>動作品の買取：</span>DS Liteの通常カラーは、駿河屋で6,700〜11,000円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="end">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />任天堂の修理受付は全機種で終了</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>型番</th><th>任天堂の修理</th><th>交換用バッテリーの型番</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ニンテンドーDS"}</td><td className="text-sm">{"NTR-001"}</td><td className="text-sm">{"受付終了"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドーDS Lite"}</td><td className="text-sm">{"USG-001"}</td><td className="text-sm">{"受付終了"}</td><td className="text-sm">{"USG-003"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドーDSi"}</td><td className="text-sm">{"TWL-001"}</td><td className="text-sm">{"受付終了"}</td><td className="text-sm">{"TWL-003"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドーDSi LL"}</td><td className="text-sm">{"UTL-001"}</td><td className="text-sm">{"受付終了"}</td><td className="text-sm">{"UTL-003"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/syuryou.html', '任天堂「修理の受付が終了した商品」')}、{ext('https://www.nintendo.co.jp/ds/support/pdf/dsLitemanual.pdf', '任天堂「ニンテンドーDS Lite 取扱説明書」')}、{ext('https://www.nintendo.co.jp/ds/support/pdf/dsmanual_A.pdf', '任天堂「ニンテンドーDSi 取扱説明書 基本編」')}、{ext('https://www.nintendo.co.jp/ds/support/pdf/dsiLLmanual.pdf', '任天堂「ニンテンドーDSi LL 取扱説明書」')}（2026年12月23日確認）。受付終了のページに、終了した日付は記載されていません。DSのバッテリーの型番は、確認した資料に記載がないため「－」としています。</p>
          <p className="text-sm mt-4" style={muted}>
            任天堂のオンラインの部品販売で、ニンテンドーDSの区分に掲載されていたのは、DS Lite専用のタッチペン（110円）とGBAコネクタカバー（440円）の2点です。バッテリーパックやACアダプターの掲載はありませんでした。取扱説明書には、バッテリーの購入は任天堂サービスセンターに問い合わせるよう書かれていますが、現在の販売状況は確認が必要です。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://onlineshop.nintendo.co.jp/item-list?categoryId=78239', '任天堂パーツ販売「ニンテンドーDS」')}（2026年12月23日確認）。</p>
        </section>
        <section className="mb-12" id="self">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理を考える前に確認する症状別の対処</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>DS Lite</th><th>DSi・DSi LL</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"充電できない・ランプがつかない"}</td><td className="text-sm">{"専用ACアダプター（USG-002）か、奥まで差し込まれているかを確認する"}</td><td className="text-sm">{"専用ACアダプター（WAP-002）、差し込み、5〜35℃の場所かを確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"充電ランプが点滅する"}</td><td className="text-sm">{"記載なし"}</td><td className="text-sm">{"バッテリーパックが正しく接続されているかを確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"タッチスクリーンがずれる"}</td><td className="text-sm">{"本体設定の「タッチスクリーン」で補正する"}</td><td className="text-sm">{"L＋R＋STARTボタンを押しながら電源を入れると、調整画面から始められる"}</td></tr>
                <tr><td className="font-bold text-sm">{"タッチスクリーンが反応しない"}</td><td className="text-sm">{"市販の保護シートが正しく貼られているかを確認する"}</td><td className="text-sm">{"保護シートを外して操作できれば、本体の故障ではない"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームカードを認識しない"}</td><td className="text-sm">{"電源を切ってカードを差し直す"}</td><td className="text-sm">{"差し直しのあと、別売のDSクリーナー（NTR-015）で端子を掃除する"}</td></tr>
                <tr><td className="font-bold text-sm">{"映像や音声が出ない"}</td><td className="text-sm">{"電源ランプ、充電、カードの差し込み、スリープモードを確認する"}</td><td className="text-sm">{"同じ"}</td></tr>
                <tr><td className="font-bold text-sm">{"使える時間が短い"}</td><td className="text-sm">{"10℃以下の場所で使っていないかを確認する"}</td><td className="text-sm">{"5℃以下の場所で使っていないかを確認する"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/ds/support/pdf/dsLitemanual.pdf', '任天堂「ニンテンドーDS Lite 取扱説明書」')}（73〜75ページ）、{ext('https://www.nintendo.co.jp/ds/support/pdf/dsmanual_support_book.pdf', '任天堂「ニンテンドーDSi サポートブック」')}（2〜4ページ）、{ext('https://www.nintendo.co.jp/ds/support/pdf/dsiLLmanual.pdf', '任天堂「ニンテンドーDSi LL 取扱説明書」')}（2026年12月23日確認）。症状ごとに、当サイトで並べて要約しました。初代ニンテンドーDSの取扱説明書は、任天堂のダウンロードページに見当たりませんでした。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>バッテリーの寿命：</span>DS LiteとDSiの取扱説明書は、約500回の充放電で、使える時間が初期の約70％になると説明しています。</li>
            <li>・<span className="font-bold" style={strong}>自分で交換できる部品：</span>バッテリーパックは、電池蓋のネジを外して交換する方法が取扱説明書に載っています。液晶やボタンの交換方法は載っていません。</li>
            <li>・<span className="font-bold" style={strong}>長く使っていない本体：</span>半年に1回は充電するよう案内されています。長期間充電していないと、充電できなくなる場合があります。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/ds/support/pdf/dsLitemanual.pdf', '任天堂「ニンテンドーDS Lite 取扱説明書」')}、{ext('https://www.nintendo.co.jp/ds/support/pdf/dsmanual_A.pdf', '任天堂「ニンテンドーDSi 取扱説明書 基本編」')}（2026年12月23日確認）。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />壊れたDSと動作するDSの買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>動作品（駿河屋・国内版の通常カラー）</th><th>動作不良品（駿河屋の保証額）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ニンテンドーDS"}</td><td className="text-sm">{"7,500〜10,000円"}</td><td className="text-sm">{"50円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドーDS Lite"}</td><td className="text-sm">{"6,700〜11,000円"}</td><td className="text-sm">{"50円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドーDSi"}</td><td className="text-sm">{"4,500〜6,000円"}</td><td className="text-sm">{"150円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドーDSi LL"}</td><td className="text-sm">{"10,000〜11,000円"}</td><td className="text-sm">{"200円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%8B%E3%83%B3%E3%83%86%E3%83%B3%E3%83%89%E3%83%BCDS%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「ニンテンドーDS本体」')}・{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%8B%E3%83%B3%E3%83%86%E3%83%B3%E3%83%89%E3%83%BCDSi%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '「ニンテンドーDSi本体」')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月23日確認）。限定版、同梱版、海外版、「メールにてお見積」の色は除いています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>動作するかどうかの差：</span>DS Liteは、動作品の最低額が6,700円（アイスブルー）で、動作不良品は50円です。電源や充電の問題が、ACアダプターやバッテリーで解決しないかを先に確かめることをおすすめします。</li>
            <li>・<span className="font-bold" style={strong}>色による差：</span>DS Liteはクリスタルホワイトが11,000円で最も高く、アイスブルーとの差は4,300円です。</li>
            <li>・<span className="font-bold" style={strong}>申し込むときの注意：</span>駿河屋は、動作不良品であることをフォームに記入し、商品にも「不良品」と書いたメモを貼るよう案内しています。一覧にある機種は、付属品がなくても受け付けています。</li>
            <li>・<span className="font-bold" style={strong}>買取検索の表示：</span>駿河屋の買取検索では、「[状態：ジャンク品]」のDSとDS Liteは「メールにてお見積」の表示です。実際の金額は、査定で決まります。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E5%93%81%20%E3%83%8B%E3%83%B3%E3%83%86%E3%83%B3%E3%83%89%E3%83%BCDS&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「ジャンク品 ニンテンドーDS」')}（2026年12月23日確認）。</p>
        </section>
        <section className="mb-12" id="choice">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理店・買い替え・売却の選び方</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>思い出のある本体を残したい場合：</span>民間の修理店に依頼する方法があります。任天堂の修理ではないため、料金、交換する部品、修理後の保証を、依頼の前に確認してください。当サイトでは、修理店の料金や品質は調査していません。</li>
            <li>・<span className="font-bold" style={strong}>ソフトを遊びたい場合：</span>3DSシリーズでも、DSのソフトを遊べます。ただし、3DSシリーズも任天堂の修理受付は終了しています。</li>
            <li>・<span className="font-bold" style={strong}>使わない場合：</span>動作不良品のまま売る方法と、自治体の回収に出す方法があります。バッテリーパックは取り外し、端子にテープを貼って、リサイクル協力店へ持ち込むよう案内されています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/syuryou.html', '任天堂「修理の受付が終了した商品」')}、{ext('https://www.nintendo.co.jp/ds/support/pdf/dsLitemanual.pdf', '任天堂「ニンテンドーDS Lite 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf', '任天堂「Newニンテンドー3DS 取扱説明書」')}（2026年12月23日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            3DSやSwitchなど、ほかの機種の受付状況は<Link href="/knowledge/repair/" style={linkStyle}>ゲーム機の修理と買取の比較</Link>、壊れた本体の売り方は<Link href="/knowledge/broken/" style={linkStyle}>壊れたゲーム機の買取</Link>で説明しています。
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
            <Link href="/knowledge/repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲーム機の修理と買取の比較</p>
              <p className="text-xs" style={muted}>機種別の修理受付と料金</p>
            </Link>
            <Link href="/knowledge/3ds-not-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSが充電できないとき</p>
              <p className="text-xs" style={muted}>ランプの見分け方と交換用バッテリー</p>
            </Link>
            <Link href="/hardware/3ds/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DS・DSの買取</p>
              <p className="text-xs" style={muted}>本体の買取価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
