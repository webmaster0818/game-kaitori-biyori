import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'Switchの付属品（セット内容）一覧｜Switch 2・有機EL・通常モデル・Liteのモデル別と、付属品だけの買取価格【駿河屋 2026年12月6日実測】';
const DESCRIPTION =
  'Switchの付属品を、Switch 2・有機ELモデル・通常モデル・Liteのモデル別に任天堂公式のセット内容で一覧にしました。駿河屋の公式買取検索で付属品だけの買取価格も2026年12月6日に確認し、欠品したときの減額の基準とあわせて記載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['switch 付属品', 'switch 付属品 一覧', 'switch セット内容', 'switch2 付属品', 'switch 付属品 買取'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch-accessories/' },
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
const SRC_SW2 = 'https://support.nintendo.com/jp/switch2/prepare/set/index.html';
const SRC_OLED = 'https://www.nintendo.com/jp/hardware/switch/modal/lineup_oled_white.html';
const SRC_SW = 'https://www.nintendo.com/jp/hardware/switch/modal/lineup_kaaaa.html';
const SRC_LITE = 'https://www.nintendo.com/jp/hardware/switch/modal/lineup_lite_gray.html';
const SURUGAYA_SEARCH = 'https://www.suruga-ya.jp/kaitori/search_buy?category=&search_word=';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/man/hyou/kaitorihin.html';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);
const sg = (q: string, label: string) => ext(`${SURUGAYA_SEARCH}${encodeURIComponent(q)}`, label);

// 任天堂公式のセット内容（2026-12-06 確認）。○=同梱
const items = [
  { name: '本体', sw2: '○', oled: '○', sw: '○', lite: '○' },
  { name: 'Joy-Con（L）/（R）', sw2: '○（Joy-Con 2）', oled: '○', sw: '○', lite: '—（本体と一体）' },
  { name: 'ドック', sw2: '○（Switch 2 ドック）', oled: '○（Nintendo Switchドック ホワイト）', sw: '○', lite: '—' },
  { name: 'ACアダプター', sw2: '○（Switch 2 ACアダプター）', oled: '○', sw: '○', lite: '○' },
  { name: '充電ケーブル', sw2: '○（USB-C充電ケーブル）', oled: '—（ACアダプターとケーブル一体）', sw: '—（同左）', lite: '—（同左）' },
  { name: 'HDMIケーブル', sw2: '○（ウルトラ ハイスピード）', oled: '○（ハイスピード）', sw: '○（ハイスピード）', lite: '—' },
  { name: 'Joy-Conグリップ', sw2: '○（Joy-Con 2 グリップ）', oled: '○', sw: '○', lite: '—' },
  { name: 'Joy-Conストラップ', sw2: '○（Joy-Con 2 ストラップ×2）', oled: '○', sw: '○', lite: '—' },
];

type P = { name: string; price: string; q: string };
// 駿河屋 公式買取検索（2026-12-06）。国内の純正品だけを抜粋。「メールにてお見積」は買取価格の掲載なし
const sw2Parts: P[] = [
  { name: 'Nintendo Switch 2 ドックセット（ドック・ACアダプター・HDMIケーブル）', price: '5,500円', q: 'Nintendo Switch 2 ドックセット' },
  { name: 'Nintendo Switch 2 ACアダプター', price: '1,800円', q: 'Nintendo Switch ACアダプター' },
  { name: 'Joy-Con 2グリップ', price: '300円', q: 'Joy-Conグリップ' },
];
const swParts: P[] = [
  { name: 'Nintendo Switch ELドックセット', price: '1,600円', q: 'Nintendo Switch 2 ドックセット' },
  { name: 'Nintendo Switch ELドックセット（ブラック）', price: '1,200円', q: 'Nintendo Switch 2 ドックセット' },
  { name: 'Nintendo Switchドックセット', price: 'メールにてお見積', q: 'Nintendo Switch 2 ドックセット' },
  { name: 'Nintendo Switch ACアダプター', price: 'メールにてお見積', q: 'Nintendo Switch ACアダプター' },
  { name: 'Joy-Conグリップ［単品］', price: 'メールにてお見積', q: 'Joy-Conグリップ' },
  { name: 'Joy-Conストラップ（ブラック・グレーほか単色）', price: 'メールにてお見積', q: 'Joy-Conストラップ' },
];

