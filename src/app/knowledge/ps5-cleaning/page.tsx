import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'PS5の掃除のやり方｜通風孔のほこりの取り方とカバーの外し方（CFI-1000・CFI-2000／7000の型番別）、売る前の確認【PlayStation公式で2026年12月7日確認】';
const DESCRIPTION =
  'PS5本体の掃除を、PlayStation公式サポートの記載どおりにまとめました。電源コードを抜いて冷ましてから、低電力の掃除機で通風孔のほこりを吸い取る手順と、型番別のカバーの外し方、設置のときに空ける間隔（10cm以上）、売る前に確認したい減額条件を掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ps5 掃除', 'ps5 ほこり', 'ps5 掃除 やり方', 'ps5 通風孔 掃除', 'ps5 カバー 外し方'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps5-cleaning/' },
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
const SRC_REPAIR = 'https://www.playstation.com/ja-jp/support/hardware/repairs/';
const SRC_NOISE = 'https://www.playstation.com/ja-jp/support/hardware/ps5-console-noise/';
const SRC_COVER = 'https://www.playstation.com/ja-jp/support/hardware/replace-ps5-console-cover/';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/man/hyou/kaitorihin.html';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 公式サポート「PS5のカバーを取り外す方法と取り付ける方法」（2026-12-07 確認）の型番別の手順を当サイトで1表にしたもの
const coverRows = [
  { item: '最初にすること', a: 'コントロールセンター［電源］＞［PS5の電源を切る］→ 電源コードとケーブルを外し、熱が冷めるまで待つ', b: '同じ' },
  { item: '外すもの', a: 'ベース', b: '横置きフット（本体を逆さにし、底面を上・前面を手前に置く）' },
  { item: 'カバーの外し方', a: 'PlayStation Family Markのある上カバーを、左下をつかんで少し引き上げながら右へスライド', b: 'カバーを少し持ち上げて本体から浮かせ、クリップを外す' },
  { item: '付け方', a: '右から左へスライドし、カチッと音がするまで', b: 'クリップを本体の穴に合わせ、カチッと音がするまで押し込む' },
];

const faqs = [
  { q: 'PS5の掃除には何を使えばよいですか？', a: 'PlayStation公式サポートでは、通風孔やその周囲にたまったほこりを取り除くには低電力の掃除機を使うよう案内しています。安全のため、掃除の前には必ず電源コードを本体の背面から外してください。' },
  { q: 'カバーを外さずに掃除できますか？', a: '公式サポートでは、側面と背面の通風孔がふさがっていないか確認し、ほこりがたまらないようにするよう案内しています。本体内のほこりを取る手順としては、上カバーを外し、カバーを外した所にある2か所の通風孔から掃除機で吸い取る方法が示されています。' },
  { q: '掃除で電源が落ちる症状は直りますか？', a: '公式の修理受付ページでは、「電源が入らない／勝手に切れる」の症状に対して、本体内のほこりを除去することで改善する場合があると案内しています。通気性の悪い場所では本体に熱がこもり、冷却が追いつかないと電源が切れる構造です。改善しない場合は修理の受付に進みます。' },
  { q: '他社製のほこりフィルターは付けたほうがよいですか？', a: '公式の修理受付ページでは、電源が勝手に落ちる場合の確認として、他社製のほこりフィルターを使っている場合は外して問題が解決するか試すよう案内しています。' },
  { q: '売る前に掃除したほうがよいですか？', a: '駿河屋の減額基準リストでは、本体・付属品・パッケージの汚れは減額対象で、程度によっては買取不可とされています。外装のほこりや汚れを落としてから送ると、減額の理由を一つ減らせます。' },
];

