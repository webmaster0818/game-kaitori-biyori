import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "nasneの買取価格｜バッファロー製とSIE製の型番別相場と2027年の機能終了【2026年12月】";
const DESCRIPTION = "nasneの買取価格を駿河屋の公式買取検索で確認しました。バッファロー製NS-N100は20,000円、SIE製は3,000円〜6,500円です。SIE製で2027年7月末から使えなくなる機能と、型番の見分け方もまとめました。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["nasne", "nasne 買取", "nasne 買取価格", "ナスネ 売る", "nasne 2027"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/nasne/' },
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
  { q: "nasneはいくらで売れますか？", a: "駿河屋の買取価格は、バッファロー製のNS-N100が20,000円、SIE製が型番により3,000円〜6,500円です（2026年12月27日確認）。" },
  { q: "SIE製のnasneは2027年以降も使えますか？", a: "SIEは、アフターサービス受付終了後も本体は引き続き使えるとしたうえで、2027年7月末以降は一部の機能が使えなくなると発表しています。PS4版torneでは使えなくなる機能はないとされています。" },
  { q: "SIE製のnasneはバッファローで修理できますか？", a: "できません。バッファローは、SIEが製造・販売したnasneは修理を受け付けず、未修理で返却すると案内しています。" },
  { q: "バッファロー製とSIE製はどう見分けますか？", a: "本体の底面の型番で見分けます。バッファロー製はNS-N100、SIE製はCECH-ZNR1J、CECH-ZNR2J、CUHJ-15004です。" },
  { q: "録画した番組は残せますか？", a: "SIE製の録画は、バッファロー製nasneへの「お引越しダビング」か、PC TV Plus | Liteのダビング機能で移す方法が案内されています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "nasneの型番別の買取価格とSIE製の機能終了", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: "nasneの買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            nasneの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>バッファロー製とSIE製の違い・2027年の機能終了【2026年12月27日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            nasne（ナスネ）の買取価格は、2026年12月27日の駿河屋の公式買取検索で、バッファロー製のNS-N100が20,000円、SIE製が3,000円〜6,500円でした。SIE製は2027年7月末以降、PS5版torneやtorne mobileで一部の機能が使えなくなると発表されています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月27日（仕様・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>バッファロー製とSIE製で、買取価格と今後使える機能が大きく違います</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>バッファロー製（NS-N100・2TB）：</span>駿河屋の買取価格は20,000円です。</li>
            <li>・<span className="font-bold" style={strong}>SIE製（1TB・500GB）：</span>型番により3,000円〜6,500円です。</li>
            <li>・<span className="font-bold" style={strong}>SIE製の機能終了：</span>2027年7月末以降、PS5版torneとtorne mobileで一部の機能が使えなくなります。</li>
            <li>・<span className="font-bold" style={strong}>見分け方：</span>本体の底面の型番で、NS-N100かどうかを確かめます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />型番別の買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>製造・販売</th><th>型番</th><th>容量</th><th>駿河屋の買取価格</th><th>アフターサービス</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"バッファロー"}</td><td className="text-sm">{"NS-N100"}</td><td className="text-sm">{"2TB"}</td><td className="text-sm">{"20,000円"}</td><td className="text-sm">{"受付中（バッファローが修理）"}</td></tr>
                <tr><td className="font-bold text-sm">{"SIE"}</td><td className="text-sm">{"CUHJ-15004"}</td><td className="text-sm">{"1TB"}</td><td className="text-sm">{"6,500円"}</td><td className="text-sm">{"2024年7月25日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"SIE"}</td><td className="text-sm">{"CECH-ZNR2J01（PS3・PS4・PSV対応の表記）"}</td><td className="text-sm">{"1TB"}</td><td className="text-sm">{"5,200円〜6,000円"}</td><td className="text-sm">{"2021年11月30日に終了（CECH-ZNR2Jシリーズ）"}</td></tr>
                <tr><td className="font-bold text-sm">{"SIE"}</td><td className="text-sm">{"CECH-ZNR2J"}</td><td className="text-sm">{"1TB"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"同上"}</td></tr>
                <tr><td className="font-bold text-sm">{"SIE"}</td><td className="text-sm">{"CECH-ZNR1J"}</td><td className="text-sm">{"500GB"}</td><td className="text-sm">{"3,000円〜4,500円"}</td><td className="text-sm">{"2019年1月31日に終了"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=nasne&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation公式「アフターサービス受付終了製品」')}、{ext('https://www.buffalo.jp/product/detail/taiou/ns-n100.html', 'バッファロー「NS-N100 対応情報」')}（2026年12月27日確認）。同じ型番で金額が2つある行は、駿河屋にJANコードの異なる2商品が登録されているためです。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>バッファロー製は SIE製の約3倍：</span>バッファロー製（NS-N100）は20,000円で、SIE製で最も高い CUHJ-15004（6,500円）の約3.1倍でした。</li>
            <li>・<span className="font-bold" style={strong}>SIE製は容量と型番で差がある：</span>SIE製は3,000円〜6,500円の範囲です。最初の型の CECH-ZNR1J（500GB）が最も低い掲載価格でした。</li>
            <li>・<span className="font-bold" style={strong}>型番は本体の底面で確かめる：</span>バッファローは、nasneの型番は商品底部に記載されていると案内しています。SIE製とバッファロー製は外見が似ているため、申し込みの前に型番を確かめます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.buffalo.jp/support/other/shuri-nasne.html', 'バッファロー「nasneの修理について」')}（2026年12月27日確認）。倍率は当サイトの計算です。</p>
        </section>
        <section className="mb-12" id="end">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />SIE製nasneは2027年7月末から一部の機能が使えなくなる</h2>
          <p className="text-sm mt-4" style={muted}>
            SIEは、SIE製nasne（CECH-ZNR1J、CECH-ZNR2J、CUHJ-15004）のアフターサービスの受付を終了し、2027年7月末以降は一部の機能が使えなくなると発表しています。バッファロー製のnasneは引き続き使えると書かれています。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>アプリ</th><th>バッファロー製（自宅内／外出先）</th><th>SIE製（自宅内／外出先）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"torne（PS5版）"}</td><td className="text-sm">{"◯／－"}</td><td className="text-sm">{"×／－"}</td></tr>
                <tr><td className="font-bold text-sm">{"torne（PS4版）"}</td><td className="text-sm">{"◯／－"}</td><td className="text-sm">{"◯／－"}</td></tr>
                <tr><td className="font-bold text-sm">{"torne mobile（iOS版／Android版）"}</td><td className="text-sm">{"◯／◯"}</td><td className="text-sm">{"×／×"}</td></tr>
                <tr><td className="font-bold text-sm">{"PC TV Plus | Lite"}</td><td className="text-sm">{"◯／◯"}</td><td className="text-sm">{"◯／×"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.buffalo.jp/nasne/inheritance.html', 'バッファロー「SIE製nasneをお使いの方へ」')}、{ext('https://www.playstation.com/ja-jp/support/important-notice/', 'PlayStation公式「重要なお知らせ」（nasneの一部環境下での機能の終了・2026年12月9日更新）')}（2026年12月27日確認）。◯は使えなくなる機能がないもの、×はすべてまたは一部の機能が使えなくなるものです（バッファローの表記）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>2027年6月中に先に止まるもの：</span>PS3版のtorne（テレビ番組の視聴と録画ビデオの再生）、「レコ×トルネ」、PS Vita／PS Vita TV版のtorneの自宅内の視聴・再生が、2027年6月中に使えなくなると案内されています。</li>
            <li>・<span className="font-bold" style={strong}>本体の機能：</span>アプリに関係なく、SIE製nasneの「nasneシェア」機能が2027年7月末以降に使えなくなります。</li>
            <li>・<span className="font-bold" style={strong}>Video & TV SideView：</span>ソニーの「Video & TV SideView」は2027年3月30日でサービスを終了し、3月31日以降は使えなくなります。</li>
            <li>・<span className="font-bold" style={strong}>録画した番組：</span>SIEは、torneで見られなくなるSIE製nasneの録画は、バッファロー製nasneへ「お引越しダビング」で移すか、PC TV Plus | Liteで使うよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/important-notice/', 'PlayStation公式「重要なお知らせ」（nasneの一部環境下での機能の終了・2026年12月9日更新）')}（2026年12月27日確認）。</p>
        </section>
        <section className="mb-12" id="spec">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />バッファロー製とSIE製の違い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>バッファロー製（NS-N100）</th><th>SIE製（CECH-ZNR1J／ZNR2J／CUHJ-15004）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"内蔵ストレージ"}</td><td className="text-sm">{"2TB"}</td><td className="text-sm">{"1TB（CECH-ZNR1Jは500GB）"}</td></tr>
                <tr><td className="font-bold text-sm">{"外付けストレージの最大容量"}</td><td className="text-sm">{"8TB"}</td><td className="text-sm">{"2TB"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポータブルHDD"}</td><td className="text-sm">{"対応"}</td><td className="text-sm">{"非対応"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファン"}</td><td className="text-sm">{"静音ファン"}</td><td className="text-sm">{"ファンレス"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5・PS4のtorne"}</td><td className="text-sm">{"対応"}</td><td className="text-sm">{"対応（PS5版は2027年7月末以降に一部終了）"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS3・PS Vita・PS Vita TVのtorne"}</td><td className="text-sm">{"非対応"}</td><td className="text-sm">{"対応（2027年6月中に一部終了）"}</td></tr>
                <tr><td className="font-bold text-sm">{"ブラビアからの録画予約・再生"}</td><td className="text-sm">{"非対応"}</td><td className="text-sm">{"対応"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.buffalo.jp/nasne/inheritance.html', 'バッファロー「SIE製nasneをお使いの方へ」')}（2026年12月27日確認）。SIE製の容量のうち CECH-ZNR1J の500GBは、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation公式「アフターサービス受付終了製品」')}の記載によります。</p>
          <p className="text-sm mt-4" style={muted}>
            バッファロー製は、SIEが2019年まで販売していたnasneをバッファローが継承し、2021年に販売を再開した製品です。バッファローの対応情報では、NS-N100の発売時期は2021年3月です。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.buffalo.jp/nasne/', 'バッファロー「nasne」')}、{ext('https://www.buffalo.jp/product/detail/taiou/ns-n100.html', 'バッファロー「NS-N100 対応情報」')}（2026年12月27日確認）。</p>
        </section>
        <section className="mb-12" id="before">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に確かめること</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 型番を確かめる：</span>底面の型番で、バッファロー製（NS-N100）かSIE製かを確かめます。買取価格が大きく違います。</li>
            <li><span className="font-bold" style={strong}>2. 残したい録画を移す：</span>SIE製の録画は、バッファロー製nasneへの「お引越しダビング」か、PC TV Plus | Liteのダビング機能で移す方法が案内されています。</li>
            <li><span className="font-bold" style={strong}>3. 付属品をそろえる：</span>バッファロー製の製品構成は、本体、ACアダプター、LANケーブル（1m）、アンテナケーブル（1.5m）、miniB-CASカード、クイックスタートガイドです。駿河屋の減額基準では、動作に必要な付属品が欠けると大幅な減額の対象になります。</li>
            <li><span className="font-bold" style={strong}>4. 修理を考える場合：</span>バッファローが修理するのはNS-N100だけで、SIE製は受け付けず未修理で返却すると書かれています。修理では録画データなどが検査のために消去されます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.buffalo.jp/nasne/inheritance.html', 'バッファロー「SIE製nasneをお使いの方へ」')}、{ext('https://www.buffalo.jp/support/other/shuri-nasne.html', 'バッファロー「nasneの修理について」')}、{ext('https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html', '駿河屋「減額基準リスト」')}（2026年12月27日確認）。売る前の順番は当サイトで整理しました。</p>
          <p className="text-sm mt-4" style={muted}>
            miniB-CASカードを買取に同梱するかどうかは、申し込み先によって扱いが異なる可能性があります。当サイトでは駿河屋の扱いを確認できていないため、申し込みの前に問い合わせることをおすすめします。
          </p>
        </section>
        <section className="mb-12" id="acc">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />nasneの周辺機器の買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>周辺機器</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"クーリングスタンド for nasne（GS-CSTNSN）"}</td><td className="text-sm">{"1,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"縦置きスタンド2 ブラック（nasne用・CY-P4NTST2-BK）"}</td><td className="text-sm">{"500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SONY純正 nasne専用ACアダプタ（CECH-ZAC3J）"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"バッファロー nasne専用スタンド（NS-OPST-BK）"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=nasne&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（2026年12月27日確認）。</p>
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
            <Link href="/hardware/ps4/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体の相場</p>
            </Link>
            <Link href="/hardware/ps3/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体の相場</p>
            </Link>
            <Link href="/hardware/ps3-first-model/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3初期型の買取価格</p>
              <p className="text-xs" style={muted}>CECH-A00・B00の相場とPS2互換</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
