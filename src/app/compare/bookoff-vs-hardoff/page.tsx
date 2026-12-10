import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

// 2026-12-10 新設（競合参考ページ拡張・KW「ブックオフ ハードオフ 違い」）。宅配買取の条件は両社公式で 2026-12-10 に確認。店舗の比較は当サイトが同日に公式店舗ページで確認した4エリアの店舗。
const PAGE_TITLE = 'ブックオフとハードオフの違い｜ゲーム買取の宅配条件と店舗の取扱いを公式で比較【2026年12月】';
const DESC = 'ブックオフとハードオフのゲーム買取の違いを、宅配買取の申込条件・送料・入金までの期間・ジャンク品の扱いと、渋谷・吉祥寺・立川・函館の店舗の営業時間・駐車場で比べています。両社の公式ページで2026年12月10日に確認した内容です。';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: DESC,
  keywords: ['ブックオフ ハードオフ 違い', 'ブックオフ ハードオフ どっち', 'ハードオフ ブックオフ ゲーム 買取', 'ブックオフ ハードオフ 宅配買取'],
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

const BO_PROCESS = 'https://sell.bookoff.co.jp/online/guide/process';
const BO_TERMS = 'https://sell.bookoff.co.jp/online/policies/terms';
const BO_TOP = 'https://sell.bookoff.co.jp/';
const HO_GUIDE = 'https://takuhai-kaitori.hardoff.co.jp/guide';
const HO_GAME = 'https://takuhai-kaitori.hardoff.co.jp/category-6';
const HO_NG = 'https://takuhai-kaitori.hardoff.co.jp/not-covered';

// 宅配買取の比較（両社公式・2026-12-10確認）
const rows: { item: string; bo: string; ho: string }[] = [
  { item: '申込の条件（ゲーム）', bo: 'ゲーム・DVD・CDのいずれかが3点以上、または買取価格1,000円以上のソフトが1点（書籍・コミックは10点以上。その他のジャンルは1点から）', ho: '点数の条件の記載なし' },
  { item: '送料・手数料', bo: 'すべて無料', ho: 'お客様の負担は0円（買取できない品物を送った場合や、期日までに返答がなかった場合の返却送料は負担になることがあります）' },
  { item: '段ボール', bo: '自分で用意（3辺合計60～170cm程度・25kgまで）。ブックオフ公式オンラインストアで1箱200円で販売', ho: '自分で用意（段ボールの送付はなし。梱包資材の事前送付はギター本体とカメラのみ）' },
  { item: '発送の方法', bo: '集荷（申込の翌日～2週間後から選択）。郵便局・ローソン・PUDOステーションからの「持ち込み発送」も選べます', ho: '佐川急便が自宅に集荷（住所確認のため自宅での集荷が原則。営業所やコンビニへの持ち込みは不可）' },
  { item: '入金まで', bo: '品物の到着から1週間で振込（公式トップの案内）', ho: '売買契約の成立後、2～4営業日で入金' },
  { item: '査定額に納得できないとき', bo: '「あんしん返送」を選んだ場合は不承認にでき、返却の送料は利用者の負担。「かんたん承認」は計算の終了時点で契約成立', ho: '「確認後に承諾（通常入金）」なら売却か返却を選べます。「自動で承諾（スピーディ入金）」は発送後のキャンセル・返却不可' },
  { item: '動かないゲーム機', bo: '（当サイトが確認した買取の流れ・買取規約には、ゲーム機の動作についての記載なし）', ho: 'ゲームに支障がない程度の動作不良なら買取の可能性が高く、電源が入らないなど完全に使えないものは難しい場合がある（ゲームカテゴリーのFAQ）' },
  { item: '買取できないゲーム', bo: '同じ商品は2点以上売れない決まりがありますが、ゲームとホビーはこの制限の対象外です', ho: 'PCゲームソフト、オンライン用ソフト、ケースがないディスク系のソフトはハードオフグループで取扱不可' },
  { item: '年齢', bo: '18歳未満は利用不可', ho: '18歳未満は利用不可（法人・適格請求書発行事業者も不可）' },
];

