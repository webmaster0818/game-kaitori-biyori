import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import { hwPrices, HW_CHECKED } from '@/data/hardware-prices';

const TITLE = 'PS4のデータ移行のやり方｜PS4へ・PS5への手順、PS5からPS4へ戻す方法と移せないデータ【2026年12月・PlayStation公式で確認】';
const DESCRIPTION =
  'PS4のデータ移行を、別のPS4へ移す場合とPS5へ移す場合に分けて、PlayStation公式サポートの記載どおりに整理しました。PS5からPS4へセーブデータを戻す方法、同じアカウントが必要な理由、子どもアカウントの扱い、移行後に古いPS4を売る前の初期化も記載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ps4 データ移行', 'ps5からps4 データ移行', 'ps4 データ移行 アカウント', 'ps4 データ移行 やり方', 'ps4 ps5 データ移行', 'ps4 データ移行 できないもの', 'ps4 売る前 初期化'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps4-data-transfer/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月24日';
const SRC_CLOUD = 'https://www.playstation.com/ja-jp/support/subscriptions/ps5-ps-plus-cloud-storage/';
const SRC_PS4 = 'https://www.playstation.com/ja-jp/support/hardware/ps4-transfer-data-between-two-ps4s/';
const SRC_PS5 = 'https://www.playstation.com/ja-jp/support/hardware/transfer-games-saved-data-ps4-ps5/';
const SRC_DISPOSE = 'https://www.playstation.com/ja-jp/support/hardware/transfer-dispose-console/';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);
const yen = (v: number | null | undefined) => (v == null ? '掲載なし' : `${v.toLocaleString('ja-JP')}円`);

// 移行先ごとの違い（PlayStation公式サポートの記載を当サイトで表に整理）
const routes = [
  { item: '移行先の本体にあったデータ', ps4: 'すべて消去される', ps5: '移行先にすでにあるゲーム・セーブデータは移行できない' },
  { item: '移行元の本体のデータ', ps4: '移行後も残る', ps5: '「コピー」として移行（移行元に残る）' },
  { item: 'つなぎ方', ps4: '無線はLANケーブル1本で本体同士を接続／有線は両方を同じルーターに接続', ps5: '同じネットワークに無線または有線で接続（両方が有線ならLANケーブルでの直結は不要）' },
  { item: '開始する場所', ps4: '初めて使うPS4はサインイン直後／それ以外は［設定］＞［システム］＞［別のPS4からデータを移行する］', ps5: '初期設定中の画面／初期設定後は［設定］＞［システム］＞［システムソフトウェア］＞［データ転送］' },
  { item: '事前に必要なこと', ps4: '両方のPS4のシステムソフトウェアを最新にする', ps5: '同じアカウントでサインイン・システムソフトウェアを最新にする・トロフィーを同期する' },
  { item: '移行中の禁止事項', ps4: 'PS4の電源を切らない（故障の原因）', ps5: 'どちらの電源も切らない・ネットワーク設定の変更や接続テストをしない' },
];

const notTransferable = [
  'PlayStationに一度もサインインしていないユーザーのセーブデータ（PS4→PS4）',
  'PlayStationと同期していないトロフィー情報（PS4→PS4）',
  'PlayStation・Netflix・Amazonなどのパスワード（新しい本体で再入力が必要）',
  'PS5の初期設定後に移行する場合、ユーザー情報・本体設定は移行されず、セーブデータもログインしているユーザーの分だけ（PS4→PS5）',
  '内蔵HDDを別のPS4に付け替えて移すこと（HDDが再フォーマットされ、データはすべて消去される）',
];

const sellSteps = [
  { t: 'シリアル番号を控える', d: '所有権を証明する際に役立つ場合があるため、記録して保管するよう公式に案内されています。' },
  { t: 'USB機器・ディスクを外す', d: '本体からすべてのUSB機器を取り外し、ディスクを取り出します。' },
  { t: 'データを移行またはバックアップする', d: '新しい本体が手元にあれば上記の手順で移行します。無い場合は、USBドライブへのコピーやPlayStation Plusのオンラインストレージに保存します。' },
  { t: 'トロフィーを手動で同期する', d: 'トロフィーデータが失われないよう、手動で同期します。' },
  { t: 'PS4を初期化する', d: '［設定］＞［初期化］＞［PS4を初期化する］を選びます。初期化すると本体の設定や情報はすべて削除され、元に戻せません。' },
];

