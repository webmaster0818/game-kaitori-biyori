import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'PS3のデータ移行のやり方｜データ転送ユーティリティーとバックアップユーティリティーの違い、転送できないデータとPS3本体の買取価格【2026年12月7日確認】';
const DESCRIPTION =
  'PS3のデータ移行を、PS3ユーザーズガイドの記載でまとめました。LANケーブルで本体同士をつなぐデータ転送ユーティリティーと、USB機器を使うバックアップユーティリティーの違い、転送できないデータ、ゲオで確認したPS3本体の買取価格を掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ps3 データ移行', 'ps3 データ転送ユーティリティー', 'ps3 データ 移す', 'ps3 バックアップユーティリティー', 'ps3 セーブデータ 移行'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps3-data-transfer/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月7日';
const SRC_TRANSFER = 'https://manuals.playstation.net/document/jp/ps3/current/settings/transferutility.html';
const SRC_BACKUP = 'https://manuals.playstation.net/document/jp/ps3/current/settings/backuputility.html';
const GEO_SEARCH = 'https://buy.geo-online.co.jp/search/result/';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);
const GEO_URL = `${GEO_SEARCH}?cate_level1=22&word=CECH&sort=3`;

// PS3ユーザーズガイド「データ転送ユーティリティー」「バックアップユーティリティー」（2026-12-07 確認）を当サイトで1表にしたもの
const methods = [
  { item: 'つなぎ方', transfer: 'LANケーブル（クロス／ストレートどちらも可）で2台のPS3を直接接続', backup: '記録メディアやUSBマスストレージ機器（USB接続のHDDはFAT32形式）' },
  { item: '必要なもの', transfer: 'PS3が2台・LANケーブル・2台をつなぐテレビ（別々の入力端子）', backup: 'USBメモリーやUSB HDDなど（CD-Rなどのディスクメディアは不可）' },
  { item: '移せるデータ', transfer: '本体ストレージのデータ（転送先の本体ストレージのデータは全て消去される）', backup: '他のPS3に復元できるのは、PS3ソフトのセーブデータ・写真・音楽・動画・ブックマークなど一部のデータ（著作権保護されたデータを除く）' },
  { item: 'コピー禁止のセーブデータ', transfer: 'ムーブ（移動）される', backup: '他のPS3にはリストアできない' },
  { item: 'トロフィー', transfer: 'あらかじめサーバーに保存しておく', backup: 'バックアップできない（サーバーと同期して保存）' },
  { item: '向いている場面', transfer: '新しいPS3に丸ごと移したいとき', backup: '本体を手放す前にデータを手元に残したいとき' },
];

const notTransferable = [
  '本体ストレージに保存されたSingStarの楽曲データ',
  '著作権保護された動画ファイル（ファイルタイプがMGV、ETS）',
  'DivX VODサービスに対応した動画ファイル',
  '本体ストレージにインストールしたPlayStation 2規格ソフトウェアの一部（「ファイナルファンタジーXI」「信長の野望Online」など）',
];

type P = { name: string; price: string };
// ゲオ 宅配買取「買取価格検索」（word=CECH・価格が高い順）の最高価格（2026-12-07 2時台）
const bodies: P[] = [
  { name: 'PlayStation 3 CECH-4000C／4200C／4300C（500GB）チャコール・ブラック', price: '9,000円' },
  { name: 'PlayStation 3 CECH-3000B（320GB）', price: '7,500円' },
  { name: 'PlayStation 3 CECH-4000B／4200B（250GB）', price: '7,000円' },
  { name: 'PlayStation 3 CECH-2000B（250GB）', price: '6,500円' },
  { name: 'PlayStation 3 CECH-2000A／2100A（120GB）', price: '5,500円' },
];

const faqs = [
  { q: 'PS3のデータ移行に必要なものは何ですか？', a: 'データ転送ユーティリティーを使う場合は、PS3が2台とLANケーブル1本（クロス／ストレートどちらでも可）、2台を別々の入力端子でつなげるテレビが必要です。ルーターやインターネット接続は使わず、本体同士を直接接続します。' },
  { q: 'データ転送すると移行先のPS3のデータはどうなりますか？', a: '転送先（受信側）の本体ストレージに保存されているデータは全て消去されます。消去されたデータは元に戻せないため、移行先のPS3に残したいデータがある場合は先にバックアップしてください。' },
  { q: 'PlayStation Storeで買ったゲームも移せますか？', a: '移せます。ユーザーズガイドでは、転送前に転送元のPS3で機器認証を解除し、転送後に転送先のPS3でコンテンツを所有するユーザーとして［PlayStation Network］＞［アカウント管理］＞［機器認証］を行うよう案内しています。' },
  { q: 'アカウントを作らずに転送するとどうなりますか？', a: 'ユーザーズガイドには、アカウントを作成しないでデータ転送を行う場合、ゲームによって転送先でセーブデータが使えなくなる、転送したセーブデータでトロフィーを獲得できなくなる、トロフィーの情報が転送されない、という制限が記載されています。' },
  { q: 'PS3からPS4・PS5にセーブデータを移せますか？', a: '当サイトが確認したPS3ユーザーズガイドのデータ転送ユーティリティーは、PS3同士の転送の機能です。PS4・PS5への移行については記載がありません。PS4からの移行はPS4のデータ移行のページで解説しています。' },
];

