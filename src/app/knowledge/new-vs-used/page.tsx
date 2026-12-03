import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox'

const CHECKED = '2026年12月3日';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/man/hyou/kaitorihin.html';
const LAW_ACT = 'https://laws.e-gov.go.jp/law/324AC0000000108';
const LAW_RULE = 'https://laws.e-gov.go.jp/law/407M50400000010';
const DESC =
  '新品・未開封のゲームと中古ゲームの買取の違いを、古物営業法・同施行規則の条文と駿河屋の減額基準（2026年12月3日確認）で解説しています。未開封品でも本人確認が必要な理由、減額の対象、当サイトが実測した箱説なしの価格差もまとめています。';

export const metadata: Metadata = {
  title: '新品ゲームと中古ゲームの買取の違い｜未開封品は高く売れる？【2026年版】',
  description: DESC,
  keywords: ['ゲーム 新品 中古 買取 違い', '未開封 ゲーム 買取', 'ゲーム 新品 売る', '未開封品 買取価格'],
  openGraph: {
    images: ['/og.png'],
    title: '新品ゲームと中古ゲームの買取の違い｜未開封品は高く売れる？【2026年版】',
    description: DESC,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const lawPoints = [
  {
    topic: '未開封品も「古物」にあたる',
    source: '古物営業法 第2条第1項',
    url: LAW_ACT,
    text: '「古物」は「一度使用された物品」だけでなく「使用されない物品で使用のために取引されたもの」も含むと定められています。店頭で購入した未開封のゲームを売る場合も、買取店にとっては古物の買取になります。',
  },
  {
    topic: '買取店は相手方の確認が義務',
    source: '古物営業法 第15条第1項',
    url: LAW_ACT,
    text: '古物商は古物を買い受けるとき、相手方の住所・氏名・職業・年齢の確認などの措置をとらなければならないと定められています。',
  },
  {
    topic: 'ゲームソフトは1万円未満でも確認が必要',
    source: '古物営業法施行規則 第16条',
    url: LAW_RULE,
    text: '対価の総額が1万円未満の取引は確認を省略できますが、「専ら家庭用コンピュータゲームに用いられるプログラムを記録した物」は例外とされており、金額にかかわらず確認の対象です。',
  },
  {
    topic: '不正品の疑いがあれば警察へ申告',
    source: '古物営業法 第15条第3項',
    url: LAW_ACT,
    text: '古物商は、買い取ろうとする古物に不正品の疑いがあると認めるときは、直ちに警察官に申告しなければならないと定められています。',
  },
];

const surugayaRules = [
  { rule: '必須付属品の欠品', text: '箱（ケース）、説明書（解説書）または動作に必要な付属品機器が欠品となる場合は、大幅な減額対象となります。' },
  { rule: '同梱特典品', text: '同梱特典品のないものは減額対象となります。' },
  { rule: '傷み・汚れ', text: '商品本体、付属品、パッケージに傷み、汚れ、日焼け等がある場合、減額対象となり程度によっては買取不可となります。' },
  { rule: '臭い', text: 'ペット臭、タバコ臭などの臭いがついた商品は、大幅な減額対象となり程度によっては買取不可となります。' },
];

const faqs = [
  { q: '未開封の新品ゲームはどれくらい高く売れますか？', a: '当サイトでは差額を測れていません。駿河屋とブックオフ宅配買取の公式の買取価格検索は、1つの商品に1つの価格を表示しており、未開封と中古を分けた価格を掲載していないためです。未開封品をどう扱うかは業者ごとに異なるため、売る前に各社の査定条件を確認することをおすすめします。' },
  { q: '未開封品を売る時に本人確認は必要ですか？', a: '必要です。古物営業法第2条では、使用のために取引された未使用の物品も「古物」とされ、同法第15条で買取店に相手方の確認が義務付けられています。さらに古物営業法施行規則第16条により、家庭用ゲームのソフトは買取額が1万円未満でも確認の対象です（2026年12月3日に e-Gov 法令検索で確認）。' },
  { q: '未開封品を売るとき、レシートは必要ですか？', a: '法令上、レシートの提出は定められていません。法令で求められているのは相手方の住所・氏名・職業・年齢の確認などです。業者が独自にレシートを求めるかどうかは各社の案内でご確認ください。' },
  { q: '中古ゲームはどのような点で減額されますか？', a: '駿河屋の減額基準リストでは、箱・説明書・動作に必要な付属品の欠品、同梱特典品がないこと、本体・付属品・パッケージの傷みや汚れ、臭いが減額の対象として挙げられています（2026年12月3日確認）。減額の金額や割合は公式に記載がありません。' },
  { q: '箱や説明書がないと、どのくらい安くなりますか？', a: '当サイトが2026年11月27日にブックオフ宅配買取で11機種を調べたところ、「箱説なし」の参考買取価格は箱ありより4.4〜25.0%低い価格でした。詳しくは箱なし買取ガイドをご覧ください。' },
];

export default function NewVsUsedPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "新品ゲームと中古ゲームの買取の違い｜未開封品は高く売れる？【2026年版】", "datePublished": "2026-03-15", "dateModified": "2026-12-03", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: '新品と中古の買取の違い' }]} />

      {/* Hero */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>お役立ち情報</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            新品ゲームと中古ゲームの買取の違い
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            結論：未開封のゲームがどれだけ高く売れるかは、業者が公表していないため当サイトでは測れていません。一方で、未開封品も法律上は「古物」にあたり、ゲームソフトは買取額が1万円未満でも本人確認が必要なことは、法令の条文で確かめられます。このページでは、法令と駿河屋の減額基準（{CHECKED}確認）、当サイトの実測で分かっていることだけをまとめています。
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="btn-primary py-2.5 px-6">
              おすすめ買取サービスを見る
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* 価格差について */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />新品と中古の価格差について分かっていること</h2>
          <div className="glass-card p-6 text-sm leading-relaxed space-y-3">
            <p>
              駿河屋とブックオフ宅配買取の公式の買取価格検索は、1つの商品に1つの価格を表示しており、未開封と中古を分けた価格は掲載されていません（当サイトの実測時の画面による）。そのため、以前このページに載せていた「新品と中古の差額」の表は、根拠を確かめられないことから{CHECKED}に削除しました。
            </p>
            <p>
              当サイトで実測できているのは、付属品の有無による差です。2026年11月27日にブックオフ宅配買取で11機種の参考買取価格を調べたところ、「箱説なし」は箱ありより4.4〜25.0%低い価格でした（<Link href="/knowledge/boxless/" className="underline">箱なし買取ガイド</Link>）。
            </p>
          </div>
        </section>

        {/* 法令 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />未開封品を売るときに関係する法令</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>ポイント</th>
                  <th>定めている内容</th>
                  <th>根拠</th>
                </tr>
              </thead>
              <tbody>
                {lawPoints.map((row) => (
                  <tr key={row.topic}>
                    <td className="font-bold text-sm">{row.topic}</td>
                    <td className="text-sm">{row.text}</td>
                    <td className="text-xs"><a href={row.url} target="_blank" rel="noopener noreferrer" className="underline">{row.source}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-2" style={{ color: 'var(--color-text-light)' }}>※ e-Gov 法令検索で{CHECKED}に確認した条文の要旨です。</p>
        </section>

        {/* 駿河屋の減額基準 */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />中古品が減額される主な条件（駿河屋の減額基準）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>項目</th>
                  <th>公式の記載</th>
                </tr>
              </thead>
              <tbody>
                {surugayaRules.map((row) => (
                  <tr key={row.rule}>
                    <td className="font-bold">{row.rule}</td>
                    <td className="text-sm">{row.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-2" style={{ color: 'var(--color-text-light)' }}>
            出典：<a href={SURUGAYA_RULES} target="_blank" rel="noopener noreferrer" className="underline">駿河屋 減額基準リスト（減額共通注意事項）</a>（{CHECKED}確認）。減額の金額や割合は公式に記載がありません。
          </p>
        </section>

        {/* 売る前に */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に確認しておきたいこと</h2>
          <div className="glass-card p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 rounded-lg" style={{ background: 'var(--color-bg-alt)' }}>
                <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>本人確認書類を用意する</h3>
                <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
                  ゲームソフトは買取額にかかわらず本人確認の対象です（古物営業法施行規則第16条）。宅配買取でも店頭でも、各社が指定する本人確認書類を用意しておくと手続きが進めやすくなります。
                </p>
              </div>
              <div className="p-4 rounded-lg" style={{ background: 'var(--color-bg-alt)' }}>
                <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>付属品・同梱特典をそろえる</h3>
                <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
                  駿河屋の減額基準では、箱・説明書・動作に必要な付属品の欠品や、同梱特典品がないことが減額の対象です。購入時に入っていたものはまとめて保管しておくことをおすすめします。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />よくある質問</h2>
          <div>
            {faqs.map((faq, i) => (
              <details key={i} className="faq-item">
                <summary>{faq.q}</summary>
                <div className="faq-answer">{faq.a}</div>
              </details>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: faqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.q,
                  acceptedAnswer: { '@type': 'Answer', text: faq.a },
                })),
              }),
            }}
          />
        </section>

        {/* CTA */}
        <section className="glass-card-dark p-8 text-center">
          <h2 className="text-xl font-extrabold mb-3" style={{ color: '#FFFFFF' }}>
            お手持ちのゲームの<span style={{ color: 'var(--color-electric-green)' }}>査定額</span>を確認する
          </h2>
          <p className="text-sm mb-6" style={{ color: '#94A3B8' }}>
            新品・中古の扱いは業者ごとに異なります。各社の買取価格を比べてからお申し込みください。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/" className="btn-primary py-3 px-8">
              おすすめランキングを見る
            </Link>
          </div>
        </section>

        {/* Internal Links */}
        <section className="mt-12">
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>関連記事</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/knowledge/preparation/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>売る前の準備</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>初期化・データ消去の手順</p>
            </Link>
            <Link href="/knowledge/boxless/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>箱なし買取ガイド</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>箱説なしの価格差を11機種で実測</p>
            </Link>
            <Link href="/knowledge/price-guide/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>買取相場ガイド</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>ハード・ソフト別の相場一覧</p>
            </Link>
          </div>
        </section>

        <p className="text-xs mt-8 text-center" style={{ color: 'var(--color-text-light)' }}>最終更新: {CHECKED}</p>
        <AuthorBox />
      </div>
    </>
  );
}
