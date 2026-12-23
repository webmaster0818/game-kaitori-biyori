import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'PS5のバックアップのやり方｜USB・クラウドの手順と含まれないデータ【2026年12月】';
const DESCRIPTION =
  'PS5のバックアップを、PlayStation公式サポートの記載でまとめました。'
  + 'USBドライブへのバックアップと復元、セーブデータだけを残す方法（クラウドの手動アップロード・自動同期）、'
  + '含まれないデータ、売る前の順番を掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ps5 バックアップ', 'ps5 バックアップ usb', 'ps5 データ バックアップ', 'ps5 セーブデータ バックアップ', 'ps5 セーブデータ usb', 'ps5 復元'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps5-backup/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月23日';
const SRC_BACKUP = 'https://www.playstation.com/ja-jp/support/hardware/back-up-ps5-data-USB/';
const SRC_CLOUD = 'https://www.playstation.com/ja-jp/support/subscriptions/ps5-ps-plus-cloud-storage/';
const SRC_TRANSFER = 'https://www.playstation.com/ja-jp/support/hardware/transfer-games-saved-data-ps4-ps5/';
const SRC_STORAGE = 'https://www.playstation.com/ja-jp/support/hardware/ps5-manage-storage-space/';
const SRC_BACKUP_EN = 'https://www.playstation.com/en-us/support/hardware/back-up-ps5-data-USB/';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 公式サポート「PS5のデータをバックアップ / 復元する方法」「PS5のPlayStation Plusクラウドストレージ」（2026-12-23 再確認）を当サイトで1表にしたもの
const rows = [
  { item: '保存先', usb: 'FAT32またはexFATでフォーマットしたUSBドライブ', cloud: 'ネットワーク上のストレージ' },
  { item: '必要なもの', usb: 'USBドライブ（加入は不要）', cloud: 'PlayStation Plusへの加入' },
  { item: '保存できるもの', usb: 'ゲームとアプリ・セーブデータ・スクリーンショットとビデオクリップ（本体の全ユーザー分。英語版の同じページには「設定」も記載）', cloud: 'セーブデータ（PS5最大100GB、PS4最大100GB・1000ファイル）' },
  { item: '含まれないもの', usb: 'トロフィー、USB拡張ストレージ・M.2 SSDに保存したゲームとアプリ', cloud: 'ゲーム本体・スクリーンショット・設定（セーブデータのみ）' },
  { item: '戻すとき', usb: '復元するとPS5に保存されたすべてのデータが消去され、バックアップの内容に置き換わる', cloud: 'ゲームを選んでダウンロード（ゲームごとに選べる）' },
  { item: '自動化', usb: 'なし（手動）', cloud: 'PS5ゲームは自動同期、PS4ゲームは自動アップロードを設定できる' },
];

