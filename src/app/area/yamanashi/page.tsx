import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

// 2026-12-11 新設（競合参考ページ拡張・KW「山梨 ゲーム買取」）。店舗は各社公式の店舗ページ・店舗検索で 2026-12-11 に確認したものだけ。
const PAGE_TITLE = '山梨のゲーム買取店まとめ｜ブックオフ6店・駿河屋 甲府店を公式で確認【2026年12月】';
const DESC = '山梨県内でゲームの買取を受け付けている店舗として、ブックオフ6店舗と駿河屋 甲府店の住所、営業時間、駐車場、ゲームソフト・ゲーム機本体の取扱いを、各社公式の店舗ページで2026年12月11日に確認して掲載しています。';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: DESC,
  keywords: ['山梨 ゲーム買取', '甲府 ゲーム買取', '山梨 ゲーム 売る', 'ブックオフ 山梨', '駿河屋 甲府'],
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

// 各社公式の店舗ページで 2026-12-11 に確認（ブックオフは店舗ページ「売りたい商品」の音楽・映像・ゲーム欄、駿河屋は店舗ページの「取扱商品」）
const shops: Shop[] = [
  {
    name: 'BOOKOFF SUPER BAZAAR 甲府貢川店',
    city: '甲府市',
    address: '〒400-0049 山梨県甲府市富竹1丁目10-33',
    hours: '10:00～20:00（買取受付時間 10:00～20:00）',
    parking: 'あり（208台・コジマ×ビックカメラ甲府店と共有の無料駐車場）',
    game: 'ゲームソフト・ゲーム機本体（取扱あり）',
    access: 'JR甲府駅から山梨交通バス（鰍沢営業所行き）「富竹」下車すぐ',
    url: 'https://www.bookoff.co.jp/shop/shop20545.html',
  },
  {
    name: '駿河屋 甲府店',
    city: '甲府市',
    address: '〒400-0814 山梨県甲府市上阿原町373',
    hours: '10:00～21:45（年中無休）',
    parking: '無料 100台',
    game: '「取扱商品」にゲーム（取扱商品以外は買取対象外と記載）',
    access: 'JR酒折駅から車で7分',
    url: 'https://www.suruga-ya.jp/feature/realstore/kofu/index.html',
  },
  {
    name: 'B・STYLE 甲府向町店',
    city: '甲府市',
    address: '〒400-0813 山梨県甲府市向町727',
    hours: '10:00～20:00',
    parking: 'あり（70台）',
    game: 'ゲーム機本体のみ（ゲームソフトは取扱なし）',
    access: '国道20号線「向町」交差点付近（公式のアクセスは車での道順のみ）',
    url: 'https://www.bookoff.co.jp/shop/shop83010.html',
  },
  {
    name: 'BOOKOFF PLUS 田富昭和通り店',
    city: '中央市',
    address: '〒409-3845 山梨県中央市山之神3356-1',
    hours: '10:00～21:00（ブランド品売場は20:00まで）',
    parking: 'あり（127台）',
    game: 'ゲームソフト・ゲーム機本体（取扱あり）',
    access: '国道20号から昭和バイパスをリバーサイド方面へ、「流通センター前」交差点すぐ',
    url: 'https://www.bookoff.co.jp/shop/shop20497.html',
  },
  {
    name: 'BOOKOFF 20号山梨石和広瀬店',
    city: '笛吹市',
    address: '〒406-0035 山梨県笛吹市石和町広瀬1374-147',
    hours: '10:00～21:00',
    parking: 'あり（66台）',
    game: 'ゲームソフト・ゲーム機本体（取扱あり）',
    access: 'JR中央線「石和温泉」駅から車で約10分',
    url: 'https://www.bookoff.co.jp/shop/shop20316.html',
  },
  {
    name: 'BOOKOFF 山梨双葉響ヶ丘店',
    city: '甲斐市',
    address: '〒400-0104 山梨県甲斐市龍地3296-3',
    hours: '10:00～21:00',
    parking: 'あり（38台）',
    game: 'ゲームソフト・ゲーム機本体（取扱あり）',
    access: '甲府方面から山の手通りを韮崎方面へ（公式のアクセスは車での道順のみ）',
    url: 'https://www.bookoff.co.jp/shop/shop20340.html',
  },
  {
    name: 'BOOKOFF 富士吉田店',
    city: '富士吉田市',
    address: '〒403-0017 山梨県富士吉田市新西原5-1-8',
    hours: '10:00～20:00',
    parking: 'あり（40台）',
    game: 'ゲームソフト・ゲーム機本体（取扱あり）',
    access: '富士急行線「富士急ハイランド」駅下車、改札を出て右手のガソリンスタンドを右折し直進約5分',
    url: 'https://www.bookoff.co.jp/shop/shop20290.html',
  },
];

