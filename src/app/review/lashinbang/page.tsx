import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox'

// 2026-12-20 新設（拡張ルーチン 深夜2時の回・KW「らしんばん ゲーム 買取」）。
// 事実はらしんばんオンライン（買取トップ・なっとく買取サービス案内・よくあるご質問・高く売るコツ）と、
// 買取の価格一覧「TVゲーム本体・サプライ」全546件（headless で表示して取得）を 2026-12-20 に確認したもののみ。
// 比較の駿河屋（公式買取検索）・トイズキング（公式価格表データ）も同日取得。生データは kw-expansion/gamekaitori-biyori/raw/20261220n2/。口コミ・★は掲載しない。

const CHECKED = '2026年12月20日';
const KAITORI_URL = 'https://shop.lashinbang.com/kaitori';
const INFO_URL = 'https://shop.lashinbang.com/user_data/kaitori_info';
const FAQ_URL = 'https://shop.lashinbang.com/user_data/faq';
const HOWTO_URL = 'https://shop.lashinbang.com/user_data/kaitorihowto';
const HW_LIST_URL = 'https://shop.lashinbang.com/kaitori/list?cat=%E3%82%B2%E3%83%BC%E3%83%A0&subcat=TV%E3%82%B2%E3%83%BC%E3%83%A0%E6%9C%AC%E4%BD%93%E3%83%BB%E3%82%B5%E3%83%97%E3%83%A9%E3%82%A4';

const TITLE = 'らしんばんのゲーム買取｜本体・周辺機器546件の買取価格を集計、送料無料の条件と通信買取の流れ【2026年12月】';

