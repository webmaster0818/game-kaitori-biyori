import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS5のエラーコード一覧と対処｜CE・NW・WSの意味と番号別の手順【2026年12月】";
const DESCRIPTION = "PS5のエラーコードの意味と対処を、PlayStation公式の案内をもとに番号別に整理しました。公式一覧153件の先頭文字別の内訳、データが消える対処と消えない対処、修理料金と買取価格も2026年12月24日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps5 エラーコード", "ps5 エラーコード 一覧", "ce-100005-6", "ce-107857-8", "ps5 エラー 対処"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps5-error-code/' },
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
  { q: "PS5のCE-100005-6はどういう意味ですか？", a: "ゲームまたはアプリケーションを読み込めないことを示すコードです。公式は、ゲームを削除して入れ直すこと、ディスク版はディスクをふいてから入れ直すことを案内しています。" },
  { q: "PS5のアップデートでエラーが出ます。", a: "CE-113338-9の場合、公式は48時間ほどあけてからもう一度アップデートするよう案内しています。NP-102944-0では、パソコンでUSBドライブにダウンロードする方法も挙げられています。" },
  { q: "データベースを再構築するとセーブデータは消えますか？", a: "消えません。CE-107857-8などの対処に挙げられている、セーフモードの「データベースを再構築」はゲームやセーブデータを削除しない操作です。" },
  { q: "エラーが続くPS5の修理料金はいくらですか？", a: "PlayStationの参考料金では、PS5のメイン基板の交換が30,800円、ディスク読取／駆動ブロックが12,100円です（オンライン修理・2026年12月24日確認）。" },
  { q: "エラーが出るPS5は売れますか？", a: "駿河屋の動作不良品の一覧にPS5本体は載っていません（2026年12月24日確認）。正常に動く状態に戻せれば、CFI-2000A01は68,000円です。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS5のエラーコードの意味と番号別の対処", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS5のエラーコード" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS5のエラーコードの意味と対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>番号別の対処、先頭の文字の見分け方、修理料金【2026年12月24日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS5のエラーコードは、先頭の2文字と番号で内容が分かれています。PlayStation公式の一覧には153件が掲載されており、CEで始まるコードが74件です。多くのコードは、システムソフトウェアとゲームの更新、ディスクの確認、ネットワークの再起動で対処できます。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月24日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>まず番号を控え、更新・ディスク・通信の順に確かめます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>CEで始まるコード：</span>本体・ゲーム・ディスク・ストレージに関するものが中心です。番号ごとに対処が異なります。</li>
            <li>・<span className="font-bold" style={strong}>NW・WVで始まるコード：</span>接続に関するエラーです。ルーターの再起動から試します。</li>
            <li>・<span className="font-bold" style={strong}>WSで始まるコード：</span>アカウントの停止やサーバーに関するもので、本体の修理では解決しません。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>PS5のメイン基板の交換は30,800円（オンライン修理）です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="main">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />主なPS5のエラーコードと公式の対処</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>エラーコード</th><th>公式の説明</th><th>最初に行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CE-100005-6"}</td><td className="text-sm">{"ゲームまたはアプリケーションを読み込めない"}</td><td className="text-sm">{"ゲームを削除して入れ直す。ディスク版はディスクをふいてから入れ直す"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-107857-8"}</td><td className="text-sm">{"アプリケーションの起動中またはアップデート中のエラー"}</td><td className="text-sm">{"本体とゲームを最新にし、続く場合はセーフモードでデータベースを再構築する"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-106485-4"}</td><td className="text-sm">{"システムソフトウェアまたはアプリケーションデータの読み取りの問題"}</td><td className="text-sm">{"システムソフトウェアを最新のバージョンにする"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-110538-8"}</td><td className="text-sm">{"Blu-ray Discの読み取りに失敗"}</td><td className="text-sm">{"ディスクの汚れ・傷と入れ方を確認し、別のディスクで試す"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-110555-7"}</td><td className="text-sm">{"ディスクを読み取れない"}</td><td className="text-sm">{"PS5で使えるディスクか、別のディスクが再生できるかを確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-107649-7"}</td><td className="text-sm">{"ディスクのデータとインストール済みのデータが異なる"}</td><td className="text-sm">{"ゲームと関連するアプリケーションを削除し、そのディスクで入れ直す"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-100028-1"}</td><td className="text-sm">{"SSDの空きスペースが足りない"}</td><td className="text-sm">{"「設定」＞「ストレージ」＞「本体ストレージ」から不要なデータを削除する"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-100006-7"}</td><td className="text-sm">{"外部ストレージドライブを認識できない"}</td><td className="text-sm">{"ケーブルを挿し直し、USBハブを外して直接つなぐ。拡張ストレージは初回にフォーマットが必要"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-113338-9"}</td><td className="text-sm">{"システムソフトウェアのアップデート中のエラー"}</td><td className="text-sm">{"48時間ほどあけてから、もう一度アップデートする"}</td></tr>
                <tr><td className="font-bold text-sm">{"NP-102944-0"}</td><td className="text-sm">{"最新のシステムソフトウェアのインストールが必要"}</td><td className="text-sm">{"インターネット経由、USBドライブ、ゲームディスクのいずれかで更新する"}</td></tr>
                <tr><td className="font-bold text-sm">{"NW-102307-3"}</td><td className="text-sm">{"PlayStationへの接続中の通信エラー"}</td><td className="text-sm">{"ルーターとモデムの電源を切って5分以上待つ。PS5とルーターを近づける"}</td></tr>
                <tr><td className="font-bold text-sm">{"WS-116332-6"}</td><td className="text-sm">{"PS5からのアクセスが禁止されているか、一時的に利用できない"}</td><td className="text-sm">{"利用規約違反による停止でなければ、時間をおいて再試行する"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/error-codes/ps5/', 'PlayStation「PS5のエラーコード」')}と、各エラーコードの個別ページ（2026年12月24日確認）。対処は当サイトで要約しています。</p>
          <p className="text-sm mt-4" style={muted}>
            ゲームのプレイ中にフリーズして出るCE-108255-1やCE-100095-5などは、<Link href="/knowledge/ps5-freeze/" style={linkStyle}>PS5がフリーズするときの対処</Link>で、フリーズの対処と合わせて説明しています。
          </p>
        </section>
        <section className="mb-12" id="prefix">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />先頭の文字で分かるエラーの種類</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>先頭の文字</th><th>公式一覧の件数</th><th>主な内容</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CE"}</td><td className="text-sm">{"74件"}</td><td className="text-sm">{"本体・ゲーム・ディスク・ストレージ・アップデートなど。通信の内容も一部含む"}</td></tr>
                <tr><td className="font-bold text-sm">{"WS"}</td><td className="text-sm">{"29件"}</td><td className="text-sm">{"アカウントの利用停止、サーバー、サブスクリプションなど"}</td></tr>
                <tr><td className="font-bold text-sm">{"NP"}</td><td className="text-sm">{"24件"}</td><td className="text-sm">{"システムソフトウェアの更新、サーバー、アカウントなど"}</td></tr>
                <tr><td className="font-bold text-sm">{"NW"}</td><td className="text-sm">{"16件"}</td><td className="text-sm">{"ネットワークやWi-Fiの接続"}</td></tr>
                <tr><td className="font-bold text-sm">{"WV"}</td><td className="text-sm">{"6件"}</td><td className="text-sm">{"サーバーへの接続"}</td></tr>
                <tr><td className="font-bold text-sm">{"SU"}</td><td className="text-sm">{"4件"}</td><td className="text-sm">{"システムソフトウェアのアップデート"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/error-codes/ps5/', 'PlayStation「PS5のエラーコード」')}に掲載されている153件を2026年12月24日に集計。主な内容は、公式の説明文をもとに当サイトで整理したもので、公式による分類ではありません。</p>
          <p className="text-sm mt-4" style={muted}>
            公式一覧の153件のうち、CEで始まるコードが74件で約半数です。CEのコードには、ディスクやストレージのように本体側を確かめるものと、サーバーへの接続のように通信を確かめるものが混ざっているため、番号ごとの確認が必要です。NWとWVで始まるコードは、一覧の説明がいずれも通信に関する内容です。
          </p>
        </section>
        <section className="mb-12" id="group">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />本体の故障より先に確かめたいコード</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>システムソフトウェアの更新を求めるコード：</span>一覧の説明に「最新のシステムソフトウェア」のインストールやアップデートの失敗が書かれたコードは8件あります。本体がインターネットにつながらない場合でも、パソコンでUSBドライブにダウンロードする方法や、より新しいシステムソフトウェアを含むゲームディスクを使う方法があると、公式は案内しています。</li>
            <li>・<span className="font-bold" style={strong}>ディスクの読み取りに関するコード：</span>一覧の説明にディスクの読み取りが書かれたコードは4件です。ほかのディスクを読み取れる場合は、ディスク側の汚れや傷が考えられます。縦置きのPS5では、ディスクのラベル面を左側にして入れます。</li>
            <li>・<span className="font-bold" style={strong}>アカウントの停止に関するコード：</span>WSで始まるコードの多くは、アカウントや本体からのアクセスの停止、サーバーの混雑に関するものです。本体を修理しても解決しないため、PlayStationステータスページや登録したメールアドレスへの通知を確認します。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/error-codes/ps5/', 'PlayStation「PS5のエラーコード」')}、{ext('https://www.playstation.com/ja-jp/support/error-codes/ps5/np-102944-0/', 'PlayStation「NP-102944-0の解決方法」')}、{ext('https://www.playstation.com/ja-jp/support/error-codes/ps5/ce-100005-6/', 'PlayStation「CE-100005-6の解決方法」')}（2026年12月24日確認）。件数は一覧の説明文を当サイトで検索した数です。</p>
        </section>
        <section className="mb-12" id="data">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />対処でデータが消えるかどうか</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>対処</th><th>ゲーム・セーブデータ</th><th>公式に案内のあるコードの例</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"システムソフトウェアのアップデート"}</td><td className="text-sm">{"消えない（公式の案内に削除の記載なし）"}</td><td className="text-sm">{"NP-102944-0、CE-106485-4、CE-113338-9"}</td></tr>
                <tr><td className="font-bold text-sm">{"セーフモードの「データベースを再構築」"}</td><td className="text-sm">{"消えない"}</td><td className="text-sm">{"CE-107857-8"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームの削除と再インストール"}</td><td className="text-sm">{"ゲームは入れ直し。セーブデータは別に保存されている場合がある"}</td><td className="text-sm">{"CE-100005-6、CE-107649-7"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体ストレージのデータ削除"}</td><td className="text-sm">{"削除したデータは消える"}</td><td className="text-sm">{"CE-100028-1"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：各エラーコードの個別ページ、{ext('https://www.playstation.com/ja-jp/support/hardware/safe-mode-playstation/', 'PlayStation「PS5 / PS4のセーフモード」')}（2026年12月24日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            PS5を初期化する対処を選ぶ前に、セーブデータをPlayStation Plusのクラウドストレージ、またはUSBストレージへ保存しておきます。保存の方法は<Link href="/knowledge/ps5-backup/" style={linkStyle}>PS5のバックアップ</Link>で説明しています。
          </p>
        </section>
        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />直らない場合の修理料金と、売る場合の価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>修理の内容（PS5）</th><th>オンライン修理</th><th>オンライン修理以外</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"メイン基板の交換"}</td><td className="text-sm">{"30,800円"}</td><td className="text-sm">{"33,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ディスク読取／駆動ブロックの修理／交換"}</td><td className="text-sm">{"12,100円"}</td><td className="text-sm">{"13,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"電源ブロックの交換"}</td><td className="text-sm">{"13,200円"}</td><td className="text-sm">{"14,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"外装部品の交換"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"11,550円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（2026年12月24日確認・税込の参考料金）。デジタル・エディションのメイン基板は30,250円／32,450円、PS5 Proは58,300円／60,500円です。修理料金が10,500円以上になる場合は、メールかSMSで見積もりの連絡があります。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>駿河屋の買取価格（動作品）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PS5（CFI-2000A01）"}</td><td className="text-sm">{"68,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5 デジタル・エディション（CFI-2000B01）"}</td><td className="text-sm">{"60,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5 Pro（CFI-7000B01）"}</td><td className="text-sm">{"130,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CFI-2000A01&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CFI-2000B01&rankBy=purchase_price(int):descending', '同（CFI-2000B01）')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CFI-7000B01&rankBy=purchase_price(int):descending', '同（CFI-7000B01）')}（2026年12月24日確認）。本体単体の掲載価格です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>動作不良品の一覧：</span>駿河屋の「動作不良ゲームハード買取保証」の一覧に、PS5本体は載っていません（2026年12月24日確認）。エラーが残ったまま売る場合は、申し込みの前に扱いを確認します。</li>
            <li>・<span className="font-bold" style={strong}>エラーが続く本体を売る前に：</span>初期化ができる状態であれば、PlayStation Networkからサインアウトし、本体を初期化してから送ります。初期化の手順は<Link href="/knowledge/data-delete/" style={linkStyle}>データの消去</Link>にまとめています。</li>
          </ul>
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
            <Link href="/knowledge/ps5-freeze/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5がフリーズするとき</p>
              <p className="text-xs" style={muted}>フリーズの対処とエラーコード</p>
            </Link>
            <Link href="/knowledge/ps4-error-code/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4のエラーコード</p>
              <p className="text-xs" style={muted}>番号別の意味と対処</p>
            </Link>
            <Link href="/hardware/ps5/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
