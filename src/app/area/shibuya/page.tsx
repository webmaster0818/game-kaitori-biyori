import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

// 2026-12-10 新設（競合参考ページ拡張・KW「渋谷 ゲーム買取」）。店舗は各社公式の店舗ページ・店舗検索で 2026-12-10 に確認したものだけ。
const PAGE_TITLE = '渋谷のゲーム買取店まとめ｜渋谷区内5店舗の住所・買取受付時間を公式で確認【2026年12月】';
const DESC = '渋谷区内でゲームソフト・ゲーム機本体の買取を受け付けているブックオフ系5店舗（幡ヶ谷・渋谷神山町・恵比寿南・代々木上原・広尾）の住所、営業時間、買取受付時間を、ブックオフ公式の店舗ページで2026年12月10日に確認して掲載しています。';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: DESC,
  keywords: ['渋谷 ゲーム買取', '渋谷 ゲーム 売る', '恵比寿 ゲーム買取', '代々木上原 ゲーム買取', '幡ヶ谷 ゲーム買取'],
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

// すべてブックオフ公式の店舗ページで 2026-12-10 に確認（「売りたい商品」のゲームソフト・ゲーム機本体が取扱あり）
const shops: Shop[] = [
  {
    name: 'Rehello by BOOKOFF 渋谷神山町店',
    area: '渋谷駅（ハチ公口）・代々木公園',
    address: '〒150-0047 東京都渋谷区神山町17-2 佐保田ビル1F',
    hours: '11:00～19:30',
    buyUntil: '11:00～19:30（本・ソフト・スマホ・家電・ホビー・お洋服・ブランド品・貴金属）',
    game: '「売りたい商品」にゲームソフト・ゲーム機本体（取扱あり）',
    access: '渋谷駅ハチ公口から文化村通り・オーチャードロード経由で徒歩10分。代々木公園駅・代々木八幡駅からも案内あり',
    url: 'https://www.bookoff.co.jp/shop/shop80118.html',
  },
  {
    name: 'Rehello by BOOKOFF 恵比寿南店',
    area: '恵比寿',
    address: '〒150-0022 東京都渋谷区恵比寿南3-2-2 アサンブレ恵比寿1F',
    hours: '11:00～19:30',
    buyUntil: '11:00～19:30（本・ソフト・スマホ・家電・ホビー・お洋服・ブランド品・貴金属）',
    game: '「売りたい商品」にゲームソフト・ゲーム機本体（取扱あり）',
    access: 'JR恵比寿駅西口から駒沢通りを代官山方面へ徒歩約5分',
    url: 'https://www.bookoff.co.jp/shop/shop80105.html',
  },
  {
    name: 'Rehello by BOOKOFF 広尾店',
    area: '広尾',
    address: '〒150-0012 東京都渋谷区広尾5-16-3 小安ビル1F',
    hours: '11:00～19:30',
    buyUntil: '11:00～19:30（本・ソフト・スマホ・家電・ホビー・お洋服・ブランド品・貴金属）',
    game: '「売りたい商品」にゲームソフト・ゲーム機本体（取扱あり）',
    access: '東京メトロ日比谷線広尾駅から徒歩2分（広尾散歩通り商店街内）',
    url: 'https://www.bookoff.co.jp/shop/shop80114.html',
  },
  {
    name: 'Rehello by BOOKOFF 代々木上原駅前店',
    area: '代々木上原',
    address: '〒151-0066 東京都渋谷区西原3-3-3 西原ビル1F',
    hours: '10:30～19:00',
    buyUntil: '10:30～19:00（本・ソフト・スマホ・家電・ホビー・お洋服・ブランド品・貴金属）',
    game: '「売りたい商品」にゲームソフト・ゲーム機本体（取扱あり）',
    access: '小田急線代々木上原駅北口2から徒歩約1分',
    url: 'https://www.bookoff.co.jp/shop/shop80104.html',
  },
  {
    name: 'BOOKOFF 幡ヶ谷6号通店',
    area: '幡ヶ谷',
    address: '〒151-0072 東京都渋谷区幡ケ谷2-9-19',
    hours: '10:00～20:00',
    buyUntil: '店舗ページに買取受付時間の記載なし（営業時間は10:00～20:00）',
    game: '「売りたい商品」にゲームソフト・ゲーム機本体（取扱あり）',
    access: '京王新線幡ヶ谷駅の甲州街道北口から幡ヶ谷商店街に入り、徒歩約2分',
    url: 'https://www.bookoff.co.jp/shop/shop10526.html',
  },
];

const faqs = [
  { q: '渋谷駅の近くでゲームを売れる店舗はありますか？', a: '当サイトが公式で確認した5店舗のうち、渋谷駅から最も近いのはRehello by BOOKOFF 渋谷神山町店で、公式の案内では渋谷駅ハチ公口から徒歩10分です。ほかの4店舗は恵比寿・広尾・代々木上原・幡ヶ谷の各駅の近くにあります（ブックオフ公式、2026年12月10日確認）。' },
  { q: '「Rehello by BOOKOFF」でもゲームは売れますか？', a: '公式の店舗ページでは、渋谷区内のRehello by BOOKOFF 4店舗はいずれも「売りたい商品」にゲームソフト・ゲーム機本体が「取扱あり」と表示されています。ただし店舗規模は「小型店舗」と記載されています。本体を複数台持ち込む場合などは、事前に店舗へ電話で確認すると確実です。' },
  { q: '夜に持ち込めますか？', a: '渋谷区内の5店舗はいずれも20時までに閉店します。Rehello 3店舗（渋谷神山町・恵比寿南・広尾）の買取受付は19:30まで、代々木上原駅前店は19:00まで、幡ヶ谷6号通店は営業時間が20:00までです（ブックオフ公式、2026年12月10日確認）。仕事帰りに間に合わない場合は、宅配買取も選択肢になります。' },
  { q: 'ゲオや駿河屋の渋谷の店舗は載っていますか？', a: '駿河屋の公式店舗一覧（東京都）には、2026年12月10日時点で渋谷区内の店舗は掲載されていませんでした。ゲオは当サイトの環境から公式の店舗ページを閲覧できず、内容を確認できなかったため掲載していません。ゲオの店舗は公式の店舗検索でご確認ください。' },
];

