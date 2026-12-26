import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'PS5の縦置きのやり方｜縦置きスタンドの取り付け手順を型番別（CFI-2000/7000・CFI-1000）に比較、スタンドの買取価格【2026年12月6日確認】';
const DESCRIPTION =
  'PS5を縦置きにする方法を、PlayStation公式サポートの手順で型番別にまとめました。CFI-2000／7000とCFI-1000ではネジ穴キャップの付け替え位置が逆になる点や、縦置きスタンドが別売であること、ゲオ・駿河屋で確認したスタンドの買取価格も掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ps5 縦置き', 'ps5 縦置きスタンド 付け方', 'ps5 縦置き スタンド 別売', 'ps5 slim 縦置き', 'ps5 縦置きスタンド 買取'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps5-vertical-stand/' },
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
const SRC_STAND = 'https://www.playstation.com/ja-jp/support/hardware/ps5-vertical-stand/';
const SRC_BLOG = 'https://blog.ja.playstation.com/2021/06/07/20210607-ps5-2/';
const SRC_BUY = 'https://www.playstation.com/ja-jp/ps5/buy-now/ps5/';
const GEO_STAND = 'https://buy.geo-online.co.jp/search/result/?cate_level1=22&word=%E7%B8%A6%E7%BD%AE%E3%81%8D%E3%82%B9%E3%82%BF%E3%83%B3%E3%83%89&sort=3';
const SURUGAYA_STAND = 'https://www.suruga-ya.jp/kaitori/search_buy?category=&search_word=PS5%20%E7%B8%A6%E7%BD%AE%E3%81%8D%E3%82%B9%E3%82%BF%E3%83%B3%E3%83%89';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// PlayStation公式サポート「縦置きスタンドをPS5に取り付ける方法」（2026-12-06 確認）を当サイトで並べた表
const compare = [
  { item: '準備', a: '平らな場所に柔らかい布を敷き、その上に本体を置く', b: '同じ' },
  { item: '電源を切る', a: 'コントロールセンター［電源］＞［PS5の電源を切る］。電源ランプが白く点滅して消える', b: '同じ' },
  { item: 'アタッチメント', a: '使わない', b: 'アタッチメントをスタンドの盛り上がった部分に差し込んで固定する' },
  { item: 'ネジ穴キャップの取り外し', a: '本体の底面を上に向けてキャップを外す', b: '同じ' },
  { item: 'キャップの付け替え先', a: 'スタンドの△と〇の印のネジ穴', b: 'スタンドの×と□の印のネジ穴' },
  { item: 'ネジで固定する穴', a: 'スタンドの×と□の印のネジ穴と本体のネジ穴を合わせる', b: 'スタンドの△と〇の印のネジ穴と本体のネジ穴を合わせる' },
  { item: 'ネジの締め方', a: '手で回して固定（コインでも可）', b: '同じ' },
];

const faqs = [
  { q: 'PS5に縦置きスタンドは付属していますか？', a: 'PlayStation公式の購入ページでは、現在のPS5（ディスクドライブ搭載）・デジタル・エディション・PS5 Proのいずれも縦置きスタンドは別売と記載されています。PlayStation公式ブログのスターターガイドでも、縦置きにする場合は別売りの縦置きスタンドを使う必要があると案内しています。付属するのは横置き用フット2個です。' },
  { q: 'スタンドなしで縦置きにしてもよいですか？', a: 'PlayStation公式ブログでは、縦置きにする場合は縦置きスタンド（別売り）を使用する必要があると説明しています。スタンドを使わずに立てる方法は公式では案内されていません。' },
  { q: '自分のPS5がどの型番か分かりません', a: '取り付け方は型番によって異なるため、公式サポートでも先に型番を確認するよう案内しています。型番は本体のラベルや外箱で確認できます。CFI-2000番台・CFI-7000番台（PS5 Pro）とCFI-1000番台で手順が分かれます。' },
  { q: '縦置きスタンドは売れますか？', a: '2026年12月6日の確認では、ゲオの宅配買取の価格検索で「PlayStation 5 縦置きスタンド」の最高価格は300円でした。駿河屋の公式買取検索では、ソニー純正の縦置きスタンド（CFI-ZVS1P）は「メールにてお見積」で価格の掲載はありませんでした。' },
  { q: '本体を売るときはスタンドも付けたほうがよいですか？', a: '縦置きスタンドは購入ページで別売とされているため、付属品の欠品には当たらないと考えられます。ただし扱いは買取店によって異なるため、申し込み先に確認してください。付属品として必要なものは当サイトの「PS5の付属品」で一覧にしています。' },
];

