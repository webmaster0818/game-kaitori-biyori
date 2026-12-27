import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS3のHDD交換のやり方｜取扱説明書の手順・対応規格と、容量別の買取価格【2026年12月】";
const DESCRIPTION = "PS3のHDD交換の手順を、PlayStation公式の取扱説明書で確認しました。対応は2.5インチ・シリアルATA、交換後はFAT32のUSBドライブから再インストールします。駿河屋の型番・容量別の買取価格も掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps3 hdd 交換", "ps3 ssd 交換", "ps3 hdd 交換 やり方", "ps3 再インストール", "ps3 hdd 規格"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps3-hdd-replacement/' },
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
  { q: "PS3のHDDはSSDに交換できますか？", a: "PS3の取扱説明書は、取り付けられるハードディスクを2.5インチ（内蔵型）・シリアルATAとしています。すべての機器の動作は保証されていません。" },
  { q: "HDDを交換したら何をすればいいですか？", a: "システムソフトウェアの再インストールが必要です。パソコンでFAT32のUSBドライブに「PS3」「UPDATE」フォルダーを作り、アップデートファイルを「PS3UPDAT.PUP」として保存してから、PS3につないで画面の指示に従います。" },
  { q: "データはどうやって移しますか？", a: "［設定］＞［本体設定］＞［バックアップユーティリティー］で、交換前にUSBマスストレージ機器へ一括でバックアップし、交換後にリストアします。" },
  { q: "PS3の修理は今も受け付けていますか？", a: "PS3はすべてのシリーズがPlayStation公式の「アフターサービス受付終了製品」に載っており、最も遅いCECH-4300シリーズも2022年4月30日に終了しています。HDDの交換は取扱説明書の手順に沿って自分で行う形になります。" },
  { q: "HDDの容量が大きいPS3は高く売れますか？", a: "2026年12月27日の駿河屋では、CECH-4200は500GB（18,000円）が250GB（13,000円）より高く、CECH-2500のチャコール・ブラックは160GBと320GBが同じ12,000円でした。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS3のHDD交換のやり方と容量別の買取価格", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS3のHDD交換" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS3のHDD交換のやり方<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>取扱説明書の手順・対応規格・容量別の買取価格【2026年12月27日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS3の取扱説明書には、ハードディスクを自分で交換する手順が載っています。対応するのは2.5インチ（内蔵型）・シリアルATAで、交換後はUSBドライブからシステムソフトウェアを再インストールします。2026年12月27日の駿河屋の買取価格も型番・容量別に掲載しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月27日（手順・仕様・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>交換は「バックアップ→交換→再インストール→リストア」の4段階です</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>対応する規格：</span>2.5インチ（内蔵型）・シリアルATAです。パラレルATAには対応していません。</li>
            <li>・<span className="font-bold" style={strong}>再インストール：</span>FAT32のUSBドライブに「PS3」→「UPDATE」→「PS3UPDAT.PUP」を保存して行います。最新は4.93です。</li>
            <li>・<span className="font-bold" style={strong}>注意：</span>交換前より古いバージョンのアップデートデータは再インストールできません。</li>
            <li>・<span className="font-bold" style={strong}>買取価格：</span>CECH-4200Cは18,000円、CECH-4200Bは13,000円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="spec">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />交換できるハードディスクの条件（取扱説明書）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>PS3の取扱説明書の記載</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"サイズ"}</td><td className="text-sm">{"2.5インチ（内蔵型）"}</td></tr>
                <tr><td className="font-bold text-sm">{"インターフェース規格"}</td><td className="text-sm">{"シリアルATA（パラレルATAには対応していない）"}</td></tr>
                <tr><td className="font-bold text-sm">{"動作"}</td><td className="text-sm">{"すべての機器の動作を保証するものではない"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECH-4200B-4.4_WEB.pdf', 'PS3（CECH-4200B）取扱説明書「ハードディスクを交換する」')}（2026年12月27日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            取扱説明書は、交換は「データをバックアップする」「ハードディスクを交換する」「システムソフトウェアを再インストールする」「バックアップしたデータをリストア（復元）する」の順で行うよう書いています。
          </p>
        </section>
        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />HDD交換の手順（取扱説明書）</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. データをバックアップする：</span>［設定］＞［本体設定］＞［バックアップユーティリティー］で、ハードディスクのデータをUSBマスストレージ機器に一括でバックアップできます。セーブデータ・動画・音楽・画像は、ファイルを選んでオプションメニューから個別にコピー／ムーブもできます。著作権保護されたデータなどはコピー／ムーブできない場合があります。</li>
            <li><span className="font-bold" style={strong}>2. 電源を切ってケーブルを抜く：</span>電源ボタンで電源を切り、電源ランプが赤色に点灯したら、電源コードのプラグをコンセントから抜いてからケーブル類を外します。</li>
            <li><span className="font-bold" style={strong}>3. ハードディスクを取り出す：</span>CECH-2000A などの薄型は、本体を逆さにしてネジカバーを開け、青色のネジを外してHDDベイカバーを左側にスライドし、取っ手を持ち上げて引き出します。CECH-4200B などは、HDDベイカバーをスライドして外し、取っ手を手前に出して引き出します。</li>
            <li><span className="font-bold" style={strong}>4. 交換用のハードディスクを取り付ける：</span>取り出したハードディスクのアタッチメントのネジを外し、交換用のハードディスクに付け替えて本体に戻します。</li>
            <li><span className="font-bold" style={strong}>5. システムソフトウェアを再インストールする：</span>パソコンでFAT32のUSBドライブに「PS3」→「UPDATE」フォルダーを作り、アップデートファイルを「PS3UPDAT.PUP」として保存します。PS3の電源を入れてUSB機器を接続し、画面の指示に従います。</li>
            <li><span className="font-bold" style={strong}>6. データをリストア（復元）する：</span>バックアップユーティリティーで一括でリストアするか、個別にコピー／ムーブしたファイルをオプションメニューから戻します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECH-2000A-2.76_WEB.pdf', 'PS3（CECH-2000A）取扱説明書「ハードディスクを交換する」')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECH-4200B-4.4_WEB.pdf', 'PS3（CECH-4200B）取扱説明書「ハードディスクを交換する」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps3/system-software/', 'PlayStation公式「PS3システムソフトウェアアップデート」（再インストールの方法）')}（2026年12月27日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>古いバージョンは入れられない：</span>取扱説明書は、交換前に使っていたシステムソフトウェアより古いバージョンのアップデートデータは再インストールできないと書いています。</li>
            <li>・<span className="font-bold" style={strong}>最新のバージョン：</span>PlayStation公式のアップデートページに掲載されている最新のバージョンは4.93です（2026年12月27日確認）。</li>
            <li>・<span className="font-bold" style={strong}>部品の紛失：</span>HDDベイカバー、ネジ、アタッチメントなどの部品を紛失したときは、インフォメーションセンターに問い合わせるよう書かれています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECH-4200B-4.4_WEB.pdf', 'PS3（CECH-4200B）取扱説明書「ハードディスクを交換する」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps3/system-software/', 'PlayStation公式「PS3システムソフトウェアアップデート」（再インストールの方法）')}（2026年12月27日確認）。</p>
        </section>
        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />メーカーの修理の受付はすべて終了</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>シリーズ</th><th>アフターサービスの受付</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CECH-A00・B00"}</td><td className="text-sm">{"2014年4月2日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-H00・Q00AC"}</td><td className="text-sm">{"2014年7月2日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-L00"}</td><td className="text-sm">{"2016年7月31日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-2000・2100"}</td><td className="text-sm">{"2016年3月31日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-2500"}</td><td className="text-sm">{"2017年3月31日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-3000"}</td><td className="text-sm">{"2019年5月31日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-4000"}</td><td className="text-sm">{"2018年11月30日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-4200"}</td><td className="text-sm">{"2019年9月30日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-4300"}</td><td className="text-sm">{"2022年4月30日に終了"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation公式「アフターサービス受付終了製品」')}（2026年12月27日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            PS3はすべてのシリーズでアフターサービスの受付が終わっています。一覧には、受付が終わった機種でもディスクが本体内部から取り出せない場合は有償で対応すると書かれています。
          </p>
        </section>
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />HDDの容量で買取価格は変わるか（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>色</th><th>HDD</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CECH-4300C"}</td><td className="text-sm">{"チャコール・ブラック"}</td><td className="text-sm">{"500GB"}</td><td className="text-sm">{"17,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-4200C"}</td><td className="text-sm">{"チャコール・ブラック"}</td><td className="text-sm">{"500GB"}</td><td className="text-sm">{"18,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-4200B"}</td><td className="text-sm">{"チャコール・ブラック"}</td><td className="text-sm">{"250GB"}</td><td className="text-sm">{"13,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-4200B LW"}</td><td className="text-sm">{"クラシック・ホワイト"}</td><td className="text-sm">{"250GB"}</td><td className="text-sm">{"12,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-2500A"}</td><td className="text-sm">{"チャコール・ブラック"}</td><td className="text-sm">{"160GB"}</td><td className="text-sm">{"12,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-2500B"}</td><td className="text-sm">{"チャコール・ブラック"}</td><td className="text-sm">{"320GB"}</td><td className="text-sm">{"12,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-2500A LW"}</td><td className="text-sm">{"クラシック・ホワイト"}</td><td className="text-sm">{"160GB"}</td><td className="text-sm">{"12,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-2500B LW"}</td><td className="text-sm">{"クラシック・ホワイト"}</td><td className="text-sm">{"320GB"}</td><td className="text-sm">{"15,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CECH-4300&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CECH-4200&rankBy=purchase_price(int):descending', '同')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CECH-2500&rankBy=purchase_price(int):descending', '同')}（2026年12月27日確認）。同梱版・海外版を除いた通常の本体です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>CECH-4200は容量で差がある：</span>500GBのCECH-4200C（18,000円）は、250GBのCECH-4200B（13,000円）より5,000円高い掲載価格でした。</li>
            <li>・<span className="font-bold" style={strong}>CECH-2500は色で結果が違う：</span>チャコール・ブラックは160GBと320GBが同じ12,000円でした。クラシック・ホワイトは320GBが15,000円、160GBが12,000円です。</li>
            <li>・<span className="font-bold" style={strong}>交換後の容量は型番の価格に反映されにくい：</span>駿河屋の買取検索は型番ごとの価格で、交換したHDDの容量で価格を分ける項目は見当たりませんでした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>差額の計算と比較は当サイトによるものです。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />HDDを交換したPS3を売るときの注意</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 売る前に初期化する：</span>PS3に残っているデータは、売る前に本体の初期化で消します。</li>
            <li><span className="font-bold" style={strong}>2. システムソフトウェアが入っているか確かめる：</span>交換したまま再インストールしていない本体は起動できないため、再インストールを終えてから売ります。</li>
            <li><span className="font-bold" style={strong}>3. ネジ・カバーをそろえる：</span>HDDベイカバーやネジが欠けていると、減額の対象になる場合があります。駿河屋の減額の条件は{ext('https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html', '駿河屋「減額基準リスト」')}で確認できます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>売る前の順番は当サイトで整理したもので、各社の査定結果を保証するものではありません。</p>
          <p className="text-sm mt-4" style={muted}>
            バックアップと本体どうしのデータの移し方は<Link href="/knowledge/ps3-data-transfer/" style={linkStyle}>PS3のデータ移行</Link>、アップデートでエラーが出るときは<Link href="/knowledge/ps3-update-failed/" style={linkStyle}>PS3のアップデートが失敗するとき</Link>で説明しています。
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
            <Link href="/hardware/ps3/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体の相場</p>
            </Link>
            <Link href="/knowledge/ps3-data-transfer/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3のデータ移行</p>
              <p className="text-xs" style={muted}>バックアップユーティリティーの使い方</p>
            </Link>
            <Link href="/knowledge/ps4-hdd-replacement/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4のHDD交換のやり方</p>
              <p className="text-xs" style={muted}>型番別の手順と容量別の買取価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
