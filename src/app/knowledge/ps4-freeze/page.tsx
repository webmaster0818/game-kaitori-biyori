import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS4がフリーズするときの対処｜強制終了の方法と原因の見分け方・修理できる型番【2026年12月】";
const DESCRIPTION = "PS4がフリーズしたときの電源の切り方と、ゲーム中に何度も止まる場合の手順を、PlayStation公式の案内で整理しました。データが消える操作と消えない操作、修理できる型番、修理料金と買取価格の比較も確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps4 フリーズ", "ps4 固まる", "ps4 強制終了", "ps4 フリーズ 頻発", "ps4 ゲーム 落ちる"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps4-freeze/' },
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
  { q: "PS4がフリーズしたときの電源の切り方を教えてください。", a: "電源ボタンを3秒間長押しすると、ランプがしばらく点滅してから電源が切れます。ランプの異常が続く場合は、電源プラグを抜いて3分待ってからつなぎ直します。" },
  { q: "PS4のデータベースの再構築でセーブデータは消えますか？", a: "消えません。PlayStation公式は、初期化とは異なり、ゲームデータやセーブデータは削除されないと案内しています。" },
  { q: "PS4のランプが赤く点滅しています。", a: "本体のオーバーヒートを示しています。電源を切って冷まし、風通しのよい場所に移してから、通風孔がふさがっていないかを確認します。" },
  { q: "フリーズするPS4は修理できますか？", a: "受付終了の一覧に載っていないのは、CUH-2200シリーズだけです（2026年12月23日確認）。CUH-1000〜2100と、PS4 Proの全シリーズは受付を終了しています。" },
  { q: "フリーズするPS4は売れますか？", a: "駿河屋では、動作不良品としてCUH-1000番台が6,000円、CUH-2000番台が7,000円、PS4 Proが7,500〜8,500円です（2026年12月23日確認）。破損している場合は2,500円です。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS4がフリーズするときの対処と修理できる型番", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS4がフリーズするとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS4がフリーズするときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>電源の切り方、原因の見分け方、修理と売却の比較【2026年12月23日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS4がフリーズして操作できないときは、電源ボタンを3秒間長押しして電源を切ります。ランプが白く点滅したまま、または青のまま変わらない場合は、電源プラグを抜いて3分待ちます。1本のゲームだけで止まるならゲームの更新と入れ直しを、複数のゲームで止まるならデータベースの再構築を試します。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月23日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>電源を切って再起動し、1本だけか複数のゲームかで原因を見分けます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>操作できないとき：</span>電源ボタンを3秒間長押しします。</li>
            <li>・<span className="font-bold" style={strong}>1本だけで止まる：</span>ゲームとシステムソフトウェアを更新し、ゲームを入れ直します。</li>
            <li>・<span className="font-bold" style={strong}>複数のゲームで止まる：</span>セーフモードでデータベースを再構築します。データは消えません。</li>
            <li>・<span className="font-bold" style={strong}>修理できる型番：</span>受付終了の一覧に載っていないのは、CUH-2200シリーズだけです。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="first">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS4がフリーズしたときに最初に行うこと</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>状態</th><th>考えられること</th><th>行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ゲームだけが止まり、PSボタンは反応する"}</td><td className="text-sm">{"ゲーム側のエラー"}</td><td className="text-sm">{"ゲームを終了し、更新を確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"操作をまったく受け付けない"}</td><td className="text-sm">{"本体のフリーズ"}</td><td className="text-sm">{"電源ボタンを3秒間長押しして電源を切る"}</td></tr>
                <tr><td className="font-bold text-sm">{"ランプが白く点滅、または青のまま変わらない"}</td><td className="text-sm">{"本体のエラー（フリーズ）"}</td><td className="text-sm">{"電源プラグを抜いて3分待ち、つなぎ直して電源を入れる"}</td></tr>
                <tr><td className="font-bold text-sm">{"ランプが赤く点滅する"}</td><td className="text-sm">{"本体のオーバーヒート"}</td><td className="text-sm">{"電源を切って冷まし、風通しのよい場所に移す"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-ps4-power-indicator-lights/', 'PlayStation「PS5とPS4の電源ランプ」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/safe-mode-playstation/', 'PlayStation「PS5／PS4のセーフモード」')}（2026年12月23日確認）。状態の分け方は当サイトで整理しています。</p>
          <p className="text-sm mt-4" style={muted}>
            再起動しても電源ランプが青のまま変わらない場合や、起動できない場合は<Link href="/knowledge/ps4-wont-start/" style={linkStyle}>PS4の電源がつかないとき</Link>の手順をご確認ください。以下では、起動はするものの、ゲーム中に止まる場合を説明します。
          </p>
        </section>
        <section className="mb-12" id="game">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲーム中に何度も止まるときの手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ディスクをふく：</span>ディスク版は、清潔な柔らかい布で汚れを取ります。ダウンロード版は、OPTIONSボタン＞「情報」で、ダウンロードが完了しているかを確認します。</li>
            <li><span className="font-bold" style={strong}>2. ゲームとシステムソフトウェアを更新する：</span>OPTIONSボタン＞「アップデートを確認する」を選びます。システムソフトウェアも最新にします。</li>
            <li><span className="font-bold" style={strong}>3. セーブデータの破損を確かめる：</span>セーブデータがない状態で最初から遊び、同じ症状が出るかを確認します。</li>
            <li><span className="font-bold" style={strong}>4. ゲームを入れ直す：</span>本体からゲームを削除し、ディスクまたはPlayStation Storeから入れ直します。</li>
            <li><span className="font-bold" style={strong}>5. 別のゲームで試す：</span>1枚のディスクだけで起きる場合は、販売店に交換を申し込むよう案内されています。複数のゲームで起きる場合は、本体の不具合が考えられます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/games/game-freeze-crash/', 'PlayStation「ゲームでフリーズまたはクラッシュした際のトラブルシューティング」')}（2026年12月23日確認）。ディスク版とダウンロード版の手順を、当サイトでまとめました。</p>
          <p className="text-sm mt-4" style={muted}>
            フリーズのあとにCE-34878-0などの番号が表示された場合は、番号ごとに対処が異なります。<Link href="/knowledge/ps4-error-code/" style={linkStyle}>PS4のエラーコード</Link>で確認できます。
          </p>
        </section>
        <section className="mb-12" id="safe">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />本体側の対処とデータへの影響</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順番</th><th>行うこと</th><th>ゲーム・セーブデータ</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1"}</td><td className="text-sm">{"電源を切り、電源コードを抜いて3分以上待つ"}</td><td className="text-sm">{"消えない"}</td></tr>
                <tr><td className="font-bold text-sm">{"2"}</td><td className="text-sm">{"電源タップを使わず、壁のコンセントにつなぐ"}</td><td className="text-sm">{"消えない"}</td></tr>
                <tr><td className="font-bold text-sm">{"3"}</td><td className="text-sm">{"セーフモードの「データベースを再構築する」"}</td><td className="text-sm">{"消えない"}</td></tr>
                <tr><td className="font-bold text-sm">{"4"}</td><td className="text-sm">{"「設定」＞「初期化」＞「PS4を初期化する」＞「クイック」"}</td><td className="text-sm">{"すべて消える"}</td></tr>
                <tr><td className="font-bold text-sm">{"5"}</td><td className="text-sm">{"セーフモードの「PS4を初期化する（システムソフトウェアを再インストールする）」"}</td><td className="text-sm">{"すべて消える"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-power-troubleshooting/', 'PlayStation「PS4の電源が勝手に落ちる／電源が入らない場合」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/safe-mode-playstation/', 'PlayStation「PS5／PS4のセーフモード」')}（2026年12月23日確認）。順番は、データへの影響が小さいものから当サイトで並べています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>セーフモードの起動方法：</span>電源を切った状態で電源ボタンを長押しし、2度目の電子音が鳴ったら指を離します。コントローラーをUSBケーブルでつなぎ、PSボタンを押します。</li>
            <li>・<span className="font-bold" style={strong}>初期化の前に行うこと：</span>USBストレージ機器などにデータをバックアップします。初期化したデータは元に戻せません。</li>
            <li>・<span className="font-bold" style={strong}>熱がこもっている場合：</span>PS4は、冷却が追いつかないと電源が切れる構造です。通風孔の掃除は<Link href="/knowledge/ps4-noise/" style={linkStyle}>PS4がうるさいとき</Link>で説明しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/safe-mode-playstation/', 'PlayStation「PS5／PS4のセーフモード」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-power-troubleshooting/', 'PlayStation「PS4の電源が勝手に落ちる／電源が入らない場合」')}（2026年12月23日確認）。</p>
        </section>
        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理できる型番と、売る場合との比較</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>SIEの修理受付</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CUH-1000・1100"}</td><td className="text-sm">{"2020年12月25日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-1200"}</td><td className="text-sm">{"2022年1月31日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2000"}</td><td className="text-sm">{"2022年12月22日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2100"}</td><td className="text-sm">{"2023年10月31日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2200"}</td><td className="text-sm">{"受付終了の一覧に掲載なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-7000（Pro）"}</td><td className="text-sm">{"2023年1月31日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-7100（Pro）"}</td><td className="text-sm">{"2023年12月20日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-7200（Pro）"}</td><td className="text-sm">{"2025年11月30日に終了"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}（2026年12月23日確認）。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>CUH-2200AB01の選び方</th><th>金額</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"動作品の買取価格（駿河屋）"}</td><td className="text-sm">{"15,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"動作不良品の買取価格（駿河屋・CUH-2000番台）"}</td><td className="text-sm">{"7,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ハードディスクの修理／交換（1TB・オンライン）"}</td><td className="text-sm">{"7,150円"}</td></tr>
                <tr><td className="font-bold text-sm">{"電源ブロックの交換（オンライン）"}</td><td className="text-sm">{"6,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"メイン基板の交換（オンライン）"}</td><td className="text-sm">{"16,500円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-2200AB01&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（本体単体）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（税込）（2026年12月23日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>売るために修理する場合：</span>動作品と動作不良品の差は8,000円です。メイン基板の交換（16,500円）はこの差を上回るため、売ることが目的であれば、修理せずに売るほうが手元に残る金額は多くなります。ハードディスクの交換（1TB・7,150円）で直る場合も、差引は850円です。</li>
            <li>・<span className="font-bold" style={strong}>PS4 Proの場合：</span>全シリーズで修理受付が終了しています。駿河屋の動作不良品の価格は、シールとHDDがそろったCUH-7000番台で8,500円です。</li>
            <li>・<span className="font-bold" style={strong}>ときどき止まる本体を売る場合：</span>症状を申し込みのフォームに記入します。駿河屋は、動作不良品には「不良品」と書いたメモを貼るよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（2026年12月23日確認）。差は当サイトの計算で、送料などは含みません。フリーズの原因と修理箇所は、診断後に決まります。</p>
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
            <Link href="/knowledge/ps4-error-code/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4のエラーコード</p>
              <p className="text-xs" style={muted}>番号別の意味と対処</p>
            </Link>
            <Link href="/knowledge/ps4-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4の電源がつかないとき</p>
              <p className="text-xs" style={muted}>ランプの状態別の対処</p>
            </Link>
            <Link href="/hardware/ps4/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
