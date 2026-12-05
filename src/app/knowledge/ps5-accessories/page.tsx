import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'PS5の付属品（内容物）一覧｜通常版・デジタル・日本語専用・Proのモデル別と、コントローラー・ディスクドライブの買取価格【駿河屋 2026年12月6日実測】';
const DESCRIPTION =
  'PS5の付属品を、通常版・デジタル・エディション・日本語専用・PS5 Proのモデル別にPlayStation公式の内容物で一覧にしました。縦置きスタンドが別売であることや、駿河屋の公式買取検索で確認したコントローラー・ディスクドライブの買取価格（2026年12月6日）も記載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ps5 付属品', 'ps5 内容物', 'ps5 付属品 一覧', 'ps5 縦置きスタンド 付属', 'ps5 付属品 買取'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps5-accessories/' },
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
const SRC_STD = 'https://www.playstation.com/ja-jp/ps5/buy-now/ps5/';
const SRC_DIG = 'https://www.playstation.com/ja-jp/ps5/buy-now/ps5-digital-edition/';
const SRC_JP = 'https://www.playstation.com/ja-jp/ps5/buy-now/ps5-digital-edition-Japanese-only/';
const SRC_PRO = 'https://www.playstation.com/ja-jp/ps5/buy-now/ps5-pro/';
const SURUGAYA_SEARCH = 'https://www.suruga-ya.jp/kaitori/search_buy?category=&search_word=';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/man/hyou/kaitorihin.html';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);
const sg = (q: string, label: string) => ext(`${SURUGAYA_SEARCH}${encodeURIComponent(q)}`, label);

// PlayStation公式の購入ページ「内容物」（2026-12-06 確認）
const models = [
  { name: 'PlayStation 5（ディスクドライブ搭載）', price: '97,980円', storage: '1TB', src: SRC_STD },
  { name: 'PlayStation 5 デジタル・エディション', price: '89,980円', storage: '1TB', src: SRC_DIG },
  { name: 'PlayStation 5 デジタル・エディション 日本語専用', price: '55,000円', storage: '825GB', src: SRC_JP },
  { name: 'PlayStation 5 Pro', price: '137,980円', storage: '2TB', src: SRC_PRO },
];
const contents = [
  { name: '本体', std: '○', dig: '○', jp: '○', pro: '○' },
  { name: 'ディスクドライブ', std: '○（本体に装着済み）', dig: '—（別売）', jp: '—', pro: '—（別売）' },
  { name: 'DualSense ワイヤレスコントローラー', std: '×1', dig: '×1', jp: '×1', pro: '×1' },
  { name: '横置き用フット', std: '×2', dig: '×2', jp: '×2', pro: '×2' },
  { name: '電源コード', std: '×1', dig: '×1', jp: '○', pro: '×1' },
  { name: 'HDMIケーブル', std: '×1', dig: '×1', jp: '○', pro: '×1' },
  { name: 'USBケーブル', std: '×1', dig: '×1', jp: '○', pro: '×1' },
  { name: '印刷物一式', std: '×1', dig: '×1', jp: '○', pro: '×1' },
  { name: 'ASTRO\'s PLAYROOM（プリインストール）', std: '○', dig: '○', jp: '○', pro: '○' },
  { name: '縦置きスタンド', std: '別売', dig: '別売', jp: '記載なし', pro: '別売' },
];

type P = { name: string; price: string; q: string };
// 駿河屋 公式買取検索（2026-12-06）。「メールにてお見積」は買取価格の掲載なし
const parts: P[] = [
  { name: 'ワイヤレスコントローラー DualSense（ホワイト）［CFI-ZCT1J］', price: '3,800円', q: 'DualSense ワイヤレスコントローラー CFI-ZCT1J' },
  { name: 'ワイヤレスコントローラー DualSense ミッドナイトブラック［CFI-ZCT1J01］', price: '3,300円', q: 'DualSense ワイヤレスコントローラー CFI-ZCT1J' },
  { name: 'ディスクドライブ（Slimモデル用）［CFI-ZDD1J］', price: '5,100円', q: 'CFI-ZDD1J' },
  { name: 'ディスクドライブ ミッドナイト ブラック［CFI-ZDD1J01］', price: '6,000円', q: 'CFI-ZDD1J' },
  { name: 'ソニー純正 縦置きスタンド（Slimモデル用）［CFI-ZVS1P］', price: 'メールにてお見積', q: 'PS5 縦置きスタンド' },
];

const faqs = [
  { q: 'PS5に縦置きスタンドは付属していますか？', a: 'PlayStation公式の購入ページでは、PS5（ディスクドライブ搭載）・デジタル・エディション・PS5 Proのいずれも「縦置きスタンドは別売です」と記載されています。付属するのは横置き用フット2個です。' },
  { q: 'PS5の付属品にコントローラーは何台入っていますか？', a: '単体の本体はDualSense ワイヤレスコントローラーが1台です。コントローラーがもう1台入った「ダブルパック」というセット商品もあり、こちらは2台入りです。' },
  { q: 'デジタル・エディションにディスクドライブを後から付けられますか？', a: 'PlayStation公式では、別売りのディスクドライブをPS5本体に装着できると記載されています。PS5 Proも、対応ディスクドライブ（別売り）を追加するとディスク版のゲームを遊べます。ディスクドライブとPS5のペアリングにはインターネット接続が必要です。' },
  { q: '付属品が欠けていると買取価格は下がりますか？', a: '駿河屋の減額基準では、箱・説明書・動作に必要な付属品機器が欠品している場合は大幅な減額対象とされています。また、充電用ケーブル・ACアダプターなどが付属する商品に、本来付属の純正品以外が同梱されている場合も減額になると記載されています。' },
  { q: '後から買ったディスクドライブは本体と一緒に売るべきですか？', a: '2026年12月6日に駿河屋の公式買取検索で確認した「ディスクドライブ（Slimモデル用）」の掲載価格は5,100円でした。本体とは別の商品として買取価格が掲載されているため、本体とセットで送るか単品で送るかは、申し込み先の買取店の扱いを確認してから決めてください。' },
];

