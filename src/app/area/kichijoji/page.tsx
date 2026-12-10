import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

// 2026-12-10 新設（競合参考ページ拡張・KW「吉祥寺 ゲーム買取」）。店舗は各社公式の店舗ページ・店舗検索で 2026-12-10 に確認したものだけ。
const PAGE_TITLE = '吉祥寺のゲーム買取店まとめ｜駅北口の3店舗の買取受付時間を公式で確認【2026年12月】';
const DESC = '吉祥寺駅の北口側でゲームの買取を受け付けている3店舗（ブックオフ吉祥寺駅北口店・Rehello by BOOKOFF 吉祥寺店・ハードオフTOKYOラボ吉祥寺店）の住所、営業時間、買取受付時間を、各社公式の店舗ページで2026年12月10日に確認して掲載しています。';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: DESC,
  keywords: ['吉祥寺 ゲーム買取', '吉祥寺 ゲーム 売る', 'ブックオフ 吉祥寺', 'ハードオフ 吉祥寺 ゲーム', '武蔵野市 ゲーム買取'],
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

type Shop = { name: string; area: string; address: string; hours: string; buyUntil: string; game: string; access: string; url: string };

// 各社公式の店舗ページで 2026-12-10 に確認
const shops: Shop[] = [
  {
    name: 'BOOKOFF 吉祥寺駅北口店',
    area: '吉祥寺本町（サンロード）',
    address: '〒180-0004 東京都武蔵野市吉祥寺本町1-13-2 白樺ビル1階-4階',
    hours: '10:00～22:00（本・ソフト・ゲーム機・ホビー・パソコン売場）／10:00～19:00（洋服・ブランド品・携帯・家電買取専用窓口）',
    buyUntil: '10:00～22:00（本・ソフト・ゲーム機・フィギュア・プラモデル・アニメグッズ）／10:00～19:00（洋服・ブランド品・携帯・家電）',
    game: '「売りたい商品」にゲームソフト・ゲーム機本体（取扱あり）',
    access: '吉祥寺駅北口（中央口）を出て直進し、サンロードに入って一つ目の信号を右（ABCマート前）',
    url: 'https://www.bookoff.co.jp/shop/shop20454.html',
  },
  {
    name: 'Rehello by BOOKOFF 吉祥寺店',
    area: '吉祥寺本町',
    address: '〒180-0004 東京都武蔵野市吉祥寺本町2-4-3',
    hours: '11:00～19:30',
    buyUntil: '11:00～19:30（本・ソフト・スマホ・家電・ホビー・お洋服・ブランド品・貴金属）',
    game: '「売りたい商品」にゲームソフト・ゲーム機本体（取扱あり）',
    access: 'JR・井の頭線吉祥寺駅から徒歩3分',
    url: 'https://www.bookoff.co.jp/shop/shop80127.html',
  },
  {
    name: 'ハードオフ TOKYOラボ吉祥寺店',
    area: '吉祥寺東町（五日市街道沿い）',
    address: '〒180-0002 東京都武蔵野市吉祥寺東町1-4-27 アソルティ吉祥寺エスト1F',
    hours: '11:00～20:00（年中無休）',
    buyUntil: '店舗ページに買取受付時間の記載なし（営業時間は11:00～20:00）',
    game: '「この店舗の取扱商品」にゲーム機・ゲームソフト',
    access: 'JR吉祥寺駅北口から徒歩約7分（サンロード商店街の突き当たりを左、道路を渡った向かい側）',
    url: 'https://www.hardoff.co.jp/shop/detail/?p=101082',
  },
];

