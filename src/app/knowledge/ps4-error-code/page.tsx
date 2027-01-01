import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS4のエラーコード一覧と対処｜CE-34878-0など番号別の意味と修理の目安【2026年12月】";
const DESCRIPTION = "PS4のエラーコードの意味と対処を、PlayStation公式の案内をもとに番号別に整理しました。公式一覧243件の先頭文字別の内訳、データが消える対処と消えない対処、修理料金と買取価格も2026年12月22日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps4 エラーコード", "ps4 エラーコード 一覧", "ce-34878-0", "ce-30005-8", "ps4 エラー 対処"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps4-error-code/' },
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
  { q: "PS4のCE-34878-0はどういう意味ですか？", a: "ゲームまたはアプリケーションでエラーが発生したことを示すコードです。公式の案内では、システムソフトウェアとゲームの更新、PS4の再起動、PlayStation Cameraの取り外し、交換したHDDを元に戻すこと、初期化の順に挙げられています。" },
  { q: "エラーコードを見逃しました。あとから確認できますか？", a: "「設定」＞「システム」＞「エラー履歴」で、本体で発生したエラーの一覧を確認できます。" },
  { q: "データベースの再構築をするとセーブデータは消えますか？", a: "消えません。PlayStation公式は、初期化とは異なり、ゲームデータやセーブデータは削除されないと案内しています。" },
  { q: "エラーコードが出るPS4は修理に出せますか？", a: "2026年12月22日の確認では、アフターサービスの受付終了の一覧に載っていないのはCUH-2200シリーズだけです。ほかの型番はメーカーの修理を選べません。" },
  { q: "エラーが出るPS4は売れますか？", a: "駿河屋の動作不良品の一覧では、PS4が6,000円、薄型が7,000円、PS4 Proが8,500円です（2026年12月22日確認）。申し込みのときに、動作不良であることを伝える必要があります。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS4のエラーコードの意味と番号別の対処", datePublished: '2026-12-22', dateModified: '2027-01-01', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS4のエラーコード" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS4のエラーコードの意味と対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>番号別の対処、先頭の文字の見分け方、修理料金【2026年12月22日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS4のエラーコードは、先頭の文字と番号で内容が分かれています。公式の一覧の先頭に載っているCE-34878-0は、ゲームやアプリケーションのエラーで、システムソフトウェアとゲームの更新、本体の再起動から試します。HDDやディスクドライブに関するコードが続く場合は、本体の故障の可能性があります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2027年1月1日（SIEの年末年始の修理の案内は同日に確認。手順・料金・買取価格は2026年12月22日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>番号を確認し、更新と再起動、データベースの再構築の順に試します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>CE-34878-0：</span>ゲームやアプリケーションのエラーです。更新と再起動から試します。</li>
            <li>・<span className="font-bold" style={strong}>NW・WVで始まるコード：</span>接続に関するエラーです。通信環境を先に確認します。</li>
            <li>・<span className="font-bold" style={strong}>故障の可能性があるコード：</span>CE-30005-8、CE-34305-5、CE-34335-8は、HDDやディスクドライブに関するエラーです。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>受付中の型番はCUH-2200シリーズだけです。HDDとディスクドライブの修理は7,150円からです。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="main">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />主なPS4のエラーコードと公式の対処</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>エラーコード</th><th>公式の説明</th><th>最初に行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CE-34878-0"}</td><td className="text-sm">{"ゲーム／アプリケーションでエラーが発生"}</td><td className="text-sm">{"システムソフトウェアとゲームを最新にし、PS4を再起動する"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-36329-3"}</td><td className="text-sm">{"システムソフトウェアのエラー"}</td><td className="text-sm">{"システムソフトウェアを更新する。設定を開けない場合はセーフモードの3を使う"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-30002-5"}</td><td className="text-sm">{"アプリケーションのデータが破損している可能性"}</td><td className="text-sm">{"セーフモードの3で更新し、続く場合はそのアプリケーションを削除して入れ直す"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-32869-8"}</td><td className="text-sm">{"データベースの一部が壊れている可能性"}</td><td className="text-sm">{"セーフモードの5でデータベースを再構築する"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-38612-0"}</td><td className="text-sm">{"HDD上のアプリケーションデータが一部破損している可能性"}</td><td className="text-sm">{"セーブデータをバックアップし、アプリケーションを入れ直す"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-30005-8"}</td><td className="text-sm">{"HDD・ディスクドライブへのアクセス中のエラー"}</td><td className="text-sm">{"ディスクの傷と汚れを確認し、セーフモードの5を試す"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-34305-5"}</td><td className="text-sm">{"HDDからの情報の読み込みに失敗"}</td><td className="text-sm">{"システムソフトウェアを更新し、交換したHDDは元に戻す。続く場合はPS4を初期化する"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-34335-8"}</td><td className="text-sm">{"HDDが検出されない"}</td><td className="text-sm">{"電源コードを抜き、HDDが正しく取り付けられているかを確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-35918-6・CE-32921-7・CE-35290-9・CE-35486-6"}</td><td className="text-sm">{"ディスクを読み取れない"}</td><td className="text-sm">{"ディスクをふき、別のディスクで試す"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-37857-0"}</td><td className="text-sm">{"USBストレージを認識できない"}</td><td className="text-sm">{"接続し直し、FATまたはexFAT形式かを確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"CE-37704-1"}</td><td className="text-sm">{"HDDの空き容量が不足"}</td><td className="text-sm">{"使わないゲームを削除する"}</td></tr>
                <tr><td className="font-bold text-sm">{"SU-30746-0・SU-42481-9"}</td><td className="text-sm">{"システムソフトウェアのアップデートに失敗"}</td><td className="text-sm">{"再起動してやり直し、続く場合はUSB機器から更新する"}</td></tr>
                <tr><td className="font-bold text-sm">{"WS-37337-3・WS-37368-7"}</td><td className="text-sm">{"アカウントが利用停止"}</td><td className="text-sm">{"登録したメールアドレスに届いた通知を確認する"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/error-codes/ps4/', 'PlayStation「PS4のエラーコード」')}と、各エラーコードの個別ページ（2026年12月22日確認）。対処は当サイトで要約しています。</p>
          <p className="text-sm mt-4" style={muted}>
            同じ番号でも、原因は1つとは限りません。CE-34878-0の場合、公式の対処には、PlayStation Cameraを外して顔認識を無効にすること、交換したHDDを元のHDDに戻すこと、PS4を初期化することも挙げられています。
          </p>
        </section>
        <section className="mb-12" id="prefix">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />先頭の文字で分かるエラーの種類</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>先頭の文字</th><th>公式一覧の件数</th><th>主な内容</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CE"}</td><td className="text-sm">{"99件"}</td><td className="text-sm">{"本体・ゲーム・ディスク・HDD・USB機器など。ネットワークの内容も一部含む"}</td></tr>
                <tr><td className="font-bold text-sm">{"NP"}</td><td className="text-sm">{"39件"}</td><td className="text-sm">{"PlayStationのサーバーへの接続、アカウント、シェアプレイなど"}</td></tr>
                <tr><td className="font-bold text-sm">{"E"}</td><td className="text-sm">{"24件"}</td><td className="text-sm">{"クレジットカード・プロダクトコードなど支払いの情報、サーバーへの接続"}</td></tr>
                <tr><td className="font-bold text-sm">{"NW"}</td><td className="text-sm">{"23件"}</td><td className="text-sm">{"ネットワークやWi-Fiの接続"}</td></tr>
                <tr><td className="font-bold text-sm">{"WS"}</td><td className="text-sm">{"21件"}</td><td className="text-sm">{"アカウントの利用停止、サーバー、支払いなど"}</td></tr>
                <tr><td className="font-bold text-sm">{"WC"}</td><td className="text-sm">{"20件"}</td><td className="text-sm">{"クレジットカード、コード番号、カートなど支払いの手続き"}</td></tr>
                <tr><td className="font-bold text-sm">{"SU"}</td><td className="text-sm">{"13件"}</td><td className="text-sm">{"システムソフトウェアのアップデート"}</td></tr>
                <tr><td className="font-bold text-sm">{"WV"}</td><td className="text-sm">{"4件"}</td><td className="text-sm">{"サーバーへの接続"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/error-codes/ps4/', 'PlayStation「PS4のエラーコード」')}に掲載されている243件を2026年12月22日に集計。主な内容は、公式の説明文をもとに当サイトで整理したもので、公式による分類ではありません。</p>
          <p className="text-sm mt-4" style={muted}>
            NWとWVで始まるコードは、一覧の説明がいずれも通信に関する内容です。本体の故障を疑う前に、ルーターの再起動や、ほかの機器で通信できるかどうかを確認することをおすすめします。CEで始まるコードは内容が幅広いため、番号ごとの確認が必要です。
          </p>
        </section>
        <section className="mb-12" id="history">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />消えてしまったエラーコードを確認する方法</h2>
          <p className="text-sm mt-4" style={muted}>
            エラーの画面を閉じたあとでも、PS4の「設定」＞「システム」＞「エラー履歴」から、本体で発生したエラーの一覧を確認できます。項目を選ぶと詳細が表示され、解決方法の情報が含まれている場合もあります。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/view-console-error-history/', 'PlayStation「本体のエラー履歴を表示する方法」')}（2026年12月22日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            同じコードが何度も記録されている場合は、番号と発生した日時を控えておくと、問い合わせや修理の申し込みで状況を伝えやすくなります。
          </p>
        </section>
        <section className="mb-12" id="data">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />対処でデータが消えるかどうか</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>セーフモードの項目</th><th>ゲーム・セーブデータ</th><th>向いている場面</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"3. システムソフトウェアをアップデートする"}</td><td className="text-sm">{"消去の記載なし"}</td><td className="text-sm">{"更新に失敗する、設定を開けない"}</td></tr>
                <tr><td className="font-bold text-sm">{"4. 設定を初期値に戻す"}</td><td className="text-sm">{"消えない"}</td><td className="text-sm">{"設定の変更後に不具合が出た"}</td></tr>
                <tr><td className="font-bold text-sm">{"5. データベースを再構築する"}</td><td className="text-sm">{"消えない"}</td><td className="text-sm">{"読み込みやディスクのエラー、データベースの破損"}</td></tr>
                <tr><td className="font-bold text-sm">{"6. PS4を初期化する"}</td><td className="text-sm">{"すべて消える"}</td><td className="text-sm">{"ほかの方法で直らない"}</td></tr>
                <tr><td className="font-bold text-sm">{"7. PS4を初期化する（システムソフトウェアを再インストールする）"}</td><td className="text-sm">{"すべて消える"}</td><td className="text-sm">{"6でも直らない"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/safe-mode-playstation/', 'PlayStation「PS5／PS4のセーフモード」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（2026年12月22日確認）。向いている場面は、エラーコード別の案内をもとに当サイトで整理しています。</p>
          <p className="text-sm mt-4" style={muted}>
            セーフモードは、電源が切れた状態で電源ボタンを押し続け、約7秒後の2度目の電子音で指を離すと起動します。初期化の前には、USB機器などへセーブデータをバックアップしてください。
          </p>
        </section>
        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />故障が疑われるコードの修理料金と買取価格</h2>
          <p className="text-sm mt-4" style={muted}>
            公式の案内で、対処しても直らない場合に本体の故障や修理の可能性が書かれているのは、CE-30005-8、CE-34305-5、CE-34335-8などです（当サイトが個別ページを確認した範囲）。いずれもHDDまたはディスクドライブに関するエラーです。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>関係する部品</th><th>修理の参考料金（オンライン）</th><th>オンライン以外</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ハードディスク（1TB）"}</td><td className="text-sm">{"7,150円"}</td><td className="text-sm">{"11,550円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ハードディスク（2TB）"}</td><td className="text-sm">{"10,450円"}</td><td className="text-sm">{"11,550円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ディスク読取・駆動ブロック"}</td><td className="text-sm">{"7,150円"}</td><td className="text-sm">{"8,250円"}</td></tr>
                <tr><td className="font-bold text-sm">{"メイン基板"}</td><td className="text-sm">{"16,500円"}</td><td className="text-sm">{"18,700円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（2026年12月22日確認・税込）。検査料・部品代・送料を含んだ金額です。オンライン以外のハードディスクの料金には、容量の区別がありません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>修理できる型番：</span>受付終了の一覧に載っていないのは、CUH-2200シリーズだけです。CUH-1000〜2100と、PS4 ProのCUH-7000〜7200は受付が終了しています。</li>
            <li>・<span className="font-bold" style={strong}>動作しないまま売る場合：</span>駿河屋の動作不良品の買取価格は、PS4（CUH-1000番台）が6,000円、薄型（CUH-2000番台）が7,000円、PS4 Proが8,500円です。PS4 Proは、シールかHDDがない場合は7,500円です。</li>
            <li>・<span className="font-bold" style={strong}>動作品との差：</span>CUH-2200AB01の動作品は15,000円です。エラーが解消して正常に動く状態になれば、動作不良品より8,000円高い計算です。</li>
            <li>・<span className="font-bold" style={strong}>売る前の確認：</span>エラーが残っている場合は、申し込みのときに症状とコードを伝えます。駿河屋は、動作不良品には「不良品」と書いたメモを貼るよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-2200AB01&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（2026年12月22日確認）。</p>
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
            <Link href="/knowledge/ps4-disc-not-reading/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4がディスクを読み込まないとき</p>
              <p className="text-xs" style={muted}>確認手順と修理料金</p>
            </Link>
            <Link href="/knowledge/ps4-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4の電源がつかないとき</p>
              <p className="text-xs" style={muted}>ランプ別の確認と修理できる型番</p>
            </Link>
            <Link href="/knowledge/broken/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>壊れたゲーム機の買取</p>
              <p className="text-xs" style={muted}>各社の扱いとジャンク品の価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