// 当サイトが 2026-12-10 に公式店舗ページで確認した店舗（ゲームの買取を確認できたもの）
const stores: { area: string; name: string; hours: string; parking: string; href: string }[] = [
  { area: '吉祥寺', name: 'BOOKOFF 吉祥寺駅北口店', hours: '10:00～22:00（ゲーム機・ソフトの買取受付も22:00まで）', parking: 'なし', href: '/area/kichijoji/' },
  { area: '吉祥寺', name: 'ハードオフ TOKYOラボ吉祥寺店', hours: '11:00～20:00', parking: 'なし', href: '/area/kichijoji/' },
  { area: '立川', name: 'BOOKOFF SUPER BAZAAR 立川駅北口店', hours: '10:00～21:00', parking: 'なし（提携駐車場は、売ったお客様1時間無料）', href: '/area/tachikawa/' },
  { area: '立川', name: 'ハードオフ 立川栄店／立川西砂店', hours: '10:30～19:30', parking: '50台／62台', href: '/area/tachikawa/' },
  { area: '函館', name: 'BOOKOFF 函館昭和店', hours: '10:00～21:00', parking: 'あり（30台）', href: '/area/hakodate/' },
  { area: '函館', name: 'ハードオフ 函館昭和店', hours: '10:00～20:00', parking: '50台', href: '/area/hakodate/' },
];

const faqs = [
  { q: 'ゲームを1本だけ宅配で売るなら、どちらが向いていますか？', a: 'ブックオフの宅配買取は、ゲームは3点以上、または買取価格1,000円以上のソフトが1点という申込条件があります。ハードオフの宅配買取のご利用ガイドには点数の条件が書かれていません（両社公式、2026年12月10日確認）。ただし1本だけの場合は、送料無料の宅配より店頭に持ち込む方が早く現金化できます。' },
  { q: '電源が入らないゲーム機はどちらで売れますか？', a: 'ハードオフの宅配買取のゲームカテゴリーでは、ゲームに支障がない程度の動作不良なら買取の可能性が高い一方、電源が入らないなど機能が完全に使えないものは難しい場合があるとして、店頭買取の利用も案内しています。ハードオフの店舗の多くは取扱商品に「ジャンク」を掲載しています（当サイトが確認した4店舗はすべて掲載）。' },
  { q: 'ケースがないゲームソフトは売れますか？', a: 'ハードオフの公式ページでは、ケースがないディスク系のソフトはハードオフグループで取り扱えないと記載されています（2026年12月10日確認）。ケースのないソフトは、他社の条件も確認したうえで売却先を選んでください。' },
  { q: 'すぐにお金を受け取りたい場合は？', a: '宅配買取の入金は、ハードオフが売買契約の成立後2～4営業日、ブックオフが品物の到着から1週間と案内されています（両社公式、2026年12月10日確認）。その日のうちに受け取りたい場合は、どちらも店頭買取が向いています。' },
];

