import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'Switchのデータ移行のやり方｜ユーザーの引っ越し・セーブデータの引っ越し・まるごと転送の違いと、先に本体を売るときの方法【任天堂公式で確認】';
const DESCRIPTION =
  'Switchのデータ移行を、ユーザーの引っ越し・セーブデータの引っ越し・Switch 2へのまるごと転送の3つに分けて任天堂公式サポートの記載どおりに整理しました。新しい本体を買う前に今の本体を売る場合のサーバー経由の転送（保管期限約1年）も記載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['switch データ移行', 'switch 引っ越し', 'switch セーブデータ 移行', 'switch2 まるごと転送', 'switch 売る前 データ移行'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch-data-transfer/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月6日';
const SRC_MOVE = 'https://support.nintendo.com/jp/switch/secondary/transfer.html';
const SRC_SERVER = 'https://support.nintendo.com/jp/switch2/prepare/systemtransfers/server/index.html';
const SRC_SYS = 'https://support.nintendo.com/jp/switch2/prepare/systemtransfers/index.html';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 方法ごとの違い（任天堂公式サポートの記載を当サイトで表に整理）
const methods = [
  { item: '移せるもの', user: 'ユーザー・連携したニンテンドーアカウント・フレンド・ユーザーごとのセーブデータなど', save: 'セーブデータだけ', server: '本体のほぼすべてのデータ（Switch 2へ）' },
  { item: '移行先', user: 'Switchファミリーの別の本体（種類は問わない）', save: '同じニンテンドーアカウントを連携した別の本体のユーザー', server: 'Switch 2（初回設定のときだけ）' },
  { item: '両方の本体が手元に必要か', user: '必要（近くの本体同士で通信）', save: '必要（近くの本体同士で通信）', server: '不要（受け取り時に転送元の本体は要らない）' },
  { item: '移行元の本体はどうなるか', user: 'ユーザーが出ていく（本体ごとのセーブデータは残る）', save: '移したセーブデータがなくなる', server: 'データを送ると初期化される' },
  { item: '主な制限', user: '移行先にユーザーが8人いる／同じアカウントのユーザーがいると不可', save: '移行先に同じソフトのセーブデータがあると上書き消去', server: 'サーバーでの保管は約1年間（364日）・1アカウント3台分まで' },
];

const notMoved = [
  '本体ごとに保存されるセーブデータ（任天堂のソフトでは『1-2-Switch』『あつまれ どうぶつの森』が該当。あつまれ どうぶつの森は専用の引越しサービスを利用）',
  '本体設定（すべての項目）',
  '更新データ',
  '画面写真/動画（microSDカードの「Nintendo」→「Album」フォルダをパソコンでコピーし直す）',
  'スマートフォンアプリ『Nintendo みまもり Switch』との連携',
];

const faqs = [
  { q: 'Switchのデータ移行をすると、ダウンロードソフトはどうなりますか？', a: '任天堂公式サポートでは、ニンテンドーeショップ関連の情報はニンテンドーアカウントで管理されているため、ユーザーの引っ越し後も購入したダウンロードソフトや追加コンテンツを引き続き利用できると記載されています。ただし、引っ越し先の本体でバーチャルゲームカードのセットが必要です。ニンテンドーアカウントの残高も引き続き利用できます。' },
  { q: 'Switchのデータ移行にNintendo Switch Onlineの加入は必要ですか？', a: 'ユーザーの引っ越しとセーブデータの引っ越しは、加入が条件として挙げられていません（本体のシステムバージョンを最新にし、インターネットに接続できる状態にすることが条件です）。Nintendo Switch Online（有料）の「セーブデータお預かり」を使うと、ほかの本体のセーブデータを別の本体にダウンロード（コピー）することもできます。' },
  { q: 'Switch Liteから有機ELモデルへも移行できますか？', a: '任天堂公式サポートでは、Nintendo Switchファミリーであれば本体の種類に関係なく引っ越しできると記載されています。' },
  { q: '新しいSwitch 2を買う前に、今のSwitchを売ってもデータは引き継げますか？', a: 'Switch 2へ移す場合は、サーバー経由のまるごと転送でデータを先にサーバーへ送れます。保管期限は送ってから約1年間（364日）で、データを送ると転送元の本体は初期化されます。Switch同士の引っ越し（ユーザーの引っ越し・セーブデータの引っ越し）は両方の本体が手元に必要です。' },
  { q: 'microSDカードはそのまま新しい本体で使えますか？', a: 'Switch同士の場合、引っ越し元で使っていたmicroSDカードを引っ越し先で使うには、カードに保存されているデータを消去する必要があると案内されています。Switch 2ではSD Expressに対応していないmicroSDカードは使えませんが、まるごと転送のときに一時的に差し込んで画面写真や動画を取り込むことはできます。' },
];

