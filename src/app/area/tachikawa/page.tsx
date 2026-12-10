import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

// 2026-12-10 新設（競合参考ページ拡張・KW「立川 ゲーム買取」）。店舗は各社公式の店舗ページ・店舗検索で 2026-12-10 に確認したものだけ。
const PAGE_TITLE = '立川のゲーム買取店まとめ｜駅北口2店舗と駐車場ありの郊外2店舗を公式で確認【2026年12月】';
const DESC = '立川市内でゲームの買取を受け付けている4店舗（ブックオフ立川駅北口店・駿河屋 立川北口店・ハードオフ立川栄店・立川西砂店）の住所、営業時間、アクセス、駐車場を、各社公式の店舗ページで2026年12月10日に確認して掲載しています。';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: DESC,
  keywords: ['立川 ゲーム買取', '立川 ゲーム 売る', '駿河屋 立川', 'ブックオフ 立川', 'ハードオフ 立川'],
  openGraph: {
    images: ['/og.png'],
    title: PAGE_TITLE,
    description: DESC,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月10日';

type Shop = { name: string; area: string; address: string; hours: string; parking: string; game: string; access: string; url: string };

// 各社公式の店舗ページで 2026-12-10 に確認
const shops: Shop[] = [
  {
    name: 'BOOKOFF SUPER BAZAAR 立川駅北口店',
    area: '立川駅北口',
    address: '〒190-0012 東京都立川市曙町2-7-17',
    hours: '10:00～21:00（店舗ページに買取受付時間の別記載なし）',
    parking: 'なし（提携駐車場：GSパーク立川曙町・立川北第1・パークアベニュー。売ったお客様は1時間無料）',
    game: '「売りたい商品」にゲームソフト・ゲーム機本体（取扱あり）。ゲームソフトは6F',
    access: 'JR立川駅北口から国道16号「曙橋」交差点方面へ進み、下りエスカレーターを降りて直進した左手（ビックカメラ向かい）。駅から徒歩約2分',
    url: 'https://www.bookoff.co.jp/shop/shop20465.html',
  },
  {
    name: '駿河屋 立川北口店',
    area: '立川駅北口',
    address: '〒190-0012 東京都立川市曙町2丁目42-1 パークアベニュー 3F',
    hours: '10:00～21:00（定休日はパークアベニューに準じる）',
    parking: 'パークアベニュー駐車場（お買い上げまたはお買い取り成立5,000円以上で1時間無料）',
    game: '「取扱商品」にゲーム（取扱商品以外は買取対象外）',
    access: 'JR立川駅から徒歩3分、多摩モノレール立川北駅から徒歩1分',
    url: 'https://www.suruga-ya.jp/feature/tachikawa/index.html',
  },
  {
    name: 'ハードオフ 立川栄店',
    area: '栄町（バス）',
    address: '〒190-0003 東京都立川市栄町2-47-9',
    hours: '10:30～19:30（年中無休）',
    parking: '50台',
    game: '「この店舗の取扱商品」にゲーム機・ゲームソフト',
    access: '立川駅北口バスターミナル6～9番乗り場発の西武バスで6つ目「昭和第一学園前」下車',
    url: 'https://www.hardoff.co.jp/shop/detail/?p=201338',
  },
  {
    name: 'ハードオフ 立川西砂店',
    area: '西砂町（五日市街道沿い）',
    address: '〒190-0034 東京都立川市西砂町2-55-1',
    hours: '10:30～19:30（年中無休）',
    parking: '62台',
    game: '「この店舗の取扱商品」にゲーム機・ゲームソフト',
    access: '青梅線拝島駅・西武拝島線西武立川駅から徒歩15～20分（五日市街道沿い）',
    url: 'https://www.hardoff.co.jp/shop/detail/?p=201133',
  },
];

const faqs = [
  { q: '立川駅の近くでゲームを売れる店舗はどこですか？', a: '当サイトが公式で確認した店舗のうち、駅の近くにあるのはBOOKOFF SUPER BAZAAR 立川駅北口店（JR立川駅北口から徒歩約2分）と、駿河屋 立川北口店（JR立川駅から徒歩3分・多摩モノレール立川北駅から徒歩1分）です。どちらも曙町2丁目にあり、営業時間は21:00までです（各社公式、2026年12月10日確認）。' },
  { q: '車でゲーム機をまとめて持ち込みたい場合は？', a: 'ハードオフ立川栄店は駐車場50台、立川西砂店は62台と公式に記載されています。駅北口の2店舗は専用駐車場がなく、提携駐車場の無料条件が異なります。BOOKOFF SUPER BAZAAR 立川駅北口店は、売ったお客様は提携駐車場が1時間無料です。駿河屋 立川北口店はパークアベニュー駐車場で、お買い上げまたはお買い取りの成立が5,000円以上で1時間無料です（各社公式、2026年12月10日確認）。' },
  { q: '駿河屋 立川北口店では何でも買い取ってもらえますか？', a: '公式の店舗ページでは「取扱商品以外は買取対象外」と案内されています。取扱商品にはゲームのほか、フィギュア・プラモデル・トレカ（一部のタイトルのみ）などが挙げられています。成年向けの商品は取扱商品でも対象外です（2026年12月10日確認）。' },
  { q: 'ゲオの立川の店舗は載っていますか？', a: 'ゲオは当サイトの環境から公式の店舗ページを閲覧できず、内容を確認できなかったため掲載していません。ゲオの店舗は公式の店舗検索でご確認ください。' },
];

export default function TachikawaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: PAGE_TITLE, datePublished: '2026-12-10', dateModified: '2026-12-10', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較している編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'エリア別', href: '/' }, { name: '立川' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(251,191,36,0.2)', color: '#FBBF24' }}>エリア別ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">立川のゲーム買取店まとめ<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駅北口2店舗と駐車場ありの郊外2店舗を公式で確認</span></h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            立川市内でゲームの買取を受け付けていることを、公式の店舗ページで確認できた4店舗を掲載しています。駅から歩いて行ける店舗と、車で持ち込みやすい店舗に分けて比べています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終確認日：{CHECKED}（ブックオフ・駿河屋・ハードオフ公式の店舗ページ）</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="glass-card p-6" style={{ borderLeft: '4px solid var(--color-accent-orange)' }}>
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>電車なら立川駅北口の2店舗、車ならハードオフの2店舗が持ち込みやすい立地です</h2>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-light)' }}>
              BOOKOFF SUPER BAZAAR 立川駅北口店と駿河屋 立川北口店は、どちらも曙町2丁目にあり、駅から徒歩2～3分です。21:00まで営業しているため、同じ日に2店舗で査定額を比べられます。<strong>ハードオフの立川栄店・立川西砂店は駐車場が50台・62台</strong>あり、ゲーム機を複数台まとめて車で持ち込む場合に向いています。
            </p>
            <div className="overflow-x-auto">
              <table className="comparison-table">
                <thead><tr><th>場所</th><th>店舗</th><th>営業時間</th><th>駐車場</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.name}>
                      <td className="text-sm">{s.area}</td>
                      <td className="text-sm font-bold"><a href={s.url} target="_blank" rel="noopener noreferrer nofollow" style={{ color: 'var(--color-deep-blue)' }}>{s.name}</a></td>
                      <td className="text-sm">{s.hours}</td>
                      <td className="text-sm">{s.parking}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：各社公式の店舗ページ（店舗名のリンク先）、{CHECKED}確認。営業時間は年末年始などに変更される場合があります。ご来店前に公式サイトで最新情報をご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />店舗別の所在地・アクセス・ゲームの取扱い</h2>
          <div className="space-y-4">
            {shops.map((s) => (
              <div key={s.name} className="glass-card p-5">
                <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>{s.name}<span className="text-xs font-normal ml-2" style={{ color: 'var(--color-text-light)' }}>{s.area}</span></h3>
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
              当サイトでは、{CHECKED}に次の公式情報を確認しました。ブックオフ公式の店舗検索（立川市）には、ほかに立川髙島屋S.C.店と「FASHION 立川栄店」がありますが、ゲームの買取を確認した立川駅北口店だけを掲載しています。ハードオフの2店舗の公式ページには「店舗によっては、一部取り扱いしていない商品がございます」との注記があります。ゲオは当サイトの環境から公式の店舗ページを閲覧できず内容を確認できなかったため、掲載を控えています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />店舗に行けない場合の選び方</h2>
          <div className="glass-card p-6">
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--color-text-light)' }}>
              店舗まで運ぶのが難しい場合は、宅配買取か出張買取が候補になります。条件は会社ごとに異なるため、当サイトの各ページで公式の記載とあわせてご確認ください。
            </p>
            <ul className="text-sm space-y-2" style={{ color: 'var(--color-text-light)' }}>
              <li>・<Link href="/review/surugaya/" style={{ color: 'var(--color-electric-green)' }}>駿河屋の買取</Link>：店頭と同じ駿河屋の通信買取の条件</li>
              <li>・<Link href="/review/hardoff/" style={{ color: 'var(--color-electric-green)' }}>ハードオフの買取</Link>：店頭買取・出張買取の条件とジャンク品の扱い</li>
              <li>・<Link href="/compare/bookoff-vs-hardoff/" style={{ color: 'var(--color-electric-green)' }}>ブックオフとハードオフの違い</Link>：宅配買取の条件と店舗の取扱いの比較</li>
              <li>・<Link href="/compare/shop-vs-online/" style={{ color: 'var(--color-electric-green)' }}>店舗と宅配買取の比較</Link>：どちらが向いているかの判断材料</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />持ち込み前に確認しておきたいこと</h2>
          <div className="space-y-4">
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>駐車場の無料条件</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>駅北口の2店舗は提携駐車場の無料条件が異なります。BOOKOFF SUPER BAZAAR 立川駅北口店は、売ったお客様は1時間無料（GSパーク立川曙町・立川北第1・パークアベニューの各駐車場）です。駿河屋 立川北口店は、パークアベニュー駐車場の1時間無料が、お買い上げまたはお買い取りの成立が5,000円以上のときに限られます（{CHECKED}確認）。</p></div>
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>本人確認書類</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>中古品の買取では、古物営業法にもとづいて本人確認が行われます。運転免許証などの本人確認書類をお持ちください。</p></div>
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>動かないゲーム機</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>ハードオフの2店舗は、取扱商品に「ジャンク」を掲載しています。動作しない本体の扱いは<Link href="/review/hardoff/" style={{ color: 'var(--color-electric-green)' }}>ハードオフの評判ページ</Link>で紹介しています。</p></div>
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
            <Link href="/area/tokyo/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>東京のゲーム買取</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>秋葉原・新宿・池袋エリア別ガイド</p></Link>
            <Link href="/area/kichijoji/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>吉祥寺のゲーム買取</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>吉祥寺駅周辺の3店舗</p></Link>
            <Link href="/area/shibuya/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>渋谷のゲーム買取</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>渋谷区内の5店舗</p></Link>
          </div>
        </section>
        <AuthorBox />
      </div>
    </>
  );
}
