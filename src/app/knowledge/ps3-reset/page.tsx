import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'PS3の初期化方法｜3つの初期化メニューで消えるもの・残るものを比較、売る前の機器認証の解除とPS3本体の買取価格【2026年12月6日確認】';
const DESCRIPTION =
  'PS3の初期化を、PlayStation公式サポートとPS3ユーザーズガイドの記載でまとめました。［設定を初期値に戻す］［PS3の初期化］［フォーマットユーティリティー］の違い、売る前の機器認証の解除、ゲオで確認したPS3本体の買取価格も掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ps3 初期化', 'ps3 初期化 やり方', 'ps3 フルフォーマット', 'ps3 機器認証 解除', 'ps3 売る前 初期化'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps3-reset/' },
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
const SRC_FORMAT = 'https://www.playstation.com/ja-jp/support/hardware/ps3-formatting/';
const SRC_MANUAL = 'https://manuals.playstation.net/document/jp/ps3/current/settings/restoreps3.html';
const SRC_DEACT = 'https://www.playstation.com/ja-jp/support/account/deactivate-playstation-console/';
const GEO_SEARCH = 'https://buy.geo-online.co.jp/search/result/';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);
const wq = (q: string) => `${GEO_SEARCH}?cate_level1=22&word=${encodeURIComponent(q)}&sort=3`;

// PlayStation公式サポート「PS3の初期化について」（2026-12-06 確認）を当サイトで1表にしたもの
const methods = [
  { name: '［設定を初期値に戻す］', path: '［設定］＞［初期化］＞［設定を初期値に戻す］', data: '公式の記載は設定のみ（データ削除の記載なし）', settings: '操作したユーザーの設定（サインイン情報・ネットワーク設定・本体設定など）が初期値に戻る', state: '購入時の状態にはならない（アカウントも削除されない）' },
  { name: '［PS3の初期化］', path: '［設定］＞［本体設定］＞［PS3の初期化］', data: 'HDD上のデータを削除', settings: 'システムソフトウェアの設定も削除', state: '購入当時の状態になる' },
  { name: '［フォーマットユーティリティー］', path: '［設定］＞［本体設定］＞［フォーマットユーティリティー］', data: 'HDD上のデータのみ削除', settings: '残る', state: '購入当時の状態にはならない' },
];

type P = { name: string; price: string; q: string };
// ゲオ 宅配買取「買取価格検索」の最高価格（2026-12-06）
const bodies: P[] = [
  { name: 'PlayStation 3 CECH-4200C（500GB）チャコール・ブラック', price: '9,000円', q: 'CECH-4200' },
  { name: 'PlayStation 3 CECH-4200B（250GB）チャコール・ブラック／クラシック・ホワイト', price: '7,000円', q: 'CECH-4200' },
  { name: 'PlayStation 3 CECH-2500B（320GB）チャコール・ブラック／クラシック・ホワイト', price: '7,500円', q: 'CECH-2500' },
  { name: 'PlayStation 3 CECH-2500A（160GB）チャコール・ブラック／クラシック・ホワイト', price: '5,000円', q: 'CECH-2500' },
];

const faqs = [
  { q: 'PS3を売る前はどの初期化を選べばよいですか？', a: '本体を購入当時の状態に戻すのは［設定］＞［本体設定］＞［PS3の初期化］です。PlayStation公式サポートでは、クイックフォーマットは第三者が特殊なツールでデータを復元できる可能性があるため、HDDを破棄・譲渡する際はフルフォーマットをするよう案内しています。' },
  { q: 'フルフォーマットにはどれくらい時間がかかりますか？', a: 'PlayStation公式サポートでは、フルフォーマットは初期化に数時間かかると記載されています。初期化中に電源を切ると故障の原因になるため、時間に余裕のあるときに行ってください。' },
  { q: '初期化するとトロフィーは消えますか？', a: 'トロフィーの情報はバックアップできず、［PS3の初期化］を行うと本体メモリから削除されます。保持したい場合は、初期化の前にトロフィーをPlayStationのサーバーと同期してください（PlayStation公式サポートの記載）。' },
  { q: 'PlayStation Storeで買ったゲームは初期化後も遊べますか？', a: 'PlayStation公式サポートでは、［PS3の初期化］のあと、コンテンツを購入したアカウントで再度サインアップすれば利用できると案内しています。初期化の前にサインインIDとパスワードを控えておくよう記載されています。' },
  { q: '機器認証の解除は必要ですか？', a: 'アカウントに登録できるPS3は2台までです（PlayStation公式サポート）。売る本体の登録を残したままだと枠を使ったままになるため、初期化の前に［PlayStation Network］＞［アカウント管理］＞［機器認証］で解除しておくと安心です。本体が手元に無い場合は、Webのアカウント設定から全機器をまとめて解除できますが、6か月に1度しか実行できません。' },
];