export default function ShibuyaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: PAGE_TITLE, datePublished: '2026-12-10', dateModified: '2026-12-10', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較している編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'エリア別', href: '/' }, { name: '渋谷' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(251,191,36,0.2)', color: '#FBBF24' }}>エリア別ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">渋谷のゲーム買取店まとめ<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>渋谷区内5店舗の住所・買取受付時間を公式で確認</span></h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            渋谷区内でゲームソフト・ゲーム機本体の買取を受け付けていることを、公式の店舗ページで確認できた5店舗を掲載しています。住所・営業時間・買取受付時間は公式の記載どおりです。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終確認日：{CHECKED}（ブックオフ公式の店舗ページ・店舗検索、駿河屋公式の店舗一覧、ハードオフ公式の店舗検索）</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="glass-card p-6" style={{ borderLeft: '4px solid var(--color-accent-orange)' }}>
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>渋谷区内で公式に確認できたゲームの買取店は、ブックオフ系の5店舗です</h2>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-light)' }}>
              ブックオフ公式の店舗検索で渋谷区を指定すると、営業中の店舗は5店舗で、5店舗とも「売りたい商品」にゲームソフト・ゲーム機本体が「取扱あり」と表示されています。このうち4店舗は「Rehello by BOOKOFF」（店舗規模は小型店舗）です。<strong>渋谷駅から最も近いのは渋谷神山町店（ハチ公口から徒歩10分）</strong>で、ほかは恵比寿・広尾・代々木上原・幡ヶ谷の駅の近くにあります。どの店舗も20時までに閉まるため、来店前に下表の買取受付時間をご確認ください。
            </p>
            <div className="overflow-x-auto">
              <table className="comparison-table">
                <thead><tr><th>最寄り</th><th>店舗</th><th>営業時間</th><th>買取受付時間</th></tr></thead>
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
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ブックオフ公式の各店舗ページ（店舗名のリンク先）、{CHECKED}確認。営業時間は変更される場合があります。ご来店前に公式サイトで最新情報をご確認ください。</p>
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
              当サイトでは、{CHECKED}に次の公式情報を確認しました。ブックオフ公式の店舗検索では、渋谷区内の6件のうち「渋谷モディ店」は閉店と表示されていたため除いています。ハードオフ公式の店舗検索で渋谷区を検索すると、渋谷PARCO 4階の店舗は閉店と表示されていました。駿河屋公式の店舗一覧（東京都）には渋谷区内の店舗がありませんでした。まんだらけ渋谷店の公式店舗ページは営業時間と「買取受付は閉店30分前の19時半まで」を案内していますが、ゲームの取扱いは書かれていなかったため、一覧には含めていません。ゲオは当サイトの環境から公式の店舗ページを閲覧できず内容を確認できなかったため、掲載を控えています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />店舗に行けない場合の選び方</h2>
          <div className="glass-card p-6">
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--color-text-light)' }}>
              渋谷区内の5店舗は閉店が19:00～20:00のため、平日の夜に持ち込みにくい場合は宅配買取か出張買取が候補になります。条件は会社ごとに異なるため、当サイトの各ページで公式の記載とあわせてご確認ください。
            </p>
            <ul className="text-sm space-y-2" style={{ color: 'var(--color-text-light)' }}>
              <li>・<Link href="/review/bookoff/" style={{ color: 'var(--color-electric-green)' }}>ブックオフの宅配買取・店頭買取</Link>：店舗と同じブックオフの宅配買取の条件</li>
              <li>・<Link href="/review/uriel/" style={{ color: 'var(--color-electric-green)' }}>ウリエル（出張買取）</Link>：ゲームの出張買取の対象地域に東京都が含まれています</li>
              <li>・<Link href="/compare/shop-vs-online/" style={{ color: 'var(--color-electric-green)' }}>店舗と宅配買取の比較</Link>：どちらが向いているかの判断材料</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />持ち込み前に確認しておきたいこと</h2>
          <div className="space-y-4">
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>買取受付時間は営業時間と同じとは限りません</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>Rehello by BOOKOFF の店舗ページでは、営業時間と買取受付時間が分けて書かれています。渋谷区内の4店舗は、いずれも買取受付時間に「ソフト」「家電」「ホビー」が含まれています（{CHECKED}確認）。</p></div>
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>本人確認書類</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>中古品の買取では、古物営業法にもとづいて本人確認が行われます。運転免許証などの本人確認書類をお持ちください。</p></div>
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>ゲーム機本体はデータを消してから</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>本体を売る前に、アカウントの連携解除と初期化を済ませておくと安心です。手順は<Link href="/knowledge/data-delete/" style={{ color: 'var(--color-electric-green)' }}>ゲーム機のデータ消去の解説</Link>にまとめています。</p></div>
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
            <Link href="/area/tachikawa/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>立川のゲーム買取</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>立川駅北口と郊外の4店舗</p></Link>
          </div>
        </section>
        <AuthorBox />
      </div>
    </>
  );
}
