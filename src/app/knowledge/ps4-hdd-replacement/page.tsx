import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS4のHDD交換のやり方｜型番別の手順・対応するHDD/SSDの規格と、容量別の買取価格【2026年12月】";
const DESCRIPTION = "PS4のHDD交換の手順をPlayStation公式と取扱説明書で確認しました。対応は2.5インチ・シリアルATA、交換後はシステムソフトウェアの再インストールが必要です。駿河屋のCUH-2200の容量別の買取価格も掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps4 hdd 交換", "ps4 ssd 交換", "ps4 hdd 交換 やり方", "ps4 hdd 規格", "ps4 再インストール"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps4-hdd-replacement/' },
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
  { q: "PS4のHDDはSSDに交換できますか？", a: "PS4の取扱説明書は、取り付けられるハードディスクを2.5インチ（内蔵型）・シリアルATAとしています。すべての機器の動作は保証されていません。" },
  { q: "HDD交換に必要な道具は？", a: "PlayStation公式は、プラスドライバー（H型1番）を挙げています。再インストール用に、1GB以上の空きがあるUSBドライブとパソコンも必要です。" },
  { q: "HDDを交換したらデータは消えますか？", a: "新しいHDDにはデータが入っていないため、交換前にセーブデータをUSBストレージ機器かクラウドにコピーしておき、再インストール後に戻します。" },
  { q: "PS4がUSBの再インストールファイルを認識しません", a: "フォルダー名「PS4」「UPDATE」とファイル名「PS4UPDATE.PUP」が大文字で正しいかを確かめるよう案内されています。" },
  { q: "容量の大きいPS4は高く売れますか？", a: "2026年12月27日の駿河屋では、CUH-2200のジェット・ブラックは500GB（15,000円）が1TB（14,000円）より高く、グレイシャー・ホワイトは1TB（15,000円）が500GB（14,000円）より高い掲載価格でした。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS4のHDD交換のやり方と容量別の買取価格", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS4のHDD交換" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS4のHDD交換のやり方<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>型番別の手順・対応規格・容量別の買取価格【2026年12月27日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS4のHDDは、2.5インチ・シリアルATAのHDDやSSDに自分で交換できます。交換後はUSBドライブからシステムソフトウェアを再インストールする必要があります。2026年12月27日の駿河屋の買取価格では、1TBモデルが500GBモデルより高いとは限りませんでした。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月27日（手順・仕様・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>交換は「バックアップ→交換→再インストール→データを戻す」の4段階です</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>対応する規格：</span>2.5インチ（内蔵型）・シリアルATAです。パラレルATAには対応していません。</li>
            <li>・<span className="font-bold" style={strong}>工具：</span>プラスドライバー（H型1番）です。取り出し方はCUH-7000・2000・1000系で異なります。</li>
            <li>・<span className="font-bold" style={strong}>交換後：</span>FAT32かexFATのUSBドライブに再インストールファイルを入れ、セーフモードから再インストールします。</li>
            <li>・<span className="font-bold" style={strong}>買取価格：</span>CUH-2200のジェット・ブラックは500GBが15,000円、1TBが14,000円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="spec">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />交換できるHDD・SSDの条件（取扱説明書）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>PS4の取扱説明書の記載</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"サイズ"}</td><td className="text-sm">{"2.5インチ（内蔵型）"}</td></tr>
                <tr><td className="font-bold text-sm">{"インターフェース規格"}</td><td className="text-sm">{"シリアルATA（パラレルATAには対応していない）"}</td></tr>
                <tr><td className="font-bold text-sm">{"動作"}</td><td className="text-sm">{"すべての機器の動作を保証するものではない"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps4-docs/cuh-1000-series/JA_CUH-1100A-A20-1.7_2_WEB.pdf', 'PS4（CUH-1100A）取扱説明書「ハードディスクを交換する」')}（2026年12月27日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            取扱説明書は、交換は「データをバックアップする」「ハードディスクを交換する」「システムソフトウェアを再インストールする」「バックアップしたデータをPS4にコピーする」の順で行うよう書いています。厚さや容量の上限は、この取扱説明書には書かれていません。
          </p>
        </section>
        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />HDD交換の手順（PlayStation公式）</h2>
          <p className="text-sm mt-4" style={muted}>
            必要な工具は、プラスドライバー（H型1番）です。HDDの取り出し方は、型番のシリーズによって異なります。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>シリーズ</th><th>HDDの場所と外し方</th><th>公式に書かれている注意</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CUH-7000（PS4 Pro）"}</td><td className="text-sm">{"本体を裏返してHDDベイカバーを右側から外す→ネジ1本を外してHDDアタッチメントを引き出す→アタッチメントのネジ4本"}</td><td className="text-sm">{"HDDベイカバーのステッカーははがしても安全で、保証に影響しない。アタッチメントの上下の向きに注意"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2000"}</td><td className="text-sm">{"HDDベイカバーを矢印の方向にスライドして外す→ネジを外してアタッチメントごと引き出す→アタッチメントのネジ4本"}</td><td className="text-sm">{"ネジ穴のゴムインサートは取り外さない。HDDはベイの奥まで差し込む"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-1000／1100／1200"}</td><td className="text-sm">{"ケーブルをすべて外し、上部パネルを約7mmスライドして外す→PlayStation Family Markが付いたネジを外してHDDを手前に引き出す→キャディーのネジ4本"}</td><td className="text-sm">{"パネルはカチッと音がするまでスライドして戻す"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-upgrade-hdd/', 'PlayStation公式「PlayStation®4のHDDを交換する方法」')}（2026年12月27日確認）。表は当サイトで型番ごとに要約したものです。</p>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. セーブデータを残す：</span>USBストレージ機器にコピーするか、PlayStation Plusに加入していればクラウドにコピーします。</li>
            <li><span className="font-bold" style={strong}>2. HDDを入れ替える：</span>上の表の手順で取り出し、交換品をアタッチメント（キャディー）に付けて戻します。ネジは締めすぎないよう案内されています。</li>
            <li><span className="font-bold" style={strong}>3. システムソフトウェアを再インストールする：</span>パソコンでFAT32かexFATのUSBドライブに「PS4」→「UPDATE」フォルダーを作り、再インストールファイルを「PS4UPDATE.PUP」として保存します。PS4をセーフモードで起動し（電源ボタンを長押しして2回目のビープ音で離す）、［PS4を初期化する（システムソフトウェアを再インストールする）］を選びます。USBドライブには1GBの空き容量が必要です。</li>
            <li><span className="font-bold" style={strong}>4. セーブデータを戻す：</span>［設定］＞［アプリケーションセーブデータ管理］＞［USBストレージ機器のセーブデータ］＞［本体ストレージにコピーする］を選びます。コピーしたときと同じアカウントでサインインする必要があります。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-upgrade-hdd/', 'PlayStation公式「PlayStation®4のHDDを交換する方法」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps4/system-software/', 'PlayStation公式「PS4システムソフトウェアアップデート」（再インストールの方法）')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-back-up-and-restore-with-external-storage/', 'PlayStation公式「外部ストレージ機器でPS4データをバックアップ / 復元する方法」')}（2026年12月27日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            HDDベイカバー、ネジ、アタッチメントなどの部品を紛失した場合は、プレイステーション カスタマーサポートに問い合わせるよう案内されています。
          </p>
        </section>
        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />メーカーの修理を受けられる型番</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>シリーズ</th><th>アフターサービスの受付</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CUH-1000／1100"}</td><td className="text-sm">{"2020年12月25日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-1200"}</td><td className="text-sm">{"2022年1月31日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2000"}</td><td className="text-sm">{"2022年12月22日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2100"}</td><td className="text-sm">{"2023年10月31日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-7000（PS4 Pro）"}</td><td className="text-sm">{"2023年1月31日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-7100（PS4 Pro）"}</td><td className="text-sm">{"2023年12月20日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-7200（PS4 Pro）"}</td><td className="text-sm">{"2025年11月30日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2200"}</td><td className="text-sm">{"一覧に記載なし"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation公式「アフターサービス受付終了製品」')}（2026年12月27日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            PS4はCUH-2200以外のシリーズがアフターサービス受付終了製品の一覧に載っており、HDDが故障してもメーカーの修理は受けられません。HDDの交換は、公式の手順に沿って自分で行う形になります。
          </p>
        </section>
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />HDDの容量で買取価格は変わるか（駿河屋・CUH-2200）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>色</th><th>HDD</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CUH-2200AB01"}</td><td className="text-sm">{"ジェット・ブラック"}</td><td className="text-sm">{"500GB"}</td><td className="text-sm">{"15,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2200BB01"}</td><td className="text-sm">{"ジェット・ブラック"}</td><td className="text-sm">{"1TB"}</td><td className="text-sm">{"14,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2200AB02"}</td><td className="text-sm">{"グレイシャー・ホワイト"}</td><td className="text-sm">{"500GB"}</td><td className="text-sm">{"14,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2200BB02"}</td><td className="text-sm">{"グレイシャー・ホワイト"}</td><td className="text-sm">{"1TB"}</td><td className="text-sm">{"15,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-2200&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索（「CUH-2200」）')}（2026年12月27日確認）。同梱版・限定版を除いた通常の本体4商品です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>1TBモデルが高いとは限らない：</span>ジェット・ブラックは500GBが15,000円、1TBが14,000円で、500GBのほうが1,000円高い掲載価格でした。グレイシャー・ホワイトは1TBが1,000円高く、容量と買取価格の関係は色によって逆でした。</li>
            <li>・<span className="font-bold" style={strong}>大きいHDDに替えても上乗せは期待しにくい：</span>駿河屋の買取検索は型番ごとの価格で、交換したHDDの容量で価格を分ける項目は見当たりませんでした。</li>
            <li>・<span className="font-bold" style={strong}>PS4用の内蔵SSD：</span>駿河屋には「2.5インチ内蔵型SSD 360GB（PS4ハード）」の買取価格もあり、1,600円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-2200&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索（「CUH-2200」）')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=SSD&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索（「SSD」）')}（2026年12月27日確認）。差額の計算と比較は当サイトによるものです。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />HDDを交換したPS4を売るときの注意</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 元のHDDに戻すか決める：</span>交換後のHDDを付けたまま売る場合も、元のHDDに戻す場合も、売る前にPS4を初期化してデータを消します。</li>
            <li><span className="font-bold" style={strong}>2. 初期化してから送る：</span>システムソフトウェアを再インストールすると、PS4上のすべてのデータが削除されます。</li>
            <li><span className="font-bold" style={strong}>3. ネジ・カバーをそろえる：</span>HDDベイカバーやネジが欠けていると、動作に必要な部品の欠品として減額される場合があります。駿河屋の減額の条件は{ext('https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html', '駿河屋「減額基準リスト」')}で確認できます。</li>
            <li><span className="font-bold" style={strong}>4. 外したHDDのデータ：</span>手元に残すHDDは、パソコンなどで中身を消去してから処分します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps4/system-software/', 'PlayStation公式「PS4システムソフトウェアアップデート」（再インストールの方法）')}（2026年12月27日確認）。売る前の順番と減額の見込みは当サイトで整理したもので、各社の査定結果を保証するものではありません。</p>
          <p className="text-sm mt-4" style={muted}>
            本体どうしのデータの移し方は<Link href="/knowledge/ps4-data-transfer/" style={linkStyle}>PS4のデータ移行</Link>、型番別の本体の買取価格は<Link href="/hardware/ps4/" style={linkStyle}>PS4の買取価格</Link>で説明しています。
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
            <Link href="/hardware/ps4/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体の相場</p>
            </Link>
            <Link href="/knowledge/ps4-data-transfer/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4のデータ移行</p>
              <p className="text-xs" style={muted}>本体間でデータを移す方法</p>
            </Link>
            <Link href="/knowledge/ps3-hdd-replacement/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3のHDD交換のやり方</p>
              <p className="text-xs" style={muted}>取扱説明書の手順と容量別の買取価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
