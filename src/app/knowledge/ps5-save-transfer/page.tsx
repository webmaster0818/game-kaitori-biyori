import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'PS5のセーブデータ移行｜本体間のデータ転送・クラウドストレージ・USBドライブの3つの方法を比較、PS5からPS5へ移す手順とPS5本体の買取価格【2026年12月7日確認】';
const DESCRIPTION =
  'PS5のセーブデータを新しいPS5へ移す方法を、PlayStation公式サポートの記載で比較しました。本体間のデータ転送、PlayStation Plusのクラウドストレージ、USBドライブの違いと、PS5からPS5へ移せるデータ、ゲオで確認したPS5本体の買取価格を掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ps5 セーブデータ 移行', 'ps5 データ移行 ps5から', 'ps5 セーブデータ 引き継ぎ', 'ps5 クラウドストレージ', 'ps5 セーブデータ usb'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps5-save-transfer/' },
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
const SRC_TRANSFER = 'https://www.playstation.com/ja-jp/support/hardware/transfer-games-saved-data-ps4-ps5/';
const SRC_CLOUD = 'https://www.playstation.com/ja-jp/support/subscriptions/ps5-ps-plus-cloud-storage/';
const SRC_BACKUP = 'https://www.playstation.com/ja-jp/support/hardware/back-up-ps5-data-USB/';
const GEO_SEARCH = 'https://buy.geo-online.co.jp/search/result/';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);
const GEO_URL = `${GEO_SEARCH}?cate_level1=22&word=CFI&sort=3`;

// PlayStation公式サポート3ページ（2026-12-07 確認）の記載を、PS5のセーブデータを移す方法として当サイトで1表にしたもの
const methods = [
  { name: '本体間のデータ転送', need: '2台のPS5を同じネットワークに接続（有線・無線）', ps5save: '移せる', ps4save: '移せる（初期設定後はログイン中のユーザーのみ）', note: '移行先にすでにあるゲーム・セーブデータは移行できない。1台から1台のみ' },
  { name: 'PS Plusクラウドストレージ', need: 'PlayStation Plusへの加入', ps5save: '移せる（PS5のセーブデータ最大100GB）', ps4save: '移せる（最大100GB・1000ファイル）', note: 'PS5ゲームは自動同期を設定できる' },
  { name: 'USBドライブにコピー', need: 'USBドライブ', ps5save: 'PS5からUSBドライブにはコピーできない', ps4save: '移せる（PS4ゲームのセーブデータ）', note: 'PS5に同じゲームのデータがある場合は置き換えられる' },
  { name: 'USBでバックアップ・復元', need: 'FAT32／exFATのUSBドライブ', ps5save: '移せる（本体のユーザーデータをまとめて）', ps4save: '—', note: '復元するとPS5のデータはすべて消去される' },
];

const fromPs5 = [
  { data: 'ユーザー情報とアカウント情報（サインインしたことがないユーザーも含む）', setup: '○', after: '○' },
  { data: 'セーブデータ（PS5でプレイ可能なゲーム）', setup: '○', after: '○' },
  { data: 'スクリーンショットとビデオクリップ', setup: '○', after: '○' },
  { data: 'PS5でプレイ可能なゲーム', setup: '○', after: '○' },
  { data: '本体設定（本体言語・ログイン・省電力など）', setup: '○', after: '○' },
];

type P = { name: string; price: string };
// ゲオ 宅配買取「買取価格検索」（word=CFI・価格が高い順）の最高価格（2026-12-07 2時台）
const bodies: P[] = [
  { name: 'PlayStation 5 Pro CFI-7000B01／CFI-7100B01', price: '115,000円' },
  { name: 'PlayStation 5 CFI-2000', price: '66,000円' },
  { name: 'PlayStation 5 デジタル・エディション CFI-2000', price: '59,000円' },
  { name: 'PlayStation 5 CFI-1200', price: '54,000円' },
  { name: 'PlayStation 5 CFI-1000／CFI-1100', price: '49,000円' },
  { name: 'PlayStation 5 デジタル・エディション CFI-1000／CFI-1100', price: '42,000円' },
];

const faqs = [
  { q: 'PS5からPS5へのデータ移行は初期設定後でもできますか？', a: 'できます。移行先のPS5で［設定］＞［システム］＞［システムソフトウェア］＞［データ転送］＞［続ける］を選びます。PlayStation公式サポートでは、PS5から移す場合、ユーザー情報・セーブデータ・スクリーンショット・ゲーム・本体設定は初期設定中・初期設定後のどちらでも移行できると記載されています。' },
  { q: 'PS5のセーブデータをUSBメモリーに移せますか？', a: 'PS5のセーブデータを、PS5からUSBドライブにコピーすることはできません（公式サポートの記載）。USBドライブにコピーできるのはPS4ゲームのセーブデータです。PS5のセーブデータをUSBに残すには、［バックアップと復元］で本体ごとバックアップする方法があります。' },
  { q: 'PS Plusに入っていなくてもセーブデータを移せますか？', a: '移せます。本体間のデータ転送はPlayStation Plusへの加入を必要としません。クラウドストレージを使う方法はPlayStation Plusの特典です。' },
  { q: 'データ転送中に電源を切るとどうなりますか？', a: '公式サポートでは、データの移行中にどちらかの本体の電源を切ったり、ネットワークの設定を変えたりすると、データが破損・損失する原因になると案内しています。' },
  { q: 'PS4のセーブデータをPS5に移すには？', a: 'PS4から移す方法は、PS4のデータ移行のページで移行先別に解説しています。初期設定後に本体間で移す場合、ログインしているユーザーのセーブデータのみが移行されます。' },
];