export default function Ps3DataTransferPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'PS3のデータ移行のやり方｜データ転送ユーティリティーとバックアップユーティリティーの違い', datePublished: '2026-12-07', dateModified: '2026-12-07', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'PS3のデータ移行' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS3のデータ移行のやり方<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>データ転送ユーティリティーとバックアップユーティリティーの違い【{CHECKED}確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS3のデータを別のPS3に移すには、LANケーブルで2台を直接つなぎ、［設定］＞［本体設定］＞［データ転送ユーティリティー］を使います。転送先のPS3のデータは全て消去される点に注意が必要です。本ページではPS3ユーザーズガイドの記載をもとに、USB機器を使うバックアップユーティリティーとの違いを1表にまとめ、PS3本体の買取価格も掲載しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（手順はPS3ユーザーズガイド、買取価格はゲオの宅配買取「買取価格検索」で同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：PS3同士はLANケーブルでつないでデータ転送ユーティリティーを使います</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本体同士で移す：</span>データ転送ユーティリティー。データはコピーされ、コピー禁止のセーブデータなどはムーブ（移動）されます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>手元に残す：</span>バックアップユーティリティーでUSB機器に保存できます。トロフィーはサーバーと同期して保存します。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>注意：</span>転送先のPS3のデータは全て消去されます。転送できないデータもあります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>買取価格：</span>ゲオでCECH-4200C（500GB）など9,000円、CECH-2000A（120GB）5,500円でした（{CHECKED}）。</li>
          </ul>
        </section>

        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />データ転送ユーティリティーとバックアップユーティリティーの違い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>データ転送ユーティリティー</th><th>バックアップユーティリティー</th></tr></thead>
              <tbody>
                {methods.map((m) => (
                  <tr key={m.item}>
                    <td className="font-bold text-sm">{m.item}</td>
                    <td className="text-sm">{m.transfer}</td>
                    <td className="text-sm">{m.backup}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_TRANSFER, 'PS3ユーザーズガイド「データ転送ユーティリティー」')}・{ext(SRC_BACKUP, 'PS3ユーザーズガイド「バックアップユーティリティー」')}（{CHECKED}確認）。2つのページの記載を当サイトが項目をそろえて1表にしたもので、「向いている場面」は当サイトの整理です。
          </p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />データ転送ユーティリティーの手順</h2>
          <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>準備（転送元のPS3で行う）</h3>
          <ul className="space-y-2 text-sm mb-6" style={{ color: 'var(--color-text-light)' }}>
            <li>・2台のPS3のシステムソフトウェアを最新バージョンにアップデートする。</li>
            <li>・アカウントを作成していないユーザーは、［PlayStation Network］の［サインアップ］でアカウントを作成する。</li>
            <li>・PlayStation Storeで購入したコンテンツを転送する場合は、［PlayStation Network］＞［アカウント管理］＞［機器認証］で認証を解除しておく。</li>
            <li>・トロフィーの情報を転送する場合は、サインインした状態で［トロフィーコレクション］からサーバーに保存しておく。</li>
          </ul>
          <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>転送する（2台の電源を切った状態から）</h3>
          <ol className="space-y-2 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li>LANケーブルで2台のPS3を直接接続し、それぞれテレビの別の入力端子（例：HDMIとAV）につなぐ。</li>
            <li>テレビと2台のPS3の電源を入れ、転送元のPS3の画面を表示する。</li>
            <li>転送元で［設定］＞［本体設定］＞［データ転送ユーティリティー］＞［1. 本機のデータをもう一方のPS3へ転送する］を選ぶ。</li>
            <li>待機中になったら、テレビの入力を転送先のPS3に切りかえる。</li>
            <li>転送先で［データ転送ユーティリティー］＞［2. もう一方のPS3のデータを本機へ転送する］を選び、画面の指示に従う。</li>
            <li>完了後、転送元の電源を切る。Storeのコンテンツがある場合は、転送先で機器認証を行う。</li>
          </ol>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>転送できないデータ（ユーザーズガイドの記載）</h3>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
              {notTransferable.map((d) => (<li key={d}>・{d}</li>))}
            </ul>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>転送はできても再生できない場合や、転送後に再ダウンロード・再起動が必要なソフトもあると記載されています。</p>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_TRANSFER, 'PS3ユーザーズガイド「データ転送ユーティリティー」')}（{CHECKED}確認）。移したあとに古いPS3を売る場合の初期化は<Link href="/knowledge/ps3-reset/" style={linkStyle}>PS3の初期化方法</Link>で解説しています。
          </p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />参考：PS3本体の買取価格（ゲオ・{CHECKED}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>最高価格</th></tr></thead>
              <tbody>
                {bodies.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(GEO_URL, 'ゲオ 宅配買取「買取価格検索」')}（{CHECKED}確認・型番「CECH」の検索結果37件から抜粋）。同じ型番群でも容量で差があり、HDD容量が大きいほど高い表示でした。表示は状態の良い品の最高価格で、査定額を保証するものではありません。他社との比較は<Link href="/hardware/ps3/" style={linkStyle}>PS3の買取価格</Link>をご覧ください。</p>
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
            <Link href="/knowledge/ps3-reset/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS3の初期化</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>3つの初期化メニューの違い</p>
            </Link>
            <Link href="/hardware/ps3/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS3の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>型番別に各社の公式価格を比較</p>
            </Link>
            <Link href="/knowledge/ps4-data-transfer/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS4のデータ移行</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>移行先別の手順</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
