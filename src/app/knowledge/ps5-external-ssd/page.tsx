import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS5の外付けSSDの使い方｜USB拡張ストレージとM.2 SSDの違いと、SSDの買取価格【2026年12月】";
const DESCRIPTION = "PS5で外付けSSDを使う条件（USB 5Gbps以降・250GB〜8TB）と手順をPlayStation公式で確認しました。USB接続ではPS5用ゲームを直接遊べません。駿河屋のPS5・PS4向けSSDの買取価格31件も掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps5 外付けssd", "ps5 外付けssd 使い方", "ps5 usb拡張ストレージ", "ps5 m.2 ssd 違い", "ps5 ssd 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps5-external-ssd/' },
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
  { q: "PS5で外付けSSDからゲームを遊べますか？", a: "PS4用ゲームはUSB拡張ストレージから直接遊べます。PS5用ゲームは直接遊べないため、本体ストレージかM.2 SSDにコピーしてから遊びます。" },
  { q: "PS5に使える外付けSSDの条件は？", a: "SuperSpeed USB 5Gbps以降で、容量が250GB以上8TB以下のものです。USBハブ経由では接続できず、同時に使えるのは1台だけです。すべての機器の動作が保証されているわけではありません。" },
  { q: "PS4で使っていた外付けSSDをPS5で使えますか？", a: "使えます。PS4や別のPS5でUSB拡張ストレージとして使っていたドライブは、PS5に接続するだけで再フォーマットは不要と案内されています。" },
  { q: "PS5用のSSDはいくらで売れますか？", a: "2026年12月27日の駿河屋の公式買取検索では、PS5向けのM.2・内蔵型SSDが3,400円〜31,000円、商品名で外付けと分かるSSDが3,400円〜25,000円でした。「メールにてお見積」の商品もあります。" },
  { q: "外付けSSDを売る前に消去する方法は？", a: "PS5の［設定］＞［ストレージ］＞［USB拡張ストレージ］＞［...］＞［exFAT形式でフォーマット］で、保存されているゲームデータをすべて消去できます。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS5の外付けSSDの使い方とSSDの買取価格", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS5の外付けSSD" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS5の外付けSSDの使い方<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>USB拡張ストレージとM.2 SSDの違い・SSDの買取価格【2026年12月27日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS5では、SuperSpeed USB 5Gbps以降・250GB〜8TBの外付けSSDを「USB拡張ストレージ」として使えます。ただし、USB拡張ストレージに入れたPS5用ゲームはそのままでは遊べず、本体ストレージかM.2 SSDに戻す必要があります。2026年12月27日の駿河屋の買取価格も掲載しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月27日（手順・仕様・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>外付けSSDはゲームの保管用、M.2 SSDはPS5用ゲームを遊べる増設用です</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>外付けSSD（USB）：</span>PS5用ゲームを保管できますが、遊ぶときは本体側にコピーします。PS4用ゲームは直接遊べます。</li>
            <li>・<span className="font-bold" style={strong}>条件：</span>SuperSpeed USB 5Gbps以降・250GB〜8TB・USBハブ経由は不可・同時に使えるのは1台です。</li>
            <li>・<span className="font-bold" style={strong}>M.2 SSD：</span>PS5用ゲームをそのまま遊べます。PCI-Express Gen4x4のM.2 NVMe SSDと放熱構造が必要です。</li>
            <li>・<span className="font-bold" style={strong}>買取価格：</span>駿河屋では、PS5向けのM.2・内蔵型が3,400円〜31,000円、外付けと分かるものが3,400円〜25,000円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="diff">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />外付けSSD（USB拡張ストレージ）とM.2 SSDの違い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>USB接続の外付けSSD（USB拡張ストレージ）</th><th>M.2 SSD（本体の拡張スロット）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PS5用ゲームのプレイ"}</td><td className="text-sm">{"できない（本体ストレージかM.2 SSDにコピーしてから遊ぶ）"}</td><td className="text-sm">{"できる"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4用ゲームのプレイ"}</td><td className="text-sm">{"できる（USB拡張ストレージから直接）"}</td><td className="text-sm">{"できる"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5用ゲームのダウンロード・アップデート"}</td><td className="text-sm">{"できない"}</td><td className="text-sm">{"できる"}</td></tr>
                <tr><td className="font-bold text-sm">{"容量"}</td><td className="text-sm">{"250GB以上、8TB以下"}</td><td className="text-sm">{"250GB〜8TB"}</td></tr>
                <tr><td className="font-bold text-sm">{"接続・規格"}</td><td className="text-sm">{"SuperSpeed USB 5Gbps以降。USBハブ経由は不可"}</td><td className="text-sm">{"PCI-Express Gen4x4対応のM.2 NVMe SSD（Key M）。M.2 SATA SSDは不可"}</td></tr>
                <tr><td className="font-bold text-sm">{"同時に使える数"}</td><td className="text-sm">{"1台（複数つないでも使えるのは1台だけ）"}</td><td className="text-sm">{"拡張スロット1つ"}</td></tr>
                <tr><td className="font-bold text-sm">{"取り付け"}</td><td className="text-sm">{"USB端子に差すだけ。初回はUSB拡張ストレージとしてフォーマット"}</td><td className="text-sm">{"カバーを外してネジで固定。ヒートシンクなどの放熱構造が必要"}</td></tr>
                <tr><td className="font-bold text-sm">{"別のPS5・PS4で使う"}</td><td className="text-sm">{"PS4や別のPS5で使っていたものは再フォーマット不要"}</td><td className="text-sm">{"2台のPS5の間で移すときはフォーマット不要（同じアカウントでサインイン）"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-extended-storage/', 'PlayStation公式「PS5でUSB拡張ストレージを使用する方法」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-install-m2-ssd/', 'PlayStation公式「PS5にM.2 SSDを取り付ける方法」')}（2026年12月27日確認）。表は当サイトで2ページの記載を並べたものです。</p>
          <p className="text-sm mt-4" style={muted}>
            PlayStation公式は、M.2 SSDのシーケンシャル読み込み速度は5,500MB/秒以上を推奨しています。速度がこれを満たしていても、内蔵の超高速SSDと同じ性能ですべてのゲームを遊べるとは限らないとも書かれています。
          </p>
        </section>
        <section className="mb-12" id="setup">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />外付けSSDをPS5で使う手順（公式の手順）</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. USB端子につなぐ：</span>PS5のUSB Type-C端子またはUSB Type-A端子（いずれもSuperSpeed USB 10Gbps）に接続します。</li>
            <li><span className="font-bold" style={strong}>2. USB拡張ストレージとしてフォーマットする：</span>［設定］＞［ストレージ］＞［USB拡張ストレージ］＞［USB拡張ストレージとしてフォーマット］を選びます。ドライブ内のデータは消去され、復元できません。</li>
            <li><span className="font-bold" style={strong}>3. ゲームを移す：</span>［ゲームライブラリー］で移したいゲームを選び、オプションボタンから［ゲームとアプリを移動］を選びます。</li>
            <li><span className="font-bold" style={strong}>4. PS5用ゲームを遊ぶときは戻す：</span>USB拡張ストレージにあるPS5用ゲームは、オプションボタンの［コピー］で本体ストレージに戻してから遊びます。</li>
            <li><span className="font-bold" style={strong}>5. PS4用ゲームはインストール先にできる：</span>［設定］＞［ストレージ］＞［インストール先］で、PS4用ゲームをUSB拡張ストレージに直接インストールするよう設定できます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-extended-storage/', 'PlayStation公式「PS5でUSB拡張ストレージを使用する方法」')}（2026年12月27日確認）。</p>
        </section>
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS5・PS4向けSSDの買取価格（駿河屋）</h2>
          <p className="text-sm mt-4" style={muted}>
            駿河屋の公式買取検索で「SSD」を検索すると60件が表示され、そのうちPS5・PS4の周辺機器として登録されたSSDは31件でした。商品名に「外付け」「ポータブル」「スティック型」とあるものをUSB接続、「M.2」「内蔵」とあるものをM.2・内蔵型として分けています。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品名（駿河屋の記載）</th><th>区分</th><th>容量</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PlayStation5 公式ライセンス取得済 スティック型ポータブルSSD 2TB[SSD-SAO2.0U3-B/N]"}</td><td className="text-sm">{"PS5"}</td><td className="text-sm">{"2TB"}</td><td className="text-sm">{"25,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4対応 外付けSSD 960GB"}</td><td className="text-sm">{"PS4"}</td><td className="text-sm">{"960GB"}</td><td className="text-sm">{"5,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PD400 外付けポータブルSSD 480GB"}</td><td className="text-sm">{"PS4"}</td><td className="text-sm">{"480GB"}</td><td className="text-sm">{"3,400円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>USB接続の外付けSSD（商品名に「外付け」「ポータブル」「スティック型」とあるもの）。出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=SSD&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索（「SSD」）')}（2026年12月27日確認）。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品名（駿河屋の記載）</th><th>容量</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"FireCuda 530 内蔵型SSD 4TB"}</td><td className="text-sm">{"4TB"}</td><td className="text-sm">{"31,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"内蔵M.2SSD 2TB IG5236"}</td><td className="text-sm">{"2TB"}</td><td className="text-sm">{"22,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nextorage PS5対応 M.2 2280 SSD 4TB[NEM-PA4TB]"}</td><td className="text-sm">{"4TB"}</td><td className="text-sm">{"15,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ロジテック ヒートシンク一体型 PS5拡張用 M.2 SSD 2TB[LMD-PS5M200]"}</td><td className="text-sm">{"2TB"}</td><td className="text-sm">{"14,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"M.2 拡張SSD ヒートシンク付 2TB (PS5対応)"}</td><td className="text-sm">{"2TB"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"GEO PS5専用 M.2 SSD S880 2TB[GRFD-SSD S880 2TB]"}</td><td className="text-sm">{"2TB"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"M.2 拡張SSD ヒートシンク付 1TB (PS5対応)"}</td><td className="text-sm">{"1TB"}</td><td className="text-sm">{"11,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"内蔵M.2SSD 1TB IG5236"}</td><td className="text-sm">{"1TB"}</td><td className="text-sm">{"9,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nextorage PS5対応 M.2 2280 SSD 1TB[NEM-PA1TB/E J]"}</td><td className="text-sm">{"1TB"}</td><td className="text-sm">{"9,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nextorage PS5対応 M.2 2280 SSD 2TB[NEM-PA2TB/N J]"}</td><td className="text-sm">{"2TB"}</td><td className="text-sm">{"8,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"GEO PS5専用 M.2 SSD 2TB[GRFD-SSD Future 2TB]"}</td><td className="text-sm">{"2TB"}</td><td className="text-sm">{"8,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"G-Storategy M.2 SSD 2TB ヒートシンク付き[NV47002TBY3G1]"}</td><td className="text-sm">{"2TB"}</td><td className="text-sm">{"6,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"TLET ヒートシンク搭載 内蔵型M.2SSD 1TB [TLD-M7A01T4]"}</td><td className="text-sm">{"1TB"}</td><td className="text-sm">{"5,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"GEO PS5専用 M.2 SSD S880 1TB[GRFD-SSD S880 1TB]"}</td><td className="text-sm">{"1TB"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"内蔵M.2SSD 1TB"}</td><td className="text-sm">{"1TB"}</td><td className="text-sm">{"3,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ヒートシンク付 M.2 拡張SSD 4TB (PS5対応)"}</td><td className="text-sm">{"4TB"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nextorage PS5対応 M.2 SSD 1TB[NEM-PAC1TB/N]"}</td><td className="text-sm">{"1TB"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>PS5向けのM.2・内蔵型SSD（商品名に「M.2」「内蔵」とあるもの）。出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=SSD&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索（「SSD」）')}（2026年12月27日確認）。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品名（駿河屋の記載）</th><th>区分</th><th>容量</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"WD_Black SN850P Game Drive SSD 8TB[WDBBYV0080BNC-WRSN]"}</td><td className="text-sm">{"PS5"}</td><td className="text-sm">{"8TB"}</td><td className="text-sm">{"68,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ハピネット PS5対応 SSD 2TB[NEM-PA2TB]"}</td><td className="text-sm">{"PS5"}</td><td className="text-sm">{"2TB"}</td><td className="text-sm">{"15,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"WD_Black D30 Game Drive SSD 2TB[WDBATL0020BBK-WESN]"}</td><td className="text-sm">{"PS5"}</td><td className="text-sm">{"2TB"}</td><td className="text-sm">{"12,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nextorage PS5対応 拡張SSD 1TB[NEM-PA1TB/H]"}</td><td className="text-sm">{"PS5"}</td><td className="text-sm">{"1TB"}</td><td className="text-sm">{"8,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5対応 拡張SSD 2TB"}</td><td className="text-sm">{"PS5"}</td><td className="text-sm">{"2TB"}</td><td className="text-sm">{"7,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"WD_BLACK P50 Game Drive SSD 1TB"}</td><td className="text-sm">{"PS4"}</td><td className="text-sm">{"1TB"}</td><td className="text-sm">{"7,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームドライブSSD WD_BLACK D30[WDBATL0010BBK-JESN]"}</td><td className="text-sm">{"PS5"}</td><td className="text-sm">{"記載なし"}</td><td className="text-sm">{"5,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5対応 拡張SSD 1TB"}</td><td className="text-sm">{"PS5"}</td><td className="text-sm">{"1TB"}</td><td className="text-sm">{"4,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SSD(ソリッドステードドライブ) 480GB(ブラック)(PS4対応)"}</td><td className="text-sm">{"PS4"}</td><td className="text-sm">{"480GB"}</td><td className="text-sm">{"2,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"I/Oデータ PS5対応SSD 960GB[SSPV-USC960GE]"}</td><td className="text-sm">{"PS5"}</td><td className="text-sm">{"960GB"}</td><td className="text-sm">{"1,700円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>商品名に接続方式の記載がないもの。当サイトでは接続方式を確認していません。出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=SSD&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索（「SSD」）')}（2026年12月27日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>M.2・内蔵型の価格帯：</span>価格が掲載されている12件は3,400円〜31,000円でした。同じ容量でも商品によって差があり、2TBの商品は6,500円〜22,000円です。</li>
            <li>・<span className="font-bold" style={strong}>外付け（USB）の価格帯：</span>商品名で外付けと分かる3件は3,400円〜25,000円でした。PlayStation 5の公式ライセンス商品と書かれたスティック型ポータブルSSD 2TBが最も高い掲載価格です。</li>
            <li>・<span className="font-bold" style={strong}>M.2 SSDをUSBで使うアダプター：</span>M.2 SSDをUSB接続にする変換アダプター（CY-P5MTUCA）も買取の対象で、1,600円・1,200円でした。</li>
            <li>・<span className="font-bold" style={strong}>PS4の内蔵用：</span>PS4の周辺機器として登録された2.5インチ内蔵型SSD 360GBは1,600円でした（PS4のHDD交換用の商品で、上の表には含めていません）。</li>
            <li>・<span className="font-bold" style={strong}>価格が出ない商品：</span>「メールにてお見積」の商品は、検索結果に金額が表示されません。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=SSD&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索（「SSD」）')}（2026年12月27日確認）。区分の判定と価格帯は当サイトの集計です。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS5本体やSSDを売る前に確かめること</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. USB拡張ストレージを外す：</span>電源ランプが完全に消えていることを確かめてから外します。電源が入っているときは［設定］＞［ストレージ］＞［USB拡張ストレージ］＞［PS5から安全に取り外す］を選びます。</li>
            <li><span className="font-bold" style={strong}>2. 外付けSSDだけを売るなら消去する：</span>USB拡張ストレージは［設定］＞［ストレージ］＞［USB拡張ストレージ］＞［...］＞［exFAT形式でフォーマット］で、保存されているゲームデータをすべて消去できます。</li>
            <li><span className="font-bold" style={strong}>3. M.2 SSDは本体から外すか決める：</span>M.2 SSDは本体のカバー内に取り付けるため、本体と一緒に売るか、外して手元に残すかを先に決めます。外す手順は型番（CFI-1000とCFI-2000／7000）で異なります。PlayStation公式は、修理に出す前にもM.2 SSDを外すよう案内しています。</li>
            <li><span className="font-bold" style={strong}>4. セーブデータを残す：</span>PS5用ゲームのセーブデータはUSB拡張ストレージへのコピーではなく、バックアップかクラウドストレージで残します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-extended-storage/', 'PlayStation公式「PS5でUSB拡張ストレージを使用する方法」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-install-m2-ssd/', 'PlayStation公式「PS5にM.2 SSDを取り付ける方法」')}（2026年12月27日確認）。売る前の順番は当サイトで整理しました。</p>
          <p className="text-sm mt-4" style={muted}>
            本体のバックアップの方法は<Link href="/knowledge/ps5-backup/" style={linkStyle}>PS5のバックアップのやり方</Link>、本体どうしの移行は<Link href="/knowledge/ps5-save-transfer/" style={linkStyle}>PS5のセーブデータ移行</Link>で説明しています。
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
            <Link href="/knowledge/ps5-backup/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5のバックアップのやり方</p>
              <p className="text-xs" style={muted}>USBドライブとクラウドの比較</p>
            </Link>
            <Link href="/knowledge/ps5-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5の付属品一覧</p>
              <p className="text-xs" style={muted}>モデル別の内容物と買取価格</p>
            </Link>
            <Link href="/hardware/ps5/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体の相場</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
