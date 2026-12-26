import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'Wiiの付属品一覧｜本体セットの内容物と型番、付属品の有無で変わる買取価格（ゲオ・駿河屋）【2026年12月8日確認】';
const DESCRIPTION =
  'Wii本体セットの付属品を、任天堂の公式ページと取扱説明書の「セット内容」でまとめました。型番つきの内容物一覧、時期による違い、ゲオと駿河屋で確認したWii本体（付属品あり・なし）とWiiリモコンプラスなどの買取価格を掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['wii 付属品', 'wii セット内容', 'wii 内容物', 'wii 付属品 買取', 'wii センサーバー'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/wii-accessories/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月8日';
const SRC_CONSOLE = 'https://www.nintendo.co.jp/wii/console/index.html';
const SRC_MANUAL = 'https://www.nintendo.co.jp/wii/support/pdf/wiimanual_setup.pdf';
const GEO_URL = 'https://buy.geo-online.co.jp/search/result/?word=Wii%5B%E3%82%A6%E3%82%A3%E3%83%BC%5D&sort=3';
const GEO_REMOTE = 'https://buy.geo-online.co.jp/search/result/?word=Wii%E3%83%AA%E3%83%A2%E3%82%B3%E3%83%B3&sort=3';
const SURUGAYA_SEARCH = 'https://www.suruga-ya.jp/kaitori/search_buy?category=&search_word=';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// Wii取扱説明書 準備編「セット内容」（2011年11月改訂のPDF）と任天堂公式「Wii 本体」ページ（いずれも 2026-12-08 確認）
const items = [
  { name: 'Wii本体', model: 'RVL-001(JPN)', note: '' },
  { name: 'Wii専用ACアダプタ', model: 'RVL-002(JPN)', note: '' },
  { name: 'Wiiリモコンプラス', model: 'RVL-036', note: '2011年6月23日以降のセットは2個' },
  { name: 'Wiiリモコン専用ストラップ', model: 'RVL-018A', note: 'リモコンに取り付け済み' },
  { name: 'Wiiリモコンジャケット', model: 'RVL-022', note: 'リモコンに装着済み' },
  { name: 'ヌンチャク', model: 'RVL-004', note: '' },
  { name: 'Wii専用AVケーブル', model: 'RVL-009', note: '' },
  { name: 'Wii専用センサーバー', model: 'RVL-014', note: '' },
  { name: 'Wii専用センサーバースタンド', model: 'RVL-016', note: 'センサーバー用の両面テープも同梱' },
  { name: 'Wii本体専用スタンド', model: 'RVL-017', note: '' },
  { name: 'Wii本体専用スタンド補助プレート', model: 'RVL-019', note: 'スタンドに取り付け済み' },
  { name: '単3形アルカリ乾電池（動作確認用）', model: '—', note: '公式ページでは4本' },
  { name: 'Wii専用クリーニングクロス', model: 'RVL-034', note: 'Wii（クロ）のみ' },
  { name: 'Wii専用ディスク（ソフト）', model: 'RVL-006(JPN)', note: '公式ページでは2011年6月23日以降『Wii Sports Resort』が付属' },
  { name: '取扱説明書（準備編・機能編・かんたんガイド）・修理依頼書', model: '—', note: '' },
];

type P = { name: string; price: string };
// ゲオ 宅配買取「買取価格検索」の最高価格（2026-12-08 3時台）
const geo: P[] = [
  { name: 'Wii本体（シロ・クロ）Wiiリモコンプラス2個・ソフト付き', price: '2,500円' },
  { name: 'Wii本体（シロ・クロ）Wiiリモコンプラス付き', price: '1,500円' },
  { name: 'Wii本体（シロ・クロ）', price: '1,000円' },
  { name: 'Wiiリモコンプラス（単品・アオ／アカ／クロなど）', price: '100円' },
  { name: 'クラシックコントローラ（シロ）', price: '50円' },
];
// 駿河屋 公式買取検索の掲載価格（2026-12-08 3時台・状態による減額前）
const suruga: P[] = [
  { name: 'Wii本体（クロ）「Wiiリモコンプラス」同梱', price: '4,000円' },
  { name: 'Wiiリモコンプラス（シロ・アオ）', price: '1,700円' },
  { name: 'Wiiリモコンプラス（クロ）', price: '1,400円' },
  { name: 'Wiiリモコンプラス（ピンク）', price: '1,300円' },
  { name: 'ヌンチャク（ブルー）', price: '500円' },
  { name: 'ヌンチャク（白・黒など）・Wii用 純正ACアダプタ・任天堂製センサーバー', price: 'メールにてお見積' },
];

const faqs = [
  { q: 'Wii本体セットには何が入っていますか？', a: '任天堂公式ページでは、Wii本体、Wiiリモコンプラス（ストラップ・ジャケット付き）、ヌンチャク、ACアダプタ、AVケーブル、本体スタンドと補助プレート、センサーバーとスタンド、動作確認用の単3形乾電池が挙げられています。2011年6月23日以降のセットは、Wiiリモコンプラスが2個と『Wii Sports Resort』が付属します。' },
  { q: 'Wiiのセンサーバーは売るときに必要ですか？', a: 'センサーバー（RVL-014）は本体セットに1個含まれる付属品で、取扱説明書ではテレビの上か下に設置して使うよう案内されています。付属品の扱いは業者によって異なるため、売るときは各社の条件を確認してください。駿河屋では任天堂製センサーバーは「メールにてお見積」の表示でした（2026年12月8日確認）。' },
  { q: 'Wiiは付属品が無いと買取価格はどのくらい変わりますか？', a: 'ゲオの買取価格検索では、Wii本体のみが1,000円、Wiiリモコンプラス付きが1,500円、Wiiリモコンプラス2個とソフト付きが2,500円でした（2026年12月8日確認）。付属品の有無で表示価格が分かれています。' },
  { q: 'Wiiリモコンプラスは単品で売れますか？', a: '売れます。2026年12月8日の確認では、ゲオは単品のWiiリモコンプラスが100円、駿河屋は色によって1,300〜1,700円の表示で、業者によって差がありました。本体と一緒に売るか単品で売るかは、各社の価格を見比べて判断してください。' },
  { q: 'Wii U用のACアダプタはWiiに使えますか？', a: 'Wiiの付属品はWii専用ACアダプタ（RVL-002）です。Wii U本体用ACアダプター（WUP-002）は別の型番の製品です。互換性は当サイトでは確認していないため、Wiiには付属のRVL-002を使ってください。' },
];