export default function SwitchDataTransferPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'Switchのデータ移行のやり方｜ユーザーの引っ越し・セーブデータの引っ越し・まるごと転送の違い', datePublished: '2026-12-06', dateModified: '2026-12-06', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'Switchのデータ移行' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Switchのデータ移行のやり方<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>引っ越し2種類とSwitch 2へのまるごと転送の違い</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Switchのデータ移行には、ユーザーごとまとめて移す「ユーザーの引っ越し」、セーブデータだけを移す「セーブデータの引っ越し」、Switch 2へ移す「まるごと転送」があります。本ページでは任天堂公式サポートの記載を方法ごとに整理し、新しい本体を買う前に今の本体を売りたい場合の方法もまとめています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（手順は同日に任天堂サポートで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：買い替えなら「ユーザーの引っ越し」、先に売るならSwitch 2の「サーバー経由のまるごと転送」です</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>Switchを買い替える：</span>新しい本体だけを使う場合は「ユーザーの引っ越し」。両方の本体が手元に必要です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>2台で使い分ける：</span>特定のソフトのセーブデータだけを移すなら「セーブデータの引っ越し」。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>Switch 2に移る：</span>Switch 2の初回設定で「まるごと転送」。Switch 2がまだ無くても、データを先にサーバーへ送れます（保管は約1年間）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本体を売るなら：</span>移行後に本体を初期化してから売ります（サーバー経由のまるごと転送では、データを送ると自動で初期化されます）。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：任天堂サポート {ext(SRC_MOVE, '「ユーザーの引っ越しとセーブデータの引っ越し」')}・{ext(SRC_SERVER, '「サーバー経由でまるごと転送する」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />3つの方法の違い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>ユーザーの引っ越し</th><th>セーブデータの引っ越し</th><th>まるごと転送（サーバー経由）</th></tr></thead>
              <tbody>
                {methods.map((r) => (
                  <tr key={r.item}>
                    <td className="font-bold text-sm">{r.item}</td>
                    <td className="text-sm">{r.user}</td>
                    <td className="text-sm">{r.save}</td>
                    <td className="text-sm">{r.server}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>任天堂サポートの各ページの記載を、当サイトで項目ごとに並べ直した表です（{CHECKED}確認）。まるごと転送はローカル通信（両方の本体を近くに置いてコピー）でも行えます（{ext(SRC_SYS, '任天堂サポート「まるごと転送」')}）。</p>
        </section>

        <section className="mb-12" id="user">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ユーザーの引っ越し（Switchの買い替え向け）</h2>
          <div className="glass-card p-6 mb-4">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>始める前に確認すること</h3>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・引っ越し元と引っ越し先、両方の本体を手元に用意する（近くの本体同士で通信します）</li>
              <li>・両方の本体のシステムバージョンを最新にし、インターネットに接続できる状態にする</li>
              <li>・引っ越しするユーザーにニンテンドーアカウントを連携する</li>
              <li>・ACアダプターに接続した状態で行う</li>
              <li>・引っ越し元の本体に、まだ受け取っていないプレゼントがあれば受け取っておく（残っていると引っ越しできません）</li>
            </ul>
          </div>
          <div className="glass-card p-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>引っ越し後に起きること</h3>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・引っ越ししたユーザーがセットしていたバーチャルゲームカードは、引っ越し元の本体からすべて取り外され、引っ越し元では遊べなくなります。</li>
              <li>・引っ越し先では、バーチャルゲームカードは自動ではセットされません。HOMEメニューの「バーチャルゲームカード」からセットします。</li>
              <li>・引っ越し先の初回設定が終わっているかどうかで、操作の始め方が異なります。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SRC_MOVE, '任天堂サポート「ユーザーの引っ越しとセーブデータの引っ越し」')}（{CHECKED}確認）。バーチャルゲームカードの扱いは<Link href="/knowledge/virtual-game-card/" style={linkStyle}>バーチャルゲームカードとは</Link>で解説しています。</p>
        </section>

        <section className="mb-12" id="save">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />セーブデータの引っ越し（ソフトごとに移す）</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>
            それぞれの本体のHOMEメニューで「設定」→「データ管理」→「セーブデータの引っ越し」を選び、画面の案内に従って操作します。引っ越し元と引っ越し先のユーザーには、同じニンテンドーアカウントを連携しておく必要があります。
          </p>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・引っ越し元の本体からは、そのセーブデータがなくなります（コピーではなく移動です）。</li>
            <li>・引っ越し先にすでにセーブデータがある場合は、上書き消去されます。</li>
            <li>・サーバーのメンテナンス中は開始できません。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SRC_MOVE, '任天堂サポート「ユーザーの引っ越しとセーブデータの引っ越し」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="server">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />先に本体を売りたいとき：サーバー経由のまるごと転送（Switch 2へ）</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>
            転送先のSwitch 2がまだ手元に無い場合は、今の本体のデータを先にサーバーへ送り、後日Switch 2の初回設定で受け取れます。受け取るときに転送元の本体は必要ないため、データを送ったあとの本体を売却に出せます。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>任天堂公式の記載</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">始める場所</td><td className="text-sm">HOMEメニューの「設定」→「本体」→「Nintendo Switch 2 にまるごと転送」→「まだNintendo Switch 2 がない」</td></tr>
                <tr><td className="font-bold text-sm">サーバーでの保管期限</td><td className="text-sm">データを送ってから約1年間（364日）。過ぎるとサーバーから消去</td></tr>
                <tr><td className="font-bold text-sm">送ったあとの本体</td><td className="text-sm">初期化される（すべてのデータが消去される）</td></tr>
                <tr><td className="font-bold text-sm">送れる台数</td><td className="text-sm">1つのニンテンドーアカウントにつき3台分まで（1台のSwitch 2で受け取れるのは1台分）</td></tr>
                <tr><td className="font-bold text-sm">注意</td><td className="text-sm">データを送ったあとにニンテンドーアカウントを削除すると受け取れなくなる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
            受け取り期限は、データを送ったあとに届くメールか、ニンテンドーアカウントのウェブサイト（「ゲーム機本体」→「まるごと転送」）で確認できます。microSDカード内の画面写真や動画が送れなかった場合はカードの保管を案内されるため、そのカードは本体と一緒に売らずに手元に残してください。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SRC_SERVER, '任天堂サポート「サーバー経由でまるごと転送する」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="cannot">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ユーザーの引っ越しで移らないもの</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            {notMoved.map((t) => <li key={t}>・{t}</li>)}
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SRC_MOVE, '任天堂サポート「ユーザーの引っ越しとセーブデータの引っ越し」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />移行が終わった本体を売る前に</h2>
          <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
            ユーザーの引っ越しやセーブデータの引っ越しをしても、引っ越し元の本体には本体設定や本体ごとのセーブデータなどが残ります。売却の前に本体を初期化してください。手順は<Link href="/knowledge/data-delete/" style={linkStyle}>ゲーム機のデータ削除・初期化</Link>、本体と一緒に送る付属品は<Link href="/knowledge/switch-accessories/" style={linkStyle}>Switchの付属品（セット内容）</Link>、買取価格は<Link href="/hardware/switch/" style={linkStyle}>Switch本体の買取価格</Link>・<Link href="/hardware/switch2/" style={linkStyle}>Switch 2の買取価格</Link>で解説しています。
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
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>関連記事</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/knowledge/virtual-game-card/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>バーチャルゲームカードとは</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体を売る前に解除する登録</p>
            </Link>
            <Link href="/knowledge/switch-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switchの付属品</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>モデル別のセット内容と買取価格</p>
            </Link>
            <Link href="/knowledge/ps4-data-transfer/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS4のデータ移行</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>PS4・PS5への移行先別の手順</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
