import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox'

export const metadata: Metadata = {
  title: 'ゲームを高く売る10のコツ｜高価買取のテクニック【2026年】',
  description:
    'ゲームを高く売る10のコツを、当サイトが各社の公式買取ページで測った価格（箱説なしの差4.4〜25.0%・7月→10月の値動き・業者ごとの差）とキャンペーンの公式情報をもとに解説します。根拠のない「何%アップ」は載せていません。',
  keywords: ['ゲーム 高く売る方法', 'ゲーム 高価買取 コツ', 'ゲーム 買取額アップ', 'ゲーム 売り時', 'ゲーム買取 テクニック'],
  openGraph: {
    images: ['/og.png'],
    title: 'ゲームを高く売る10のコツ｜高価買取のテクニック【2026年】',
    description: 'ゲームの買取価格を上げるための10のテクニックと、避けるべきNG行為を解説します。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const tips = [
  { title: '本体・ソフトの清掃', effect: '金額の目安は測っていません', description: 'ホコリや指紋を拭き取り、コネクター部分は綿棒で、ディスク面はマイクロファイバーで清掃してください。清掃でどれだけ金額が変わるかは当サイトでは測っていないため、金額の目安は載せていません。汚れや傷の扱いは、各社の査定基準（状態ランク）で決まります。' },
  { title: '付属品をすべてそろえる', effect: '駿河屋の減額基準に記載', description: '駿河屋の減額基準リストには、付属品について「純正品以外は減額」「説明書の印刷物は欠品扱い」といった記載があります（詳しくは「箱なしでも売れる？」のページ）。ケーブル・コントローラーなど購入時の付属品は、売るときまでそろえて保管してください。' },
  { title: '箱・説明書をそろえる', effect: '実測：4.4〜25.0%の差', description: 'ブックオフ宅配買取の参考買取価格を2026年11月27日に11機種で調べたところ、「箱説なし」は箱ありより4.4〜25.0%（600〜3,500円）低い価格でした。差が大きかったのは Switch（初期型・バッテリー拡張モデル）と Switch Lite の25.0%、小さかったのは PS5 Slim 通常版の4.4%で、一律に「何%下がる」とは言えません。' },
  { title: '売るタイミングを見極める', effect: '実測：41件中25件が下落', description: '当サイトが4社の公式買取ページで測った価格では、2026年7月9日→10月15日に41件中25件が下がり、中央値は−8.6%でした。Switch 本体は駿河屋で27〜33%下がった一方、PS5 Slim は駿河屋で6〜9%上がっており、機種と業者によって動きが違います。11〜12月・1〜5月は測っていないため、季節ごとの上がり幅は載せていません。' },
  { title: '複数社で買取価格を比べる', effect: '実測：同じ機種で数千円の差', description: '同じ機種でも業者によって買取価格が違います。2026年10月15日の実測では、旧型Switch（ネオン 現行パッケージ）はゲオ 17,000円・駿河屋 12,000円でした。各社の公式買取ページは型番や商品名で検索できるため、売る前に2〜3社の価格を見比べてください（当サイトの買取価格インデックスでも実測値を公開しています）。' },
  { title: 'まとめ売りの特典を確認する', effect: '条件は各社で異なる', description: 'まとめ売りの特典は業者ごとに条件が違います。たとえばレトログは公式キャンペーンとして「初回利用かつ自分の箱で10点以上」の特典を案内しています（詳しくは各社のレビュー）。点数・対象商品・期間を公式サイトで確認してから申し込んでください。' },
  { title: '新作はクリアしたら早めに売る', effect: '下落幅は測っていません', description: '新作の発売直後からの買取価格の推移は当サイトでは測っていないため、「発売1週間で定価の何%」といった目安は載せていません。値動きは各社の公式買取ページで、売る直前に確認してください。' },
  { title: '限定版・特典は付属品ごと保管する', effect: '実測：通常版と差がある品も', description: '2026年11月25日の駿河屋の実測では、ELDEN RING のコレクターズエディションが20,000円、通常版が2,200円でした。一方、バイオハザード レクイエムとプラグマタはデラックス版と通常版が同じ価格で、限定版なら必ず高いとは限りません（詳しくは PS5ソフトのページ）。' },
  { title: '動作確認を済ませておく', effect: '減額・ジャンク扱いを避ける', description: '電源が入ること、ゲームが正常に起動すること、セーブ・ロードができることを確認してください。動作に不具合がある品は、各社でジャンク品として扱われることがあります（扱いは「壊れたゲーム機は売れる？」のページで各社の公式の記載を比べています）。不具合があれば申込時に申告してください。' },
  { title: '買取キャンペーンを確認する', effect: '公式：期間限定で実施する業者あり', description: '業者によっては期間限定の買取金額アップを行っています。たとえばカイトリワールドは、2026年12月1日〜12月31日の申込分で「ゲーム買取祭り」（ゲーム限定・買取最大20%UP）を実施していました（12月1日確認・現在は終了）。条件と期間は変わるため、申し込む前に各社の公式サイトで確認してください。' },
];

const ngActions = [
  { title: '改造・CFW導入', description: '改造品は、買取を断られたり大きく減額されたりするおそれがあります。扱いは業者ごとに違うため、各社の買取条件を確認してください。' },
  { title: 'シールやステッカーを貼る', description: '本体や箱にシールを貼ると剥がし跡が残り、状態評価が下がります。どうしても貼りたい場合は、保護ケースの上から貼ることをおすすめします。' },
  { title: '付属品を先にバラ売りする', description: 'コントローラーやケーブルだけを先に売ると、本体は付属品の欠けた状態で査定されます。駿河屋の減額基準でも付属品の欠品は減額の対象とされています。' },
  { title: '比べずに1社で即決する', description: '同じ機種でも業者によって買取価格が違います（2026年10月15日の旧型Switchはゲオ 17,000円・駿河屋 12,000円）。売る前に複数社の公式買取ページで価格を確認してください。' },
  { title: '動作不良を隠して売る', description: '査定時に動作不良が発覚すると信用を損ない、他の商品の査定にも影響します。不具合は事前に申告したほうが、結果的に有利です。' },
];

const faqs = [
  { q: 'ゲームを高く売るベストなタイミングはいつですか？', a: '当サイトの実測（2026年7月9日→10月15日・4社・41件）では25件が下がり、中央値は−8.6%でした。Switch 本体は駿河屋で27〜33%下がった一方、PS5 Slim は駿河屋で6〜9%上がっており、時期だけで一律には決まりません。11〜12月・1〜5月は測っていないため、「この月が高い」とは書いていません。' },
  { q: '箱なし・説明書なしだとどのくらい減額されますか？', a: 'ブックオフ宅配買取の参考買取価格を2026年11月27日に11機種で調べたところ、箱説なしは箱ありより4.4〜25.0%（600〜3,500円）低い価格でした。差は機種によって大きく違います。' },
  { q: '複数社で買取価格を比べるにはどうすればよいですか？', a: '駿河屋・ゲオ・ブックオフなどは公式サイトで型番や商品名から買取価格を検索できます。当サイトの買取価格インデックスでも、各社の公式買取ページで測った価格を確認日つきで公開しています。' },
  { q: 'まとめ売りは何点以上がお得ですか？', a: '点数の条件は業者ごとに違います（例：レトログは初回利用かつ自分の箱で10点以上）。申し込む前に各社の公式サイトで条件と期間を確認してください。' },
  { q: '傷や汚れがあっても売れますか？', a: '汚れは査定前に清掃してください。傷や汚れによる減額の幅は各社の査定基準で決まり、当サイトでは金額を測っていません。動作に影響する損傷はジャンク扱いになることがあります。' },
  { q: '買取キャンペーンはどこで確認できますか？', a: '各買取業者の公式サイトで告知されます。たとえばカイトリワールドは、2026年12月1日〜12月31日の申込分で「ゲーム買取祭り」（ゲーム限定・買取最大20%UP）を掲載していました（12月1日確認・現在は終了）。' },
];

export default function HighPricePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "ゲームを高く売る10のコツ｜高価買取のテクニック【2026年】", "datePublished": "2026-03-15", "dateModified": "2027-01-01", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <Breadcrumb items={[{ name: '売り方', href: '/' }, { name: '高く売るコツ' }]} />

      {/* Hero */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>売り方ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲームを高く売る10のコツ
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            少しの工夫で、買取価格は大きく変わります。清掃・付属品・タイミング・複数社の比較など、ゲームの買取金額を上げるための方法と避けるべきNG行為を、当サイトが各社の公式買取ページで測った価格をもとに解説します。根拠のない「何%アップ」は載せていません。
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="btn-primary py-2.5 px-6">
              おすすめ買取サービスを見る
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* 10 Tips */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />高く売る10のコツ</h2>
          <div className="space-y-4">
            {tips.map((tip, i) => (
              <div key={tip.title} className="glass-card p-5 flex items-start gap-4">
                <div className="text-2xl font-black shrink-0" style={{ color: 'var(--color-electric-green)', opacity: 0.3 }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>{tip.title}</h3>
                    <span className="tag-pill tag-pill-green text-xs">{tip.effect}</span>
                  </div>
                  <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>{tip.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* NG Actions */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />やってはいけないNG行為5つ</h2>
          <div className="space-y-4">
            {ngActions.map((ng, i) => (
              <div key={ng.title} className="glass-card p-5 flex items-start gap-4">
                <div className="text-2xl font-black shrink-0" style={{ color: '#F87171', opacity: 0.3 }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>{ng.title}</h3>
                  <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>{ng.description}</p>
                </div>
              </div>
            ))}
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
            コツを押さえて<span style={{ color: 'var(--color-electric-green)' }}>最高値</span>での売却を
          </h2>
          <p className="text-sm mb-6" style={{ color: '#94A3B8' }}>
            清掃して付属品をそろえたら、複数社の公式買取ページで価格を比べてください。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/" className="btn-primary py-3 px-8">
              おすすめランキングを見る
            </Link>
          </div>
        </section>

        {/* Internal Links */}
        <section className="mt-12">
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>他の売り方ガイド</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/method/online/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>宅配買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>自宅から送るだけのネット買取ガイド</p>
            </Link>
            <Link href="/method/shop/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>店舗買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>即日現金化・持ち込み買取ガイド</p>
            </Link>
            <Link href="/method/app/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>フリマアプリ vs 買取業者</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>メルカリと買取業者を比較</p>
            </Link>
          </div>
          <div className="mt-4">
            <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>ハード別買取ガイド</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link href="/hardware/switch/" className="glass-card p-4 card-hover block">
                <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Nintendo Switch</p>
                <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>Switchの買取相場・高く売るコツ</p>
              </Link>
              <Link href="/hardware/ps5/" className="glass-card p-4 card-hover block">
                <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PlayStation 5</p>
                <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>PS5の買取相場・高く売るコツ</p>
              </Link>
              <Link href="/hardware/retro/" className="glass-card p-4 card-hover block">
                <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>レトロゲーム</p>
                <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>ファミコン・スーパーファミコンの買取相場</p>
              </Link>
              <Link href="/price-index/" className="glass-card p-4 card-hover block">
                <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>買取価格インデックス</p>
                <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>実測データで最も高い売り先を確認</p>
              </Link>
              <Link href="/review/kaitori-world/" className="glass-card p-4 card-hover block">
                <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>買取ワールドの評判</p>
                <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>高価買取をうたう業者の実態</p>
              </Link>
            </div>
          </div>
        </section>
        <AuthorBox />
      </div>
    </>
  );
}
