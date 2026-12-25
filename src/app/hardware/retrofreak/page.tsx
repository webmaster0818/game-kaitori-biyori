import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "レトロフリークの買取価格｜セット別8種類の相場と付属品・対応機種【2026年12月】";
const DESCRIPTION = "レトロフリークの買取価格を駿河屋の公式買取検索で確認しました。通常版14,000円、ギアコンバーターセット34,000円など8種類を希望小売価格と比べ、内容物、対応機種、売る前のデータ消去も整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["レトロフリーク", "レトロフリーク 買取", "レトロフリーク 買取価格", "レトロフリーク 売る", "レトロフリーク 対応機種"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/retrofreak/' },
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
  { q: "レトロフリークはいくらで売れますか？", a: "駿河屋の公式買取検索では、通常版が14,000円、コントローラーアダプターセットが13,000円、ギアコンバーターセットが34,000円でした（2026年12月26日確認）。状態や付属品によって変わります。" },
  { q: "レトロフリークで遊べる機種は何ですか？", a: "ファミリーコンピュータ、スーパーファミコン、ゲームボーイ、ゲームボーイカラー、ゲームボーイアドバンス、メガドライブ、PCエンジンなど、海外版を含めて11機種のカートリッジに対応しています。別売品を使うと最大15機種になります。" },
  { q: "インストールしたゲームは、別のレトロフリークで使えますか？", a: "使えません。インストールしたゲームは、インストールに使った本体と紐付けされると、メーカーのよくある質問に書かれています。" },
  { q: "レトロフリークはまだ買えますか？", a: "メーカーの製品一覧では、通常版とコントローラーアダプターセットに販売終了の表示はありません。ギアコンバーターセットやベーシックは販売終了と表示されています（同日確認）。店頭の在庫は販売店でご確認ください。" },
  { q: "壊れたレトロフリークは修理できますか？", a: "メーカーは有償修理の受付を再開しています。部材の在庫に限りがあり、製品の状態によっては受けられない場合もあるため、先に問い合わせることが必要です。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "レトロフリークの買取価格と対応機種", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: "レトロフリークの買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            レトロフリークの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>セット別の相場・内容物・対応機種【2026年12月26日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            レトロフリークの買取価格は、2026年12月26日の駿河屋の公式買取検索で、通常版（CY-RF-A）が14,000円、コントローラーアダプターセット（CY-RF-B）が13,000円でした。販売が終わったギアコンバーターセット（CY-RF-C）は34,000円で、セットの種類によって金額が大きく変わります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月26日（仕様・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>どのセットかを型番で確かめてから売り先に申し込みます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>買取価格：</span>表の8種類は8,700円〜34,000円です。</li>
            <li>・<span className="font-bold" style={strong}>レトロフリークとは：</span>ファミコンやメガドライブなど11機種のカートリッジを使える、サイバーガジェットの互換機です。</li>
            <li>・<span className="font-bold" style={strong}>新品の希望小売価格：</span>通常版は22,000円、コントローラーアダプターセットは25,300円（いずれも税込）です。</li>
            <li>・<span className="font-bold" style={strong}>売る前：</span>microSDカードを抜き、本体に残ったセーブデータを消します。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />セット別の買取価格と希望小売価格（8種類）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>セット</th><th>型番</th><th>希望小売価格（税込）</th><th>販売状況</th><th>駿河屋の買取価格</th><th>希望小売価格に対する割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"レトロフリーク（通常版）"}</td><td className="text-sm">{"CY-RF-A"}</td><td className="text-sm">{"22,000円"}</td><td className="text-sm">{"販売中"}</td><td className="text-sm">{"14,000円"}</td><td className="text-sm">{"64%"}</td></tr>
                <tr><td className="font-bold text-sm">{"コントローラーアダプターセット"}</td><td className="text-sm">{"CY-RF-B"}</td><td className="text-sm">{"25,300円"}</td><td className="text-sm">{"販売中"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"51%"}</td></tr>
                <tr><td className="font-bold text-sm">{"レッド×ホワイト（同上のセット）"}</td><td className="text-sm">{"CY-RF-RW"}</td><td className="text-sm">{"25,300円"}</td><td className="text-sm">{"数量限定"}</td><td className="text-sm">{"14,000円"}</td><td className="text-sm">{"55%"}</td></tr>
                <tr><td className="font-bold text-sm">{"ギアコンバーターセット"}</td><td className="text-sm">{"CY-RF-C"}</td><td className="text-sm">{"28,600円"}</td><td className="text-sm">{"販売終了"}</td><td className="text-sm">{"34,000円"}</td><td className="text-sm">{"119%"}</td></tr>
                <tr><td className="font-bold text-sm">{"メガブラック（ギアコンバーターセット）"}</td><td className="text-sm">{"CY-RF-MD"}</td><td className="text-sm">{"22,000円"}</td><td className="text-sm">{"販売終了"}</td><td className="text-sm">{"20,000円"}</td><td className="text-sm">{"91%"}</td></tr>
                <tr><td className="font-bold text-sm">{"SFC用コントローラーアダプターセット"}</td><td className="text-sm">{"CY-RF-SFC"}</td><td className="text-sm">{"22,000円"}</td><td className="text-sm">{"販売終了"}</td><td className="text-sm">{"17,000円"}</td><td className="text-sm">{"77%"}</td></tr>
                <tr><td className="font-bold text-sm">{"ベーシック（SFC用）スタンダードセット"}</td><td className="text-sm">{"CY-RF-D"}</td><td className="text-sm">{"14,278円"}</td><td className="text-sm">{"販売終了"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"77%"}</td></tr>
                <tr><td className="font-bold text-sm">{"ベーシック（SFC用）エコノミーセット"}</td><td className="text-sm">{"CY-RF-E"}</td><td className="text-sm">{"10,978円"}</td><td className="text-sm">{"販売終了"}</td><td className="text-sm">{"8,700円"}</td><td className="text-sm">{"79%"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%AC%E3%83%88%E3%83%AD%E3%83%95%E3%83%AA%E3%83%BC%E3%82%AF&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}、{ext('https://www.cybergadget.co.jp/productslist/retrofreak/8069.html', 'サイバーガジェット「レトロフリーク 本体付きセット」')}、{ext('https://www.cybergadget.co.jp/products/4544859100000.html', 'サイバーガジェット「レトロフリーク」製品ページ')}（2026年12月26日確認）。割合は当サイトの計算です。販売状況は、メーカーの製品一覧の表示によります。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>販売が終わったギアコンバーターセットが最も高い：</span>ギアコンバーターセット（CY-RF-C）の買取価格は34,000円で、発売時の希望小売価格28,600円を上回っていました。</li>
            <li>・<span className="font-bold" style={strong}>販売中のセットは希望小売価格の5〜6割台：</span>通常版は14,000円、コントローラーアダプターセットは13,000円でした。付属品が多いコントローラーアダプターセットの方が、1,000円低い掲載価格です。</li>
            <li>・<span className="font-bold" style={strong}>型番で確かめる：</span>名称が似ているため、外箱や取扱説明書の型番（CY-RF-A、CY-RF-Bなど）を見て申し込みます。限定カラーや限定BOXは、別の商品として登録されています。</li>
          </ul>
        </section>
        <section className="mb-12" id="contents">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />セットの内容物（売る前にそろえるもの）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>内容物</th><th>通常版（A）</th><th>アダプターセット（B）</th><th>ギアコンバーターセット（C）</th><th>ベーシック（D／E）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"レトロフリーク本体"}</td><td className="text-sm">{"1"}</td><td className="text-sm">{"1"}</td><td className="text-sm">{"1"}</td><td className="text-sm">{"1"}</td></tr>
                <tr><td className="font-bold text-sm">{"カートリッジアダプター"}</td><td className="text-sm">{"11機種対応"}</td><td className="text-sm">{"11機種対応"}</td><td className="text-sm">{"11機種対応"}</td><td className="text-sm">{"SFC用"}</td></tr>
                <tr><td className="font-bold text-sm">{"標準コントローラー"}</td><td className="text-sm">{"1"}</td><td className="text-sm">{"1"}</td><td className="text-sm">{"1"}</td><td className="text-sm">{"Dのみ1"}</td></tr>
                <tr><td className="font-bold text-sm">{"HDMIケーブル"}</td><td className="text-sm">{"1"}</td><td className="text-sm">{"1"}</td><td className="text-sm">{"1"}</td><td className="text-sm">{"Dのみ1"}</td></tr>
                <tr><td className="font-bold text-sm">{"給電用の付属品"}</td><td className="text-sm">{"ACアダプター"}</td><td className="text-sm">{"ACアダプター"}</td><td className="text-sm">{"ACアダプター"}</td><td className="text-sm">{"USB給電ケーブル"}</td></tr>
                <tr><td className="font-bold text-sm">{"コントローラーアダプター"}</td><td className="text-sm">{"なし"}</td><td className="text-sm">{"1（USBケーブル付き）"}</td><td className="text-sm">{"1（USBケーブル付き）"}</td><td className="text-sm">{"なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"ギアコンバーター"}</td><td className="text-sm">{"なし"}</td><td className="text-sm">{"なし"}</td><td className="text-sm">{"1"}</td><td className="text-sm">{"なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"製品保証規定"}</td><td className="text-sm">{"1"}</td><td className="text-sm">{"1"}</td><td className="text-sm">{"1"}</td><td className="text-sm">{"1"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.cybergadget.co.jp/assets/files/download/retrofreak_manual_jn.pdf', 'レトロフリーク 取扱説明書（v2.7 日本語版）')}「パッケージ内容」（2026年12月26日確認）。ベーシックには、カートリッジアダプター用のUSBケーブルも付きます。</p>
          <p className="text-sm mt-4" style={muted}>
            取扱説明書には、パッケージや同梱物はユーザーサポートの際に必要になるため、保管しておくよう書かれています。ゲームカートリッジとmicroSDカードは、どのセットにも含まれていません。
          </p>
        </section>
        <section className="mb-12" id="parts">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />アダプターや周辺機器だけを売る場合の価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>周辺機器</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"11機種対応カートリッジアダプター（CY-RF-2）"}</td><td className="text-sm">{"11,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"カートリッジアダプター SFC用（CY-RF-9）"}</td><td className="text-sm">{"8,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ギアコンバーターS（CY-RF-5MD）"}</td><td className="text-sm">{"6,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ギアコンバーター（CY-RF-5）"}</td><td className="text-sm">{"5,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アーケードスティック（CY-RF-8）"}</td><td className="text-sm">{"4,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"NESカートリッジコンバーター（CY-RF-6）"}</td><td className="text-sm">{"4,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"コントローラーアダプター（CY-RF-4R）"}</td><td className="text-sm">{"3,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ACアダプター（CY-RF-7）"}</td><td className="text-sm">{"2,200円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%AC%E3%83%88%E3%83%AD%E3%83%95%E3%83%AA%E3%83%BC%E3%82%AF&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（2026年12月26日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            本体のないカートリッジアダプター（11機種対応）にも11,000円の価格が付いていました。本体が壊れて使えない場合も、アダプターやコンバーターは単品の商品名で調べることができます。
          </p>
        </section>
        <section className="mb-12" id="spec">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />レトロフリークで遊べる機種と、対応していないもの</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>メーカーの説明</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"対応するカートリッジ（11機種）"}</td><td className="text-sm">{"ファミリーコンピュータ、スーパーファミコン、SNES、ゲームボーイ、ゲームボーイカラー、ゲームボーイアドバンス、メガドライブ、GENESIS、PCエンジン、TurboGrafx-16、PCエンジン スーパーグラフィックス"}</td></tr>
                <tr><td className="font-bold text-sm">{"別売品で追加できる機種"}</td><td className="text-sm">{"ギアコンバーターでゲームギア・セガ・マークIII・SG-1000、NESカートリッジコンバーターでNES（合計で最大15機種）"}</td></tr>
                <tr><td className="font-bold text-sm">{"使えない機器"}</td><td className="text-sm">{"ディスクシステム、CD-ROM2、各機種の純正マルチタップ"}</td></tr>
                <tr><td className="font-bold text-sm">{"映像出力"}</td><td className="text-sm">{"HDMIのみ"}</td></tr>
                <tr><td className="font-bold text-sm">{"使えるmicroSD"}</td><td className="text-sm">{"microSD 256MB〜2GB、microSDHC 4GB〜32GB（microSDXCは非対応）"}</td></tr>
                <tr><td className="font-bold text-sm">{"新しいゲーム"}</td><td className="text-sm">{"原則として、レトロフリークの発売日（2015年10月31日）以降に発売されたゲームは動作しない"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.cybergadget.co.jp/retrofreak/', 'サイバーガジェット「レトロフリーク」紹介ページ')}、{ext('https://www.cybergadget.co.jp/support/retrofreak/trouble/', 'サイバーガジェット「レトロフリーク 困ったときは」')}、{ext('https://www.cybergadget.co.jp/support/retrofreak/supportlist/8077/', 'サイバーガジェット「動作に問題のあるゲームリスト」')}（2026年12月26日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            メーカーは、対応と表示した機種でも、動作や映像・音楽の再現度を100％保証するものではないと説明しています。レトロフリークは、任天堂やセガなどの純正の本体ではなく、サイバーガジェットが販売する互換機です。
          </p>
        </section>
        <section className="mb-12" id="before">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に確かめること</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 電源と映像を確かめる：</span>電源ボタンは1秒以上長押ししてから離します。すぐに離すと電源が入りません。ランプがつくのに映らない場合は、HDMIケーブルの差し込みと断線を確かめます。</li>
            <li><span className="font-bold" style={strong}>2. カートリッジの読み込みを確かめる：</span>タイトルが「Unknown」と表示される場合は、カートリッジを接続し直します。本体とカートリッジアダプターの端子の汚れも、動作不良の原因になります。</li>
            <li><span className="font-bold" style={strong}>3. microSDカードを抜く：</span>インストールしたゲームは、その本体でしか起動できません。カードを抜いて手元に残しても、別のレトロフリークでは遊べません。</li>
            <li><span className="font-bold" style={strong}>4. 本体のセーブデータを消す：</span>［ストレージ管理］の［本体］から［セーブデータ］を開き、機種とゲームを選んで削除します。残したいデータは、先にmicroSDへコピーします。この機能はバージョン2.0以降で使えます。</li>
            <li><span className="font-bold" style={strong}>5. 付属品と型番をそろえる：</span>上の内容物の表と見比べ、コントローラーアダプターやギアコンバーターの入れ忘れがないかを確かめます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.cybergadget.co.jp/support/retrofreak/trouble/', 'サイバーガジェット「レトロフリーク 困ったときは」')}、{ext('https://www.cybergadget.co.jp/assets/files/download/retrofreak_manual_jn.pdf', 'レトロフリーク 取扱説明書（v2.7 日本語版）')}（2026年12月26日確認）。売る前の順番は当サイトで整理しました。</p>
          <p className="text-sm mt-4" style={muted}>
            電源が入らない場合の修理は、メーカーが2024年4月22日に、レトロフリーク本体の有償修理の受付再開を案内しています。部材の在庫によっては、受付を再び中止する場合があるとも書かれています。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.cybergadget.co.jp/support/ripair/', 'サイバーガジェット「修理のご案内」')}、{ext('https://www.cybergadget.co.jp/support/retrofreak/', 'レトロフリーク総合サポート')}（2026年12月26日確認）。修理の料金は、確認したページに記載がありませんでした。</p>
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
            <Link href="/hardware/retro/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>レトロゲーム機の買取価格</p>
              <p className="text-xs" style={muted}>ファミコンなど当時の本体の相場</p>
            </Link>
            <Link href="/hardware/gameboy-player/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲームボーイプレーヤーの買取価格</p>
              <p className="text-xs" style={muted}>色別の価格とディスクの有無</p>
            </Link>
            <Link href="/hardware/megadrive/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>メガドライブの買取価格</p>
              <p className="text-xs" style={muted}>本体・ソフトの相場</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
