import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'バーチャルゲームカードとは｜2台までの仕組み、ペアリングできないときの登録解除（本体からは年1回）、家族への貸し出し14日間【任天堂公式で確認】';
const DESCRIPTION =
  'バーチャルゲームカードの仕組みを任天堂公式サポートの記載どおりに整理しました。セットできる本体の台数、2台目・3台目へのセットとペアリング、ペアリングできないときの登録解除（本体からは原則1年に1回）、オンラインライセンスとの違い、ファミリーへの貸し出しの条件を記載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['バーチャルゲームカード', 'バーチャルゲームカード とは', 'バーチャルゲームカード 2台', 'バーチャルゲームカード 貸し出し', 'バーチャルゲームカード 解除', 'バーチャルゲームカード ペアリング', 'バーチャルゲームカード 本体 登録', 'オンラインライセンス'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/virtual-game-card/' },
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
const RECHECKED = '2026年12月25日';
const SRC_ABOUT = 'https://support.nintendo.com/jp/switch2/play/digital/vgc/about/index.html';
const SRC_SECOND = 'https://support.nintendo.com/jp/switch2/play/digital/vgc/second/index.html';
const SRC_THIRD = 'https://support.nintendo.com/jp/switch2/play/digital/vgc/third/index.html';
const SRC_LEND = 'https://support.nintendo.com/jp/switch2/play/digital/vgc/lend/index.html';
const SRC_INIT = 'https://support.nintendo.com/jp/switch2/mastery/initialization/index.html';
const SRC_MOVE = 'https://support.nintendo.com/jp/switch/secondary/transfer.html';
const SRC_HELP = 'https://support.nintendo.com/jp/switch2/play/digital/vgc/help/index.html';
const SRC_OL = 'https://support.nintendo.com/jp/switch2/play/digital/vgc/online-license/index.html';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

const numbers = [
  { item: '「バーチャルゲームカードを利用できる本体」', value: '1つのニンテンドーアカウントにつき2台まで（Switch 2とSwitchあわせて）', src: SRC_ABOUT },
  { item: '1つのバーチャルゲームカードをセットできる本体', value: '同時に1台だけ（ソフトと追加コンテンツは別々の本体にセットできない）', src: SRC_ABOUT },
  { item: 'ファミリーへの貸出期間', value: '14日間（過ぎると自動で返却）', src: SRC_LEND },
  { item: '1人に貸し出せる数', value: 'ファミリーグループのメンバー1人につき1つまで', src: SRC_LEND },
  { item: '同時に貸し出せる人数', value: '異なるバーチャルゲームカードなら最大3人まで（1台の本体に貸し出せるのは1つだけ）', src: SRC_LEND },
  { item: 'ウェブサイトからの「利用できる本体」の登録解除', value: '解除すると1年間はウェブサイトから解除できなくなる', src: SRC_INIT },
  { item: 'ゲーム機本体からの「利用できる本体」の登録解除（強制解除）', value: '原則、1つのニンテンドーアカウントにつき1年に1回まで（使用状況により複数回できる場合あり）', src: SRC_HELP },
  { item: 'オンラインライセンスの初期設定', value: 'OFF（自分でONにする。ONにすると同じアカウントの他の本体の設定も変わる）', src: SRC_OL },
];

const cannot = [
  'パッケージ版ソフトをバーチャルゲームカードとして管理すること',
  '1つのバーチャルゲームカードを同時に複数の本体にセットすること',
  '貸し出し中のバーチャルゲームカードで遊ぶこと（返却されるまで遊べない）',
  'ファミリーグループのメンバー以外に貸し出すこと',
  'Nintendo Switch Online加入者限定のソフトや、追加パック利用者だけが使える追加コンテンツを貸し出すこと',
  '借りたバーチャルゲームカードを又貸しすること',
];