export default function Ps5AccessoriesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'PS5の付属品（内容物）一覧｜モデル別と、コントローラー・ディスクドライブの買取価格', datePublished: '2026-12-06', dateModified: '2026-12-06', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'PS5の付属品' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS5の付属品（内容物）一覧<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>モデル別の内容物と、付属品の買取価格【{CHECKED}実測】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS5の付属品は、DualSense ワイヤレスコントローラー1台・横置き用フット2個・電源コード・HDMIケーブル・USBケーブル・印刷物一式で、現在の公式ページに掲載されている4モデルで共通です。違いはディスクドライブの有無で、縦置きスタンドは別売です。本ページではモデル別の内容物と、売るときに確認したい付属品の買取価格をまとめています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（内容物はPlayStation公式、買取価格は駿河屋の公式買取検索で同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：付属品は4モデル共通、違いはディスクドライブだけです</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>共通の付属品：</span>コントローラー×1・横置き用フット×2・電源コード・HDMIケーブル・USBケーブル・印刷物一式。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ディスクドライブ：</span>通常版は本体に装着済み。デジタル・エディションとPS5 Proは別売です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>縦置きスタンド：</span>通常版・デジタル・Proの公式ページで「別売」と記載されています。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>付属品の買取価格：</span>駿河屋でDualSense（ホワイト）3,800円、ディスクドライブ（Slimモデル用）5,100円でした。</li>
          </ul>
        </section>

        <section className="mb-12" id="list">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />モデル別の付属品一覧（PlayStation公式の内容物）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>内容物</th><th>通常版</th><th>デジタル</th><th>日本語専用</th><th>Pro</th></tr></thead>
              <tbody>
                {contents.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="text-sm">{r.std}</td>
                    <td className="text-sm">{r.dig}</td>
                    <td className="text-sm">{r.jp}</td>
                    <td className="text-sm">{r.pro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            PlayStation公式の各モデルの購入ページに掲載されている「内容物」を、当サイトで4モデル並べた表です（{CHECKED}確認）。日本語専用モデルのページは電源コード・HDMIケーブル・USBケーブル・印刷物一式の個数を記載していないため「○」としています。ダブルパックなどのセット商品は内容物が異なります。
          </p>
          <div className="overflow-x-auto mt-6">
            <table className="comparison-table">
              <thead><tr><th>モデル</th><th>希望小売価格（税込）</th><th>SSD</th><th>出典</th></tr></thead>
              <tbody>
                {models.map((m) => (
                  <tr key={m.name}>
                    <td className="font-bold text-sm">{m.name}</td>
                    <td className="text-sm">{m.price}</td>
                    <td className="text-sm">{m.storage}</td>
                    <td className="text-sm">{ext(m.src, 'PlayStation公式')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12" id="parts-price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />付属品・周辺機器の買取価格（駿河屋・{CHECKED}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（駿河屋の商品名）</th><th>買取価格</th><th>出典</th></tr></thead>
              <tbody>
                {parts.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="font-bold text-sm" style={{ color: r.price.endsWith('円') ? 'var(--color-electric-green)' : 'var(--color-text-light)' }}>{r.price}</td>
                    <td className="text-sm">{sg(r.q, `「${r.q}」で検索`)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>コントローラーは色で差がある：</span>同じ型番系統でも、ホワイト3,800円・ミッドナイトブラック3,300円と500円の差がありました。同日の検索結果では、リミテッドエディションは4,300〜8,100円でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>後付けのディスクドライブは単品でも価格が出ている：</span>Slimモデル用5,100円、ミッドナイト ブラック6,000円でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>純正の縦置きスタンドは見積もり扱い：</span>ソニー純正の縦置きスタンド（CFI-ZVS1P）は「メールにてお見積」で、買取価格の掲載はありませんでした。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索（{CHECKED}確認）。掲載価格は状態による減額前の金額で、査定額を保証するものではありません。本体の買取価格は<Link href="/hardware/ps5/" style={linkStyle}>PS5の買取</Link>をご覧ください。</p>
        </section>

        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />付属品が欠品したときの減額（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・必須付属品（箱・説明書・動作に必要な付属品機器）が欠品している場合は、大幅な減額対象です。</li>
            <li>・充電用ケーブル・ACアダプターなどが付属する商品に、本来付属の純正品以外が同梱されている場合は減額です。</li>
            <li>・動作不良品や、動作必需品（コントローラー・ケーブル類等）が欠品しているゲーム機は、一部の商品のみ買取可能です。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            売る前のデータの扱いは<Link href="/knowledge/ps4-data-transfer/" style={linkStyle}>PS4のデータ移行（PS5への移行を含む）</Link>と<Link href="/knowledge/data-delete/" style={linkStyle}>ゲーム機のデータ削除・初期化</Link>、箱や付属品が無い場合は<Link href="/knowledge/boxless/" style={linkStyle}>箱なし・付属品なしでもゲームは売れる？</Link>で解説しています。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_RULES, '駿河屋 減額基準リスト')}（{CHECKED}確認）。</p>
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
            <Link href="/knowledge/ps4-data-transfer/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS4のデータ移行</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>PS4・PS5への移行先別の手順</p>
            </Link>
            <Link href="/knowledge/switch-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switchの付属品</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>モデル別のセット内容と買取価格</p>
            </Link>
            <Link href="/knowledge/ps5-lifespan/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5の寿命</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>買い替え・売り時の目安</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