const faqs = [
  { q: 'Switch Liteの付属品は何ですか？', a: '任天堂公式のセット内容は、Nintendo Switch Lite本体・Nintendo Switch ACアダプター・セーフティーガイドの3点です。Joy-Conは本体と一体で、ドックやHDMIケーブルは付属しません。' },
  { q: 'Switch 2と初代Switchの付属品の違いは何ですか？', a: 'Switch 2はACアダプターとUSB-C充電ケーブルが別々になっていて、HDMIケーブルはウルトラ ハイスピード HDMIケーブル、Joy-Con 2 ストラップは2本入りです。初代SwitchはACアダプターとケーブルが一体で、HDMIケーブルはハイスピード HDMIケーブルです。' },
  { q: '付属品が足りないと買取価格は下がりますか？', a: '駿河屋の減額基準では、箱・説明書・動作に必要な付属品機器が欠品している場合は大幅な減額対象とされています。動作必需品（コントローラー・ケーブル類等）が欠品しているゲーム機は、一部の商品のみ買取可能です。基準は買取店ごとに異なるため、申し込み先の公式ページで確認してください。' },
  { q: '付属品だけでも買い取ってもらえますか？', a: '2026年12月6日に駿河屋の公式買取検索で確認したところ、Nintendo Switch 2 ACアダプターは1,800円、Nintendo Switch 2 ドックセットは5,500円の掲載価格でした。一方、初代SwitchのACアダプター・Joy-Conグリップ［単品］・単色のJoy-Conストラップは「メールにてお見積」で、買取価格の掲載はありませんでした。' },
  { q: '純正ではないACアダプターやケーブルを付けて売ってもよいですか？', a: '駿河屋の減額基準では、充電用ケーブル・ACアダプターなどが付属する商品に、本来付属の純正品以外が同梱されている場合は減額になると記載されています。純正の付属品が手元にあれば、そちらを同梱してください。基準は買取店ごとに異なります。' },
];