const faqs = [
  { q: '吉祥寺で夜遅くにゲームを売れる店舗はありますか？', a: 'BOOKOFF 吉祥寺駅北口店は、ゲーム機を含む「本・ソフト・ゲーム機・フィギュア・プラモデル・アニメグッズ」の買取受付が22:00までです。洋服・ブランド品・携帯・家電は19:00までと分かれています（ブックオフ公式、2026年12月10日確認）。' },
  { q: 'ハードオフの吉祥寺の店舗なら、どこでもゲームを売れますか？', a: 'ハードオフ公式の店舗ページでは、吉祥寺東町の店舗ごとに取扱商品が異なります。TOKYOラボ吉祥寺店は「ゲーム機・ゲームソフト」を掲載していますが、ハードオフPC館吉祥寺店の取扱商品はパソコンとスマホ・タブレットです（2026年12月10日確認）。ゲームはTOKYOラボ吉祥寺店にお持ち込みください。' },
  { q: 'ハードオフ TOKYOラボ吉祥寺店は出張買取に対応していますか？', a: '公式の店舗ページでは、出張買取は「実施なし」、駐車場は「なし」と記載されています（2026年12月10日確認）。大型の機器や点数が多い場合は、宅配買取や出張買取に対応したサービスをご検討ください。' },
  { q: 'ゲオや駿河屋の吉祥寺の店舗は載っていますか？', a: '駿河屋の公式店舗一覧（東京都）には、2026年12月10日時点で吉祥寺の店舗は掲載されていませんでした。ゲオは当サイトの環境から公式の店舗ページを閲覧できず、内容を確認できなかったため掲載していません。' },
];

