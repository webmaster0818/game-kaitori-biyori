import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS3がディスクを読み込まないときの対処｜公式の手順と読める形式・取り出し方【2026年12月】";
const DESCRIPTION = "PS3がディスクを読み込まないときの対処を、PlayStation公式サポートと取扱説明書で整理しました。データが消える手順と消えない手順、PS2ソフトが読める型番、ディスクの取り出し方、壊れた本体の買取価格も確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps3 ディスク 読み込まない", "ps3 ディスク 認識しない", "ps3 ディスク 取り出せない", "ps3 ps2ソフト 読み込まない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps3-disc-not-reading/' },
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
  { q: "PS3でPS2のソフトが読み込まないのは故障ですか？", a: "型番がCECH-A00またはCECH-B00シリーズ以外であれば、故障ではありません。PlayStation公式サポートでは、PS2規格のディスクを利用できるのはこの2つのシリーズだけと案内しています。" },
  { q: "PS3のディスクが取り出せません。", a: "CECH-H00の取扱説明書では、イジェクトボタンに10秒以上ふれたままにすると強制的に出てくると案内しています。取り出せないまま故障した場合は、受付終了の機種でも有償で対応すると公式に記載があります。" },
  { q: "ゲームデータを削除するとセーブデータも消えますか？", a: "公式サポートの手順は、［ゲームデータ管理］から対象のゲームデータを削除するものです。当サイトで確認したページには、セーブデータへの影響の記載はありません。心配な場合は事前にバックアップします。" },
  { q: "ディスクを読み込まないPS3は修理できますか？", a: "SIEのアフターサービスは、最後のCECH-4300シリーズも2022年4月30日に終了しています（2026年12月23日確認）。" },
  { q: "ディスクを読み込まないPS3は売れますか？", a: "駿河屋の動作不良品の保証額は、Superslimでシールとハードディスクがそろっている場合2,800円です（2026年12月23日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS3がディスクを読み込まないときの対処と読める形式", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS3がディスクを読み込まないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS3がディスクを読み込まないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>公式の手順、読み込めるディスクの種類、取り出し方【2026年12月23日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS3がディスクを読み込まないときは、ディスクの汚れを確かめ、セットし直してから、ゲームデータの削除、ファイルシステムの修復、本体の初期化の順に試します。PS2のソフトを読めるのはCECH-A00とCECH-B00シリーズだけで、それ以外の型番では故障でなくても読み込みません。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月23日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>ディスクの汚れとセットの向きを確かめ、データが消えない手順から試します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に行うこと：</span>ディスクを柔らかい布でふき、レーベル面を上にしてセットし直します。</li>
            <li>・<span className="font-bold" style={strong}>PS2のソフト：</span>読めるのはCECH-A00とCECH-B00シリーズだけです。</li>
            <li>・<span className="font-bold" style={strong}>データが消える手順：</span>ゲームデータの削除、ファイルシステムの修復、本体の初期化は、事前にバックアップします。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>PS3のアフターサービスは全シリーズで終了しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS3がディスクを読み込まないときの対処の順番</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順番</th><th>行うこと</th><th>データへの影響</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1"}</td><td className="text-sm">{"ディスクの傷・汚れを確かめ、汚れは柔らかい布で軽くふく"}</td><td className="text-sm">{"なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"2"}</td><td className="text-sm">{"ディスクを取り出してセットし直す（レーベル面を上にする）"}</td><td className="text-sm">{"なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"3"}</td><td className="text-sm">{"自作ディスクやBD・DVDは、PS3で読める形式かを確かめる"}</td><td className="text-sm">{"なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"4"}</td><td className="text-sm">{"［ゲーム］＞［ゲームデータ管理］から、そのゲームのデータを削除して入れ直す"}</td><td className="text-sm">{"そのゲームのゲームデータが消える"}</td></tr>
                <tr><td className="font-bold text-sm">{"5"}</td><td className="text-sm">{"セーフモードで［ファイルシステムの修復］を実行する"}</td><td className="text-sm">{"修復できなかった破損データは自動的に削除される"}</td></tr>
                <tr><td className="font-bold text-sm">{"6"}</td><td className="text-sm">{"［設定］＞［本体設定］＞［PS3の初期化］"}</td><td className="text-sm">{"購入当時の状態に戻る（事前にバックアップが必要）"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps3-problems-reading-discs/', 'PlayStation「PS3のディスク読み取りのトラブルシューティング」')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECHH00-2.00_1_WEB.pdf', 'PS3（CECH-H00）取扱説明書「使用上のご注意／故障かな？と思ったら」')}（2026年12月23日確認）。公式サポートの5つの手順に、取扱説明書の「ディスクが認識されない」の項目を加え、当サイトで1つの表にしました。</p>
          <p className="text-sm mt-4" style={muted}>
            公式サポートは、上から順番に試すよう案内しています。4〜6はデータが消えるため、1〜3で読み込める場合はそこで止めます。セーフモードの起動方法は<Link href="/knowledge/ps3-wont-start/" style={linkStyle}>PS3の電源がつかないとき</Link>で説明しています。
          </p>
        </section>
        <section className="mb-12" id="format">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS3で読み込めるディスクの種類</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ディスク</th><th>PS3で読み込める形式</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Blu-ray Disc"}</td><td className="text-sm">{"PS3規格BD-ROM、BD-ROM、BD-R、BD-RE"}</td></tr>
                <tr><td className="font-bold text-sm">{"DVD"}</td><td className="text-sm">{"PS2規格DVD-ROM（※1）、DVD-ROM、DVD+R/RW、DVD-R/RW、AVCHD、DSDディスク（※2）"}</td></tr>
                <tr><td className="font-bold text-sm">{"CD"}</td><td className="text-sm">{"PS2規格CD-ROM（※1）、PS規格CD-ROM、CD-DA（音楽CD）、CD-R/RW、SuperAudioCD（※1）"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps3-problems-reading-discs/', 'PlayStation「PS3のディスク読み取りのトラブルシューティング」')}（2026年12月23日確認）。※1はCECH-A00／CECH-B00シリーズのみ、※2はCECH-A00／CECH-B00以外のシリーズのみで利用できます。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>PS2のソフトが読み込まない場合：</span>PS2規格のディスクを読めるのは、CECH-A00とCECH-B00シリーズだけです。それ以外の型番では、本体が壊れていなくてもPS2のソフトは読み込みません。</li>
            <li>・<span className="font-bold" style={strong}>BDやDVDの映画が再生できない場合：</span>取扱説明書は、BDやDVDのリージョンコードが本体の設定と合わないと再生できないこと、市販のBDでは暗号鍵の更新のためにシステムソフトウェアのアップデートが必要な場合があることを挙げています。</li>
            <li>・<span className="font-bold" style={strong}>海外のゲームの場合：</span>当サイトで確認した公式サポートのページには、ゲームの地域に関する記載はありません。駿河屋の買取検索には「国内版本体動作可」と書かれた海外版のソフトも掲載されています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps3-problems-reading-discs/', 'PlayStation「PS3のディスク読み取りのトラブルシューティング」')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECHH00-2.00_1_WEB.pdf', 'PS3（CECH-H00）取扱説明書「使用上のご注意／故障かな？と思ったら」')}（2026年12月23日確認）。</p>
        </section>
        <section className="mb-12" id="eject">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ディスクが取り出せないとき</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>強制的に取り出す方法：</span>CECH-H00の取扱説明書では、本体前面のイジェクトボタンに10秒以上ふれたままにすると、ディスクが強制的に出てくると案内しています。取り出したあとは、ディスクを入れていない状態で一度電源を切り、もう一度電源を入れます。</li>
            <li>・<span className="font-bold" style={strong}>ほかの型番の場合：</span>イジェクトボタンの形は型番によって異なります。当サイトではCECH-H00以外の手順を確認していないため、お使いの型番の取扱説明書をご確認ください。</li>
            <li>・<span className="font-bold" style={strong}>取り出せないまま故障した場合：</span>PS3のアフターサービスは全シリーズで終了していますが、ディスクが本体の内部から取り出せない場合は、受付終了の機種でも有償で対応すると案内されています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECHH00-2.00_1_WEB.pdf', 'PS3（CECH-H00）取扱説明書「使用上のご注意／故障かな？と思ったら」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}（2026年12月23日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            ディスクが入ったまま本体を売ると、ソフトも一緒に渡すことになります。売る前に取り出せない場合は、申し込みの際にその旨を書き添えます。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />直らないときの修理受付と買取価格</h2>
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
            <li>・<span className="font-bold" style={strong}>ディスクだけ読めない本体の扱い：</span>駿河屋は、一覧に載っている機種は動作不良の本体でも買い取ると案内しています。申し込みのフォームに動作不良品であることを書きます。</li>
            <li>・<span className="font-bold" style={strong}>シールとHDDの有無：</span>シールかHDDのどちらかがない場合、駿河屋の保証額はSuperslim・薄型とも2,000円です。</li>
            <li>・<span className="font-bold" style={strong}>ゲームソフトの価格：</span>ソフトの買取価格は<Link href="/software/ps3-soft/" style={linkStyle}>PS3ソフトの買取価格</Link>で集計しています。</li>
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
            <Link href="/knowledge/ps3-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の電源がつかないとき</p>
              <p className="text-xs" style={muted}>ランプの意味とセーフモード</p>
            </Link>
            <Link href="/knowledge/ps3-cleaning/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の掃除のしかた</p>
              <p className="text-xs" style={muted}>取扱説明書のお手入れ</p>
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