const faqs = [
  { q: 'PS4からPS4へデータ移行すると、古いPS4のデータは消えますか？', a: 'PlayStation公式サポートでは、今までお使いのPS4には移行後もデータが残ると記載されています。消去されるのは移行先（新しいPS4）に保存されていたデータです。古いPS4を売る・譲る場合は、移行が終わったあとに別途初期化してください。' },
  { q: 'PS4のデータ移行にLANケーブルは必要ですか？', a: '無線で移行する場合も、PS4同士をつなぐLANケーブルが1本必要です。有線で移行する場合は、両方のPS4をLANケーブルで同じルーターに接続します。PS4からPS5へ移す場合は、両方の本体が有線でネットワークに接続されていれば、本体同士をLANケーブルで直結する必要はありません。' },
  { q: 'PS4からPS5へは何台分まとめて移行できますか？', a: '公式サポートでは、1台のPS4/PS5から1台のPS5へのみデータ移行が可能と記載されています。' },
  { q: 'データ移行が途中で止まる場合はどうすればよいですか？', a: '公式サポートでは、PlayStationのステータスを確認する、モデムやルーターを再起動する、無線の場合は有線での利用も検討する、不要なデータやアプリケーションを削除して転送するデータ量を減らす、といった対処が案内されています。' },
  { q: 'PS5からPS4へデータ移行できますか？', a: 'PlayStation公式サポートには、PS5からPS4へ本体同士でデータを移す手順は掲載されていません（2026年12月24日確認）。PS5でプレイしたPS4ゲームのセーブデータは、PlayStation Plusのクラウドストレージにアップロードし、PS4でダウンロードすることで移せます。' },
  { q: '別のアカウントのPS4へデータ移行できますか？', a: '公式サポートの手順では、PS4→PS4・PS4→PS5のどちらも、移行元と移行先で同じアカウントにサインインすることが前提です。別のアカウント同士で移行する手順は掲載されていません。' },
  { q: 'PS4本体を交換せずに、新しいPS4へHDDだけ付け替えられますか？', a: 'できません。公式サポートのよくある質問で、PS4の内蔵HDDを別の本体に取り付けると再フォーマットされ、中のデータがすべて消去されると記載されています。' },
];