const faqs = [
  { q: 'PS5のバックアップに使えるUSBドライブは？', a: 'FAT32またはexFATでフォーマットされたUSBドライブに対応しています（すべての機器の動作は保証されていません）。ゲームの保存に使っているUSB拡張ストレージは形式が異なるため、バックアップの保存先には使えません。' },
  { q: 'バックアップは別のPS5に復元できますか？', a: 'できます。ただし、バックアップデータはPlayStationのアカウントにリンクされています。PlayStationにサインインしたことがない場合、復元先はバックアップした本体のみになります。別の本体で復元するには、バックアップに使用したアカウントにサインインする必要があります。' },
  { q: '復元すると今のデータはどうなりますか？', a: '公式サポートでは、データを復元するとPS5に保存されたすべてのデータが消去されると案内しています。消去されたデータは元に戻せません。また、復元先のシステムソフトウェアは、バックアップしたときと同じかそれ以上のバージョンである必要があります。' },
  { q: 'トロフィーはバックアップされますか？', a: 'トロフィーはバックアップデータに含まれません。公式サポートでは、バックアップの前にトロフィーを手動で同期するよう案内しています。' },
  { q: 'セーブデータだけをUSBドライブに保存できますか？', a: 'PS5のバックアップでは、データの種類を選んでセーブデータだけを保存できますが、'
    + '本体の全ユーザー分がまとめて保存され、復元すると本体のデータがすべて置き換わります。'
    + 'ゲームを選んで個別にUSBドライブへコピーする手順が公式サポートに載っているのは、PS4ゲームのセーブデータだけです（2026年12月23日確認）。'
    + 'PS5ゲームのセーブデータをゲームごとに残す場合は、PlayStation Plusのクラウドストレージを使います。' },
  { q: 'PS Plusに加入していれば、セーブデータは自動でクラウドに保存されますか？', a: '自動同期の設定が必要です。'
    + '公式サポートでは、［省電力］＞［レストモード中に使う機能］で［常にインターネットに接続］を有効にし、'
    + '［セーブデータとゲーム／アプリ設定］で自動同期（PS5ゲーム）・自動アップロード（PS4ゲーム）をオンにする手順を案内しています。'
    + '設定後は、ゲームを終了するかレストモードにすると同期されます。' },
  { q: '復元したあとにすることはありますか？', a: 'PS5を復元すると［コンテンツ共有とオフラインプレイ］が有効になります。公式サポートでは、定額サービスやコンテンツにアクセスできるよう、設定を再度有効にするよう案内しています。' },
];