export default function WiiAccessoriesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'Wiiの付属品一覧｜本体セットの内容物と型番、付属品の有無で変わる買取価格', datePublished: '2026-12-08', dateModified: '2026-12-08', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'Wiiの付属品' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Wiiの付属品一覧<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>本体セットの内容物と付属品の有無で変わる買取価格【{CHECKED}確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Wii本体セットの付属品は、Wiiリモコンプラス・ヌンチャク・ACアダプタ・AVケーブル・センサーバー・本体スタンドなどです。2011年6月23日以降のセットはWiiリモコンプラスが2個と『Wii Sports Resort』が付属します。本ページでは任天堂の公式ページと取扱説明書の記載を型番つきで1表にまとめ、ゲオと駿河屋で付属品の有無による買取価格の違いを確認しました。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（内容物は任天堂公式ページ・Wii取扱説明書、買取価格はゲオの宅配買取「買取価格検索」と駿河屋の公式買取検索で同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：リモコン・ヌンチャク・ACアダプタ・AVケーブル・センサーバーがそろっているか確認します</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>主な付属品：</span>Wiiリモコンプラス、ヌンチャク、ACアダプタ（RVL-002）、AVケーブル（RVL-009）、センサーバー（RVL-014）、本体スタンド。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>時期による違い：</span>2011年6月23日以降はWiiリモコンプラス2個と『Wii Sports Resort』付き。クリーニングクロスはWii（クロ）のみ。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオの価格：</span>本体のみ1,000円、リモコン付き1,500円、リモコン2個とソフト付き2,500円（{CHECKED}）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>リモコン単品：</span>ゲオ100円に対し、駿河屋は1,300〜1,700円の表示でした。</li>
          </ul>
        </section>

        <section className="mb-12" id="items">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Wii本体セットの付属品一覧（型番つき）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>付属品</th><th>型番</th><th>補足</th></tr></thead>
              <tbody>
                {items.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="text-sm">{r.model}</td>
                    <td className="text-sm">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_MANUAL, '任天堂「Wii取扱説明書 準備編」（PDF）「セット内容」')}・{ext(SRC_CONSOLE, '任天堂「Wii 本体」')}（いずれも{CHECKED}確認）。型番は取扱説明書、時期による違いは公式ページの注記をもとに当サイトが1表にしました。取扱説明書には、詳しくはパッケージに記載の「セット内容」を確認するよう書かれており、発売時期によって内容が異なる場合があります。
          </p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />付属品の有無と買取価格（ゲオ・駿河屋・{CHECKED}実測）</h2>
          <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>ゲオ（宅配買取の最高価格）</h3>
          <div className="overflow-x-auto mb-3">
            <table className="comparison-table">
              <thead><tr><th>商品</th><th>最高価格</th></tr></thead>
              <tbody>
                {geo.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mb-6" style={{ color: 'var(--color-text-light)' }}>出典：ゲオ 宅配買取「買取価格検索」{ext(GEO_URL, '「Wii[ウィー]」')}・{ext(GEO_REMOTE, '「Wiiリモコン」')}・「クラシックコントローラ」の検索結果（{CHECKED}確認）。「センサーバー」「Wii AVケーブル」は検索結果が0件、「ヌンチャク」はゲーム周辺機器の該当がありませんでした。</p>

          <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>駿河屋（公式買取検索の掲載価格）</h3>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品</th><th>掲載価格</th></tr></thead>
              <tbody>
                {suruga.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索{ext(`${SURUGAYA_SEARCH}${encodeURIComponent('Wiiリモコンプラス')}`, '「Wiiリモコンプラス」')}・{ext(`${SURUGAYA_SEARCH}${encodeURIComponent('ヌンチャク')}`, '「ヌンチャク」')}・{ext(`${SURUGAYA_SEARCH}${encodeURIComponent('センサーバー')}`, '「センサーバー」')}・{ext(`${SURUGAYA_SEARCH}${encodeURIComponent('Wii用ACアダプタ')}`, '「Wii用ACアダプタ」')}の検索結果から、国内版の任天堂製品を抜粋（{CHECKED}確認）。掲載価格は状態による減額前の金額です。同じ日の確認で、Wiiリモコンプラスの単品はゲオ100円・駿河屋1,300〜1,700円と大きな差がありました。表示は査定額を保証するものではありません。本体の他社比較は<Link href="/hardware/wii/" style={linkStyle}>Wiiの買取価格</Link>をご覧ください。</p>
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
            <Link href="/knowledge/wii-reset/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Wiiの初期化</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>売る前に消えるデータ</p>
            </Link>
            <Link href="/knowledge/wii-data-transfer/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Wiiのデータ移行</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>SDカードとWii Uへの引っ越し</p>
            </Link>
            <Link href="/hardware/wii/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Wiiの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>各社の公式価格を比較</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
