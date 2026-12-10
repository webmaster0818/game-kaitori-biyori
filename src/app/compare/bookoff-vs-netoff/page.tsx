import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

// 2026-12-11 新設（競合参考ページ拡張・KW「ブックオフ ネットオフ 違い」）。両社の宅配買取の公式ページで 2026-12-11 2時台に確認した条件だけで比較。買取価格は比べていない（ネットオフの本体高価買取一覧は更新日表示が2023/2025年のため不使用）。
const PAGE_TITLE = 'ブックオフとネットオフの違い｜ゲームの宅配買取の申込条件・入金・未開封品の扱いを公式で比較【2026年12月】';
const DESC = 'ブックオフとネットオフのゲームの宅配買取の違いを、申込の点数・段ボール・発送方法・入金までの日数・返送料・同じソフトや未開封品の扱いで比べています。両社の公式ページで2026年12月11日に確認した内容です。';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: DESC,
  keywords: ['ブックオフ ネットオフ 違い', 'ネットオフ ブックオフ どっち', 'ネットオフ ブックオフ ゲーム 買取', 'ブックオフ ネットオフ 宅配買取'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/compare/bookoff-vs-netoff/' },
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

const BO_PROCESS = 'https://sell.bookoff.co.jp/online/guide/process';
const BO_TERMS = 'https://sell.bookoff.co.jp/online/policies/terms';
const BO_TOP = 'https://sell.bookoff.co.jp/';
const NO_GAME = 'https://www.netoff.co.jp/sell/book/game/';
const NO_SELL = 'https://www.netoff.co.jp/sell/';
const NO_QA = 'https://www.netoff.co.jp/guide/qa.jsp';

const linkStyle = { color: 'var(--color-electric-green)' } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 宅配買取の比較（両社公式・2026-12-11確認）
const rows: { item: string; bo: string; no: string }[] = [
  { item: '申込の条件（ゲーム）', bo: 'ゲーム・DVD・CDのいずれかが3点以上、または買取価格1,000円以上のソフトが1点（書籍・コミックは10点以上。その他のジャンルは1点から）', no: 'ソフト類だけなら3点から（本だけの場合は30点から）' },
  { item: '送料・手数料', bo: 'すべて無料', no: '送料・査定料0円、集荷も無料（本&ゲーム買取コース）' },
  { item: '段ボール', bo: '自分で用意（3辺合計60～170cm程度・25kgまで）。ブックオフ公式オンラインストアで1箱200円で販売', no: '買取用ダンボール箱を6箱まで無料で送付（希望しても査定額から引かれない）' },
  { item: '発送の方法', bo: '集荷（申込の翌日～2週間後、4つの時間帯から指定・一度に19箱まで）。郵便局・ローソン・PUDOステーション・ファミロッカーからの「持ち込み発送」も選択可', no: '自宅集荷（翌日午前の集荷にも対応）・コンビニ持込のどちらも無料' },
  { item: '入金まで', bo: '集荷から1週間程度（買取の流れ）。公式トップでは品物の到着から1週間で振込と案内', no: '最短2日。「自動承認」は査定結果の案内の翌営業日に支払手続きをし、支払い完了メールから3営業日以内に入金' },
  { item: '査定額に納得できないとき', bo: '「あんしん返送」を選んだ場合は、承認するまで契約は成立せず、返却の送料は利用者の負担。「かんたん承認」は計算の終了時点で契約成立', no: '「確認して承認」を選んだ場合は、査定結果の連絡から5日以内に連絡すれば返却（返送料は利用者の負担・1箱800円～2,400円程度）。「自動承認」は返送不可' },
  { item: '同じソフトを複数', bo: '同一商品は2点以上売れない決まりがあるが、ゲームとホビーは対象外', no: '複数の同一商品は買取していない' },
  { item: '新品・未開封品', bo: '未開封品も受け付け、動作確認のために開封する（買取規約）', no: '新品未開封品は買取していない' },
  { item: '年齢', bo: '18歳未満は利用不可', no: '18歳以上（18歳未満および高校生は利用不可）' },
  { item: '本人確認', bo: '運転免許証・マイナンバーカードなどの画像をアップロード（初回のみ）', no: '初回は必要。オンラインでの本人確認にも対応' },
];

const faqs = [
  { q: '同じゲームソフトを何本も売りたい場合は、どちらが向いていますか？', a: 'ブックオフの宅配買取は、同一商品を2点以上売れない決まりの対象からゲームとホビーを除いています。ネットオフはゲームの買取ページで、複数の同一商品は買い取っていないと案内しています（両社公式、2026年12月11日確認）。同じソフトが複数ある場合はブックオフの方が条件に合います。' },
  { q: '未開封のゲームはどちらで売れますか？', a: 'ネットオフは、万引き商品の買取防止のため新品未開封品は買い取っていないと案内しています。ブックオフの宅配買取規約には、未開封品も買取申込を受けた品物として扱い、動作確認のために開封すると書かれています（2026年12月11日確認）。' },
  { q: '早くお金を受け取りたい場合は？', a: 'ネットオフは最短2日での振込を案内しており、「自動承認」を選ぶと査定結果の案内の翌営業日に支払手続きが進みます。ブックオフは集荷から1週間程度での入金と案内しています。どちらも自動で承認する方法を選ぶと、査定額に納得できなくても返却はできません。' },
  { q: '段ボールが手元にない場合は？', a: 'ネットオフは買取用ダンボール箱を6箱まで無料で送ってもらえます。ブックオフは自分で用意する必要があり、用意が難しい場合はブックオフ公式オンラインストアで1箱200円で購入できます（2026年12月11日確認）。' },
  { q: 'どちらの方が高く売れますか？', a: 'このページでは買取価格は比べていません。ネットオフの本体の高価買取一覧は、更新日の表示が2023年11月10日（PS5・Switch）・2025年6月5日（Switch 2）のままで、同じ日の価格として比べられないためです。ネットオフは会員限定でSwitch 2・Switchのソフトを35%、PS5・PS4のソフトを30%上乗せすると案内しています（会員登録なし・電話の申込みは対象外）。売る前に、両社の買取価格検索で同じソフトの価格をお確かめください。' },
];

export default function BookoffVsNetoffPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: PAGE_TITLE, datePublished: '2026-12-11', dateModified: '2026-12-11', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較している編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: '比較', href: '/' }, { name: 'ブックオフ vs ネットオフ' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(251,191,36,0.2)', color: '#FBBF24' }}>比較</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">ブックオフとネットオフの違い<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>ゲームの宅配買取の条件を公式で比較</span></h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲームを宅配で売るときのブックオフとネットオフの違いを、両社の宅配買取の公式ページをもとに比べています。買取価格の高い・安いは比べていません。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終確認日：{CHECKED}（ブックオフ宅配買取・ネットオフ宅配買取の公式ページ）</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="glass-card p-6" style={{ borderLeft: '4px solid var(--color-accent-orange)' }}>
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>結論：同じソフトが複数ある・未開封品があるならブックオフ、段ボールがない・早く入金してほしいならネットオフが条件に合います</h2>
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--color-text-light)' }}>
              大きな違いは<strong>同じ商品と未開封品の扱い</strong>です。ブックオフは同一商品の点数制限からゲームを除き、未開封品も受け付けます。ネットオフは複数の同一商品と新品未開封品を買い取っていません。
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              一方で、ネットオフは段ボールを6箱まで無料で送ってもらえ、入金は最短2日と案内されています。ブックオフは段ボールを自分で用意し、入金は集荷から1週間程度です。ゲームを申し込める点数は、両社とも3点からです（ブックオフは買取価格1,000円以上のソフトなら1点から）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />宅配買取の条件の比較（ゲーム）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>ブックオフ宅配買取</th><th>ネットオフ（本&ゲーム買取コース）</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.item}>
                    <td className="text-sm font-bold whitespace-nowrap">{r.item}</td>
                    <td className="text-sm">{r.bo}</td>
                    <td className="text-sm">{r.no}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              出典：ブックオフ {ext(BO_PROCESS, '買取の流れ')}・{ext(BO_TERMS, '宅配買取サービス買取規約')}・{ext(BO_TOP, '宅配買取トップ')}、ネットオフ {ext(NO_GAME, 'ゲーム買取')}・{ext(NO_SELL, '宅配買取トップ')}・{ext(NO_QA, 'よくある質問')}（いずれも{CHECKED}確認）。条件は変更される場合があります。申し込む前に公式ページでご確認ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ネットオフで売れるゲーム・売れないゲーム</h2>
          <div className="glass-card p-6">
            <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<strong>ソフト・本体とも対象：</strong>Nintendo Switch 2、Nintendo Switch、Wii U、ニンテンドー3DS、PS5、PS4、PS3、PS2、PS Vita、PSP、Xbox One</li>
              <li>・<strong>ソフトのみ対象：</strong>Wii、ニンテンドーDS、ゲームボーイアドバンス、ゲームキューブ、初代PlayStation、Xbox 360、Xbox、ファミコン・スーパーファミコン・ニンテンドー64・ゲームボーイなどの古いハードのソフト</li>
              <li>・<strong>売れないもの：</strong>ネット環境が必須のソフト・オンライン専用ゲーム、輸入版ゲーム、バーコードの記載のない商品</li>
              <li>・<strong>セーブデータ：</strong>できるだけ自分で削除するよう案内していますが、残っていても減額はしないと明記されています。</li>
            </ul>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(NO_GAME, 'ネットオフ ゲーム買取')}（{CHECKED}確認）。レトロゲーム機の本体を売りたい場合は、<Link href="/compare/bookoff-vs-hardoff/" style={linkStyle}>ブックオフとハードオフの違い</Link>もご覧ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前に知っておきたい違い</h2>
          <div className="space-y-4">
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>返却の期限と送料</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>ネットオフは、査定結果の連絡から5日以内に返送の連絡がないと、査定結果を了承したものとして支払い手続きが進みます。返送料は本&ゲーム買取コースでは利用者の負担で、1箱800円～2,400円程度です。ブックオフの「あんしん返送」も、返却の送料は利用者の負担です（{CHECKED}確認）。</p></div>
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>持ち込み発送の窓口</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>ブックオフは郵便局・ローソン・PUDOステーション・ファミロッカーから発送できます。ネットオフはコンビニからの持ち込みに対応しています（{CHECKED}確認）。</p></div>
            <div className="glass-card p-5"><h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>ネットオフの会員限定の上乗せ</h3><p className="text-sm" style={{ color: 'var(--color-text-light)' }}>ネットオフのゲーム買取ページでは、会員限定でSwitch 2・Switchのソフトを全品35%、PS5・PS4のソフトを全品30%上乗せすると案内しています。会員登録なし・電話での申込みは対象外で、終了日は書かれていません（{CHECKED}確認）。</p></div>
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
            <Link href="/review/netoff/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ネットオフのゲーム買取</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>入金日数とデメリット</p></Link>
            <Link href="/compare/bookoff-vs-hardoff/" className="glass-card p-4 card-hover block"><p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ブックオフ vs ハードオフ</p><p className="text-xs" style={{ color: 'var(--color-text-light)' }}>宅配条件と店舗の違い</p></Link>
          </div>
        </section>
        <AuthorBox />
      </div>
    </>
  );
}