export default function Ps3ResetPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'PS3の初期化方法｜3つの初期化メニューの違いと売る前の機器認証の解除', datePublished: '2026-12-06', dateModified: '2026-12-06', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'PS3の初期化' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS3の初期化方法<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>3つの初期化メニューの違いと、売る前にやること【{CHECKED}確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS3を購入時の状態に戻すには、［設定］＞［本体設定］＞［PS3の初期化］を選び、売る・譲る場合はフルフォーマットを選びます。PS3には似た名前の初期化メニューが3つあり、消えるものが異なります。本ページでは公式の記載をもとに3つの違いを1表にまとめ、売る前の機器認証の解除とPS3本体の買取価格も掲載しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（手順はPlayStation公式サポート・PS3ユーザーズガイド、買取価格はゲオの宅配買取「買取価格検索」で同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：売る前は「PS3の初期化」をフルフォーマットで行います</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>選ぶメニュー：</span>［設定］＞［本体設定］＞［PS3の初期化］。HDDのデータと設定が消え、購入当時の状態になります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>フルフォーマット：</span>クイックフォーマットはデータを復元される可能性があるため、譲渡・破棄ではフルフォーマット（数時間）を選びます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>初期化の前に：</span>セーブデータのバックアップ、トロフィーの同期、機器認証の解除を済ませます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>買取価格：</span>ゲオでCECH-4200C（500GB）9,000円、CECH-2500A（160GB）5,000円でした。</li>
          </ul>
        </section>

        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />3つの初期化メニューで消えるもの・残るもの</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>メニュー</th><th>場所</th><th>HDDのデータ</th><th>設定</th><th>本体の状態</th></tr></thead>
              <tbody>
                {methods.map((m) => (
                  <tr key={m.name}>
                    <td className="font-bold text-sm">{m.name}</td>
                    <td className="text-sm">{m.path}</td>
                    <td className="text-sm">{m.data}</td>
                    <td className="text-sm">{m.settings}</td>
                    <td className="text-sm">{m.state}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_FORMAT, 'PlayStation公式サポート「PS3の初期化について」')}（{CHECKED}確認）。公式ページはメニューごとに分けて説明しており、本表は当サイトが項目をそろえて1表にしたものです。
          </p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前の手順（バックアップ→機器認証の解除→初期化）</h2>
          <ol className="space-y-3 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>データをバックアップする：</span>［設定］＞［本体設定］＞［バックアップユーティリティー］で、セーブデータ・写真／音楽／動画・torneの録画データ（例外あり）・ブックマーク・フレンドの情報などを保存できます。トロフィーはバックアップできないため、サーバーと同期します。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>サインインIDとパスワードを控える：</span>Storeで購入したコンテンツは、初期化後に同じアカウントでサインアップすれば利用できます。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>機器認証を解除する：</span>ユーザーを選び［PlayStation Network］＞［サインイン］＞［アカウント管理］＞［機器認証］で［PS3］を選び、コンテンツタイプ（ゲーム／ビデオ）ごとに［認証を解除する］を選びます。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本体を初期化する：</span>［設定］＞［本体設定］＞［PS3の初期化］で［フルフォーマット］を選び、画面の指示に従います。完了すると初期設定の画面が表示されます。</li>
          </ol>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>公式が挙げている注意点</h3>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・初期化したあとに元に戻すことはできません。消去したデータの復旧もできません。</li>
              <li>・初期化中にPS3の電源を切らないでください。故障の原因となります。初期化中は本体の電源ボタンとコントローラーのPSボタンが機能しません。</li>
              <li>・初期化しても、システムソフトウェアを以前のバージョンに戻すことはできません。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_FORMAT, 'PlayStation公式サポート「PS3の初期化について」')}・{ext(SRC_MANUAL, 'PS3ユーザーズガイド「PS3の初期化」')}・{ext(SRC_DEACT, 'PlayStation公式サポート「PlayStation本体の登録を解除する方法」')}（いずれも{CHECKED}確認）。PS4・PS5・Switchなど他の機種は<Link href="/knowledge/data-delete/" style={linkStyle}>ゲーム機のデータ削除・初期化</Link>で解説しています。
          </p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />参考：PS3本体の買取価格（ゲオ・{CHECKED}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>最高価格</th><th>出典</th></tr></thead>
              <tbody>
                {bodies.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{r.price}</td>
                    <td className="text-sm">{ext(wq(r.q), '価格検索')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ゲオ 宅配買取「買取価格検索」（{CHECKED}確認）。同じ型番群でも容量で差があり、CECH-2500は320GBが7,500円、160GBが5,000円でした。表示は状態の良い品の最高価格で、査定額を保証するものではありません。駿河屋・ふるいちとの比較は<Link href="/hardware/ps3/" style={linkStyle}>PS3の買取価格</Link>をご覧ください。</p>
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
            <Link href="/hardware/ps3/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS3の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>型番別に各社の公式価格を比較</p>
            </Link>
            <Link href="/knowledge/data-delete/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>データ削除・初期化</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>PS4・PS5・Switchなどの手順</p>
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
