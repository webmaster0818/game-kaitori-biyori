import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox'

// 2026-12-20 新設（拡張ルーチン 深夜2時の回・KW「トイズキング 買取」）。
// 事実はトイズキング公式サイト（ゲーム買取ページ・宅配キット・注意喚起・店舗一覧の公式データ・法人向けページ）を 2026-12-20 に確認したもののみ。
// 買取価格はゲーム買取ページが読み込む公式の価格表データ（49件・各商品の価格更新日つき）を当サイトで集計。
// 比較の駿河屋は公式買取検索、らしんばんは公式オンライン買取の価格一覧を同日に実測。生データは kw-expansion/gamekaitori-biyori/raw/20261220n2/。
// 公式ページの「買取実績」の金額は買取額か販売額かを公式の記載で判別できないため掲載しない。口コミ・★は掲載しない。

const CHECKED = '2026年12月20日';
const OFFICIAL = 'https://www.toysking.jp/';
const GAME_URL = 'https://www.toysking.jp/archive/game.html';
const KIT_URL = 'https://www.toysking.jp/takuhaikit.html';
const SHOP_URL = 'https://www.toysking.jp/archive/shop.html';
const BTOB_URL = 'https://lp.toysking.jp/btob.php';
const ATTN_URL = 'https://www.toysking.jp/attention.html';

const TITLE = 'トイズキングのゲーム買取｜買取上限価格49件の集計と駿河屋・らしんばんとの比較、出張・宅配・店頭の条件【2026年12月】';