const faqs = [
  { q: 'バーチャルゲームカードは中古で売れますか？', a: '任天堂公式サポートでは、バーチャルゲームカードはニンテンドーeショップなどで購入したダウンロードソフトや追加コンテンツを、ゲームカードのように管理できるものと説明されています。現物のゲームカードではないため、パッケージ版ソフトのように買取店に送ることはできません。購入したソフトの情報はニンテンドーアカウントで管理され、本体を初期化しても新しい本体で再ダウンロードできます（配信を中止・終了したソフトは再ダウンロードできないことがあります）。' },
  { q: 'Switch本体を売る前に、バーチャルゲームカードはどうすればよいですか？', a: 'インターネットに接続できる環境で本体を初期化してください。Switch 2の初期化ページでは、インターネットに接続せずに初期化すると「バーチャルゲームカードを利用できる本体」の登録が消去されず、消去されるまでほかの本体を登録できないと案内されています。その場合は、ニンテンドーアカウントのウェブサイトから登録を解除できます。' },
  { q: '3台目の本体でもダウンロードソフトを遊べますか？', a: '3台目以降の本体にバーチャルゲームカードをセットするには、「利用できる本体」のどちらかとペアリングを入れ替えます。また、「オンラインライセンス」を使うと、バーチャルゲームカードをセットしなくても、インターネットに接続した本体で自分で購入したダウンロードソフトを遊べます。' },
  { q: '別の本体にセットすると、もとの本体のセーブデータは消えますか？', a: '消えません。公式サポートでは、これまでセットしていた本体からバーチャルゲームカードを取り外してもセーブデータやソフトのデータは残り、セットしなおすことで遊べると記載されています。' },
  { q: 'バーチャルゲームカードのペアリングができないときはどうすればよいですか？', a: '任天堂サポートでは、2つの方法が案内されています。1つは「オンラインライセンス」を使う方法で、インターネットに接続した本体なら、カードをセットしなくてもソフトを購入した本人が遊べます。もう1つは、本体の故障・紛失・遠方などでペアリングできない場合に、ゲーム機本体またはスマートフォン・パソコン（ニンテンドーアカウントのウェブサイト）から、登録済みの本体を解除する方法です。' },
  { q: 'バーチャルゲームカードを利用できる本体の登録解除は何回できますか？', a: 'ゲーム機本体から解除（強制解除）できるのは、原則として1つのニンテンドーアカウントにつき1年に1回です。ニンテンドーアカウントのウェブサイトから解除した場合も、その後1年間はウェブサイトからの解除ができなくなります。本体の使用状況によっては、本体から複数回解除できる場合があると案内されています。' },
  { q: 'オンラインライセンスとバーチャルゲームカードはどう違いますか？', a: 'バーチャルゲームカードをセットした本体（利用できる本体の1台目・2台目）では、その本体内のすべてのユーザーが遊べます。オンラインライセンスは3台目以降の本体でも使えますが、遊べるのはソフトを購入したユーザーだけで、起動時にインターネット接続が必要です。複数の本体で同時に使うことはできません。' },
  { q: 'バーチャルゲームカードで遊ぶのに、常にインターネット接続が必要ですか？', a: 'セットするときはインターネット接続が必要ですが、セット後はインターネット接続なしで遊べると記載されています。' },
];