export const metadata: Metadata = {
  title: TITLE,
  description:
    'らしんばんのゲーム買取を解説しています。オンライン買取の「TVゲーム本体・サプライ」546件の価格を集計し、Switch 2・PS5を駿河屋・トイズキングと同日に比較しました。送料無料の条件（ゲームソフト5点以上など）と価格保証も公式情報（2026年12月20日確認）で整理しています。',
  keywords: ['らしんばん ゲーム 買取', 'らしんばん 買取 ゲーム機', 'らしんばん 買取 switch', 'らしんばん 通信買取', 'らしんばん なっとく買取'],
  openGraph: {
    images: ['/og.png'],
    title: 'らしんばんのゲーム買取｜本体・周辺機器546件の価格集計と送料無料の条件',
    description: 'らしんばんオンラインのゲーム本体・周辺機器の買取価格546件を集計し、他社と同日に比較しています。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

// 「TVゲーム本体・サプライ」546件の価格帯（2026-12-20 取得）
const priceBands = [
  { band: '1,000円未満', count: 264 },
  { band: '1,000〜4,999円', count: 116 },
  { band: '5,000〜19,999円', count: 125 },
  { band: '20,000円以上', count: 41 },
];

const compareRows = [
  { model: 'Switch 2（日本語・国内専用）', ls: '37,000円', sg: '37,000円', tk: '35,000円' },
  { model: 'Switch 2（多言語対応）', ls: '45,000円', sg: '60,000円', tk: '48,000円' },
  { model: 'Switch 有機ELモデル（ホワイト）', ls: '17,000円', sg: '16,000円', tk: '17,500円（色の指定なし）' },
  { model: 'PS5 初期型（CFI-1000A01）', ls: '32,000円', sg: '52,000円', tk: '40,000円' },
  { model: 'PS5 slim（CFI-2000A01）', ls: '43,000円', sg: '68,000円', tk: '58,000円' },
  { model: 'PS5 Pro（CFI-7000B01）', ls: '90,000円', sg: '130,000円', tk: '120,000円' },
];

const freeShipping = [
  { item: '合計買取点数（女性向同人誌・全年齢向書籍を除く）', cond: '30点以上（成年向コミックスは対象）' },
  { item: 'フィギュア15cm以上（プライズ含む）', cond: '5点以上' },
  { item: 'ゲームソフト（Switch／PS5／PS4／PCゲーム）', cond: '5点以上' },
  { item: 'なっとく買取価格（見積金額）', cond: '8,000円以上' },
];

const features = [
  { title: 'アニメグッズの買取店が、ゲームも通信買取で受け付けています', description: 'らしんばんはフィギュア・アクスタなどのアニメグッズや同人誌の買取・販売で知られる株式会社らしんばんのお店です。オンライン買取には「ゲーム」の区分があり、TVゲーム本体・サプライ、TVゲームソフト、PCゲームの3つに分かれています。' },
  { title: '「なっとく買取」は登録した日の価格を10日間保証', description: '買取価格を検索して商品を登録すると、登録した日の価格が保証されます。保証の有効期限は申し込み日から10日間で、店舗に持ち込む場合のみ7日間です。欠品や目立つ傷・汚れがある場合は減額の対象になります。' },
  { title: '条件を満たせば送料無料、振込手数料はらしんばん負担', description: 'ゲームソフト5点以上、または見積金額8,000円以上など、4つの条件のいずれかに当てはまると送料が無料になります。買取代金は銀行振込で、振込手数料はらしんばんが負担します。' },
  { title: 'ゲーム本体・周辺機器の価格一覧を公開', description: '価格一覧の「TVゲーム本体・サプライ」には546件が掲載されています（2026年12月20日時点）。うち252件はamiiboで、Switch 2・PS5・PS4 Proなどの本体や限定版も含まれます。' },
];

const flow = [
  '会員登録（らしんばんオンライン）',
  '「なっとく買取」なら価格を検索して商品を登録（「おまかせ買取」は登録不要）',
  '査定金額の承諾方法を選ぶ（自動認証あり＝査定完了後すぐ振込／自動認証なし＝結果を確認してから承諾）',
  '集荷の手配（初回は佐川急便の「らくらく集荷手配」のみ。2回目以降は営業所・コンビニからの自主発送も可）',
  '買取申込書（18歳未満・高校生以下は保護者同意書も）を同封して発送',
  '到着時・査定完了時にメールで連絡（e-kaitori@lashinbang.co.jp）→ 振込',
];

const cautions = [
  { reason: '現行機の価格は他社より低めの機種があります', fact: '当サイトが2026年12月20日に6機種を比べたところ、らしんばんの買取価格はSwitch 2の日本語・国内専用が駿河屋と同額、有機ELモデル（ホワイト）が駿河屋より1,000円高い一方、PS5の3機種は駿河屋より20,000〜40,000円低い結果でした。PS5を売る場合は他社との比較をおすすめします。' },
  { reason: '承諾の連絡をしないと3日で入金に進みます', fact: '「自動認証なし」を選んでも、査定結果の通知から3日間承諾の連絡がない場合は、同意したものとして入金されます。「自動認証あり」を選んだ場合や承諾した後は、キャンセルできません。' },
  { reason: '一部だけのキャンセルはできず、返送料は自己負担です', fact: '買取をキャンセルする場合は、送った品物すべてが返送されます（一部キャンセル不可）。返送料は利用者の負担です。また、「おまかせ買取」は合計金額のみの案内で、商品ごとの査定金額は伝えられません。' },
  { reason: 'ゲーム機は初期化とアカウント解除をしてから送ります', fact: '公式の「高く売るコツ」では、ゲーム機本体の個人情報が初期化されていないと確認の連絡やデータ消去の作業が発生し、パスワードが設定されたままでは買取を断る場合もあると案内しています。PlayStationは本体の初期化の前に、機器認証の解除を求めています。' },
];

const faqs = [
  { q: 'らしんばんでゲームは買い取ってもらえますか？', a: 'はい。らしんばんオンラインの買取には「ゲーム」の区分があり、TVゲーム本体・サプライ、TVゲームソフト、PCゲームを受け付けています。TVゲーム本体・サプライの価格一覧には546件が掲載されています（2026年12月20日確認）。' },
  { q: 'らしんばんのSwitch 2の買取価格はいくらですか？', a: '2026年12月20日の価格一覧では、Switch 2（日本語・国内専用）とマリオカート ワールド セット・選べるソフト セット・スプラトゥーン レイダース セットが37,000円、ゼルダの伝説 40周年 アニバーサリーエディションが40,000円、多言語対応が45,000円でした。' },
  { q: '送料は無料になりますか？', a: '合計買取点数30点以上（女性向同人誌・全年齢向書籍を除く）、フィギュア15cm以上5点以上、ゲームソフト（Switch／PS5／PS4／PCゲーム）5点以上、なっとく買取の見積金額8,000円以上のいずれかに当てはまる場合は送料無料です。登録した商品が同梱されていない場合は送料が利用者負担になります。' },
  { q: '査定にはどのくらいかかりますか？', a: '公式の案内では、なっとく買取は荷物の到着から最短当日に査定結果を連絡するとしています。おまかせ買取は到着から査定完了まで数日程度で、サービス案内のページには遅延が発生している旨の告知も掲載されています（2026年12月20日確認）。' },
  { q: '運営会社はどこですか？', a: '株式会社らしんばんです。古物商許可は東京都公安委員会 第305500206246号です（らしんばんオンライン買取ページの表記・2026年12月20日確認）。' },
  { q: '18歳未満でも買取を利用できますか？', a: '18歳未満または高校生以下の方は、保護者同意書を同封すれば利用できます。保護者同意書は公式サイトからダウンロードして印刷します。' },
];

const th = { color: 'var(--color-deep-blue)' } as const;
const rowBorder = { borderColor: 'rgba(0,0,0,0.06)' } as const;

export default function LashinbangReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": TITLE, "datePublished": "2026-12-20", "dateModified": "2026-12-20", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <Breadcrumb items={[{ name: 'レビュー', href: '/' }, { name: 'らしんばん' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="tag-pill text-xs" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>アニメグッズ・ゲーム・通信買取</span>
            <span className="tag-pill text-xs" style={{ background: 'rgba(59,130,246,0.2)', color: '#93C5FD' }}>2026年12月20日 更新</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            らしんばんのゲーム買取<span className="text-base md:text-lg font-normal ml-2" style={{ color: '#CBD5E1' }}>価格546件の集計と送料無料の条件</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            らしんばんは、アニメグッズ・同人誌の買取で知られるお店ですが、オンライン買取（通信買取）ではゲーム機・周辺機器・ゲームソフトも受け付けています。当サイトでは、公式の価格一覧「TVゲーム本体・サプライ」546件を集計し、同じ日に駿河屋・トイズキングの価格と比べました（{CHECKED}確認）。
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={KAITORI_URL} target="_blank" rel="noopener noreferrer nofollow" className="btn-primary py-2.5 px-6">
              らしんばんオンライン買取を見る
            </a>
            <Link href="/" className="btn-outline py-2.5 px-6" style={{ borderColor: 'rgba(255,255,255,0.3)', color: '#FFFFFF' }}>
              ランキングに戻る
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="glass-card p-6" style={{ borderLeft: '4px solid var(--color-electric-green)' }}>
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>結論：グッズやSwitch系と一緒に送るなら候補、PS5単体は他社と比較を</h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              らしんばんのオンライン買取は、<strong>ゲームソフト5点以上や見積8,000円以上などで送料無料</strong>、<strong>登録した日の価格を10日間保証</strong>する「なっとく買取」があり、アニメグッズとゲームをまとめて送れます。当サイトの{CHECKED}の比較では、<strong>Switch 2（日本語・国内専用）と有機ELモデルは駿河屋と同水準</strong>でしたが、<strong>PS5の3機種は駿河屋より20,000円以上低い</strong>結果でした。PS5は<Link href="/hardware/ps5/" style={{ color: 'var(--color-electric-green)' }}>PS5の買取価格比較</Link>で他社と比べてから送ることをおすすめします。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />らしんばんのゲーム買取の4つの特徴</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((f) => (
              <div key={f.title} className="glass-card p-5">
                <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>{f.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Switch 2・PS5・有機ELモデルの買取価格を3社で比較（{CHECKED}）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <thead>
                <tr className="border-b" style={rowBorder}>
                  <th className="text-left py-2 pr-4" style={th}>機種</th>
                  <th className="text-left py-2 pr-4" style={th}>らしんばん</th>
                  <th className="text-left py-2 pr-4" style={th}>駿河屋</th>
                  <th className="text-left py-2" style={th}>トイズキング（上限）</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.model} className="border-b" style={rowBorder}>
                    <td className="py-2 pr-4 whitespace-nowrap">{r.model}</td>
                    <td className="py-2 pr-4">{r.ls}</td>
                    <td className="py-2 pr-4">{r.sg}</td>
                    <td className="py-2">{r.tk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs mt-3 leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              出典：<a href={HW_LIST_URL} target="_blank" rel="nofollow noopener" className="underline">らしんばんオンライン 買取「TVゲーム本体・サプライ」</a>／<a href="https://www.suruga-ya.jp/kaitori/" target="_blank" rel="nofollow noopener" className="underline">駿河屋 買取検索</a>（型番で検索した買取価格）／<a href="https://www.toysking.jp/archive/game.html" target="_blank" rel="nofollow noopener" className="underline">トイズキング ゲーム買取ページ</a>の価格表（買取上限。価格更新日は2026年11月28日〜12月14日）。3社とも{CHECKED}に当サイトが取得しました。各社で価格の前提（状態・付属品）が異なるため、目安としてご覧ください。トイズキングの詳細は<Link href="/review/toysking/" style={{ color: 'var(--color-electric-green)' }}>トイズキングのゲーム買取</Link>にまとめています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />「TVゲーム本体・サプライ」546件の価格帯</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <thead>
                <tr className="border-b" style={rowBorder}>
                  <th className="text-left py-2 pr-4" style={th}>買取価格</th>
                  <th className="text-left py-2" style={th}>件数</th>
                </tr>
              </thead>
              <tbody>
                {priceBands.map((b) => (
                  <tr key={b.band} className="border-b" style={rowBorder}>
                    <td className="py-2 pr-4">{b.band}</td>
                    <td className="py-2">{b.count}件</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-sm mt-4 leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              546件の中央値は1,000円、最低50円、最高90,000円（PS5 Pro 本体 CFI-7000B01）でした。次いでPS5 Pro（CFI-7100B01）80,000円、PS4 20周年アニバーサリー エディション 75,000円、PS5 デジタル・エディション 30周年アニバーサリー リミテッドエディション 特別セット 50,000円が続きます。件数の約半分（252件）はamiiboで、1,000円未満の商品が多いのはこのためです。
            </p>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              出典：<a href={HW_LIST_URL} target="_blank" rel="nofollow noopener" className="underline">らしんばんオンライン 買取「TVゲーム本体・サプライ」</a>の全6ページ（{CHECKED}取得・当サイトが集計）。価格は日々変わります。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />送料が無料になる条件（いずれか1つ）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                {freeShipping.map((f) => (
                  <tr key={f.item} className="border-b" style={rowBorder}><th className="text-left py-2 pr-4 align-top" style={th}>{f.item}</th><td className="py-2">{f.cond}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              登録した申し込み商品が同梱されていない場合は、送料が利用者負担になります。出典：<a href={INFO_URL} target="_blank" rel="nofollow noopener" className="underline">【なっとく買取】サービス案内</a>（{CHECKED}確認）
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />通信買取の流れ</h2>
          <div className="glass-card p-6">
            <ol className="space-y-2 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
              {flow.map((s) => <li key={s}>{s}</li>)}
            </ol>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              出典：<a href={INFO_URL} target="_blank" rel="nofollow noopener" className="underline">【なっとく買取】サービス案内</a>・<a href={FAQ_URL} target="_blank" rel="nofollow noopener" className="underline">よくあるご質問</a>（{CHECKED}確認）
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ご利用前の4つの注意点</h2>
          <div className="space-y-4">
            {cautions.map((r, i) => (
              <div key={i} className="glass-card p-5">
                <h3 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>ポイント{i + 1}：{r.reason}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>{r.fact}</p>
              </div>
            ))}
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：<a href={FAQ_URL} target="_blank" rel="nofollow noopener" className="underline">よくあるご質問</a>・<a href={HOWTO_URL} target="_blank" rel="nofollow noopener" className="underline">オンライン買取で早く、高く売る為のコツ</a>・当サイトの価格比較（{CHECKED}）。初期化の手順は<Link href="/knowledge/data-delete/" style={{ color: 'var(--color-electric-green)' }}>ゲーム機のデータ消去・初期化</Link>で解説しています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />店頭での買取</h2>
          <div className="glass-card p-6">
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              店舗に持ち込む場合も「なっとく買取」の価格保証を使えます（有効期限は7日間）。店舗によっては、買取の受付時間が営業時間より短く設定されています。当サイトで確認した例では、らしんばん仙台店は営業10:00〜20:00に対して買取受付10:00〜18:00、広島店は営業20:00までに対して買取受付11:00〜18:00でした（2026年11月24日確認）。詳しくは<Link href="/area/sendai/" style={{ color: 'var(--color-electric-green)' }}>仙台のゲーム買取店</Link>・<Link href="/area/hiroshima/" style={{ color: 'var(--color-electric-green)' }}>広島のゲーム買取店</Link>をご覧ください。
            </p>
          </div>
        </section>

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

        <section style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--color-accent-soft-weak)', borderRadius: '12px', borderLeft: '3px solid var(--color-electric-green)' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>関連記事</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/review/toysking/" style={{ color: 'var(--color-electric-green)' }}>トイズキングのゲーム買取（買取上限価格49件の集計）</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/hardware/switch2/" style={{ color: 'var(--color-electric-green)' }}>Switch 2の買取価格比較</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/method/online/" style={{ color: 'var(--color-electric-green)' }}>ゲーム宅配買取の比較（送料・返送料・段ボール・査定日数）</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取価格インデックス（最終実測日を記載）</Link></li>
          </ul>
        </section>

        <AuthorBox />
      </div>
    </>
  );
}
