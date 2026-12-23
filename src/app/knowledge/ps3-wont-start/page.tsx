import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS3の電源がつかないときの対処｜ランプの色の意味とセーフモードの起動方法【2026年12月】";
const DESCRIPTION = "PS3の電源が入らない・起動しないときの対処を、PlayStation公式サポートと取扱説明書で整理しました。電源ランプの色の意味、型番別のセーフモードの起動方法とデータへの影響、修理の受付終了日、壊れた本体の買取価格も確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps3 電源つかない", "ps3 電源 入らない", "ps3 起動しない", "ps3 赤ランプ 点滅", "ps3 セーフモード"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps3-wont-start/' },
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
  { q: "PS3の電源ランプが赤く点滅しています。", a: "本体内部の温度が上がり、操作できない状態です。PlayStation公式サポートは、電源を切ってしばらく時間をおき、風通しのよい場所に移してから使うよう案内しています。" },
  { q: "PS3の電源ランプが消えたままです。", a: "電源がオフの状態です。主電源スイッチのある型番はスイッチがオンかを、すべての型番で電源コードの差し込みを確かめます。" },
  { q: "セーフモードでデータは消えますか？", a: "メニューによります。再起動とシステムソフトウェアのアップデートは消えませんが、設定の初期化、データベースの再構築、PS3の初期化は一部またはすべてのデータが消えます。ファイルシステムの修復も、復旧できなかったデータは消える場合があります。" },
  { q: "電源がつかないPS3は修理できますか？", a: "SIEのアフターサービスは、最後のCECH-4300シリーズも2022年4月30日に終了しています（2026年12月23日確認）。" },
  { q: "電源がつかないPS3は売れますか？", a: "駿河屋の動作不良品の保証額は、Superslimでシールとハードディスクがそろっている場合2,800円、薄型は2,400円です（2026年12月23日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS3の電源がつかないときの対処とセーフモード", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS3の電源がつかないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS3の電源がつかないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>ランプの色の意味、セーフモードの起動方法、修理と売却【2026年12月23日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS3の電源がつかないときは、まず電源ランプの色を確かめます。ランプが消えている場合は主電源スイッチと電源コードを、赤色に点滅している場合は本体の温度上昇を疑い、電源を切ってしばらく時間をおきます。それでも起動しない場合は、セーフモードで起動できるかを試します。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月23日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>ランプの色で状態を見分け、主電源・温度・セーフモードの順に確かめます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>ランプが消えている：</span>主電源スイッチと電源コードを確かめます。</li>
            <li>・<span className="font-bold" style={strong}>赤く点滅している：</span>本体の温度が上がっています。電源を切ってしばらく置きます。</li>
            <li>・<span className="font-bold" style={strong}>起動しない：</span>セーフモードのメニューを上から順に実行します。設定の初期化やPS3の初期化はデータが消えます。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>SIEのアフターサービスは全シリーズで終了しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="lamp">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />電源ランプの色で状態を見分ける</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>電源ランプ</th><th>PS3の状態</th><th>行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"消灯"}</td><td className="text-sm">{"電源がオフ"}</td><td className="text-sm">{"主電源スイッチと電源コードを確かめる"}</td></tr>
                <tr><td className="font-bold text-sm">{"赤色に点灯"}</td><td className="text-sm">{"スタンバイ状態（電源オフ）"}</td><td className="text-sm">{"電源ボタンを押して電源を入れる"}</td></tr>
                <tr><td className="font-bold text-sm">{"緑色に点灯"}</td><td className="text-sm">{"起動中（電源オン）"}</td><td className="text-sm">{"画面が出ない場合はテレビの入力とケーブルを確かめる"}</td></tr>
                <tr><td className="font-bold text-sm">{"緑色に点滅"}</td><td className="text-sm">{"スタンバイへの準備中"}</td><td className="text-sm">{"電源コードを抜かずに待つ"}</td></tr>
                <tr><td className="font-bold text-sm">{"赤色に点滅"}</td><td className="text-sm">{"本体温度の上昇（操作できない）"}</td><td className="text-sm">{"電源を切り、しばらく時間をおく"}</td></tr>
                <tr><td className="font-bold text-sm">{"赤色と緑色に交互に点滅"}</td><td className="text-sm">{"本体温度の上昇"}</td><td className="text-sm">{"電源を切り、しばらく時間をおく"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps3-power-indicator-lights/', 'PlayStation「PS3の各種ランプが示すステータスについて」')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECHH00-2.00_1_WEB.pdf', 'PS3（CECH-H00）取扱説明書「使用上のご注意／故障かな？と思ったら」')}（2026年12月23日確認）。「行うこと」は公式の案内をもとに当サイトで整理しています。</p>
          <p className="text-sm mt-4" style={muted}>
            取扱説明書は、電源ランプが緑色に点灯または点滅しているあいだは、電源コードを抜いたり本体を動かしたりしないよう注意しています。データの破損や故障の原因になるためです。
          </p>
        </section>
        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />電源が入らない・起動しないときの手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 主電源スイッチを確かめる：</span>本体背面に主電源スイッチがある型番（CECH-H00・L00・Q00・A00・00シリーズ）は、スイッチがオンになっているかを確かめます。</li>
            <li><span className="font-bold" style={strong}>2. 電源コードを差し直す：</span>電源コードが本体とコンセントにしっかり差し込まれているかを確かめます。</li>
            <li><span className="font-bold" style={strong}>3. 時間をあけて起動する：</span>ランプが点滅して起動しない場合は、本体内部の温度が上がっている可能性があります。電源ケーブルを抜いてしばらく時間をあけ、風通しのよい場所に移してから起動します。</li>
            <li><span className="font-bold" style={strong}>4. セーフモードで起動する：</span>通常の起動ができない場合は、セーフモードで起動できるかを試します。</li>
            <li><span className="font-bold" style={strong}>5. セーフモードのメニューを上から実行する：</span>セーフモードで起動できた場合は、表示されたメニューを上から順番に実行します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECHH00-2.00_1_WEB.pdf', 'PS3（CECH-H00）取扱説明書「使用上のご注意／故障かな？と思ったら」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps3-power-indicator-lights/', 'PlayStation「PS3の各種ランプが示すステータスについて」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps3-safe-mode/', 'PlayStation「PS3をセーフモードで起動する方法」')}（2026年12月23日確認）。主電源スイッチのある型番は、公式のセーフモードの手順の記載によります。</p>
          <p className="text-sm mt-4" style={muted}>
            画面が固まって操作できない場合、CECH-H00の取扱説明書では、電源ボタンに10秒以上ふれたままにすると強制終了できると案内しています。電源は入るものの画面が出ない場合は<Link href="/knowledge/ps3-no-picture/" style={linkStyle}>PS3がテレビに映らないとき</Link>をご確認ください。
          </p>
        </section>
        <section className="mb-12" id="safe">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />セーフモードの起動方法とデータへの影響</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>シリーズ</th><th>起動のしかた</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CECH-4000・3000・2000シリーズ"}</td><td className="text-sm">{"電源ランプが赤色の状態で電源ボタンを押し続け、約10秒後の「ピッ」で一度離す。もう一度押し続け、約7秒後の「ピピッ」で離す"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-H00・L00・Q00・A00・00シリーズ"}</td><td className="text-sm">{"主電源スイッチを一度切ってから入れ直し、電源ボタンに触れたまま同じ手順を行う"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps3-safe-mode/', 'PlayStation「PS3をセーフモードで起動する方法」')}（2026年12月23日確認）。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>セーフモードのメニュー</th><th>内容</th><th>データへの影響</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"再起動"}</td><td className="text-sm">{"セーフモードを終了し、通常モードで起動する"}</td><td className="text-sm">{"なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"設定の初期化"}</td><td className="text-sm">{"設定を初期化し、アカウント情報も削除する"}</td><td className="text-sm">{"設定とアカウント情報が消える"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファイルシステムの修復"}</td><td className="text-sm">{"HDDの破損データを探して復旧する"}</td><td className="text-sm">{"復旧できずにデータが消える場合がある"}</td></tr>
                <tr><td className="font-bold text-sm">{"データベースの再構築"}</td><td className="text-sm">{"データベースを作り直す"}</td><td className="text-sm">{"メッセージ・プレイリスト・ビデオの再生履歴などが消える"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS3の初期化"}</td><td className="text-sm">{"通常モードの初期化と同じ処理"}</td><td className="text-sm">{"すべて消える"}</td></tr>
                <tr><td className="font-bold text-sm">{"システムソフトウェアのアップデート"}</td><td className="text-sm">{"記録メディアからアップデートする（ネットワーク経由は不可）"}</td><td className="text-sm">{"なし"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps3-safe-mode/', 'PlayStation「PS3をセーフモードで起動する方法」')}（2026年12月23日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            セーフモードも起動しない場合、公式サポートは、接続しているすべてのケーブルを差し直すことと、アンプやセレクターを外してPS3とテレビを直接つなぐことを案内しています。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の受付と、売る場合の価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>シリーズ</th><th>SIEのアフターサービス受付終了日</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CECH-A00（60GB）・CECH-B00（20GB）"}</td><td className="text-sm">{"2014年4月2日"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-H00シリーズ・CECH-Q00AC（160GB）"}</td><td className="text-sm">{"2014年7月2日"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-L00（80GB）"}</td><td className="text-sm">{"2016年7月31日"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-2000・2100シリーズ"}</td><td className="text-sm">{"2016年3月31日"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-2500シリーズ"}</td><td className="text-sm">{"2017年3月31日"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-3000シリーズ"}</td><td className="text-sm">{"2019年5月31日"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-4000シリーズ"}</td><td className="text-sm">{"2018年11月30日"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-4200シリーズ"}</td><td className="text-sm">{"2019年9月30日"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-4300シリーズ"}</td><td className="text-sm">{"2022年4月30日"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}（2026年12月23日確認）。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>シリーズ</th><th>動作不良品・シールとHDDあり</th><th>シールかHDDなし</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Superslim（CECH-4xxx）"}</td><td className="text-sm">{"2,800円"}</td><td className="text-sm">{"2,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"薄型（CECH-3xxx）"}</td><td className="text-sm">{"2,400円"}</td><td className="text-sm">{"2,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"薄型（CECH-2xxx）"}</td><td className="text-sm">{"2,400円"}</td><td className="text-sm">{"2,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"初期型（CECH-H00〜Q00）"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"初期型（CECH-A00〜E00）"}</td><td className="text-sm">{"400円"}</td><td className="text-sm">{"100円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月23日確認）。HDDのない初期型は「HDDなし」の欄の価格です。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>動作品の買取価格（駿河屋）</th><th>動作不良品の保証額（駿河屋）</th><th>差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CECH-4300C（チャコール・ブラック 500GB）"}</td><td className="text-sm">{"17,000円"}</td><td className="text-sm">{"2,800円"}</td><td className="text-sm">{"14,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-3000A（チャコール・ブラック 160GB）"}</td><td className="text-sm">{"8,800円"}</td><td className="text-sm">{"2,400円"}</td><td className="text-sm">{"6,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CECH-2000A（チャコール・ブラック 120GB）"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"2,400円"}</td><td className="text-sm">{"5,600円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：駿河屋 公式買取検索（{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CECH-4300C&rankBy=purchase_price(int):descending', 'CECH-4300C')}・{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CECH-3000A&rankBy=purchase_price(int):descending', 'CECH-3000A')}・{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CECH-2000A&rankBy=purchase_price(int):descending', 'CECH-2000A')}、本体単体の掲載価格）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月23日確認）。動作不良品の価格は、シールとHDDがそろっている場合の保証額です。差は当サイトの計算で、送料などは含みません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>電源が入らない本体を売る場合：</span>駿河屋の一覧に載っている機種は、動作不良でも買取の対象です。申し込みのフォームに動作不良品であることを書きます。</li>
            <li>・<span className="font-bold" style={strong}>データを消したい場合：</span>電源が入らない本体は初期化ができません。ハードディスクを取り外して売ると、保証額は「シールかHDDなし」の価格になります。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月23日確認）。</p>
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
            <Link href="/knowledge/ps3-disc-not-reading/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3がディスクを読み込まないとき</p>
              <p className="text-xs" style={muted}>公式の手順と読める形式</p>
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