export default function BookoffVsHardoffPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: PAGE_TITLE, datePublished: '2026-12-10', dateModified: '2026-12-10', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較している編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: '比較', href: '/' }, { name: 'ブックオフ vs ハードオフ' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(251,191,36,0.2)', color: '#FBBF24' }}>比較</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">ブックオフとハードオフの違い<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>ゲーム買取の宅配条件と店舗の取扱いを公式で比較</span></h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲームを売るときのブックオフとハードオフの違いを、両社の宅配買取の公式ページと、当サイトが確認した店舗の公式ページをもとに比べています。買取価格の高い・安いは比べていません。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終確認日：{CHECKED}（ブックオフ宅配買取・ハードオフ宅配買取の公式ページ、各店舗の公式ページ）</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="glass-card p-6" style={{ borderLeft: '4px solid var(--color-accent-orange)' }}>
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>結論：ソフトをまとめて手軽に送るならブックオフ、動作が不安な本体や古い機種はハードオフが向いています</h2>
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--color-text-light)' }}>
              ブックオフの宅配買取は、ゲーム3点以上などの申込条件がある代わりに、集荷のほか郵便局・ローソンなどからの持ち込み発送も選べます。ハードオフの宅配買取は点数の条件の記載がなく、ゲームカテゴリーで<strong>軽い動作不良の本体やファミコン・ゲームボーイなどの古い機器も買い取る</strong>と案内しています。一方で、入金はハードオフが契約成立後2～4営業日、ブックオフが品物の到着から1週間と、案内の基準が異なります。
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              店舗では、当サイトが確認した範囲で、ブックオフは21～22時まで営業する店舗が多く、ハードオフは駐車場が50台以上ある店舗が多いという違いがありました（下の店舗の比較表）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />宅配買取の条件の比較（ゲーム）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>ブックオフ宅配買取</th><th>ハードオフ宅配買取</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.item}>
                    <td className="text-sm font-bold whitespace-nowrap">{r.item}</td>
                    <td className="text-sm">{r.bo}</td>
                    <td className="text-sm">{r.ho}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              出典：ブックオフ <a href={BO_PROCESS} target="_blank" rel="noopener noreferrer nofollow" style={{ color: 'var(--color-electric-green)' }}>買取の流れ</a>・<a href={BO_TERMS} target="_blank" rel="noopener noreferrer nofollow" style={{ color: 'var(--color-electric-green)' }}>宅配買取サービス買取規約</a>・<a href={BO_TOP} target="_blank" rel="noopener noreferrer nofollow" style={{ color: 'var(--color-electric-green)' }}>宅配買取トップ</a>、ハードオフ <a href={HO_GUIDE} target="_blank" rel="noopener noreferrer nofollow" style={{ color: 'var(--color-electric-green)' }}>ご利用ガイド</a>・<a href={HO_GAME} target="_blank" rel="noopener noreferrer nofollow" style={{ color: 'var(--color-electric-green)' }}>買取カテゴリー「ゲーム」</a>・<a href={HO_NG} target="_blank" rel="noopener noreferrer nofollow" style={{ color: 'var(--color-electric-green)' }}>買取できない品物</a>（いずれも{CHECKED}確認）。条件は変更される場合があります。申し込む前に公式ページでご確認ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />店舗の比較（当サイトが公式で確認した4エリア）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-light)' }}>
              当サイトは{CHECKED}に、渋谷・吉祥寺・立川・函館でゲームの買取を受け付けている店舗を各社の公式店舗ページで確認しました。両社の店舗がそろっていた3エリアを並べると、次のとおりです。渋谷区内はブックオフ系の5店舗のみで、ハードオフは渋谷PARCOの店舗が閉店と表示されていました。
            </p>
            <table className="comparison-table">
              <thead><tr><th>エリア</th><th>店舗</th><th>営業時間</th><th>駐車場</th></tr></thead>
              <tbody>
                {stores.map((s) => (
                  <tr key={s.name}>
                    <td className="text-sm">{s.area}</td>
                    <td className="text-sm font-bold"><Link href={s.href} style={{ color: 'var(--color-deep-blue)' }}>{s.name}</Link></td>
                    <td className="text-sm">{s.hours}</td>
                    <td className="text-sm">{s.parking}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ブックオフ・ハードオフ公式の各店舗ページ（{CHECKED}確認）。店舗名のリンク先の当サイトのエリアページに、住所・アクセス・公式店舗ページへのリンクを掲載しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に知っておきたい違い</h2>
          <div className="space-y-4">
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>ハードオフの店舗は、店舗ごとに取扱商品が違います</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>たとえば吉祥寺東町には複数のハードオフがありますが、ゲームを取扱商品に掲載しているのはTOKYOラボ吉祥寺店で、PC館吉祥寺店の取扱商品はパソコンとスマホ・タブレットです（{CHECKED}確認）。持ち込む前に店舗ページの「この店舗の取扱商品」をご確認ください。</p></div>
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>ブックオフは、店舗によって品目別の買取受付時間があります</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>BOOKOFF 吉祥寺駅北口店は、ゲーム機・ソフトの買取受付が22:00までですが、携帯・家電は19:00までです。Rehello by BOOKOFF の店舗（渋谷区の4店舗など）は買取受付が19:00～19:30までです（{CHECKED}確認）。</p></div>
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>ハードオフの宅配で断られる品の代わりの持ち込み先</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>ハードオフ宅配買取の「買取できない品物」ページでは、ゲームを宅配で扱えない場合の代わりの窓口として、ハードオフ（店頭）・一部のホビーオフ（店頭）・一部のブックオフ（店頭）・オファー買取が挙げられています（{CHECKED}確認）。</p></div>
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
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>関連ページ</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/review/bookoff/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ブックオフのゲーム買取</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>買取価格と宅配・店頭の条件</p></Link>
            <Link href="/review/hardoff/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ハードオフのゲーム買取</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>買取強化品目と買取できない品物</p></Link>
            <Link href="/compare/shop-vs-online/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>店舗 vs 宅配買取</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>どちらが向いているかを比較</p></Link>
          </div>
          <p className="text-sm mt-4"><Link href="/compare/bookoff-vs-netoff/" style={{ color: 'var(--color-electric-green)', fontWeight: 700 }}>ブックオフとネットオフの違い（宅配買取の条件の比較）</Link></p>
        </section>
        <AuthorBox />
      </div>
    </>
  );
}