function PartsTable({ rows }: { rows: P[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="comparison-table">
        <thead><tr><th>付属品（駿河屋の商品名）</th><th>買取価格</th><th>出典</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td className="font-bold text-sm">{r.name}</td>
              <td className="font-bold text-sm" style={{ color: r.price.endsWith('円') ? 'var(--color-electric-green)' : 'var(--color-text-light)' }}>{r.price}</td>
              <td className="text-sm">{sg(r.q, `「${r.q}」で検索`)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SwitchAccessoriesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'Switchの付属品（セット内容）一覧｜モデル別と、付属品だけの買取価格', datePublished: '2026-12-06', dateModified: '2026-12-06', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'Switchの付属品' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Switchの付属品（セット内容）一覧<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>モデル別の同梱物と、付属品だけの買取価格【{CHECKED}実測】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Switchの付属品はモデルによって異なり、Switch 2と有機ELモデル・通常モデルは本体を含めて8種類、Switch Liteは本体・ACアダプター・セーフティーガイドだけです。本ページでは任天堂公式のセット内容をモデル別に並べ、売るときにそろえる付属品と、付属品だけの買取価格をまとめています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（セット内容は任天堂公式、買取価格は駿河屋の公式買取検索で同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：売るときは表の「○」をすべてそろえるのが基本です</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>Switch 2：</span>本体・Joy-Con 2・ドック・ACアダプター・USB-C充電ケーブル・HDMIケーブル・Joy-Con 2 グリップ・Joy-Con 2 ストラップ×2。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>有機EL・通常モデル：</span>本体・Joy-Con・ドック・ACアダプター・HDMIケーブル・Joy-Conグリップ・Joy-Conストラップ・セーフティーガイド。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>Lite：</span>本体・ACアダプター・セーフティーガイド。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>付属品だけの買取：</span>駿河屋ではSwitch 2のACアダプターが1,800円。初代SwitchのACアダプターは「メールにてお見積」でした。</li>
          </ul>
        </section>

        <section className="mb-12" id="list">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />モデル別の付属品一覧（任天堂公式のセット内容）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>付属品</th><th>Switch 2</th><th>有機ELモデル</th><th>通常モデル</th><th>Lite</th></tr></thead>
              <tbody>
                {items.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="text-sm">{r.sw2}</td>
                    <td className="text-sm">{r.oled}</td>
                    <td className="text-sm">{r.sw}</td>
                    <td className="text-sm">{r.lite}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            有機ELモデル・通常モデル・Liteの公式のセット内容には「セーフティーガイド」も記載されています。Switch 2のセット内容のページは、箱の上段・中段・下段に入っている付属品を案内する形式です。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_SW2, '任天堂サポート「Nintendo Switch 2 のセット内容」')}・任天堂 本体ラインナップ {ext(SRC_OLED, '有機ELモデル（ホワイト）')}・{ext(SRC_SW, 'Nintendo Switch（グレー）')}・{ext(SRC_LITE, 'Nintendo Switch Lite（グレー）')}（{CHECKED}確認）。表は当サイトで4モデルを並べて作成しました。限定デザインのセットは同梱品が異なる場合があります。
          </p>
        </section>

        <section className="mb-12" id="parts-price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />付属品だけの買取価格（駿河屋・{CHECKED}実測）</h2>
          <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>Switch 2の付属品</h3>
          <PartsTable rows={sw2Parts} />
          <h3 className="font-bold mb-3 mt-8" style={{ color: 'var(--color-deep-blue)' }}>有機ELモデル・通常モデルの付属品</h3>
          <PartsTable rows={swParts} />
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>Switch 2の付属品は価格が出ている：</span>確認した3商品はすべて買取価格が掲載されていました。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>初代Switchの単品は見積もり扱いが多い：</span>ACアダプター・ドックセット・Joy-Conグリップ［単品］・単色のJoy-Conストラップは「メールにてお見積」で、掲載価格がありませんでした。有機ELモデルのドックセットは1,200〜1,600円でした。</li>
            </ul>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>付属品は単品で売るよりも、本体と一緒に送るほうが減額を避けられます（次の節の減額基準を参照）。</p>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索（{CHECKED}確認）。表の検索語のリンク先で、国内の純正品だけを抜粋しました。掲載価格は状態による減額前の金額で、査定額を保証するものではありません。</p>
        </section>

        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />付属品が欠品したときの減額（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・必須付属品（箱・説明書・動作に必要な付属品機器）が欠品している場合は、大幅な減額対象です。</li>
            <li>・本体・付属品・パッケージに傷み・汚れ・日焼けがある場合は減額対象で、程度によっては買取不可です。</li>
            <li>・動作不良品や、動作必需品（コントローラー・ケーブル類等）が欠品しているゲーム機は、一部の商品のみ買取可能です。</li>
            <li>・充電用ケーブル・ACアダプターなどが付属する商品に、本来付属の純正品以外が同梱されている場合は減額です。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            箱や付属品が無い場合の考え方は<Link href="/knowledge/boxless/" style={linkStyle}>箱なし・付属品なしでもゲームは売れる？</Link>、本体の買取価格は<Link href="/hardware/switch/" style={linkStyle}>Switch本体の買取価格</Link>・<Link href="/hardware/switch2/" style={linkStyle}>Switch 2の買取価格</Link>で解説しています。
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
            <Link href="/knowledge/switch-data-transfer/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switchのデータ移行</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>売る前に新しい本体へ移す方法</p>
            </Link>
            <Link href="/knowledge/virtual-game-card/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>バーチャルゲームカードとは</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体を売る前に解除する登録</p>
            </Link>
            <Link href="/knowledge/ps5-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5の付属品（内容物）</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>モデル別の内容物と付属品の買取価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
