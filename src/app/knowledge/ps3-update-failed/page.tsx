import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS3のアップデートに失敗したときの対処｜USBでの更新とセーフモードの手順【2026年12月】";
const DESCRIPTION = "PS3のシステムアップデートに失敗したときの対処を、PlayStation公式の案内で整理しました。最新バージョン4.93、USBメモリーでの更新手順、セーフモードの起動方法、修理の受付終了と買取価格も2026年12月24日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps3 アップデート 失敗", "ps3 アップデート できない", "ps3 システムアップデート", "ps3 アップデート usb", "ps3 4.93"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps3-update-failed/' },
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
  { q: "PS3の最新のシステムソフトウェアのバージョンは？", a: "2026年12月24日の確認では4.93です。PlayStation公式は、動作の安定性を改善した更新と案内しています。" },
  { q: "PS3のアップデートをUSBメモリーで行うには？", a: "FAT32形式のUSBメモリーに「PS3」フォルダー、その中に「UPDATE」フォルダーを作り、ダウンロードしたファイルを「PS3UPDAT.PUP」の名前で保存します。PS3で「設定」＞「システムアップデート」＞「ストレージメディア経由でアップデート」を選びます。" },
  { q: "アップデート中に止まったように見えます。電源を切ってよいですか？", a: "切らないでください。PS3ユーザーズガイドは、アップデート中に電源を切ると故障の原因になると案内しています。アップデート中は電源ボタンとPSボタンが機能しなくなります。" },
  { q: "セーフモードでインターネット経由のアップデートはできますか？", a: "できません。PlayStation公式は、セーフモードのアップデートは記録メディアからだけ可能と案内しています。" },
  { q: "アップデートに失敗したPS3は修理できますか？", a: "PS3は全機種でアフターサービスの受付が終了しています。最後のCECH-4300シリーズも2022年4月30日に終了しました。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS3のアップデートに失敗したときの対処", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS3のアップデートの失敗" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS3のアップデートに失敗したときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>USBメモリーでの更新、セーフモードの手順、売る場合の価格【2026年12月24日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS3のアップデートに失敗したときは、200MB以上の空き容量を確かめてから、インターネット経由でやり直します。うまくいかない場合は、パソコンでUSBメモリーにアップデートデータを入れて更新し、PS3が起動しない場合はセーフモードから記録メディアで更新します。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月24日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>インターネット経由、USBメモリー、セーフモードの順に試します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最新バージョン：</span>2026年12月24日時点の最新は4.93です。</li>
            <li>・<span className="font-bold" style={strong}>USBメモリー：</span>FAT32形式で「PS3」＞「UPDATE」フォルダーに「PS3UPDAT.PUP」を保存します。</li>
            <li>・<span className="font-bold" style={strong}>起動しない場合：</span>セーフモードの「システムソフトウェアのアップデート」を使います。ネットワーク経由はできません。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>PS3は全機種で修理の受付が終了しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS3のアップデートに失敗したときに確かめる順番</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 空き容量を確かめる：</span>アップデートデータのダウンロードには、PS3のハードディスクか、USBメモリーなどの記録メディアに200MB以上の空き容量が必要です。</li>
            <li><span className="font-bold" style={strong}>2. もう一度インターネット経由で行う：</span>「設定」＞「システムアップデート」＞「インターネット経由でアップデート」を選び、画面の指示に従います。</li>
            <li><span className="font-bold" style={strong}>3. パソコンでUSBメモリーに入れる：</span>FAT32形式のUSBメモリーに「PS3」フォルダー、その中に「UPDATE」フォルダーを作り、公式ページからダウンロードしたファイルを「PS3UPDAT.PUP」の名前で保存します。PS3に差し、「ストレージメディア経由でアップデート」を選びます。</li>
            <li><span className="font-bold" style={strong}>4. セーフモードからアップデートする：</span>PS3が通常どおり起動しない場合は、セーフモードの「システムソフトウェアのアップデート」を使います。セーフモードではネットワーク経由のアップデートはできず、記録メディアからだけ行えます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps3/system-software/', 'PlayStation「PS3システムソフトウェアアップデート」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps3-safe-mode/', 'PlayStation「PlayStation®3をセーフモードで起動する方法」')}（2026年12月24日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            PlayStation公式は、PS3のシステムソフトウェアのアップデートが正常に完了しない場合を、セーフモードで起動する症状の1つに挙げています。
          </p>
        </section>
        <section className="mb-12" id="version">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />2026年12月時点の最新バージョン</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>公式の記載</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"最新バージョン"}</td><td className="text-sm">{"4.93（システムソフトウェアの動作の安定性を改善）"}</td></tr>
                <tr><td className="font-bold text-sm">{"必要な空き容量"}</td><td className="text-sm">{"200MB以上（ハードディスク、または取り外しできる記録メディア）"}</td></tr>
                <tr><td className="font-bold text-sm">{"USBメモリーの形式"}</td><td className="text-sm">{"FAT32"}</td></tr>
                <tr><td className="font-bold text-sm">{"保存する場所とファイル名"}</td><td className="text-sm">{"PS3 ＞ UPDATE フォルダーに「PS3UPDAT.PUP」"}</td></tr>
                <tr><td className="font-bold text-sm">{"Blu-ray Discの再生"}</td><td className="text-sm">{"更新されたBlu-rayプレーヤーの暗号キーが必要。最新のシステムソフトウェアにすることで更新される"}</td></tr>
                <tr><td className="font-bold text-sm">{"4.89での変更"}</td><td className="text-sm">{"サインイン時に機器設定パスワードの入力が必要になった。アカウントの作成と管理は本体からできなくなった"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps3/system-software/', 'PlayStation「PS3システムソフトウェアアップデート」')}（2026年12月24日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            ソフトによっては、システムソフトウェアをアップデートしないと遊べないものがあります。公式は、SIEがネットワークやディスクで提供している公式のアップデートデータ以外を使わないよう注意しています。
          </p>
        </section>
        <section className="mb-12" id="caution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />アップデート中にしてはいけないこと</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>電源を切らない：</span>PS3ユーザーズガイドは、アップデート中に電源を切ったり、ディスクや記録メディアを取り出したりしないよう案内しています。中断されると故障の原因になります。</li>
            <li>・<span className="font-bold" style={strong}>ボタンは効かなくなる：</span>アップデート中は、本体前面の電源ボタンとコントローラーのPSボタンが機能しなくなります。止まって見えても、操作して中断しないようにします。</li>
            <li>・<span className="font-bold" style={strong}>ディスクからのアップデート：</span>ゲームディスクや市販のBD映像ソフトにアップデートデータが入っていることがあり、再生するとアップデートの案内画面が出ます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://manuals.playstation.net/document/jp/ps3/current/settings/update.html', 'PS3ユーザーズガイド「システムアップデート」')}（2026年12月24日確認）。</p>
        </section>
        <section className="mb-12" id="safe">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />セーフモードの起動方法（型番別）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>起動のしかた</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CECH-4000・3000・2000シリーズ"}</td><td className="text-sm">{"電源ランプが赤色の状態で電源ボタンを押し続け、約10秒後の2回目の「ピッ」でシャットダウンしたら一度離す。もう一度押し続け、約7秒後の「ピピッ」で指を離す"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-H00・L00・Q00・A00・00シリーズ"}</td><td className="text-sm">{"主電源スイッチを切ってから入れ、電源ボタンに触れたまま押し続ける。以降は上と同じ手順"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps3-safe-mode/', 'PlayStation「PlayStation®3をセーフモードで起動する方法」')}（2026年12月24日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            画面に「コントローラをUSBケーブルで接続して、PSボタンを押してください」と表示されたら、USBケーブルでコントローラーをつなぎ、PSボタンを押します。セーフモードが起動しない場合は、PS3につないでいるすべてのケーブルを差し直し、アンプやセレクターを外してテレビに直接つなぎます。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>セーフモードの項目</th><th>消えるデータ</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"システムソフトウェアのアップデート"}</td><td className="text-sm">{"公式の案内に削除の記載なし（記録メディアからだけ可能）"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファイルシステムの修復"}</td><td className="text-sm">{"復旧に成功しない場合、データが消える可能性がある"}</td></tr>
                <tr><td className="font-bold text-sm">{"データベースの再構築"}</td><td className="text-sm">{"メッセージ、プレイリスト、ビデオの再生履歴など"}</td></tr>
                <tr><td className="font-bold text-sm">{"設定の初期化"}</td><td className="text-sm">{"設定とアカウント情報"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS3の初期化"}</td><td className="text-sm">{"すべて"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps3-safe-mode/', 'PlayStation「PlayStation®3をセーフモードで起動する方法」')}（2026年12月24日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            電源がつかない、ランプが点滅するといった症状は、<Link href="/knowledge/ps3-wont-start/" style={linkStyle}>PS3の電源がつかないときの対処</Link>でランプの状態別に説明しています。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />直らない場合の修理と、売る場合の価格</h2>
          <p className="text-sm mt-4" style={muted}>
            PS3は全機種でアフターサービスの受付が終了しています。最後まで受け付けていたCECH-4300シリーズも、2022年4月30日に終了しました。アップデートを記録メディアからやり直しても直らない場合、メーカーの修理は受けられません。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>動作品（買取検索）</th><th>動作不良品の一覧（シールとHDDあり）</th><th>差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PS3 CECH-4300C（500GB）"}</td><td className="text-sm">{"17,000円"}</td><td className="text-sm">{"2,800円"}</td><td className="text-sm">{"14,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS3 CECH-3000A（160GB）"}</td><td className="text-sm">{"8,800円"}</td><td className="text-sm">{"2,400円"}</td><td className="text-sm">{"6,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS3 CECH-2000A（120GB）"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"2,400円"}</td><td className="text-sm">{"5,600円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CECH-4300C&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}（2026年12月24日確認）。差は当サイトの計算です。動作不良品の一覧は、CECH-4000番台がSuperslim、CECH-3000・2000番台が薄型の区分の価格です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>売る前の初期化：</span>アップデートを済ませて正常に起動するようになったら、PS3の初期化で本体のデータを消してから送ります。手順は<Link href="/knowledge/ps3-reset/" style={linkStyle}>PS3の初期化</Link>にまとめています。</li>
            <li>・<span className="font-bold" style={strong}>シールとHDD：</span>駿河屋の動作不良品の一覧では、シールかHDDがない場合は2,000円に下がります。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの書き方：</span>駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月24日確認）。</p>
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
            <Link href="/knowledge/ps3-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の電源がつかないとき</p>
              <p className="text-xs" style={muted}>ランプ別の確認とセーフモード</p>
            </Link>
            <Link href="/knowledge/ps3-reset/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の初期化</p>
              <p className="text-xs" style={muted}>売る前のデータ消去</p>
            </Link>
            <Link href="/hardware/ps3/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
