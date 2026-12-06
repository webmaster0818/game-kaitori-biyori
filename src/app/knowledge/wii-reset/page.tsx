import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'Wiiの初期化方法｜［Wii本体の初期化］で消えるデータ5種類と、ショッピングチャンネル終了後の注意点・Wii本体の買取価格【2026年12月7日確認】';
const DESCRIPTION =
  'Wiiの初期化を、任天堂のWii本体取扱説明書（機能編）とお客様へのお知らせの記載でまとめました。初期化で消えるデータ、Wiiショッピングチャンネル終了後に気をつけること、ゲオで確認したWii本体の買取価格を掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['wii 初期化', 'wii 初期化 やり方', 'wii 本体の初期化', 'wii 売る前', 'wii データ消去'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/wii-reset/' },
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
const SRC_MANUAL = 'https://www.nintendo.co.jp/wii/support/pdf/wiimanual_functions.pdf';
const SRC_SUPPORT = 'https://www.nintendo.co.jp/wii/support/index.html';
const SRC_SHOP_END = 'https://support.nintendo.com/jp/information/2017/0929.html';
const GEO_SEARCH = 'https://buy.geo-online.co.jp/search/result/';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);
const GEO_URL = `${GEO_SEARCH}?cate_level1=22&word=Wii&sort=3`;

// Wii本体取扱説明書・機能編 P.87「Wii本体の初期化」（2026-12-07 確認）で消去されると書かれているデータ
const erased = [
  { item: 'ソフト', detail: 'WiiショッピングチャンネルやWiiディスクから購入または追加したソフト', note: 'ショッピングチャンネルは購入が2019年1月31日に終了（下記）' },
  { item: 'セーブデータ', detail: 'ゲームソフトやWiiチャンネルなどのセーブデータ', note: '残したいデータはSDメモリーカードへ' },
  { item: 'Mii・伝言板', detail: '似顔絵チャンネルのMiiや、Wii伝言板のメッセージ', note: '' },
  { item: '設定', detail: '初期設定やWiiオプション、Wiiチャンネルで設定した各項目', note: '' },
  { item: 'インターネット関連', detail: '「Wii インターネットにつなぐと、できること。」（説明書P.7）の内容', note: '' },
];

type P = { name: string; price: string };
// ゲオ 宅配買取「買取価格検索」（word=Wii・価格が高い順）のゲーム機本体（Wii U を除く）の最高価格（2026-12-07 2時台）
const bodies: P[] = [
  { name: 'Wii（クロ／シロ）（Wiiリモコンプラス2個、Wii Party または Wii Sports Resort 付き）', price: '2,500円' },
  { name: 'Wii（クロ／シロ）（Wiiリモコンプラス付き）', price: '1,500円' },
  { name: 'Wii スーパーマリオ25周年仕様（Wiiリモコンプラス付き）（限定版）', price: '1,500円' },
  { name: 'Wii（クロ／シロ）', price: '1,000円' },
];

const faqs = [
  { q: 'Wiiの初期化はどこから行いますか？', a: 'Wii本体設定の［Wii本体の初期化］から行い、「初期化する」を選びます（Wii本体取扱説明書・機能編 P.87）。初期化で消去したデータは元に戻せません。' },
  { q: '初期化するとWii本体のバージョンも戻りますか？', a: '戻りません。説明書には、Wii本体を更新した後で初期化を行っても、Wii本体のバージョンは元に戻らない（更新後のバージョンとなる）と記載されています。' },
  { q: 'SDメモリーカードに保存したソフトはどうなりますか？', a: '説明書には、初期化するとSDメモリーカードに保存しているソフトも起動できなくなると記載されています。SDメモリーカードを本体と一緒に手放さない場合でも、同じ本体では起動できなくなる点に注意してください。' },
  { q: '初期化したあと、ダウンロードしたソフトは受信し直せますか？', a: '説明書には、初期化で消去したチャンネルはWiiショッピングチャンネルから無料で受信できると書かれていますが、Wiiショッピングチャンネルは購入が2019年1月31日に終了しています。任天堂の2017年9月29日のお知らせ（2018年12月14日更新）では、購入済みのWiiウェア・バーチャルコンソールの再ダウンロードは「引き続き利用できるが、将来は終了予定」とされています。現在も利用できるかは任天堂の最新の案内をご確認ください。' },
  { q: 'Wiiのデータを残したまま手放す方法はありますか？', a: 'Wii Uを持っている場合は、WiiからWii Uへデータを移す「Wiiからの引っ越し」があります。上記のお知らせでは、この引っ越しも「引き続き利用できるが、将来は終了予定」とされています。' },
];