export default function KichijojiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: PAGE_TITLE, datePublished: '2026-12-10', dateModified: '2026-12-10', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較している編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'エリア別', href: '/' }, { name: '吉祥寺' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(251,191,36,0.2)', color: '#FBBF24' }}>エリア別ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">吉祥寺のゲーム買取店まとめ<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駅北口の3店舗の買取受付時間を公式で確認</span></h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            吉祥寺駅の周辺（武蔵野市吉祥寺本町・吉祥寺東町）で、ゲームの買取を受け付けていることを公式の店舗ページで確認できた3店舗を掲載しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終確認日：{CHECKED}（ブックオフ・ハードオフ公式の店舗ページと店舗検索、駿河屋公式の店舗一覧）</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="glass-card p-6" style={{ borderLeft: '4px solid var(--color-accent-orange)' }}>
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>吉祥寺では、駅北口から徒歩10分以内に3店舗があり、ゲーム機の買取受付が最も遅いのはブックオフ吉祥寺駅北口店（22:00まで）です</h2>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-light)' }}>
              3店舗とも吉祥寺駅の北口側にあり、サンロード周辺の徒歩圏で査定額を比べられます。<strong>BOOKOFF 吉祥寺駅北口店は、ゲーム機・ソフトの買取受付が22:00まで</strong>で、19:30に閉まるRehello by BOOKOFF 吉祥寺店や、20:00に閉店するハードオフ TOKYOラボ吉祥寺店より遅くまで持ち込めます。ハードオフは吉祥寺東町に専門店が並んでいますが、ゲームを扱っているのはTOKYOラボ吉祥寺店です。
            </p>
            <div className="overflow-x-auto">
              <table className="comparison-table">
                <thead><tr><th>場所</th><th>店舗</th><th>営業時間</th><th>買取受付時間</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.name}>
                      <td className="text-sm">{s.area}</td>
                      <td className="text-sm font-bold"><a href={s.url} target="_blank" rel="noopener noreferrer nofollow" style={{ color: 'var(--color-deep-blue)' }}>{s.name}</a></td>
                      <td className="text-sm">{s.hours}</td>
                      <td className="text-sm">{s.buyUntil}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：各社公式の店舗ページ（店舗名のリンク先）、{CHECKED}確認。営業時間は変更される場合があります。ご来店前に公式サイトで最新情報をご確認ください。</p>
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
                  <dt className="font-bold">買取受付</dt><dd>{s.buyUntil}</dd>
                  <dt className="font-bold">ゲーム</dt><dd>{s.game}</dd>
                </dl>
                <p className="text-xs mt-2"><a href={s.url} target="_blank" rel="noopener noreferrer nofollow" style={{ color: 'var(--color-electric-green)' }}>公式店舗ページ</a>（{CHECKED}確認）</p>
              </div>
            ))}
          </div>
          <div className="glass-card p-5 mt-4">
            <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>掲載範囲について</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              当サイトでは、{CHECKED}に次の公式情報を確認しました。ハードオフ公式の店舗検索で「吉祥寺」を検索すると、オーディオサロン・TOKYOラボ・楽器スタジオ・PC館・カメラの5店舗が表示されます。このうちPC館吉祥寺店の取扱商品はパソコンとスマホ・タブレットで、ゲームの記載はありませんでした。ブックオフ公式の店舗検索（武蔵野市）では、ほかに吉祥寺駅北口店と同じビルの地下1階にトレカ専門店があり、武蔵境にも店舗があります（吉祥寺駅の周辺ではないため一覧から除いています）。駿河屋公式の店舗一覧（東京都）に吉祥寺の店舗はありませんでした。ゲオは当サイトの環境から公式の店舗ページを閲覧できず内容を確認できなかったため、掲載を控えています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />店舗に行けない場合の選び方</h2>
          <div className="glass-card p-6">
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--color-text-light)' }}>
              点数が多い場合や、本体を運ぶのが難しい場合は、宅配買取か出張買取が候補になります。条件は会社ごとに異なるため、当サイトの各ページで公式の記載とあわせてご確認ください。
            </p>
            <ul className="text-sm space-y-2" style={{ color: 'var(--color-text-light)' }}>
              <li>・<Link href="/review/hardoff/" style={{ color: 'var(--color-electric-green)' }}>ハードオフの買取</Link>：店頭買取・出張買取の条件とジャンク品の扱い</li>
              <li>・<Link href="/review/bookoff/" style={{ color: 'var(--color-electric-green)' }}>ブックオフの宅配買取・店頭買取</Link>：ブックオフの宅配買取の条件</li>
              <li>・<Link href="/compare/bookoff-vs-hardoff/" style={{ color: 'var(--color-electric-green)' }}>ブックオフとハードオフの違い</Link>：宅配買取の条件と店舗の取扱いの比較</li>
              <li>・<Link href="/compare/shop-vs-online/" style={{ color: 'var(--color-electric-green)' }}>店舗と宅配買取の比較</Link>：どちらが向いているかの判断材料</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />持ち込み前に確認しておきたいこと</h2>
          <div className="space-y-4">
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>品目によって受付時間が違います</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>BOOKOFF 吉祥寺駅北口店は、ゲーム機・ソフトは22:00まで受け付けていますが、携帯・家電の買取専用窓口は19:00までです。ゲーム機と一緒にスマホなどを売る場合は、19:00までにご来店ください（{CHECKED}確認）。</p></div>
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>本人確認書類</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>中古品の買取では、古物営業法にもとづいて本人確認が行われます。運転免許証などの本人確認書類をお持ちください。</p></div>
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>レトロゲームの持ち込み先</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>ハードオフ TOKYOラボ吉祥寺店の公式ページでは、NEOGEOやゲーム＆ウオッチなどのレトロゲームの在庫が紹介されています（在庫の紹介であり、買取価格の案内ではありません）。古いゲーム機の売り方は<Link href="/hardware/retro/" style={{ color: 'var(--color-electric-green)' }}>レトロゲーム機の買取ページ</Link>でも解説しています。</p></div>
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
            <Link href="/area/shibuya/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>渋谷のゲーム買取</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>渋谷区内の5店舗</p></Link>
            <Link href="/area/tachikawa/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>立川のゲーム買取</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>立川駅北口と郊外の4店舗</p></Link>
          </div>
        </section>
        <AuthorBox />
      </div>
    </>
  );
}