export default function Ps4DataTransferPage() {
  const ps4Rows = hwPrices.filter((r) => r.family === 'PS4');
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'PS4のデータ移行のやり方｜PS4・PS5への移行先別の手順と、移せないデータ・売る前の初期化', datePublished: '2026-12-06', dateModified: '2026-12-24', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'PS4のデータ移行' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS4のデータ移行のやり方<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>別のPS4へ・PS5へ、移行先ごとの手順と移せないデータ</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS4のデータは、別のPS4にもPS5にも本体同士の通信で移行できます。ただし、移行先によって消えるデータや手順が異なります。本ページでは、PlayStation公式サポートの記載を移行先別に整理し、移行後に古いPS4を売る前の初期化までまとめています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（手順は同日にPlayStation公式サポートで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：移行先の本体のデータが消えるかどうかが最大の違いです</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS4→PS4：</span>新しいPS4に保存されていたデータはすべて消去されます。古いPS4のデータは残ります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS4→PS5：</span>データは「コピー」として移されます。PS5の初期設定中に移すと、ユーザー情報や本体設定も引き継げます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>移行の前に：</span>両方の本体のシステムソフトウェアを最新にし、同じアカウントでサインインします。別のアカウント同士での移行手順は公式に掲載されていません。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS5からPS4へ：</span>本体同士で移す公式の手順はありません。PS4ゲームのセーブデータに限り、PlayStation Plusのクラウドストレージ経由でPS4へ戻せます（<a href="#ps5-to-ps4" style={linkStyle}>手順</a>）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>古いPS4を売るなら：</span>移行してもデータは残るため、最後に［設定］＞［初期化］で初期化します。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：PlayStation公式サポート {ext(SRC_PS4, '「別のPS4からデータを移行する」')}・{ext(SRC_PS5, '「PS4 / PS5からPS5にデータを移行する」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />移行先別の違い（PS4へ移す／PS5へ移す）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>PS4→PS4</th><th>PS4→PS5</th></tr></thead>
              <tbody>
                {routes.map((r) => (
                  <tr key={r.item}>
                    <td className="font-bold text-sm">{r.item}</td>
                    <td className="text-sm">{r.ps4}</td>
                    <td className="text-sm">{r.ps5}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>PlayStation公式サポートの2ページの記載を、当サイトで項目ごとに並べ直した表です（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="ps4-to-ps4">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS4から別のPS4へ移行する手順</h2>
          <div className="glass-card p-6 mb-4">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>移行できるデータ</h3>
            <ul className="space-y-1 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・すべてのユーザーと設定</li>
              <li>・ゲームやセーブデータ</li>
              <li>・本体に保存されたスクリーンショットやビデオクリップ</li>
            </ul>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass-card p-5">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>無線で移行する</h3>
              <ol className="space-y-2 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
                <li>移行元のPS4を無線ネットワークに接続し、自分のアカウントでサインインします。</li>
                <li>両方のPS4をLANケーブル1本でつなぎます。</li>
                <li>移行先のPS4をテレビにつなぎ、同じ無線ネットワーク・同じアカウントでサインインします。</li>
                <li>初めて使うPS4ならサインイン直後に［別のPS4からデータを移行する］が表示されます。それ以外は［設定］＞［システム］から選びます。</li>
              </ol>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>有線で移行する</h3>
              <ol className="space-y-2 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
                <li>移行元のPS4をLANケーブルでルーターに接続し、サインインします。</li>
                <li>移行先のPS4をテレビにつなぎ、LANケーブルで同じルーターに接続して、同じアカウントでサインインします。</li>
                <li>無線の場合と同じく、サインイン直後または［設定］＞［システム］から移行を始めます。</li>
              </ol>
            </div>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>移行中はPS4の電源を切らないでください。公式サポートでは故障の原因になると案内されています。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SRC_PS4, 'PlayStation公式サポート「別のPS4からデータを移行する」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="ps4-to-ps5">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS4からPS5へ移行する手順</h2>
          <ol className="space-y-2 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li>移行元のPS4で、PS5と同じアカウントにサインインし、システムソフトウェアを最新にして、トロフィーを手動で同期します。</li>
            <li>PS4とPS5を同じネットワークに接続します。PS5は付属のHDMIケーブルでテレビにつなぎます（移行元のPS4はテレビにつながなくても構いません）。</li>
            <li>PS5の初期設定中なら、データ移行の画面で案内に従います。初期設定後なら［設定］＞［システム］＞［システムソフトウェア］＞［データ転送］＞［続ける］を選びます。</li>
            <li>移行中にPS5が自動で再起動します。再起動後も一部のデータは移行が続き、進み具合はコントロールセンターの［ダウンロード / アップロード］で確認できます。</li>
          </ol>
          <ul className="space-y-2 text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            <li>・ゲームのサムネイルがゲームホームに表示されたら、ほかのデータの移行中でもそのゲームを遊べます。</li>
            <li>・移行元の本体のログインパスコードは、PS5にもそのまま引き継がれます。PS5へのログイン時も同じパスコードを入力します。</li>
            <li>・PS4でUSB拡張ストレージを使っていた場合は、そのドライブをPS5に接続するだけで、保存されているゲームデータにアクセスできます。</li>
            <li>・ファミリーメンバー（子ども）のアカウントは、PS5の初期設定中にはデータを移行できません。子どものアカウントの初期設定を済ませてから移行するか、初期設定をファミリーメンバー（大人）で行い、その際に大人と子どもの両方のアカウントからデータを移行します。</li>
          </ul>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>初期設定中と初期設定後で移せるデータが違います</h3>
            <div className="overflow-x-auto">
              <table className="comparison-table">
                <thead><tr><th>PS4から移せるデータ</th><th>初期設定中</th><th>初期設定後</th></tr></thead>
                <tbody>
                  <tr><td className="text-sm">ユーザー情報とアカウント情報</td><td className="text-sm">○</td><td className="text-sm">—</td></tr>
                  <tr><td className="text-sm">セーブデータ（PS5でプレイ可能なゲーム）</td><td className="text-sm">○</td><td className="text-sm">○（ログイン中のユーザーのみ）</td></tr>
                  <tr><td className="text-sm">PS5でプレイ可能なゲーム</td><td className="text-sm">○</td><td className="text-sm">○</td></tr>
                  <tr><td className="text-sm">本体設定（言語・ログイン・省電力など）</td><td className="text-sm">○</td><td className="text-sm">—</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm mt-3" style={{ color: 'var(--color-text-light)' }}>家族の複数ユーザーのデータをまとめて移したい場合は、PS5の初期設定中に移行するのが確実です。</p>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SRC_PS5, 'PlayStation公式サポート「PS4 / PS5からPS5にデータを移行する」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="ps5-to-ps4">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS5からPS4へデータを戻したいとき</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>
            PlayStation公式サポートに掲載されている本体同士のデータ移行は、「別のPS4からPS4へ」と「PS4 / PS5からPS5へ」の2種類です。PS5からPS4へ本体同士で移す手順は掲載されていません（{CHECKED}確認）。PS5でプレイしたPS4ゲームのセーブデータは、PlayStation Plusのクラウドストレージを経由してPS4へ移せます。
          </p>
          <ol className="space-y-2 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li>PS5で［設定］＞［セーブデータとゲーム／アプリ設定］＞［セーブデータ（PS4）］を選びます。</li>
            <li>［本体ストレージからアップロードまたは削除］＞［クラウドストレージにアップロードする］タブで、移したいセーブデータを選んで［アップロード］します。</li>
            <li>PS4で同じアカウントにサインインし、オンラインストレージからセーブデータをダウンロードします。</li>
          </ol>
          <ul className="space-y-2 text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            <li>・クラウドストレージはPlayStation Plus加入者向けの機能です。保存できる量は、PS4のセーブデータが最大100GB・1,000ファイルまでと案内されています。</li>
            <li>・PS5ゲームのセーブデータは、PS5からUSBドライブにコピーできないと公式に記載されています。</li>
            <li>・PS5の自動同期は、PS4ゲームの場合はクラウドへの自動アップロードのみで、PS5本体への取り込みは手動のダウンロードが必要です。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：PlayStation公式サポート {ext(SRC_CLOUD, '「PS5のPlayStation Plusクラウドストレージ」')}・{ext(SRC_PS5, '「PS4 / PS5からPS5にデータを移行する」')}（{CHECKED}確認）。PS4側のダウンロード画面の項目名は、本体のシステムソフトウェアのバージョンによって異なる場合があります。</p>
          <p className="text-sm mt-3" style={{ color: 'var(--color-text-light)' }}>PS5から別のPS5へ移す方法（本体間のデータ転送・クラウド・USBの比較）は<Link href="/knowledge/ps5-save-transfer/" style={linkStyle}>PS5のセーブデータ移行</Link>で解説しています。</p>
        </section>

        <section className="mb-12" id="cannot">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />移行できないデータと、本体同士の移行以外の方法</h2>
          <ul className="space-y-2 text-sm mb-6" style={{ color: 'var(--color-text-light)' }}>
            {notTransferable.map((t) => <li key={t}>・{t}</li>)}
          </ul>
          <div className="glass-card p-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>新しい本体が手元に無いときの保存方法</h3>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>USBドライブ：</span>PS4ゲームのセーブデータはUSBドライブにコピーでき、そのUSBドライブからPS5へコピーできます。PS5にすでに同じゲームのセーブデータがある場合は、USBドライブ内のデータに置き換えられます。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>オンラインストレージ：</span>PlayStation Plus加入者は、セーブデータをオンラインストレージにアップロードし、新しい本体でダウンロードできます。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲーム本体のデータ：</span>ダウンロード版はゲームライブラリーから再ダウンロード、パッケージ版はディスクを入れてインストールします。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：PlayStation公式サポート {ext(SRC_PS4, '「別のPS4からデータを移行する」')}・{ext(SRC_PS5, '「PS4 / PS5からPS5にデータを移行する」')}・{ext(SRC_DISPOSE, '「PlayStation本体を手放す / 廃棄する」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />移行が終わった古いPS4を売る前の5ステップ</h2>
          <ol className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
            {sellSteps.map((s, i) => (
              <li key={s.t}><strong style={{ color: 'var(--color-deep-blue)' }}>Step {i + 1}. {s.t}</strong>　{s.d}</li>
            ))}
          </ol>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SRC_DISPOSE, 'PlayStation公式サポート「PlayStation本体を手放す / 廃棄する」')}（{CHECKED}確認）。機種別の初期化手順は<Link href="/knowledge/data-delete/" style={linkStyle}>ゲーム機のデータ削除・初期化</Link>でも解説しています。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />参考：PS4本体の買取価格（当サイト実測・{HW_CHECKED}）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>モデル</th><th>駿河屋</th><th>ブックオフ</th><th>ゲオ</th></tr></thead>
              <tbody>
                {ps4Rows.map((r) => (
                  <tr key={r.model}>
                    <td className="font-bold text-sm">{r.model}</td>
                    <td className="text-sm">{yen(r.cells['駿河屋']?.price)}</td>
                    <td className="text-sm">{yen(r.cells['ブックオフ']?.price)}</td>
                    <td className="text-sm">{yen(r.cells['ゲオ']?.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            {HW_CHECKED}に各社の公式買取ページで確認した掲載価格です。駿河屋は買取検索の通常買取価格（箱・説明書・付属品そろい前提）、ブックオフは宅配買取の参考買取価格、ゲオは宅配買取の「最高価格」で、条件がそろっていないため単純比較はできません。価格は随時変わるため、売却の直前に各社の公式ページでご確認ください。モデル別の詳細は<Link href="/hardware/ps4/" style={linkStyle}>PS4の買取</Link>をご覧ください。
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
            <Link href="/knowledge/ps5-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5の付属品（内容物）</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>モデル別の内容物と付属品の買取価格</p>
            </Link>
            <Link href="/knowledge/switch-data-transfer/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switchのデータ移行</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>引っ越し・まるごと転送の違い</p>
            </Link>
            <Link href="/knowledge/data-delete/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>データ削除・初期化</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>売る前の機種別手順</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
