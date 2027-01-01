import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS5がフリーズするときの対処｜強制終了の方法と原因の見分け方・修理料金【2026年12月】";
const DESCRIPTION = "PS5がフリーズしたときの電源の切り方と、ゲーム中に何度も止まる場合の手順を、PlayStation公式の案内で整理しました。エラーコード別の対処、データが消える項目、修理料金と買取価格も2026年12月22日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps5 フリーズ", "ps5 固まる", "ps5 強制終了", "ps5 フリーズ 頻発", "ce-108255-1"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps5-freeze/' },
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
  { q: "PS5がフリーズしたときの電源の切り方を教えてください。", a: "電源ボタンを3秒間長押しすると、ランプがしばらく点滅してから電源が切れます。ランプが白く点滅したまま、または青のまま変わらない場合は、電源プラグを抜いて3分待ってからつなぎ直します。" },
  { q: "特定のゲームだけがフリーズします。", a: "ゲームとシステムソフトウェアを更新し、ゲームを削除して入れ直します。ディスク版は、ディスクの汚れも確認してください。1枚のディスクだけで起きる場合は、販売店に交換を申し込むよう案内されています。" },
  { q: "データベースの再構築でセーブデータは消えますか？", a: "消えません。PlayStation公式は、初期化とは異なり、ゲームデータやセーブデータは削除されないと案内しています。" },
  { q: "フリーズするPS5の修理代はいくらですか？", a: "故障した箇所によって変わります。オンラインで申し込む場合の参考料金は、PS5のメイン基板の交換が30,800円、電源ブロックの交換が13,200円です（税込・2026年12月22日確認）。" },
  { q: "フリーズするPS5は売れますか？", a: "駿河屋の動作不良品の一覧に、PS5の掲載はありません（2026年12月22日確認）。動作不良でも受け付けるかを、申し込みの前に買取店へ確認してください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS5がフリーズするときの対処と原因の見分け方", datePublished: '2026-12-22', dateModified: '2027-01-01', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS5がフリーズするとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS5がフリーズするときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>電源の切り方、ゲーム側と本体側の見分け方、修理料金【2026年12月22日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS5がフリーズして操作できないときは、電源ボタンを3秒間長押しして電源を切ります。ランプが白く点滅したまま、または青のまま変わらない場合は、電源プラグを抜いて3分待ちます。特定のゲームだけで止まるならゲームの更新と入れ直しを、複数のゲームで止まるなら本体の不具合を確認します。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2027年1月1日（SIEの年末年始の修理の案内は同日に確認。手順・料金・買取価格は2026年12月22日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>電源を切って再起動し、1本だけか複数のゲームかで原因を見分けます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>操作できないとき：</span>電源ボタンを3秒間長押しします。ランプの異常が続く場合は、電源プラグを抜いて3分待ちます。</li>
            <li>・<span className="font-bold" style={strong}>1本だけで止まる：</span>ゲームとシステムソフトウェアを更新し、ゲームを入れ直します。</li>
            <li>・<span className="font-bold" style={strong}>複数のゲームで止まる：</span>本体に問題がある可能性があります。セーフモードと故障診断を使います。</li>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>メイン基板の交換は、PS5が30,800円、PS5 Proが58,300円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="first">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS5がフリーズしたときに最初に行うこと</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>状態</th><th>意味</th><th>行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ゲームだけが止まり、PSボタンは反応する"}</td><td className="text-sm">{"ゲーム側のエラー"}</td><td className="text-sm">{"ゲームを終了し、更新を確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"操作をまったく受け付けない"}</td><td className="text-sm">{"本体のエラー"}</td><td className="text-sm">{"電源ボタンを3秒間長押しして電源を切る"}</td></tr>
                <tr><td className="font-bold text-sm">{"ランプが白く点滅、または青のまま変わらない"}</td><td className="text-sm">{"本体のフリーズ"}</td><td className="text-sm">{"電源プラグを抜いて3分待ち、つなぎ直して電源を入れる"}</td></tr>
                <tr><td className="font-bold text-sm">{"ランプは白く点灯しているが映らない"}</td><td className="text-sm">{"電源は入っている"}</td><td className="text-sm">{"HDMIケーブルとテレビの入力を確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"使用中に電源が落ちる"}</td><td className="text-sm">{"熱がこもり、冷却が追いつかない可能性"}</td><td className="text-sm">{"電源を切ってしばらく置き、通風孔と置き場所を確認する"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-ps4-power-indicator-lights/', 'PlayStation「PS5とPS4の電源ランプ」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/safe-mode-playstation/', 'PlayStation「PS5／PS4のセーフモード」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（2026年12月22日確認）。状態の分け方は当サイトで整理しています。</p>
          <p className="text-sm mt-4" style={muted}>
            再起動しても電源ランプが青のまま変わらない場合や、起動できない場合は<Link href="/knowledge/ps5-wont-start/" style={linkStyle}>PS5が起動しないとき</Link>の手順をご確認ください。以下では、起動はするものの、ゲーム中に止まる場合を説明します。
          </p>
        </section>
        <section className="mb-12" id="game">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲーム中に何度もフリーズするときの手順</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順番</th><th>ディスク版</th><th>ダウンロード版</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1"}</td><td className="text-sm">{"ディスクを清潔な柔らかい布でふく"}</td><td className="text-sm">{"「情報」＞「ダウンロード状況」で、完全に入っているかを確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"2"}</td><td className="text-sm">{"OPTIONSボタン＞「アップデートを確認する」"}</td><td className="text-sm">{"同じ"}</td></tr>
                <tr><td className="font-bold text-sm">{"3"}</td><td className="text-sm">{"システムソフトウェアを最新にする"}</td><td className="text-sm">{"同じ"}</td></tr>
                <tr><td className="font-bold text-sm">{"4"}</td><td className="text-sm">{"セーブデータがない状態で最初から遊び、セーブデータの破損かどうかを確かめる"}</td><td className="text-sm">{"同じ"}</td></tr>
                <tr><td className="font-bold text-sm">{"5"}</td><td className="text-sm">{"ゲームを削除し、ディスクから入れ直す"}</td><td className="text-sm">{"ゲームを削除し、ダウンロードし直す"}</td></tr>
                <tr><td className="font-bold text-sm">{"6"}</td><td className="text-sm">{"別のディスクで試す"}</td><td className="text-sm">{"データをバックアップし、本体を初期化する"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/games/game-freeze-crash/', 'PlayStation「ゲームでフリーズまたはクラッシュした際のトラブルシューティング」')}（2026年12月22日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>1本のゲームだけで起きる場合：</span>ディスク版は、販売店に連絡して交換を申し込むよう案内されています。オンラインのゲームは、既知の不具合かどうかをゲームメーカーに確認します。</li>
            <li>・<span className="font-bold" style={strong}>複数のゲームで起きる場合：</span>本体に問題がある可能性があります。PlayStation Repairs（故障診断）で症状を選び、案内を確認します。</li>
            <li>・<span className="font-bold" style={strong}>外部ストレージを使っている場合：</span>外付けSSDなどを外して、改善するかを試します。電源が切れる症状や、映像・音声の不具合の確認項目として案内されています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/games/game-freeze-crash/', 'PlayStation「ゲームでフリーズまたはクラッシュした際のトラブルシューティング」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（2026年12月22日確認）。</p>
        </section>
        <section className="mb-12" id="code">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームの動作に関係するエラーコード</h2>
          <p className="text-sm mt-4" style={muted}>
            PS5の「設定」＞「システム」＞「システムソフトウェア」＞「エラー履歴」で、発生したエラーを確認できます。ゲームの動作に関係する主なコードは次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>エラーコード</th><th>公式の説明</th><th>公式の対処</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CE-108255-1"}</td><td className="text-sm">{"ゲーム／アプリケーションでエラーが発生"}</td><td className="text-sm">{"ゲームを更新する。続く場合は故障診断を使う"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-109573-5"}</td><td className="text-sm">{"ゲームの起動時のエラー"}</td><td className="text-sm">{"PS5を再起動し、ゲームを入れ直す。続く場合はデータベースを再構築する"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-100095-5"}</td><td className="text-sm">{"アプリケーションの起動時の問題"}</td><td className="text-sm">{"アプリケーションを削除し、入れ直す"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-107750-0"}</td><td className="text-sm">{"ゲームのプレイ中のエラー"}</td><td className="text-sm">{"電源ケーブルを外して5分待つ。更新、ゲームの入れ直し、データベースの再構築の順に試す"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-108262-9"}</td><td className="text-sm">{"システムソフトウェアまたはアプリケーションデータの読み取り中のエラー"}</td><td className="text-sm">{"更新し、ゲームを入れ直す。続く場合はデータベースを再構築する"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/error-codes/ps5/', 'PlayStation「PS5のエラーコード」')}と各エラーコードの個別ページ、{ext('https://www.playstation.com/ja-jp/support/hardware/view-console-error-history/', 'PlayStation「本体のエラー履歴を表示する方法」')}（2026年12月22日確認）。掲載するコードは、公式の説明の内容をもとに当サイトが選びました。</p>
        </section>
        <section className="mb-12" id="safe">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />セーフモードで試す順番とデータへの影響</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>ゲーム・セーブデータ</th><th>公式の説明</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"システムソフトウェアのキャッシュを消去"}</td><td className="text-sm">{"消去の記載なし"}</td><td className="text-sm">{"本体の機能に問題がある場合や、動作が遅い場合に使う"}</td></tr>
                <tr><td className="font-bold text-sm">{"データベースを再構築"}</td><td className="text-sm">{"消えない"}</td><td className="text-sm">{"全コンテンツのデータベースを作り直す"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体ストレージを修復"}</td><td className="text-sm">{"消えない"}</td><td className="text-sm">{"正しく起動しない、ストレージに問題がある場合に使う"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5を初期化"}</td><td className="text-sm">{"すべて消える"}</td><td className="text-sm">{"初期状態に戻す"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5を初期化（システムソフトウェアを再インストール）"}</td><td className="text-sm">{"すべて消える"}</td><td className="text-sm">{"システムソフトウェアも削除して入れ直す"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/safe-mode-playstation/', 'PlayStation「PS5／PS4のセーフモード」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（2026年12月22日確認）。順番は、データへの影響が小さいものから当サイトで並べています。</p>
          <p className="text-sm mt-4" style={muted}>
            初期化の前には、USB機器やクラウドストレージにバックアップします。方法は<Link href="/knowledge/ps5-backup/" style={linkStyle}>PS5のバックアップ</Link>で説明しています。
          </p>
        </section>
        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />直らないときの修理料金と買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>メイン基板の交換</th><th>動作品の買取価格</th><th>買取価格に対する修理料金の割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PS5（CFI-2000A01）"}</td><td className="text-sm">{"30,800円"}</td><td className="text-sm">{"68,000円"}</td><td className="text-sm">{"約45％"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5 デジタル・エディション（CFI-2000B01）"}</td><td className="text-sm">{"30,250円"}</td><td className="text-sm">{"60,000円"}</td><td className="text-sm">{"約50％"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5 Pro（CFI-7000B01）"}</td><td className="text-sm">{"58,300円"}</td><td className="text-sm">{"130,000円"}</td><td className="text-sm">{"約45％"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（オンラインで申し込む場合・税込）、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CFI-2000A01&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（各型番・本体単体）（いずれも2026年12月22日確認）。割合は当サイトの計算です。フリーズの原因がメイン基板とは限らず、実際の修理箇所と料金は診断後に決まります。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>保証期間内の場合：</span>購入から1年以内で、正常な使い方での故障であれば、無料の修理の対象です。購入証明の原本を用意します。</li>
            <li>・<span className="font-bold" style={strong}>そのまま売る場合：</span>駿河屋の動作不良品の一覧に、PS5の掲載はありません。買取検索で「ジャンク品 PS5」を調べても、本体の商品は見つかりませんでした。売る前に、動作不良でも受け付けるかを確認する必要があります。</li>
            <li>・<span className="font-bold" style={strong}>修理してから使う・売る場合：</span>動作品の買取価格に対して、メイン基板の修理料金は45〜50％程度です。PS4と異なり、修理して価値を保てる余地があります。</li>
            <li>・<span className="font-bold" style={strong}>見積もりの連絡：</span>修理代金が10,500円以上になる場合は、見積もりの連絡があります。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-after-service-terms/', 'PlayStation「アフターサービス規定」')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E5%93%81%20PS5&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「ジャンク品 PS5」')}（2026年12月22日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            SIEは、2026年12月24日から2027年1月5日までは、オンライン修理の申し込みのキャンセルや変更を受け付けないと案内しています（年内の返却は、2026年12月23日までに修理拠点へ到着した製品で締め切られました）。申し込みが多く、返却まで最大1か月かかる場合があることも告知されています（2027年1月1日確認）。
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
            <Link href="/knowledge/ps5-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5が起動しないとき</p>
              <p className="text-xs" style={muted}>ランプの色別の対処</p>
            </Link>
            <Link href="/knowledge/ps5-cleaning/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5の掃除のやり方</p>
              <p className="text-xs" style={muted}>通風孔のほこりの取り方</p>
            </Link>
            <Link href="/knowledge/ps5-lifespan/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5の寿命</p>
              <p className="text-xs" style={muted}>保証と修理料金、買取価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