export default function VirtualGameCardPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'バーチャルゲームカードとは｜セットできる本体は2台まで・家族への貸し出しは14日間、本体を売る前に解除する登録', datePublished: '2026-12-06', dateModified: '2026-12-25', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'バーチャルゲームカード' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            バーチャルゲームカードとは<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>2台までの仕組み・貸し出しの条件と、本体を売る前にすること</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            バーチャルゲームカードは、購入したダウンロードソフトや追加コンテンツを、ゲームカードのように本体へ「セット」して管理する仕組みです。Nintendo Switch 2とNintendo Switchで共通です。本ページでは任天堂公式サポートの記載をもとに、台数や貸し出しの条件と、Switch本体を売る・譲る前に必要な登録の解除をまとめています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{RECHECKED}（任天堂サポートの各ページで同日に再確認。{CHECKED}の記載に変更がないことを確かめ、ペアリングできないときの解除とオンラインライセンスを追加）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：ダウンロードソフトを「どの本体で遊ぶか」を決める仕組みで、利用できる本体は2台までです</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>対象：</span>購入したダウンロードソフトと追加コンテンツ。パッケージ版ソフトは対象外です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>台数：</span>「利用できる本体」は1アカウント2台まで。1つのカードは同時に1台にしかセットできません。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ペアリングできないとき：</span>オンラインライセンスを使うか、本体・ウェブサイトから登録を解除します。本体からの強制解除は原則1年に1回です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>貸し出し：</span>ファミリーグループのメンバーに14日間貸し出せます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本体を売る前：</span>インターネットに接続した状態で初期化し、「利用できる本体」の登録を消去します。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：任天堂サポート {ext(SRC_ABOUT, '「バーチャルゲームカードとは」')}・{ext(SRC_INIT, '「本体を初期化する」')}・{ext(SRC_HELP, '「ペアリングで困ったときは」')}（{RECHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="numbers">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />数字で見るバーチャルゲームカードのルール</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>任天堂公式の記載</th><th>出典</th></tr></thead>
              <tbody>
                {numbers.map((r) => (
                  <tr key={r.item}>
                    <td className="font-bold text-sm">{r.item}</td>
                    <td className="text-sm">{r.value}</td>
                    <td className="text-sm">{ext(r.src, '任天堂サポート')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>任天堂サポートの複数のページに分かれている数値を、当サイトで1つの表にまとめました（{CHECKED}確認・{RECHECKED}再確認）。</p>
        </section>

        <section className="mb-12" id="second">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />2台目・3台目の本体にセットする</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass-card p-5">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>2台目の本体</h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
                <li>・1台目の「利用できる本体」とのペアリングが初回だけ必要です。</li>
                <li>・ペアリングは本体同士のローカル通信で行います（スマートフォンからはできません）。両方の本体を手元に用意し、インターネットに接続します。</li>
                <li>・2台目の本体で、HOMEメニューの「バーチャルゲームカード」→ユーザー→カードを選び、「この本体にセットする」を選びます。</li>
                <li>・ペアリング後は、本体が離れた場所にあってもセット先を入れ替えられます。ニンテンドーアカウントのウェブサイトからも入れ替えられます。</li>
              </ul>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>3台目以降の本体</h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
                <li>・「利用できる本体」の2台のうち、どちらかとペアリングを入れ替えます（入れ替えられた本体は登録が解除されます）。</li>
                <li>・登録を解除する本体は、インターネットに接続されていれば手元に無くても進められます。</li>
                <li>・オンラインライセンスを使えば、カードをセットしなくても、インターネットに接続した本体で自分で購入したソフトを遊べます。</li>
              </ul>
            </div>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：任天堂サポート {ext(SRC_SECOND, '「2台目の本体にバーチャルゲームカードをセットする」')}・{ext(SRC_THIRD, '「3台目以降の本体にバーチャルゲームカードをセットする」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="pairing">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ペアリングができないとき（本体の故障・紛失・遠方）</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>2台目・3台目の本体にセットするには、初回だけ本体同士を近づけてローカル通信でペアリングします。本体が壊れている、手元に無いなどでペアリングできない場合、任天堂サポートでは次の2つの方法が案内されています。</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass-card p-5">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>方法1：登録済みの本体を解除する</h3>
              <ol className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
                <li>1. HOMEメニューの「バーチャルゲームカード」を選びます。</li>
                <li>2. 解除したいユーザーを選び、「設定」を選びます。</li>
                <li>3. 「登録済みの本体」→「バーチャルゲームカードを利用できる本体」から、解除したい本体を選びます。</li>
                <li>4. 「登録を解除する」→「解除する」を選び、「登録を解除できました。」と表示されたら完了です。</li>
              </ol>
              <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>本体からの解除は、原則1つのニンテンドーアカウントにつき1年に1回までです（画面に「強制的に解除ができるのは、1年に1回までです。」と表示されます）。スマートフォン・パソコンからは、ニンテンドーアカウントのウェブサイトで解除できます。解除後に手元の本体でカードをセットすると、その本体が「利用できる本体」になります。</p>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>方法2：オンラインライセンスを使う</h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
                <li>・インターネットに接続している間は、カードをセットしなくても、購入したダウンロードソフト・追加コンテンツを遊べます。</li>
                <li>・遊べるのはソフトを購入したユーザー（ニンテンドーアカウント）だけです。</li>
                <li>・初期設定はOFFです。HOMEメニューのユーザーアイコン→「ユーザー設定」→「オンラインライセンスの設定」でONにします。</li>
                <li>・同じソフトを、カードをセットした本体と別の本体で同時に遊ぶことはできません。</li>
              </ul>
            </div>
          </div>
          <div className="overflow-x-auto mt-6">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>カードで遊べる人</th><th>オンラインライセンス</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">1台目・2台目</td><td className="text-sm">本体内の全ユーザー</td><td className="text-sm">購入した人だけ</td></tr>
                <tr><td className="text-sm font-bold">3台目以降</td><td className="text-sm">遊べない</td><td className="text-sm">購入した人だけ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>カードで遊べるのは、その本体にセットされているカードだけです。オンラインライセンスは起動時にインターネット接続が必要で、接続されない時間が続くとゲームが中断されます。出典：任天堂サポート {ext(SRC_HELP, '「ペアリングで困ったときは」')}・{ext(SRC_OL, '「オンラインライセンスを使ってソフトを遊ぶ」')}（{RECHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="lend">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ファミリーグループへの貸し出し</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・貸し出せるのは、ソフトを購入したニンテンドーアカウントのファミリーグループのメンバーだけです。</li>
            <li>・貸し出すときは、本体を持ち寄ってローカル通信できる状態にし、インターネットにも接続します。</li>
            <li>・14日間が過ぎると自動で返却されます。期間内に手動で返す・返してもらうこともできます（遊ばれている最中は返してもらえません）。</li>
            <li>・貸し出した側は、返却されるまでそのソフトで遊べません。ソフトのデータやセーブデータは残ります。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SRC_LEND, '任天堂サポート「バーチャルゲームカードをファミリーグループに貸し出す」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="cannot">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />バーチャルゲームカードでできないこと</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            {cannot.map((t) => <li key={t}>・{t}</li>)}
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SRC_ABOUT, '任天堂サポート「バーチャルゲームカードとは」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Switch本体を売る・譲る前に確認すること</h2>
          <ol className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li><strong style={{ color: 'var(--color-deep-blue)' }}>Step 1. データを新しい本体に移す</strong>　ユーザーの引っ越しをすると、そのユーザーがセットしていたバーチャルゲームカードは元の本体からすべて取り外されます。引っ越し先では自動でセットされないため、HOMEメニューの「バーチャルゲームカード」からセットします。</li>
            <li><strong style={{ color: 'var(--color-deep-blue)' }}>Step 2. インターネットに接続した状態で初期化する</strong>　Switch 2の初期化ページでは、インターネットに接続せずに初期化すると「利用できる本体」の登録が消去されず、その本体がインターネットに接続されるまでほかの本体を登録できないと案内されています。</li>
            <li><strong style={{ color: 'var(--color-deep-blue)' }}>Step 3. 登録が残ったときはウェブサイトで解除する</strong>　ニンテンドーアカウントのウェブサイトで「ゲーム機本体」→「バーチャルゲームカードを利用できる本体」から解除できます。ウェブサイトから解除すると、その後1年間はウェブサイトからの解除ができなくなります。本体にログインしていたアカウントごとに操作が必要です。</li>
          </ol>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：任天堂サポート {ext(SRC_MOVE, '「ユーザーの引っ越しとセーブデータの引っ越し」')}・{ext(SRC_INIT, '「本体を初期化する」（Nintendo Switch 2）')}（{CHECKED}確認）。データの移し方は<Link href="/knowledge/switch-data-transfer/" style={linkStyle}>Switchのデータ移行</Link>、初期化の手順は<Link href="/knowledge/data-delete/" style={linkStyle}>ゲーム機のデータ削除・初期化</Link>で解説しています。</p>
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
            <Link href="/knowledge/switch-data-transfer/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switchのデータ移行</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>引っ越し・まるごと転送の違い</p>
            </Link>
            <Link href="/knowledge/switch-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switchの付属品</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>モデル別のセット内容と買取価格</p>
            </Link>
            <Link href="/hardware/switch2/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switch 2の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>各社の公式価格をモデル別に比較</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