export default function Ps5VerticalStandPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'PS5の縦置きのやり方｜縦置きスタンドの取り付け手順を型番別に比較', datePublished: '2026-12-06', dateModified: '2026-12-06', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'PS5の縦置き' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS5の縦置きのやり方<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>縦置きスタンドの取り付け手順を型番別に比較【{CHECKED}確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS5を縦置きにするには、別売の縦置きスタンドを本体底面のネジ穴に取り付けます。手順はCFI-2000／7000番台とCFI-1000番台で異なり、ネジ穴キャップの付け替え位置が逆になります。本ページでは公式サポートの手順を型番別に並べ、売るときに気になるスタンドの買取価格もまとめています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（手順はPlayStation公式サポート、買取価格はゲオ・駿河屋の公式検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：別売のスタンドをネジで固定します。型番で手順が違います</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>スタンドは別売：</span>現在のPS5・デジタル・エディション・PS5 Proの購入ページで「縦置きスタンドは別売」と記載されています。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>CFI-2000／7000番台：</span>外したキャップをスタンドの△〇の穴に付け、×□の穴を本体のネジ穴に合わせて固定します。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>CFI-1000番台：</span>先にアタッチメントをスタンドに差し込み、キャップは×□の穴へ、ネジは△〇の穴で固定します。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>スタンドの買取価格：</span>ゲオで300円、駿河屋は「メールにてお見積」でした。</li>
          </ul>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />型番別の取り付け手順の違い（PlayStation公式サポート）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>工程</th><th>CFI-2000／7000番台</th><th>CFI-1000番台</th></tr></thead>
              <tbody>
                {compare.map((r) => (
                  <tr key={r.item}>
                    <td className="font-bold text-sm">{r.item}</td>
                    <td className="text-sm">{r.a}</td>
                    <td className="text-sm">{r.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_STAND, 'PlayStation公式サポート「縦置きスタンドをPS5に取り付ける方法」')}（{CHECKED}確認）。公式ページは型番ごとに手順を分けて掲載しており、本表は当サイトがその2つの手順を工程ごとに並べたものです。図解は公式ページをご覧ください。
          </p>
          <h3 className="font-bold mt-8 mb-3" style={{ color: 'var(--color-deep-blue)' }}>CFI-2000／7000番台の手順</h3>
          <ol className="space-y-2 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li>平らな場所に柔らかい布を敷き、その上に本体を置きます。</li>
            <li>コントロールセンターで［電源］＞［PS5の電源を切る］を選び、電源ランプが消えるまで待ちます。</li>
            <li>本体の底面を上に向け、ネジ穴のキャップを取り外します。</li>
            <li>外したキャップを、スタンドのネジ穴（△と〇の印）に取り付けます。</li>
            <li>スタンドのネジ穴（×と□の印）と本体のネジ穴を合わせ、取り付けネジを手で回して固定します。コインで締めることもできます。</li>
          </ol>
          <h3 className="font-bold mt-8 mb-3" style={{ color: 'var(--color-deep-blue)' }}>CFI-1000番台の手順</h3>
          <ol className="space-y-2 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li>平らな場所に柔らかい布を敷き、その上に本体を置きます。</li>
            <li>コントロールセンターで［電源］＞［PS5の電源を切る］を選びます。</li>
            <li>アタッチメントを、スタンドの盛り上がった部分に差し込んで固定します。</li>
            <li>本体の底面を上に向け、ネジ穴のキャップを取り外し、スタンドのネジ穴（×と□の印）に取り付けます。</li>
            <li>スタンドのネジ穴（△と〇の印）と本体のネジ穴を合わせ、取り付けネジを手で回して固定します。</li>
          </ol>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />縦置きスタンドの買取価格（{CHECKED}確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>買取店</th><th>商品</th><th>買取価格</th><th>出典</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">ゲオ（宅配買取）</td><td className="text-sm">PlayStation 5 縦置きスタンド／30周年特別デザイン</td><td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>各300円（最高価格）</td><td className="text-sm">{ext(GEO_STAND, '価格検索')}</td></tr>
                <tr><td className="font-bold text-sm">駿河屋</td><td className="text-sm">ソニー純正 縦置きスタンド（Slimモデル用）CFI-ZVS1P</td><td className="text-sm">メールにてお見積</td><td className="text-sm">{ext(SURUGAYA_STAND, '公式買取検索')}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            ゲオは宅配買取「買取価格検索」、駿河屋は公式買取検索の表示です（いずれも{CHECKED}確認）。同日のゲオの検索結果では、PS4用（CUH-2000/7000番台用）は50円、PS3用（CECH-4000番台用）は50円でした。PS5本体の買取価格は<Link href="/hardware/ps5/" style={linkStyle}>PS5の買取</Link>をご覧ください。
          </p>
        </section>

        <section className="mb-12" id="before-sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS5を売るときの付属品の考え方</h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
            {ext(SRC_BUY, 'PlayStation公式の購入ページ')}で付属品とされているのは、DualSense ワイヤレスコントローラー・横置き用フット2個・電源コード・HDMIケーブル・USBケーブル・印刷物一式です。縦置きスタンドは別売のため、売るときに必ずそろえるべきものは横置き用フットを含むこれらの付属品です。モデル別の内容物は<Link href="/knowledge/ps5-accessories/" style={linkStyle}>PS5の付属品（内容物）一覧</Link>、PS5の基本的な使い方は{ext(SRC_BLOG, 'PlayStation公式ブログのスターターガイド')}で確認できます。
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
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5の付属品</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>モデル別の内容物と買取価格</p>
            </Link>
            <Link href="/knowledge/ps5-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5が起動しないとき</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>公式の対処法を症状別に整理</p>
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