export const metadata: Metadata = {
  title: TITLE,
  description:
    'おもちゃ買取のトイズキング（有限会社ヤマト）のゲーム買取を、公式の買取上限価格表49件の集計と、駿河屋・らしんばんとの同日比較（Switch 2・PS5・有機ELモデル）で解説しています。出張・宅配・店頭の受付条件と全国25店舗も公式情報（2026年12月20日確認）で整理しています。',
  keywords: ['トイズキング 買取', 'トイズキング ゲーム 買取', 'トイズキング 買取価格', 'トイズキング 店舗', 'トイズキング 宅配買取'],
  openGraph: {
    images: ['/og.png'],
    title: 'トイズキングのゲーム買取｜買取上限価格の集計と他社比較',
    description: 'トイズキングのゲーム買取上限価格49件を集計し、駿河屋・らしんばんと同日に比較しています。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

// 公式の価格表データ（ゲーム・49件）の機種別集計（2026-12-20 取得）
const genreStats = [
  { genre: 'Nintendo Switch（Switch 2 を含む）', count: 21, min: '2,100円', median: '12,000円', max: '48,000円' },
  { genre: 'PS5', count: 15, min: '31,000円', median: '40,000円', max: '130,000円' },
  { genre: '3DS', count: 8, min: '3,500円', median: '8,000円', max: '62,000円' },
  { genre: 'PS4', count: 3, min: '17,000円', median: '21,000円', max: '45,000円' },
  { genre: 'ゲーム機本体（その他）', count: 2, min: '13,000円', median: '54,000円', max: '95,000円' },
];

// 同日比較（トイズキング=公式価格表の買取上限〔括弧内は価格更新日〕／駿河屋=公式買取検索の買取価格／らしんばん=オンライン買取の価格一覧。いずれも 2026-12-20 取得）
const compareRows = [
  { model: 'Switch 2（日本語・国内専用）', tk: '35,000円（12/1）', sg: '37,000円', ls: '37,000円' },
  { model: 'Switch 2（多言語対応）', tk: '48,000円（12/1）', sg: '60,000円', ls: '45,000円' },
  { model: 'Switch 有機ELモデル', tk: '17,500円（11/28・色の指定なし）', sg: '16,000円（ホワイト）', ls: '17,000円（ホワイト）' },
  { model: 'PS5 初期型（CFI-1000A01）', tk: '40,000円（12/1）', sg: '52,000円', ls: '32,000円' },
  { model: 'PS5 slim（CFI-2000A01）', tk: '58,000円（12/14）', sg: '68,000円', ls: '43,000円' },
  { model: 'PS5 Pro（CFI-7000B01）', tk: '120,000円（11/28）', sg: '130,000円', ls: '90,000円' },
];

const features = [
  { title: 'おもちゃ買取の専門店がゲームも買い取っています', description: 'トイズキングは、フィギュア・プラモデル・鉄道模型などのおもちゃ買取を中心とする買取店です。ゲーム買取ページでは、PS5・Switch・Switch 2・PS4からファミコン・ネオジオ・PCエンジンなどのレトロゲーム、携帯ゲーム機、ゲームソフトまでを買取対象に挙げています。' },
  { title: '出張・宅配・店頭・LINEの4つの方法', description: '公式サイトでは出張買取・宅配買取（自分の段ボールで送る方法と無料の宅配キット）・店頭買取・LINE買取を案内しています。出張買取は「日本国内なら全国どこでも無料」、宅配は送料がかからないと記載されています。' },
  { title: '全国25店舗（2026年12月20日時点）', description: '公式サイトの店舗一覧データには、北海道から福岡まで25店舗が掲載されています。買取センター型の店舗が中心で、仙台パルコ・有楽町マルイ・名古屋パルコの3店は買取の受付時間が12〜18時（最終受付17時30分）と、営業時間より短く設定されています。' },
  { title: '公式に買取上限価格の一覧があります', description: 'ゲーム買取ページには「超高額買取価格表」として49件の買取上限価格が掲載されています（各商品に価格の更新日つき）。封テープのある商品は新品未開封、それ以外は付属品がそろった美品での上限で、状態により前後すると注記されています。' },
];

const cautions = [
  { reason: '掲載価格は「上限」で、状態の条件があります', fact: '価格表の注記では、封テープなどがある商品は新品未開封での上限価格、それ以外は付属品がそろった美品での上限価格とされ、実際の状態により掲載価格から前後するとしています。また、価格表の掲載品は他の％アップキャンペーンやクーポンとの併用ができません。' },
  { reason: 'ゲーム機・ソフトは完動品に限られます', fact: 'ゲーム買取ページには「ゲーム機・ゲームソフトの買取につきましては、完動品に限ります」と記載されています。Wiiの本体は買取不可、ゲーミングチェアは箱入りの未開封品以外は買取不可です。一方、PlayStation Portalは開封済み・箱なしでも買取対象と追記されています。' },
  { reason: '価格の更新日は商品ごとに違います', fact: '49件の価格更新日は2026年5月31日〜12月14日で、12月に更新された商品は14件でした。とくにSwitch 2の本体（12月1日更新）と他社の最新価格を比べる場合は、日付の差に注意が必要です。' },
  { reason: '名前を使った詐欺サイトへの注意喚起が出ています', fact: '公式サイトでは、トイズキングの社名・ロゴ・商品画像を流用し、通常より大幅に安い価格で販売する詐欺サイトへの注意を呼びかけています。また、トイズキングの査定を「鑑定済み」などとうたう第三者の販売行為には関与していないと案内しています。' },
];

const faqs = [
  { q: 'トイズキングの運営会社はどこですか？', a: '公式の法人向けページに「トイズキングは有限会社ヤマトが提供する玩具の買取・販売を行うサービス」と記載されています。古物商許可は愛知県公安委員会 第541059903100号です（2026年12月20日確認）。' },
  { q: 'トイズキングでゲームは買い取ってもらえますか？', a: 'はい。公式のゲーム買取ページに、PS5・Nintendo Switch・Switch 2・PS4・Wii U・ゲームキューブ・ファミコン・スーパーファミコン・NINTENDO64・メガドライブ・セガサターン・ドリームキャスト・PCエンジン・ネオジオなどの据え置き機、3DS LL・PSP・ゲームボーイアドバンスなどの携帯ゲーム機、各種ゲームソフトが買取対象として掲載されています。ゲーム機・ソフトは完動品に限られます。' },
  { q: 'トイズキングのSwitch 2の買取価格はいくらですか？', a: '公式の価格表では、Switch 2の日本語・国内専用が35,000円、多言語対応が48,000円、ゼルダの伝説 40周年 アニバーサリーエディションが37,000円です（いずれも買取上限・2026年12月1日更新・2026年12月20日確認）。同日の駿河屋は日本語・国内専用37,000円、多言語対応60,000円でした。' },
  { q: '他の買取店と比べて高いですか？', a: '当サイトが2026年12月20日に6機種で比べたところ、トイズキングの買取上限は駿河屋より有機ELモデルで1,500円高く、それ以外の5機種では2,000〜12,000円低い結果でした。らしんばんと比べると、Switch 2の日本語・国内専用以外の5機種で高い結果でした。ただし、トイズキングの価格は状態の条件つきの上限です。' },
  { q: '店舗はどこにありますか？', a: '公式の店舗一覧データでは25店舗です（2026年12月20日確認）。北海道（札幌市東区）・東北（仙台市青葉区）・仙台パルコ・東京（台東区）・新宿・神南・江戸川・銀座・有楽町マルイ・調布・西東京（立川市）・関東（さいたま市見沼区）・神奈川（横浜市都筑区）・千葉（千葉市稲毛区）・中部（名古屋市中川区）・名古屋パルコ・名古屋千種・名古屋大須・関西（守口市）・大阪堺・心斎橋・兵庫（尼崎市）・岡山・広島・九州（福岡市博多区）です。' },
  { q: '宅配買取に送料はかかりますか？', a: '公式サイトでは「買取にかかる費用全て0円」「宅配の送料もかかりません」と案内しています。段ボールが手元にない場合は、無料の宅配キットを申し込めます。宅配キットは、発送後や取引完了前に重ねて申し込まないよう求められています。' },
];

const stores = [
  { area: '北海道・東北', list: '北海道買取センター（札幌市東区）／東北買取センター（仙台市青葉区）／仙台PARCO店※' },
  { area: '東京', list: '東京買取センター（台東区・秋葉原）／トイズキング＆リアクロ新宿店／神南店／銀座店／江戸川買取センター／有楽町マルイ店※／調布買取センター／西東京買取センター（立川市）' },
  { area: '関東（東京以外）', list: '関東買取センター（さいたま市見沼区）／神奈川買取センター（横浜市都筑区）／千葉買取センター（千葉市稲毛区）' },
  { area: '中部', list: '中部買取センター（名古屋市中川区）／名古屋PARCO店※／名古屋千種買取センター／名古屋大須買取センター' },
  { area: '関西', list: '関西買取センター（守口市）／大阪堺店／トイズキング＆リアクロ心斎橋店／兵庫買取センター（尼崎市）' },
  { area: '中国・九州', list: '岡山買取センター／広島買取センター／九州買取センター（福岡市博多区）' },
];

const th = { color: 'var(--color-deep-blue)' } as const;
const rowBorder = { borderColor: 'rgba(0,0,0,0.06)' } as const;

export default function ToyskingReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": TITLE, "datePublished": "2026-12-20", "dateModified": "2026-12-20", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <Breadcrumb items={[{ name: 'レビュー', href: '/' }, { name: 'トイズキング' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="tag-pill text-xs" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>おもちゃ・ゲーム・出張/宅配/店頭</span>
            <span className="tag-pill text-xs" style={{ background: 'rgba(59,130,246,0.2)', color: '#93C5FD' }}>2026年12月20日 更新</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            トイズキングのゲーム買取<span className="text-base md:text-lg font-normal ml-2" style={{ color: '#CBD5E1' }}>買取上限価格の集計と他社比較</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            トイズキングは、有限会社ヤマトが提供するおもちゃ・ホビーの買取サービスで、ゲーム機やゲームソフトも買取対象にしています。当サイトでは、公式サイトに掲載されているゲームの買取上限価格49件を集計し、同じ日に駿河屋・らしんばんの価格と比べました（{CHECKED}確認）。
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={GAME_URL} target="_blank" rel="noopener noreferrer nofollow" className="btn-primary py-2.5 px-6">
              公式のゲーム買取ページを見る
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
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>結論：レトロゲームやホビーとまとめて売るなら候補、現行機単体は他社との比較が必要</h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              トイズキングは<strong>出張買取が全国無料・宅配の送料も無料</strong>で、ファミコンやネオジオなどの<strong>レトロゲームからPS5・Switch 2まで</strong>を買取対象にしています。一方、当サイトが{CHECKED}に6機種を比べたところ、公式の<strong>買取上限は駿河屋より5機種で低く</strong>（有機ELモデルのみ高い）、らしんばんよりは5機種で高い結果でした。現行機を1台だけ売る場合は、<Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>買取価格DB</Link>で他社と比べてから申し込むことをおすすめします。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />トイズキングの4つの特徴</h2>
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
                  <th className="text-left py-2 pr-4" style={th}>トイズキング（上限・価格更新日）</th>
                  <th className="text-left py-2 pr-4" style={th}>駿河屋</th>
                  <th className="text-left py-2" style={th}>らしんばん</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.model} className="border-b" style={rowBorder}>
                    <td className="py-2 pr-4 whitespace-nowrap">{r.model}</td>
                    <td className="py-2 pr-4">{r.tk}</td>
                    <td className="py-2 pr-4">{r.sg}</td>
                    <td className="py-2">{r.ls}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs mt-3 leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              出典：<a href={GAME_URL} target="_blank" rel="nofollow noopener" className="underline">トイズキング ゲーム買取ページ</a>の価格表（買取上限。封テープのある商品は新品未開封、それ以外は付属品がそろった美品での上限）／<a href="https://www.suruga-ya.jp/kaitori/" target="_blank" rel="nofollow noopener" className="underline">駿河屋 買取検索</a>（型番で検索した買取価格）／<a href="https://shop.lashinbang.com/kaitori" target="_blank" rel="nofollow noopener" className="underline">らしんばんオンライン 買取</a>（TVゲーム本体・サプライの価格一覧）。3社とも{CHECKED}に当サイトが取得しました。各社で価格の前提（状態・付属品）が異なるため、目安としてご覧ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />公式の買取上限価格49件の機種別集計</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <thead>
                <tr className="border-b" style={rowBorder}>
                  <th className="text-left py-2 pr-4" style={th}>区分（公式の表記）</th>
                  <th className="text-left py-2 pr-4" style={th}>件数</th>
                  <th className="text-left py-2 pr-4" style={th}>最低</th>
                  <th className="text-left py-2 pr-4" style={th}>中央値</th>
                  <th className="text-left py-2" style={th}>最高</th>
                </tr>
              </thead>
              <tbody>
                {genreStats.map((g) => (
                  <tr key={g.genre} className="border-b" style={rowBorder}>
                    <td className="py-2 pr-4">{g.genre}</td>
                    <td className="py-2 pr-4">{g.count}件</td>
                    <td className="py-2 pr-4">{g.min}</td>
                    <td className="py-2 pr-4">{g.median}</td>
                    <td className="py-2">{g.max}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-sm mt-4 leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              最高額はPS5 Pro（CFI-7100B）の130,000円、次いでPS5 Pro（CFI-7000B01）の120,000円、ゲームボーイミクロ MOTHER3 デラックスボックスの95,000円でした。3DSは限定デザインの本体が中心で、newニンテンドー3DS LL スーパーファミコン エディションが62,000円です。Switchの区分にはSwitch 2のソフト5本（2,100〜3,500円）も含まれます。
            </p>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              出典：<a href={GAME_URL} target="_blank" rel="nofollow noopener" className="underline">トイズキング ゲーム買取ページ</a>が読み込む公式の価格表データ（{CHECKED}取得・全49件を当サイトが集計）。価格更新日は2026年5月31日〜12月14日です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />運営会社・買取方法（公式サイトより）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                <tr className="border-b" style={rowBorder}><th className="text-left py-2 pr-4 whitespace-nowrap" style={th}>運営</th><td className="py-2">有限会社ヤマト（法人向けページの記載）</td></tr>
                <tr className="border-b" style={rowBorder}><th className="text-left py-2 pr-4 whitespace-nowrap" style={th}>古物商許可</th><td className="py-2">愛知県公安委員会 第541059903100号</td></tr>
                <tr className="border-b" style={rowBorder}><th className="text-left py-2 pr-4 whitespace-nowrap" style={th}>買取方法</th><td className="py-2">出張買取／宅配買取（自分の段ボールで送る・無料宅配キット）／店頭買取／LINE買取</td></tr>
                <tr className="border-b" style={rowBorder}><th className="text-left py-2 pr-4 whitespace-nowrap" style={th}>費用</th><td className="py-2">「買取にかかる費用全て0円」「宅配の送料もかかりません」。出張買取は日本国内なら全国無料</td></tr>
                <tr className="border-b" style={rowBorder}><th className="text-left py-2 pr-4 whitespace-nowrap" style={th}>ゲームの条件</th><td className="py-2">完動品に限る。Wii本体は買取不可。ゲーミングチェアは箱入り未開封のみ。PlayStation Portalは開封・箱なしも可</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap" style={th}>問い合わせ</th><td className="py-2">中部買取センター 052-364-8855（10:00〜19:00・年中無休）／東京買取センター 03-5817-8666（メールが届かない場合の問い合わせ先）</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              出典：<a href={GAME_URL} target="_blank" rel="nofollow noopener" className="underline">ゲーム買取ページ</a>・<a href={KIT_URL} target="_blank" rel="nofollow noopener" className="underline">宅配キットのお求め</a>・<a href={BTOB_URL} target="_blank" rel="nofollow noopener" className="underline">法人向けページ</a>・<a href={OFFICIAL} target="_blank" rel="nofollow noopener" className="underline">公式トップ</a>（{CHECKED}確認）
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />店舗一覧（25店舗）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                {stores.map((s) => (
                  <tr key={s.area} className="border-b" style={rowBorder}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={th}>{s.area}</th><td className="py-2">{s.list}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs mt-3 leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              ※の3店は、買取の受付が12〜18時（最終受付17時30分）です。買取センターの多くは10:00〜19:00、リアクロ併設店と名古屋大須は11:00〜20:00の営業です。出典：<a href={SHOP_URL} target="_blank" rel="nofollow noopener" className="underline">トイズキング 店舗情報</a>が読み込む公式の店舗一覧データ（{CHECKED}取得）。来店前に各店の営業時間を公式でご確認ください。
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
            出典：<a href={GAME_URL} target="_blank" rel="nofollow noopener" className="underline">ゲーム買取ページ</a>・<a href={ATTN_URL} target="_blank" rel="nofollow noopener" className="underline">注意喚起</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />こんな方におすすめ</h2>
          <div className="glass-card p-6">
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・レトロゲームやゲーム機を、フィギュア・プラモデルなどのホビーとまとめて手放したい方</li>
              <li>・量が多く、自宅まで出張で査定に来てほしい方</li>
              <li>・限定デザインの3DSやPS5 Proなど、公式の価格表に載っている商品を売りたい方</li>
            </ul>
            <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
              現行機の価格を比べるなら<Link href="/review/surugaya/" style={{ color: 'var(--color-electric-green)' }}>駿河屋</Link>や<Link href="/hardware/switch2/" style={{ color: 'var(--color-electric-green)' }}>Switch 2の買取価格比較</Link>、アニメグッズと一緒に送るなら<Link href="/review/lashinbang/" style={{ color: 'var(--color-electric-green)' }}>らしんばんのゲーム買取</Link>もご覧ください。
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
            <li style={{ marginBottom: '0.5rem' }}><Link href="/review/lashinbang/" style={{ color: 'var(--color-electric-green)' }}>らしんばんのゲーム買取（本体・周辺機器546件の価格集計）</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/hardware/retro/" style={{ color: 'var(--color-electric-green)' }}>レトロゲーム機の買取</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/method/online/" style={{ color: 'var(--color-electric-green)' }}>ゲーム宅配買取の比較（送料・返送料・段ボール・査定日数）</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取価格インデックス（最終実測日を記載）</Link></li>
          </ul>
        </section>

        <AuthorBox />
      </div>
    </>
  );
}