const faqs = [
  { q: '山梨でゲームを売れる店舗はどこにありますか？', a: '当サイトが各社の公式店舗検索・店舗一覧で確認したところ、山梨県内でゲームの買取を確認できたのは、ブックオフ6店舗（甲府市2・中央市・笛吹市・甲斐市・富士吉田市）と駿河屋 甲府店の計7店舗でした。このうちB・STYLE 甲府向町店はゲーム機本体のみの取扱いで、ゲームソフトは取扱いがありません（各社公式、2026年12月11日確認）。' },
  { q: '夜遅くに持ち込める店舗はありますか？', a: '営業時間が最も遅いのは駿河屋 甲府店の21:45までです。ブックオフでは田富昭和通り店・20号山梨石和広瀬店・山梨双葉響ヶ丘店が21:00まで、甲府貢川店・甲府向町店・富士吉田店が20:00までです（各社公式、2026年12月11日確認）。買取の受付時間は店舗によって異なる場合があるため、来店前にご確認ください。' },
  { q: 'ゲームソフトを売りたいのですが、B・STYLE 甲府向町店でも売れますか？', a: 'B・STYLE 甲府向町店の公式店舗ページでは、「売りたい商品」の音楽・映像・ゲーム欄でゲームソフトが取扱いなしの表示になっており、ゲーム機本体のみ取扱いありとなっています（2026年12月11日確認）。ゲームソフトは同じ甲府市内の甲府貢川店や駿河屋 甲府店が候補になります。' },
  { q: '自宅まで買い取りに来てもらえますか？', a: 'BOOKOFF 20号山梨石和広瀬店の公式ページには「店舗出張買取受付中！」と記載されています。対象地域や品目は店舗の公式ページでご確認ください（2026年12月11日確認）。' },
  { q: 'ハードオフやゲオの山梨の店舗は載っていますか？', a: 'ハードオフは2026年12月11日に公式の店舗検索で山梨県を指定しましたが、当サイトの環境では検索結果が表示されず（他の地域でも同様）、内容を確認できなかったため掲載していません。ゲオは当サイトの環境から公式の店舗ページを閲覧できなかったため掲載していません。' },
];

export default function YamanashiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: PAGE_TITLE, datePublished: '2026-12-11', dateModified: '2026-12-11', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較している編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'エリア別', href: '/' }, { name: '山梨' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(251,191,36,0.2)', color: '#FBBF24' }}>エリア別ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">山梨のゲーム買取店まとめ<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>ブックオフ6店・駿河屋 甲府店を公式で確認</span></h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            山梨県内でゲームの買取を受け付けていることを、公式の店舗ページで確認できた7店舗を、市ごとに掲載しています。すべての店舗に駐車場があります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終確認日：{CHECKED}（ブックオフ公式の店舗検索と各店舗ページ、駿河屋公式の店舗一覧と甲府店の店舗ページ）</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="glass-card p-6" style={{ borderLeft: '4px solid var(--color-accent-orange)' }}>
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>甲府市に3店舗が集まり、ソフトと本体の両方を売れるのはそのうち2店舗です</h2>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-light)' }}>
              ブックオフ公式の店舗検索（山梨県）には6店舗が表示され、各店舗ページの「売りたい商品」で全店にゲーム機本体の取扱いがありました。ただし<strong>B・STYLE 甲府向町店はゲームソフトが取扱いなし</strong>です。駿河屋公式の店舗一覧（山梨県）は甲府店の1店舗で、取扱商品にゲームが含まれています。営業時間は駿河屋 甲府店が21:45までと最も遅く、ブックオフは店舗により20:00または21:00までです。
            </p>
            <div className="overflow-x-auto">
              <table className="comparison-table">
                <thead><tr><th>市</th><th>店舗</th><th>ゲーム</th><th>営業時間</th><th>駐車場</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.name}>
                      <td className="text-sm">{s.city}</td>
                      <td className="text-sm font-bold"><a href={s.url} target="_blank" rel="noopener noreferrer nofollow" style={{ color: 'var(--color-deep-blue)' }}>{s.name}</a></td>
                      <td className="text-sm">{s.game}</td>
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
              当サイトでは、{CHECKED}に次の公式情報を確認しました。ブックオフ公式の店舗検索（山梨県）では6店舗が表示され、各店舗ページの「売りたい商品」でゲームの取扱いを確認しています。駿河屋公式の店舗一覧（山梨県）は甲府店の1店舗です。ハードオフは公式の店舗検索で山梨県を指定しましたが、当サイトの環境では検索結果が表示されず（確認のため他の地域で試した場合も同様でした）、掲載を控えています。ゲオは当サイトの環境から公式の店舗ページを閲覧できず内容を確認できなかったため、掲載していません。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />店舗に行けない場合の選び方</h2>
          <div className="glass-card p-6">
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--color-text-light)' }}>
              県内の店舗は甲府盆地と富士吉田市に分かれています。近くに店舗が無い場合や、まとめて送りたい場合は、宅配買取が候補になります。条件は会社ごとに異なるため、当サイトの各ページで公式の記載とあわせてご確認ください。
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
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>電車・バスで行く場合</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>公式ページに駅・バス停からの案内があるのは、BOOKOFF 富士吉田店（富士急行線「富士急ハイランド」駅下車、改札を出て右手のガソリンスタンドを右折し直進約5分）とBOOKOFF SUPER BAZAAR 甲府貢川店（山梨交通バス「富竹」下車すぐ）です。そのほかの店舗は車での道順のみの記載です（{CHECKED}確認）。</p></div>
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>本人確認書類と駿河屋の会員証</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>中古品の買取では、古物営業法にもとづいて本人確認が行われます。運転免許証などの本人確認書類をお持ちください。駿河屋の店舗ページには、買取には会員証が必要で、初回買取時に登録でき、身分証明書は毎回必要と記載されています（{CHECKED}確認）。</p></div>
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
            <Link href="/area/tachikawa/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>立川のゲーム買取</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>JR中央線沿線・立川駅周辺の店舗</p></Link>
            <Link href="/area/tokyo/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>東京のゲーム買取</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>都内のエリア別ガイド</p></Link>
            <Link href="/area/nagasaki/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>長崎のゲーム買取</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>長崎市・佐世保市・諫早市のブックオフ4店舗</p></Link>
          </div>
        </section>
        <AuthorBox />
      </div>
    </>
  );
}
