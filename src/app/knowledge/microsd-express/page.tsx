import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'microSD Expressカードとは｜Switch 2で使えるSDカードの条件（2TB以下・EXマーク）と保存できるデータ、カードの買取価格【駿河屋 2026年12月7日実測】';
const DESCRIPTION =
  'microSD Expressカードを、任天堂公式の記載どおりにまとめました。Switch 2で使えるのはmicroSD Expressカードだけで、容量は2TB以下、セーブデータは保存できません。初代Switchのカードとの違いと、駿河屋の公式買取検索で12月7日に確認したカードの買取価格も掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['microsd express', 'microsd express switch2', 'switch2 sdカード', 'microsd express 買取', 'microsd express 違い'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/microsd-express/' },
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
const SRC_ABOUT = 'https://www.nintendo.com/jp/games/microsd-express/index.html';
const SRC_START = 'https://support.nintendo.com/jp/switch2/mastery/sdcard/start-using/index.html';
const SURUGAYA_SEARCH = 'https://www.suruga-ya.jp/kaitori/search_buy?category=&search_word=';

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 任天堂「microSD Expressカードについて」の対応表（2026-12-07 確認）
const compat = [
  { card: 'EXマークのないmicroSDカード', s2: '使用できない（Switchの画面写真・動画の読み込みのみ可能）', s1: '使用できる' },
  { card: 'microSD Expressカード', s2: '使用できる（はじめて使うときはインターネットに接続して本体更新が必要・2TB以下）', s1: '使用できる（アクセス速度はmicroSDカードと同等）' },
];

// 駿河屋 公式買取検索「microSD Express」（2026-12-07 20時台）の掲載価格。0円（買取不可）の商品は除外
const buys = [
  { name: 'microSD Express Card 512GB for Nintendo Switch 2', price: 15000 },
  { name: 'microSD Express Card 256GB for Nintendo Switch 2', price: 4600 },
  { name: 'SanDisk microSD Expressカード 512GB［SDSQXFN-512G-JN4NP］', price: 12000 },
  { name: 'SanDisk microSD Expressカード 256GB［SDSQXFN-256G-JN4NP］', price: 3500 },
  { name: 'Verbatim microSDXC Express 1TB［EXMXCN1000GJRZV2］', price: 13000 },
  { name: 'プリンストン microSD Expressカード 1TB［PSD-EXM-1T］', price: 12000 },
  { name: 'SAMSUNG P9 EXPRESS microSD Express Card 512GB［MB-MK512T/WW］', price: 5900 },
  { name: 'Transcend microSDXC Express 512GB［TS512GUSD710S］', price: 5500 },
  { name: 'エレコム microSDXC Express対応メモリーカード 512GB［MF-MSE512GU13R］', price: 5500 },
  { name: 'プリンストン microSD Expressカード 512GB［PSD-EXM-512G］', price: 5000 },
];

const faqs = [
  { q: 'Switch 2で普通のmicroSDカードは使えますか？', a: '任天堂公式では、Switch 2で使えるSDカードはmicroSD Expressカードのみと案内しています。microSD Express規格でないカードを差しても、ダウンロードソフトの保存や読み込みはできません。初代Switchで保存した画面写真・動画を読み込むことだけはできます。' },
  { q: 'microSD Expressカードかどうかはどう見分けますか？', a: '任天堂公式では、購入の際にmicroSD Expressカードであることを示す2つのマークがあることを確認するよう案内しています。任天堂サポートでも「microSD Expressのロゴ」が入ったカードが使えると記載されています。' },
  { q: 'セーブデータはmicroSD Expressカードに保存できますか？', a: '保存できません。任天堂サポートでは、ソフトのセーブデータは本体保存メモリーに保存されると案内しています。カードに保存できるのは、ダウンロードソフト・追加コンテンツ・更新データなどセーブデータ以外のソフトのデータと、画面写真・動画です。' },
  { q: '何TBまで使えますか？', a: '対応している容量は2TB以下です。はじめて使うときは、インターネットに接続して本体更新が必要です。' },
  { q: 'microSD Expressカードは売れますか？', a: '12月7日に駿河屋の公式買取検索で確認したところ、Nintendo Switch 2 用のライセンス商品は512GBが15,000円、256GBが4,600円の掲載価格でした。同じ検索でも0円（買取不可）の商品があったため、型番で個別に確認してください。カードを売る前は、保存したデータを消去してください。' },
];

