import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

// 2026-12-11 新設（競合参考ページ拡張・KW「長崎 ゲーム買取」）。店舗は各社公式の店舗ページ・店舗検索で 2026-12-11 に確認したものだけ。
const PAGE_TITLE = '長崎のゲーム買取店まとめ｜長崎市・佐世保市・諫早市のブックオフ4店舗を公式で確認【2026年12月】';
const DESC = '長崎県内でゲームの買取を受け付けている店舗として、長崎市・佐世保市・諫早市のブックオフ4店舗の住所、営業時間、駐車場、ゲームソフト・ゲーム機本体の取扱いを、ブックオフ公式の店舗ページで2026年12月11日に確認して掲載しています。';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: DESC,
  keywords: ['長崎 ゲーム買取', '長崎 ゲーム 売る', '佐世保 ゲーム買取', '諫早 ゲーム買取', 'ブックオフ 長崎'],
  openGraph: {
    images: ['/og.png'],
    title: PAGE_TITLE,
    description: DESC,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月11日';

type Shop = { name: string; city: string; address: string; hours: string; parking: string; game: string; access: string; url: string };

// ブックオフ公式の店舗ページで 2026-12-11 に確認（「売りたい商品」の音楽・映像・ゲーム欄）
const shops: Shop[] = [
  {
    name: 'BOOKOFF 長崎葉山店',
    city: '長崎市',
    address: '〒852-8053 長崎県長崎市葉山1-6-2',
    hours: '10:00～20:00',
    parking: 'あり（7台）',
    game: 'ゲームソフト・ゲーム機本体（取扱あり）',
    access: '国道206号線 道ノ尾交差点から時津方面へ約1分、西友道の尾店とトイザラスの間',
    url: 'https://www.bookoff.co.jp/shop/shop10538.html',
  },
  {
    name: 'BOOKOFF 東長崎店',
    city: '長崎市',
    address: '〒851-0134 長崎県長崎市田中町201-12',
    hours: '10:00～20:00',
    parking: 'あり（23台）',
    game: 'ゲームソフト・ゲーム機本体（取扱あり）',
    access: '日見トンネルを過ぎ、切通交差点を右方向に約300m（青果市場前バス停横）',
    url: 'https://www.bookoff.co.jp/shop/shop10539.html',
  },
  {
    name: 'BOOKOFF SUPER BAZAAR アクロスプラザ佐世保店',
    city: '佐世保市',
    address: '〒857-0832 長崎県佐世保市藤原町20-7 アクロスプラザ佐世保2階',
    hours: '10:00～21:00（ゲーム等の売場。買取受付時間も10:00～21:00。ブランド品・貴金属・腕時計の買取は17:00まで）',
    parking: 'あり（274台）',
    game: 'ゲームソフト・ゲーム機本体（取扱あり）',
    access: '佐世保駅前から早岐方面行きバスで、市営バス「牛買稲荷入口」・西肥バス「牛買稲荷口」から徒歩約1分',
    url: 'https://www.bookoff.co.jp/shop/shop20506.html',
  },
  {
    name: 'BOOKOFF 諫早店',
    city: '諫早市',
    address: '〒854-0036 長崎県諫早市長野町1639-1',
    hours: '10:00～20:00',
    parking: 'あり（164台）',
    game: 'ゲームソフト・ゲーム機本体（取扱あり）',
    access: '長野町交差点（三叉路）の角、ニトリの隣',
    url: 'https://www.bookoff.co.jp/shop/shop10787.html',
  },
];

const faqs = [
  { q: '長崎でゲームを売れる店舗はどこにありますか？', a: '当サイトがブックオフ公式の店舗検索で長崎県を指定したところ、長崎市2店舗（長崎葉山店・東長崎店）、佐世保市1店舗（アクロスプラザ佐世保店）、諫早市1店舗（諫早店）の計4店舗が表示され、各店舗ページでゲームソフト・ゲーム機本体の買取の取扱いを確認しました（2026年12月11日確認）。' },
  { q: '長崎市内で駐車場が広いのはどちらの店舗ですか？', a: '公式の店舗ページの記載では、東長崎店が23台、長崎葉山店が7台です。県内ではアクロスプラザ佐世保店（274台）と諫早店（164台）の駐車台数が多くなっています（2026年12月11日確認）。' },
  { q: '自宅まで買い取りに来てもらえますか？', a: 'アクロスプラザ佐世保店の公式ページには出張買取の案内がありますが、「新型コロナウィルス感染防止の観点から現在出張買取は停止しております」と記載されています（2026年12月11日確認）。店舗に行けない場合は宅配買取が候補になります。' },
  { q: '駿河屋・ハードオフ・ゲオの長崎の店舗は載っていますか？', a: '駿河屋公式の全国店舗一覧（2026年11月19日時点と記載）には、2026年12月11日時点で長崎県の店舗は掲載されていませんでした。ハードオフは公式の店舗検索で当サイトの環境では検索結果が表示されず、ゲオは公式の店舗ページを閲覧できなかったため、いずれも内容を確認できず掲載していません。' },
];

export default function NagasakiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: PAGE_TITLE, datePublished: '2026-12-11', dateModified: '2026-12-11', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較している編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'エリア別', href: '/' }, { name: '長崎' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(251,191,36,0.2)', color: '#FBBF24' }}>エリア別ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">長崎のゲーム買取店まとめ<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>長崎市・佐世保市・諫早市のブックオフ4店舗を公式で確認</span></h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            長崎県内でゲームの買取を受け付けていることを、公式の店舗ページで確認できた4店舗を、市ごとに掲載しています。4店舗とも駐車場があります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終確認日：{CHECKED}（ブックオフ公式の店舗検索と各店舗ページ、駿河屋公式の全国店舗一覧）</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="glass-card p-6" style={{ borderLeft: '4px solid var(--color-accent-orange)' }}>
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>長崎県で確認できたのはブックオフ4店舗で、21時まで買い取るのは佐世保の1店舗です</h2>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-light)' }}>
              ブックオフ公式の店舗検索（長崎県）には4店舗が表示され、<strong>4店舗ともゲームソフト・ゲーム機本体の買取の取扱いあり</strong>でした。長崎市内は長崎葉山店（道ノ尾）と東長崎店（田中町）の2店舗で、どちらも20:00までです。アクロスプラザ佐世保店は大型店舗で、ゲームの買取受付は21:00までです。駿河屋公式の全国店舗一覧には長崎県の店舗はありませんでした。
            </p>
            <div className="overflow-x-auto">
              <table className="comparison-table">
                <thead><tr><th>市</th><th>店舗</th><th>営業時間</th><th>駐車場</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.name}>
                      <td className="text-sm">{s.city}</td>
                      <td className="text-sm font-bold"><a href={s.url} target="_blank" rel="noopener noreferrer nofollow" style={{ color: 'var(--color-deep-blue)' }}>{s.name}</a></td>
                      <td className="text-sm">{s.hours}</td>
                      <td className="text-sm">{s.parking}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ブックオフ公式の店舗ページ（店舗名のリンク先）、{CHECKED}確認。営業時間は年末年始などに変更される場合があります。ご来店前に公式サイトで最新情報をご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />店舗別の所在地・アクセス・ゲームの取扱い</h2>
          <div className="space-y-4">
            {shops.map((s) => (
              <div key={s.name} className="glass-card p-5">
                <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>{s.name}<span className="text-xs font-normal ml-2" style={{ color: 'var(--color-text-light)' }}>{s.city}</span></h3>
                <dl className="text-sm grid grid-cols-[6.5rem_1fr] gap-y-1" style={{ color: 'var(--color-text-light)' }}>
                  <dt className="font-bold">所在地</dt><dd>{s.address}</dd>
                  <dt className="font-bold">アクセス</dt><dd>{s.access}</dd>
                  <dt className="font-bold">営業時間</dt><dd>{s.hours}</dd>
                  <dt className="font-bold">駐車場</dt><dd>{s.parking}</dd>
                  <dt className="font-bold">ゲーム</dt><dd>{s.game}</dd>
                </dl>
                <p className="text-xs mt-2"><a href={s.url} target="_blank" rel="noopener noreferrer nofollow" style={{ color: 'var(--color-electric-green)' }}>公式店舗ページ</a>（{CHECKED}確認）</p>
              </div>
            ))}
          </div>
          <div className="glass-card p-5 mt-4">
            <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>掲載範囲について</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              当サイトでは、{CHECKED}に次の公式情報を確認しました。ブックオフ公式の店舗検索（長崎県）では4店舗が表示され、各店舗ページの「売りたい商品」でゲームの取扱いを確認しています。駿河屋公式の全国店舗一覧の九州・沖縄には長崎県がありません。ハードオフは公式の店舗検索で当サイトの環境では検索結果が表示されず、ゲオは当サイトの環境から公式の店舗ページを閲覧できなかったため、いずれも掲載を控えています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />店舗に行けない場合の選び方</h2>
          <div className="glass-card p-6">
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--color-text-light)' }}>
              確認できた店舗は長崎市・佐世保市・諫早市の3市にあり、離島や島原半島には含まれていません。近くに店舗が無い場合は、宅配買取が候補になります。条件は会社ごとに異なるため、当サイトの各ページで公式の記載とあわせてご確認ください。
            </p>
            <ul className="text-sm space-y-2" style={{ color: 'var(--color-text-light)' }}>
              <li>・<Link href="/review/bookoff/" style={{ color: 'var(--color-electric-green)' }}>ブックオフの宅配買取・店頭買取</Link>：ブックオフの宅配買取の条件</li>
              <li>・<Link href="/review/surugaya/" style={{ color: 'var(--color-electric-green)' }}>駿河屋の買取</Link>：通信買取（宅配）の条件</li>
              <li>・<Link href="/compare/bookoff-vs-netoff/" style={{ color: 'var(--color-electric-green)' }}>ブックオフとネットオフの違い</Link>：宅配買取の条件の比較</li>
              <li>・<Link href="/compare/shop-vs-online/" style={{ color: 'var(--color-electric-green)' }}>店舗と宅配買取の比較</Link>：どちらが向いているかの判断材料</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />持ち込み前に確認しておきたいこと</h2>
          <div className="space-y-4">
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>バスで行く場合</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>公式ページにバス停からの案内があるのは、アクロスプラザ佐世保店（牛買稲荷入口・牛買稲荷口バス停から徒歩約1分）と東長崎店（青果市場前バス停横）です（{CHECKED}確認）。</p></div>
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>本人確認書類</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>中古品の買取では、古物営業法にもとづいて本人確認が行われます。運転免許証などの本人確認書類をお持ちください。</p></div>
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>本体のデータ消去</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>ゲーム機本体を売る前の初期化の手順は<Link href="/knowledge/data-delete/" style={{ color: 'var(--color-electric-green)' }}>ゲーム機のデータ消去の手順</Link>で機種別に紹介しています。</p></div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />よくある質問</h2>
          <div>
            {faqs.map((faq, i) => (<details key={i} className="faq-item"><summary>{faq.q}</summary><div className="faq-answer">{faq.a}</div></details>))}
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })) }) }} />
        </section>

        <section className="mt-12">
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>他のエリアガイド</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/area/fukuoka/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>福岡のゲーム買取</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>九州のエリア別ガイド</p></Link>
            <Link href="/area/yamanashi/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>山梨のゲーム買取</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>ブックオフ6店・駿河屋 甲府店</p></Link>
            <Link href="/compare/shop-vs-online/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>店舗 vs 宅配買取</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>どちらが向いているかを比較</p></Link>
          </div>
        </section>
        <AuthorBox />
      </div>
    </>
  );
}