export default function Ps5SaveTransferPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'PS5のセーブデータ移行｜本体間のデータ転送・クラウドストレージ・USBドライブの比較', datePublished: '2026-12-07', dateModified: '2026-12-07', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'PS5のセーブデータ移行' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS5のセーブデータ移行<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>本体間の転送・クラウド・USBの違いと、PS5からPS5へ移す手順【{CHECKED}確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS5のセーブデータを新しいPS5へ移すには、2台を同じネットワークにつないで［データ転送］を使うのが基本です。PlayStation Plus加入者はクラウドストレージでも移せます。一方、PS5のセーブデータはPS5からUSBドライブへコピーできません。本ページではPlayStation公式サポートの記載を方法別に1表にまとめ、古いPS5を売る場合の参考にPS5本体の買取価格も掲載しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（手順はPlayStation公式サポート、買取価格はゲオの宅配買取「買取価格検索」で同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：PS5同士は［データ転送］、PS Plus加入者はクラウドでも移せます</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本体間のデータ転送：</span>加入不要。セーブデータ・ゲーム・ユーザー情報・設定をまとめて移せます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>クラウドストレージ：</span>PlayStation Plus加入者向け。PS5のセーブデータを最大100GB保存できます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>USBドライブ：</span>PS5のセーブデータはUSBドライブにコピーできません（PS4ゲームのセーブデータは可）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>買取価格：</span>ゲオでPS5 CFI-2000は66,000円、PS5 Proは115,000円でした（{CHECKED}）。</li>
          </ul>
        </section>

        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />セーブデータを移す4つの方法の比較</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>方法</th><th>必要なもの</th><th>PS5ゲームのセーブ</th><th>PS4ゲームのセーブ</th><th>注意点</th></tr></thead>
              <tbody>
                {methods.map((m) => (
                  <tr key={m.name}>
                    <td className="font-bold text-sm">{m.name}</td>
                    <td className="text-sm">{m.need}</td>
                    <td className="text-sm">{m.ps5save}</td>
                    <td className="text-sm">{m.ps4save}</td>
                    <td className="text-sm">{m.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：PlayStation公式サポート {ext(SRC_TRANSFER, '「PS4 / PS5からPS5にデータを移行する」')}・{ext(SRC_CLOUD, '「PS5のPlayStation Plusクラウドストレージ」')}・{ext(SRC_BACKUP, '「PS5のデータをバックアップ / 復元する方法」')}（{CHECKED}確認）。3ページに分かれた記載を、当サイトが方法ごとに項目をそろえて1表にしたものです。
          </p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS5からPS5へデータ転送する手順</h2>
          <ol className="space-y-3 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>移行元のPS5で準備する：</span>移行先と同じアカウントでサインインし、システムソフトウェアを最新にして、トロフィーを手動で同期します。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>2台を同じネットワークにつなぐ：</span>無線でも有線でも移行できます。LANケーブルを使うと速く移行でき、両方が有線でネットワークにつながっていれば本体同士を直結する必要はありません。移行先は付属のHDMIケーブルでテレビにつなぎます。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>移行を始める：</span>初期設定中なら画面の指示に従います。初期設定後なら移行先で［設定］＞［システム］＞［システムソフトウェア］＞［データ転送］＞［続ける］を選びます。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>完了を待つ：</span>移行先は自動で再起動し、再起動後もゲームデータなどの移行が続きます。進み具合はコントロールセンターの［ダウンロード / アップロード］で確認できます。</li>
          </ol>
          <h3 className="font-bold mt-8 mb-3" style={{ color: 'var(--color-deep-blue)' }}>PS5から移行できるデータ</h3>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>データ</th><th>初期設定中</th><th>初期設定後</th></tr></thead>
              <tbody>
                {fromPs5.map((r) => (
                  <tr key={r.data}>
                    <td className="text-sm">{r.data}</td>
                    <td className="text-sm">{r.setup}</td>
                    <td className="text-sm">{r.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-3" style={{ color: 'var(--color-text-light)' }}>
            移行元のログインパスコードは移行先にも引き継がれます。M.2 SSDやUSB拡張ストレージに保存したゲームは、移行先に付け替えるだけで使えます。ファミリーメンバー（子ども）のデータは、移行先の初期設定中には移行できません。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_TRANSFER, 'PlayStation公式サポート「PS4 / PS5からPS5にデータを移行する」')}（{CHECKED}確認）。USBドライブにまとめて保存する方法は<Link href="/knowledge/ps5-backup/" style={linkStyle}>PS5のバックアップ・復元</Link>、移行後に古いPS5を売る前の初期化は<Link href="/knowledge/data-delete/" style={linkStyle}>データ削除・初期化</Link>で解説しています。
          </p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />参考：PS5本体の買取価格（ゲオ・{CHECKED}実測）</h2>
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
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(GEO_URL, 'ゲオ 宅配買取「買取価格検索」')}（{CHECKED}確認・型番「CFI」の検索結果から本体を抜粋）。同じCFI-2000でも、ディスクドライブ搭載モデルとデジタル・エディションで7,000円の差がありました。表示は状態の良い品の最高価格で、査定額を保証するものではありません。他社との比較は<Link href="/hardware/ps5/" style={linkStyle}>PS5の買取価格</Link>をご覧ください。</p>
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
            <Link href="/knowledge/ps5-backup/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5のバックアップ</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>USBドライブへの保存と復元</p>
            </Link>
            <Link href="/knowledge/ps4-data-transfer/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS4のデータ移行</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>PS4・PS5への移行先別の手順</p>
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