export default function Ps5BackupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'PS5のバックアップのやり方｜USBドライブへのバックアップ・復元とクラウドストレージとの違い', datePublished: '2026-12-07', dateModified: '2026-12-23', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'PS5のバックアップ' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS5のバックアップのやり方<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>USBドライブへのバックアップ・復元と、クラウドストレージとの違い【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS5のデータは、USBドライブを接続して［設定］＞［システム］＞［システムソフトウェア］＞［バックアップと復元］＞［PS5をバックアップ］で保存できます。ゲーム・セーブデータ・スクリーンショットとビデオクリップをまとめて保存できますが、トロフィーと拡張ストレージのゲームは含まれません。本ページではPlayStation公式サポートの記載をもとに、クラウドストレージとの違いを1表にまとめています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（手順はPlayStation公式サポートで同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：USBドライブなら加入不要で本体のデータをまとめて保存できます</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>USBバックアップ：</span>FAT32／exFATのUSBドライブに、全ユーザーのゲーム・セーブデータ・スクリーンショットなどを保存します。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>含まれないもの：</span>トロフィー（先に同期）と、USB拡張ストレージ・M.2 SSDのゲーム。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>復元の注意：</span>復元するとPS5のデータはすべて消去され、バックアップの内容に置き換わります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>セーブデータだけ残す：</span>PlayStation Plus加入者は、ゲームごとにクラウドへ手動アップロード・自動同期できます（<a href="#savedata" style={linkStyle}>手順</a>）。</li>
          </ul>
        </section>

        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />USBバックアップとクラウドストレージの違い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>USBドライブにバックアップ</th><th>PS Plusクラウドストレージ</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.item}>
                    <td className="font-bold text-sm">{r.item}</td>
                    <td className="text-sm">{r.usb}</td>
                    <td className="text-sm">{r.cloud}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：PlayStation公式サポート {ext(SRC_BACKUP, '「PS5のデータをバックアップ / 復元する方法」')}・{ext(SRC_CLOUD, '「PS5のPlayStation Plusクラウドストレージ」')}（{CHECKED}確認）。2ページの記載を当サイトが項目をそろえて1表にしたものです。
          </p>
        </section>

        <section className="mb-12" id="backup">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />USBドライブにバックアップする手順</h2>
          <ol className="space-y-3 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li>トロフィーを手動で同期しておく（トロフィーはバックアップに含まれません）。</li>
            <li>PS5にUSBドライブ（FAT32またはexFAT）を接続する。</li>
            <li>［設定］＞［システム］＞［システムソフトウェア］＞［バックアップと復元］＞［PS5をバックアップ］を選ぶ。</li>
            <li>複数のUSBドライブがある場合は保存先を選び、バックアップしたいデータの種類を選んで［次へ］を選ぶ。</li>
            <li>ファイル名とファイルサイズを確認し、必要なら説明を入力して［バックアップ］を選ぶ。</li>
            <li>本体が再起動してバックアップが始まる。「バックアップが完了しました。PS5を再起動します。」と表示されたら［OK］を選ぶ。</li>
          </ol>
          <p className="text-sm mt-3" style={{ color: 'var(--color-text-light)' }}>バックアップ中・復元中はPS5の電源を切らないでください。データの消失・破損や、PS5・USBドライブの故障のおそれがあります。</p>
        </section>

        <section className="mb-12" id="restore">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />USBドライブから復元する手順</h2>
          <ol className="space-y-3 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li>復元先のPS5のシステムソフトウェアを、バックアップしたときと同じかそれ以上のバージョンにアップデートする。</li>
            <li>USBドライブを接続し、［設定］＞［システム］＞［システムソフトウェア］＞［バックアップと復元］＞［PS5を復元］を選ぶ。</li>
            <li>使用するUSBドライブと復元したいデータを選び、［復元する］＞［はい］を選ぶ。</li>
            <li>本体が再起動して復元が始まり、完了するともう一度再起動する。</li>
            <li>［コンテンツ共有とオフラインプレイ］の設定を確認し、必要に応じて有効にし直す。</li>
          </ol>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_BACKUP, 'PlayStation公式サポート「PS5のデータをバックアップ / 復元する方法」')}（{CHECKED}確認）。
          </p>
        </section>

        <section className="mb-12" id="savedata">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />セーブデータだけを残したいとき（クラウドストレージの手順）</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>
            USBドライブへのバックアップは本体の全ユーザー分をまとめて保存する方法で、復元すると本体のデータがすべて置き換わります。
            ゲームを選んで個別にUSBドライブへコピーする手順が公式サポートに載っているのはPS4ゲームのセーブデータだけで、
            PS5ゲームのセーブデータをゲームごとに残す手段として公式が案内しているのは、PlayStation Plusのクラウドストレージです（{CHECKED}確認）。
          </p>
          <dl className="space-y-3 mb-4">
            <div className="glass-card p-4">
              <dt className="font-bold text-sm mb-1" style={{ color: 'var(--color-deep-blue)' }}>今すぐクラウドに上げる</dt>
              <dd className="text-sm" style={{ color: 'var(--color-text-light)' }}>［設定］＞［セーブデータとゲーム／アプリ設定］＞［セーブデータ（PS5）］または［セーブデータ（PS4）］＞［本体ストレージからアップロードまたは削除］＞［クラウドストレージにアップロードする］タブでデータを選び［アップロード］</dd>
            </div>
            <div className="glass-card p-4">
              <dt className="font-bold text-sm mb-1" style={{ color: 'var(--color-deep-blue)' }}>1本だけ上げる・下ろす</dt>
              <dd className="text-sm" style={{ color: 'var(--color-text-light)' }}>ゲームホームでゲームを選んでオプションボタン＞［セーブデータをアップロード/ダウンロード］</dd>
            </div>
            <div className="glass-card p-4">
              <dt className="font-bold text-sm mb-1" style={{ color: 'var(--color-deep-blue)' }}>自動で同期する</dt>
              <dd className="text-sm" style={{ color: 'var(--color-text-light)' }}>［設定］＞［システム］＞［省電力］＞［レストモード中に使う機能］で［常にインターネットに接続］を有効にし、［セーブデータとゲーム／アプリ設定］でPS5ゲームは［自動同期を有効にする］、PS4ゲームは［自動アップロードを有効にする］をオン（ゲームごとにも切り替え可）</dd>
            </div>
            <div className="glass-card p-4">
              <dt className="font-bold text-sm mb-1" style={{ color: 'var(--color-deep-blue)' }}>同期できたか確かめる</dt>
              <dd className="text-sm" style={{ color: 'var(--color-text-light)' }}>［セーブデータを同期］＞［同期ステータスを確認］（またはゲームホームでオプションボタン＞［セーブデータの同期ステータスを確認］）</dd>
            </div>
            <div className="glass-card p-4">
              <dt className="font-bold text-sm mb-1" style={{ color: 'var(--color-deep-blue)' }}>別の本体に戻す</dt>
              <dd className="text-sm" style={{ color: 'var(--color-text-light)' }}>［セーブデータ（PS5）］または［セーブデータ（PS4）］＞［クラウドストレージからダウンロードまたは削除］＞［本体ストレージにダウンロード］タブでデータを選び［ダウンロード］</dd>
            </div>
            <div className="glass-card p-4">
              <dt className="font-bold text-sm mb-1" style={{ color: 'var(--color-deep-blue)' }}>PS4ゲームのセーブをUSBへ</dt>
              <dd className="text-sm" style={{ color: 'var(--color-text-light)' }}>［セーブデータ（PS4）］＞［本体ストレージからアップロードまたは削除］＞［USBドライブにコピー］でファイルを選び［コピー］（USBドライブはFATまたはexFAT）</dd>
            </div>
          </dl>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・PS5ゲームは本体とクラウドの両方が最新に同期されます。PS4ゲームはクラウドへ自動でアップロードされますが、本体へのダウンロードは手動です。</li>
            <li>・保存できる量は、PS5のセーブデータが最大100GB、PS4のセーブデータが最大100GB（1000ファイルまで）です。</li>
            <li>・スクリーンショットとビデオクリップはUSBドライブへのコピーだけができ、USBドライブから本体へは戻せません。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：PlayStation公式サポート {ext(SRC_CLOUD, '「PS5のPlayStation Plusクラウドストレージ」')}・
            {ext(SRC_STORAGE, '「PS5で本体ストレージを使用する方法」')}（{CHECKED}確認）。操作の名称は公式ページの表記のままです。
            バックアップできるデータの一覧は、日本語版の{ext(SRC_BACKUP, 'バックアップのページ')}では3種類、
            {ext(SRC_BACKUP_EN, '英語版')}では「Settings（設定）」を加えた4種類と、記載が異なっています。
          </p>
        </section>

        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS5を売る前の順番</h2>
          <ol className="space-y-3 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>新しいPS5がある場合：</span>本体間のデータ転送で移すのが手間が少ない方法です（<Link href="/knowledge/ps5-save-transfer/" style={linkStyle}>PS5のセーブデータ移行</Link>）。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>新しい本体がまだ無い場合：</span>USBドライブにバックアップし、トロフィーを同期しておきます。PS Plus加入者はクラウドにもセーブデータを残せます。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>初期化する：</span>データを残したことを確認してから初期化します（<Link href="/knowledge/data-delete/" style={linkStyle}>データ削除・初期化</Link>）。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>付属品をそろえる：</span>査定に出す前に付属品を確認します（<Link href="/knowledge/ps5-accessories/" style={linkStyle}>PS5の付属品</Link>）。</li>
          </ol>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            この順番は、公式サポートの各手順（{ext(SRC_TRANSFER, 'データ移行')}・バックアップ）をもとに当サイトが売る前の流れとして整理したものです。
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
            <Link href="/knowledge/ps5-save-transfer/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5のセーブデータ移行</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>4つの方法の比較</p>
            </Link>
            <Link href="/knowledge/ps5-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5の付属品（内容物）</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>売る前にそろえるもの</p>
            </Link>
            <Link href="/hardware/ps5/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>各社の公式価格を比較</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