export default function WiiResetPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'Wiiの初期化方法｜消えるデータとショッピングチャンネル終了後の注意点', datePublished: '2026-12-07', dateModified: '2026-12-07', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'Wiiの初期化' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Wiiの初期化方法<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>消えるデータと、ショッピングチャンネル終了後の注意点【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Wiiの初期化は、Wii本体設定の［Wii本体の初期化］で「初期化する」を選びます。初期化すると、購入・追加したソフト、セーブデータ、Mii、設定などが消去され、元に戻せません。Wiiショッピングチャンネルは購入が終了しているため、ダウンロードしたソフトがある場合は初期化の前に確認が必要です。本ページでは取扱説明書の記載を1表にまとめ、Wii本体の買取価格も掲載しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（手順は任天堂のWii本体取扱説明書・機能編とお客様へのお知らせ、買取価格はゲオの宅配買取「買取価格検索」で同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：Wii本体設定の［Wii本体の初期化］で初期化します</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>手順：</span>Wii本体設定の［Wii本体の初期化］→「初期化する」。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>消えるもの：</span>購入・追加したソフト、セーブデータ、Mii・伝言板、各種設定など（下表の5種類）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>注意：</span>SDメモリーカードに保存したソフトも起動できなくなります。ショッピングチャンネルは購入が2019年1月31日に終了しています。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>買取価格：</span>ゲオでWii本体は1,000〜2,500円でした（{CHECKED}）。</li>
          </ul>
        </section>

        <section className="mb-12" id="erased">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />初期化で消えるデータ</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>種類</th><th>説明書の記載</th><th>補足</th></tr></thead>
              <tbody>
                {erased.map((r) => (
                  <tr key={r.item}>
                    <td className="font-bold text-sm">{r.item}</td>
                    <td className="text-sm">{r.detail}</td>
                    <td className="text-sm">{r.note || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_MANUAL, '任天堂「Wii本体取扱説明書・機能編」（PDF）P.87')}（{CHECKED}確認）。説明書の箇条書きを当サイトが種類ごとに表へ整理し、補足欄を加えたものです。
          </p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前の手順と注意点</h2>
          <ol className="space-y-3 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>残したいデータを確認する：</span>初期化で消去したデータは元に戻せません。残したいセーブデータはSDメモリーカードへ移しておきます（説明書では、ソフトによっては移動またはコピーできないものがあるとされています）。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ダウンロードしたソフトを確認する：</span>Wiiショッピングチャンネルは、Wiiポイントの追加が2018年3月27日、Wiiウェア・バーチャルコンソール・Wiiチャンネルの購入が2019年1月31日に終了しています。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本体を初期化する：</span>Wii本体設定の［Wii本体の初期化］を選び、「初期化する」を選びます。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>付属品をそろえる：</span>Wiiリモコンなどの付属品の有無で買取価格の表示が変わります（下の表を参照）。</li>
          </ol>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_MANUAL, '任天堂「Wii本体取扱説明書・機能編」（PDF）')}・{ext(SRC_SHOP_END, '任天堂「「Wiiショッピングチャンネル」終了のお知らせ」')}（2017年9月29日・2018年12月14日更新）・{ext(SRC_SUPPORT, '任天堂「Wii サポート」')}（いずれも{CHECKED}確認）。説明書は発売当時の内容で、ショッピングチャンネルからの無料受信の記載は終了前のものです。
          </p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />参考：Wii本体の買取価格（ゲオ・{CHECKED}実測）</h2>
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
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(GEO_URL, 'ゲオ 宅配買取「買取価格検索」')}（{CHECKED}確認・ゲーム機本体の検索結果からWii Uを除いて掲載）。リモコン2個とソフトが付いたセットは2,500円、本体のみの表示は1,000円で、付属品の有無で差がありました。表示は状態の良い品の最高価格で、査定額を保証するものではありません。他社との比較は<Link href="/hardware/wii/" style={linkStyle}>Wiiの買取価格</Link>をご覧ください。</p>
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
            <Link href="/hardware/wii/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Wiiの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>各社の公式価格を比較</p>
            </Link>
            <Link href="/knowledge/wiiu-reset/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Wii Uの初期化</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>売る前に確認すること</p>
            </Link>
            <Link href="/knowledge/data-delete/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>データ削除・初期化</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>Switch・PS5・PS4などの手順</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