export default function MicrosdExpressPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'microSD Expressカードとは｜Switch 2で使えるSDカードの条件と買取価格', datePublished: '2026-12-07', dateModified: '2026-12-07', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'microSD Expressカード' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            microSD Expressカードとは<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>Switch 2で使えるSDカードの条件と、カードの買取価格</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            microSD Expressは、データの読み出し・書き込みの速度が向上したmicroSDカードの新しい規格です。Switch 2で使えるSDカードはmicroSD Expressカードのみで、対応容量は2TB以下です。本ページでは任天堂公式の記載と、駿河屋で確認したカードの買取価格をまとめています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>確認日：{CHECKED}（任天堂公式・駿河屋の公式買取検索）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：Switch 2にはEXマークのあるmicroSD Expressカード（2TB以下）が必要です</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>Switch 2：</span>使えるのはmicroSD Expressカードのみ。従来のmicroSDカードは、初代Switchの画面写真・動画の読み込みにだけ使えます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>初代Switch：</span>microSD Expressカードも使えます（速度はmicroSDカードと同等）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>保存できないもの：</span>セーブデータは本体保存メモリーに保存され、カードには保存できません。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>買取価格：</span>駿河屋ではSwitch 2 用ライセンス商品の512GBが15,000円、256GBが4,600円でした（12月7日）。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：任天堂{ext(SRC_ABOUT, '「microSD Expressカードについて」')}・任天堂サポート{ext(SRC_START, '「microSD Expressカードを使いはじめる」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="compat">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Switch 2と初代Switchで使えるカード</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>カード</th><th>Nintendo Switch 2</th><th>Nintendo Switch</th></tr></thead>
              <tbody>
                {compat.map((r) => (
                  <tr key={r.card}>
                    <td className="font-bold text-sm">{r.card}</td>
                    <td className="text-sm">{r.s2}</td>
                    <td className="text-sm">{r.s1}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            初代Switchで使っていたカードの画面写真・動画は、Switch 2の「設定」→「データ管理」→「画面写真と動画の管理」→「SwitchのSDカードから取り込む」で本体にコピーできます。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：任天堂{ext(SRC_ABOUT, '「microSD Expressカードについて」')}・任天堂サポート{ext(SRC_START, '「microSD Expressカードを使いはじめる」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="data">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />保存できるデータと入れ方・抜き方</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>保存できる：</span>セーブデータ以外のソフトのデータ（ダウンロードソフト・追加コンテンツ・更新データなど）、キャプチャーボタンで撮影した画面写真・動画（保存数に上限あり）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>保存できない：</span>ソフトのセーブデータ（本体保存メモリーに保存）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>入れ方：</span>本体背面下部のスタンドを開き、右下のカードスロットに水平にまっすぐ、カチッと音がするまで差し込みます。電源ONのまま差し込んだ場合は本体の再起動が必要です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>抜き方：</span>本体の電源をOFFにしてから、カードを一度奥に押し込んで抜きます。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：任天堂サポート{ext(SRC_START, '「microSD Expressカードを使いはじめる」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />microSD Expressカードの買取価格（駿河屋・{CHECKED}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品名（駿河屋の記載）</th><th>買取価格</th></tr></thead>
              <tbody>
                {buys.map((b) => (
                  <tr key={b.name}>
                    <td className="font-bold text-sm">{b.name}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(b.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>Switch 2 用のライセンス商品が高い：</span>同じ512GBでも、「for Nintendo Switch 2」の商品は15,000円で、他社の512GB（5,000〜5,900円）の約2.5〜3倍でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>0円の商品もある：</span>同じ検索結果に、買取価格0円の128GB・256GBの商品が含まれていました。型番で個別に確認してください。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索{ext(`${SURUGAYA_SEARCH}${encodeURIComponent('microSD Express')}`, '「microSD Express」')}の検索結果から、価格の付いた商品を抜粋（{CHECKED}確認）。掲載価格は状態による減額前の金額です。</p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            Switch 2の本体と一緒に売る場合は、<Link href="/hardware/switch2/" style={linkStyle}>Switch 2の買取価格</Link>と<Link href="/knowledge/switch-accessories/" style={linkStyle}>Switchの付属品（セット内容）</Link>もあわせてご確認ください。データの引き継ぎは<Link href="/knowledge/switch-data-transfer/" style={linkStyle}>Switchのデータ移行</Link>で解説しています。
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
            <Link href="/hardware/switch2/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switch 2の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体・セット別</p>
            </Link>
            <Link href="/knowledge/switch-data-transfer/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switchのデータ移行</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>引っ越しとまるごと転送</p>
            </Link>
            <Link href="/knowledge/virtual-game-card/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>バーチャルゲームカード</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体を売る前の確認</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