export default function Ps5CleaningPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'PS5の掃除のやり方｜通風孔のほこりの取り方とカバーの外し方', datePublished: '2026-12-07', dateModified: '2026-12-07', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'PS5の掃除' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS5の掃除のやり方<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>通風孔のほこりの取り方と型番別のカバーの外し方</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS5の掃除は、電源を切って電源コードを抜き、本体が冷めてから低電力の掃除機で通風孔のほこりを吸い取ります。本体内のほこりは上カバーを外して取ります。本ページではPlayStation公式サポートの記載を、型番別の手順と売る前の確認に分けて整理しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>確認日：{CHECKED}（PlayStation公式サポート・駿河屋の公式ページ）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：電源コードを抜いて冷ましてから、低電力の掃除機で通風孔を吸います</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>準備：</span>PS5の電源を切り、電源コードとケーブルを外して、本体の熱が冷めるまで待ちます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>外側：</span>側面と背面の通風孔のほこりを、低電力の掃除機で取り除きます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>内側：</span>上カバーを外し、カバーを外した所にある2か所の通風孔を、掃除機の吸い込み口で覆って吸い取ります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>設置：</span>本体の周囲に少なくとも10cmの空間を空け、カーペットや毛足の長い敷物の上には置きません。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：PlayStation公式サポート{ext(SRC_NOISE, '「PS5から音がする」')}・{ext(SRC_REPAIR, '「オンライン修理受付サービス」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />通風孔のほこりを取る手順（公式サポートの記載）</h2>
          <ol className="space-y-3 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li>コントロールセンターで［電源］＞［PS5の電源を切る］を選びます。電源ランプが白く点滅し、電源が切れます。</li>
            <li>電源コードとケーブルを外し、本体の熱が冷めるまで待ちます。使用直後はメインユニットが高温になっている場合があり、すぐに扱うとやけどのおそれがあります。</li>
            <li>型番に合った手順で上カバーを外します（下の表）。</li>
            <li>通風孔から掃除機でほこりを吸い取ります。通風孔は、上カバーを外した所に2か所あります。通風孔全体を掃除機の吸い込み口で覆ってから吸い込むと効果的です。</li>
            <li>同じ手順で上カバーを取り付けます。カバーが正しく付いていない状態で電源を入れると、火災・感電・けが・故障・内部の温度上昇の原因になります。</li>
          </ol>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：PlayStation公式サポート{ext(SRC_REPAIR, '「オンライン修理受付サービス」')}（症状「電源が入らない／勝手に切れる」「異音がする」）・{ext(SRC_COVER, '「PS5のカバーを取り外す方法と取り付ける方法」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="cover">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />型番別のカバーの外し方</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>
            公式サポートでは、まず型番を確認し、モデルごとの手順に従うよう案内しています。作業は平らな場所に柔らかい布を敷いて行います。下の表は、公式サポートの2つの手順を当サイトで横に並べたものです。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>CFI-1000 model group</th><th>CFI-2000／7000 model group</th></tr></thead>
              <tbody>
                {coverRows.map((r) => (
                  <tr key={r.item}>
                    <td className="font-bold text-sm">{r.item}</td>
                    <td className="text-sm">{r.a}</td>
                    <td className="text-sm">{r.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：PlayStation公式サポート{ext(SRC_COVER, '「PS5のカバーを取り外す方法と取り付ける方法」')}（{CHECKED}確認）。部品のすき間に指を挟まないこと、本体内部にネジなどの小さな部品を落とさないことも注意として書かれています。</p>
        </section>

        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に確認したいこと</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・駿河屋の減額基準リストでは、本体・付属品・パッケージの傷み・汚れ・日焼けは減額対象で、程度によっては買取不可とされています。</li>
            <li>・箱・説明書・動作に必要な付属品機器の欠品は、大幅な減額対象です。</li>
            <li>・動作不良品や、動作必需品（コントローラー・ケーブル類等）が欠品しているゲーム機は、一部商品のみ買取可能です。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            同梱品の一覧は<Link href="/knowledge/ps5-accessories/" style={linkStyle}>PS5の付属品</Link>、電源が入らないときの対処は<Link href="/knowledge/ps5-wont-start/" style={linkStyle}>PS5が起動しないとき</Link>、買取価格は<Link href="/hardware/ps5/" style={linkStyle}>PS5本体の買取価格</Link>で解説しています。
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
            <Link href="/knowledge/ps5-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5が起動しないとき</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>データが消える対処・消えない対処</p>
            </Link>
            <Link href="/knowledge/ps5-vertical-stand/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5の縦置き</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>型番別のスタンドの付け方</p>
            </Link>
            <Link href="/hardware/ps5/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>型番別の本体価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
