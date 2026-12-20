import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox'

// 2026-12-21 新設（拡張ルーチン 深夜2時の回・KW「ワンダーグー 買取」）。
// 事実は WonderGOO 公式サイト（買取情報・買取情報：ゲーム・週間買取情報ランキング・店舗一覧・店舗検索・お知らせ）と REXT 株式会社の会社案内を 2026-12-21 に確認したもののみ。
// 買取価格は公式の「週間買取情報ランキング」（2026/12/18 更新・Aランクの買取価格）の掲載品を当サイトで集計。生データは kw-expansion/gamekaitori-biyori/raw/20261221n2/。
// 比較の駿河屋・トイズキングは 2026-12-20 に当サイトが取得した値（/review/toysking/ と同じデータ）。口コミ・★は掲載しない。

const CHECKED = '2026年12月21日';
const OFFICIAL = 'https://www.wonder.co.jp/';
const USED_URL = 'https://www.wonder.co.jp/benefit/used/';
const USEDGAME_URL = 'https://www.wonder.co.jp/benefit/usedgame/';
const RANK_URL = 'https://www.wonder.co.jp/used/ranking/';
const SHOP_URL = 'https://www.wonder.co.jp/shop/';
const SEARCH_URL = 'https://www.wonder.co.jp/shop/search/?s=1&i=1';
const TEL_URL = 'https://www.wonder.co.jp/event/detail?id=2275';
const REXT_URL = 'https://www.rext.jp/company/';

const TITLE = 'ワンダーグー（WonderGOO）のゲーム買取｜公式の買取価格874件の集計とゲーム買取ができる32店舗【2026年12月】';

export const metadata: Metadata = {
  title: TITLE,
  description:
    'WonderGOOのゲーム買取を、公式の週間買取ランキング874件の集計と駿河屋・トイズキングとの比較で解説しています。ゲーム買取ができる32店舗、買取は店頭のみで電話では価格を答えていない点も公式で確認しました。',
  keywords: ['ワンダーグー 買取', 'WonderGOO 買取', 'ワンダーグー ゲーム 買取', 'ワンダーグー 買取価格', 'ワングー 買取'],
  openGraph: {
    images: ['/og.png'],
    title: 'ワンダーグー（WonderGOO）のゲーム買取｜買取価格の集計と対応店舗',
    description: 'WonderGOOの週間買取ランキング874件を集計し、駿河屋・トイズキングと比較しています。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

// 週間買取情報ランキング「本体」200件の機種別集計（2026/12/18 更新分・2026-12-21 取得）
const hwStats = [
  { model: 'Switch 2', count: 4, min: '35,000円', median: '35,000円', max: '35,000円' },
  { model: 'Switch 有機ELモデル', count: 3, min: '15,000円', median: '16,000円', max: '16,000円' },
  { model: 'Switch（有機EL・Lite以外）', count: 10, min: '10,000円', median: '12,000円', max: '15,000円' },
  { model: 'Switch Lite', count: 7, min: '11,000円', median: '11,000円', max: '15,000円' },
  { model: 'PS5', count: 7, min: '30,000円', median: '40,000円', max: '120,000円' },
  { model: 'PS4', count: 15, min: '10,000円', median: '10,000円', max: '70,000円' },
  { model: '3DS・2DS（New・LLを含む）', count: 90, min: '10,000円', median: '15,000円', max: '40,000円' },
  { model: 'PS Vita', count: 47, min: '9,000円', median: '12,000円', max: '20,000円' },
  { model: 'DS（DS Lite・DSi・DSi LL）', count: 12, min: '8,000円', median: '15,000円', max: '20,000円' },
  { model: 'Xbox・その他', count: 5, min: '10,000円', median: '14,000円', max: '30,000円' },
];

// 週間買取情報ランキング（ソフト）の集計
const softStats = [
  { genre: 'Nintendo Switch', count: 385, range: '2,000〜23,100円', median: '3,000円', over5000: 44 },
  { genre: 'PS5', count: 171, range: '2,000〜37,600円', median: '3,000円', over5000: 30 },
  { genre: 'PS4', count: 118, range: '2,000〜15,000円', median: '2,000円', over5000: 9 },
];

// 同日に近い3社比較（WonderGOO=週間買取情報ランキング 2026/12/18 更新・12/21 取得／駿河屋=公式買取検索 12/20 取得／トイズキング=公式価格表の買取上限 12/20 取得）
const compareRows = [
  { model: 'Switch 2（日本語・国内専用）', wg: '35,000円', sg: '37,000円', tk: '35,000円' },
  { model: 'Switch 有機ELモデル（ホワイト）', wg: '15,000円', sg: '16,000円', tk: '17,500円（色の指定なし）' },
  { model: 'PS5 slim（CFI-2000A01）', wg: '55,000円', sg: '68,000円', tk: '58,000円' },
  { model: 'PS5 Pro（CFI-7000B01）', wg: '120,000円', sg: '130,000円', tk: '120,000円' },
];

const features = [
  { title: 'REXT株式会社が運営する複合店です', description: 'WonderGOOの公式サイトの著作権表示はREXT, Inc.で、会社概要のリンク先はREXT株式会社の会社案内です。REXTの会社案内によると、株式会社ワンダーコーポレーションなど小売3社は2022年6月の再編でREXT株式会社に統合されています。同社はリユース店のWonderREX（ワンダーレックス）も運営しています。' },
  { title: 'ゲーム買取ができるのは32店舗です', description: '公式の店舗検索で「ゲーム（販売・買取）」を指定すると32件が表示されます（茨城15・千葉7・栃木6・埼玉2・岩手1・福島1）。店舗一覧に載っているWonderGOOは37店舗で、群馬（富岡）・東京（瑞江）・神奈川（下瀬谷）・愛知（名古屋大須）の4店は「ゲーム（販売）」のみです。' },
  { title: '公式に週間の買取価格ランキングがあります', description: '「週間買取情報ランキング」にSwitch・PS5・PS4のソフトと本体の買取価格が掲載されています（2026年12月18日更新）。傷のないAランクの価格で、店舗によって異なる場合があり、一部店舗では統一価格での買取を実施していると注記されています。' },
  { title: 'ゲームは「買取強化ジャンル」の一つです', description: '買取情報ページでは、ゲーム・フィギュア・トレカ・金を買取強化ジャンルとしています。一方、ブランド品・カメラ・楽器・中古本・ボードゲーム・CD／レコードなどは買取を終了したと案内しています。' },
];

const cautions = [
  { reason: '買取は店頭への持ち込みです', fact: '公式の買取情報ページで案内されているのは店頭買取の流れ（店舗へ持ち込み→預かり→査定→その場で現金払い）で、宅配買取・出張買取の案内は見当たりませんでした（2026年12月21日確認）。1点から買い取るとしています。' },
  { reason: '電話では買取価格を答えていません', fact: '2026年4月1日のお知らせで、電話での買取価格の問い合わせは受け付けておらず、店頭で確認するよう案内しています。事前に価格の目安を知りたい場合は、週間買取情報ランキングを確認する方法になります。' },
  { reason: '本人確認書類の条件が変わっています', fact: '2025年12月1日以降、学生証・健康保険証・住基カードは本人確認書類として使えなくなりました。運転免許証・マイナンバーカード・健康保険の資格確認書（住所記載のあるもの）・パスポート（住所記載欄がない場合は補助書類が必要）などが使えます。' },
  { reason: '未成年は条件があります', fact: '小学生以下は保護者と一緒に来店し、保護者のポイントカードと本人確認書類が必要です。中学生・高校生など18歳未満は承諾書を持参し、店舗から保護者に電話で確認します。18歳の高校生も承諾書が必要です。' },
];

const faqs = [
  { q: 'ワンダーグーでゲームは買い取ってもらえますか？', a: 'はい。公式の買取情報ページで、ゲームは買取強化ジャンルとされ、Switch・PS5などの最新ゲームからレトロゲームまで買い取ると案内されています。ただし、買取対象は店舗によって異なり、公式の店舗検索で「ゲーム（販売・買取）」に該当するのは32店舗です（2026年12月21日確認）。' },
  { q: 'Switch 2の買取価格はいくらですか？', a: '公式の週間買取情報ランキング（2026年12月18日更新）では、Switch 2本体（国内）が35,000円で、マリオカートワールドセットなどのセット品も35,000円でした。傷のないAランクの価格で、店舗により異なる場合があります。同時期の駿河屋は日本語・国内専用で37,000円でした（2026年12月20日取得）。' },
  { q: '宅配買取はありますか？', a: '公式の買取情報ページで案内されているのは店頭買取のみで、宅配買取の案内は見当たりませんでした（2026年12月21日確認）。郵送で売りたい場合は、ゲームの宅配買取を受け付けている他社を検討することになります。' },
  { q: '電話で買取価格を聞けますか？', a: '聞けません。公式のお知らせ（2026年4月1日）で、商品の状態や価格の変動があるため、電話での買取価格の問い合わせは受け付けていないと案内しています。' },
  { q: 'ワンダーレックスとは同じ会社ですか？', a: 'はい。どちらもREXT株式会社が運営しています。ただし、ワンダーレックスはリユース店、WonderGOOはゲーム・本・CDなどの販売とゲーム・トレカ等の買取を行う店舗で、買取の対象や店舗は異なります。' },
  { q: '他の買取店と比べて高いですか？', a: '当サイトが4機種で比べたところ、WonderGOOの買取価格は駿河屋より1,000〜13,000円低く、トイズキングの買取上限とはSwitch 2とPS5 Proが同額、有機ELモデルとPS5 slimは低い結果でした。WonderGOOはAランク（傷なし）の価格、トイズキングは状態の条件つきの上限で、前提が異なります。' },
];

const th = { color: 'var(--color-deep-blue)' } as const;
const rowBorder = { borderColor: 'rgba(0,0,0,0.06)' } as const;

export default function WondergooReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": TITLE, "datePublished": "2026-12-21", "dateModified": "2026-12-21", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <Breadcrumb items={[{ name: 'レビュー', href: '/' }, { name: 'ワンダーグー' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="tag-pill text-xs" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ゲーム・店頭買取</span>
            <span className="tag-pill text-xs" style={{ background: 'rgba(59,130,246,0.2)', color: '#93C5FD' }}>2026年12月21日 更新</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ワンダーグー（WonderGOO）のゲーム買取<span className="text-base md:text-lg font-normal ml-2" style={{ color: '#CBD5E1' }}>買取価格の集計と対応店舗</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            WonderGOO（ワンダーグー）は、茨城県を中心に関東・東北・東海で展開する、ゲーム・本・CDなどの複合店です。当サイトでは、公式サイトの「週間買取情報ランキング」に載っているゲームの買取価格874件を集計し、ゲーム買取ができる店舗を公式の店舗検索で数えました（{CHECKED}確認）。
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={USEDGAME_URL} target="_blank" rel="noopener noreferrer nofollow" className="btn-primary py-2.5 px-6">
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
            <h2 className="font-bold mb-2" style={{ color: 'var(--color-deep-blue)' }}>結論：茨城・千葉・栃木の対応店舗の近くで、その場で現金化したい方向け</h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              WonderGOOのゲーム買取は<strong>店頭への持ち込みのみ</strong>で、ゲーム買取ができるのは<strong>32店舗（うち茨城15・千葉7・栃木6）</strong>です。公式の買取価格は、当サイトが比べた4機種すべてで<strong>駿河屋より1,000〜13,000円低い</strong>結果でした。近くに対応店舗があり、その場で現金化したい場合は候補になります。価格を優先する場合は、<Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>買取価格DB</Link>で他社と比べてから持ち込むことをおすすめします。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />WonderGOOのゲーム買取の4つの特徴</h2>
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
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Switch 2・PS5・有機ELモデルの買取価格を3社で比較</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <thead>
                <tr className="border-b" style={rowBorder}>
                  <th className="text-left py-2 pr-4" style={th}>機種</th>
                  <th className="text-left py-2 pr-4" style={th}>WonderGOO（Aランク）</th>
                  <th className="text-left py-2 pr-4" style={th}>駿河屋</th>
                  <th className="text-left py-2" style={th}>トイズキング（上限）</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.model} className="border-b" style={rowBorder}>
                    <td className="py-2 pr-4 whitespace-nowrap">{r.model}</td>
                    <td className="py-2 pr-4">{r.wg}</td>
                    <td className="py-2 pr-4">{r.sg}</td>
                    <td className="py-2">{r.tk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs mt-3 leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              出典：<a href={RANK_URL} target="_blank" rel="nofollow noopener" className="underline">WonderGOO 週間買取情報ランキング</a>（本体・2026年12月18日更新・{CHECKED}取得）／<a href="https://www.suruga-ya.jp/kaitori/" target="_blank" rel="nofollow noopener" className="underline">駿河屋 買取検索</a>（型番で検索した買取価格・2026年12月20日取得）／<Link href="/review/toysking/" className="underline">トイズキング</Link>の公式価格表（買取上限・2026年12月20日取得）。取得日が1日異なり、各社で価格の前提（状態・付属品）も違うため、目安としてご覧ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />公式の本体買取価格200件の機種別集計</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <thead>
                <tr className="border-b" style={rowBorder}>
                  <th className="text-left py-2 pr-4" style={th}>機種</th>
                  <th className="text-left py-2 pr-4" style={th}>件数</th>
                  <th className="text-left py-2 pr-4" style={th}>最低</th>
                  <th className="text-left py-2 pr-4" style={th}>中央値</th>
                  <th className="text-left py-2" style={th}>最高</th>
                </tr>
              </thead>
              <tbody>
                {hwStats.map((g) => (
                  <tr key={g.model} className="border-b" style={rowBorder}>
                    <td className="py-2 pr-4">{g.model}</td>
                    <td className="py-2 pr-4">{g.count}件</td>
                    <td className="py-2 pr-4">{g.min}</td>
                    <td className="py-2 pr-4">{g.median}</td>
                    <td className="py-2">{g.max}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-sm mt-4 leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              最高額はPS5 Pro（CFI-7000B01）の120,000円、次いでPS4 20周年アニバーサリーエディションの70,000円、PS5 slim（CFI-2000A01）の55,000円でした。件数が最も多いのは3DS・2DSの90件で、限定デザインの本体（Newニンテンドー3DS LL ハイラルエディション・ピカチュウ【イエロー】の40,000円など）が多く載っています。掲載されている本体はすべて8,000円以上で、価格の低い本体はランキングに載っていません。
            </p>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              出典：<a href={RANK_URL} target="_blank" rel="nofollow noopener" className="underline">WonderGOO 週間買取情報ランキング</a>「本体」（2026年12月18日更新・{CHECKED}取得・全200件を当サイトが機種別に集計）。「傷の無いAランクでの買取価格」「店舗により買取価格が異なる場合がございます」と注記されています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ソフトの買取価格674件の集計</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <thead>
                <tr className="border-b" style={rowBorder}>
                  <th className="text-left py-2 pr-4" style={th}>ランキング</th>
                  <th className="text-left py-2 pr-4" style={th}>掲載件数</th>
                  <th className="text-left py-2 pr-4" style={th}>価格の範囲</th>
                  <th className="text-left py-2 pr-4" style={th}>中央値</th>
                  <th className="text-left py-2" style={th}>5,000円以上</th>
                </tr>
              </thead>
              <tbody>
                {softStats.map((s) => (
                  <tr key={s.genre} className="border-b" style={rowBorder}>
                    <td className="py-2 pr-4">{s.genre}</td>
                    <td className="py-2 pr-4">{s.count}件</td>
                    <td className="py-2 pr-4">{s.range}</td>
                    <td className="py-2 pr-4">{s.median}</td>
                    <td className="py-2">{s.over5000}件</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-sm mt-4 leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              掲載されているソフトはすべて2,000円以上で、中央値はSwitch・PS5が3,000円、PS4が2,000円でした。人気上位にはマリオカート ワールド（4,000円）、マリオカート8 デラックス（2,200円）、大乱闘スマッシュブラザーズ SPECIAL（3,200円）などが並びます。高額なものはコレクターズエディションが中心で、PS5のメトロ2039 コレクターズエディションが37,600円、PS4ではゴジラ-GODZILLA-VSが15,000円でした。Switchのランキングには、Nintendo Switch 2 Editionのソフトも含まれています。
            </p>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
              出典：<a href={RANK_URL} target="_blank" rel="nofollow noopener" className="underline">WonderGOO 週間買取情報ランキング</a>（Switch・PS5・PS4・2026年12月18日更新・{CHECKED}取得・当サイトが集計）
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲーム買取ができる32店舗（公式の店舗検索）</h2>
          <div className="glass-card p-6 overflow-x-auto">
            <table className="w-full text-sm" style={{ color: 'var(--color-text-light)' }}>
              <tbody>
                <tr className="border-b" style={rowBorder}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={th}>東北（2）</th><td className="py-2">奥州水沢店（岩手）／いわき鹿島店（福島）</td></tr>
                <tr className="border-b" style={rowBorder}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={th}>茨城（15）</th><td className="py-2">北茨城店／日立田尻店／日立中央店／常陸大宮店／那珂店／ひたちなか店／水戸笠原店／鉾田店／PLUS＋鹿島店／石岡店／PLUS＋つくば店／ひたち野うしく店／PLUS＋守谷店／古河店／下館店</td></tr>
                <tr className="border-b" style={rowBorder}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={th}>栃木（6）</th><td className="py-2">大田原店／下野店／鹿沼店／真岡店／小山店／PLUS＋足利店</td></tr>
                <tr className="border-b" style={rowBorder}><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={th}>埼玉（2）</th><td className="py-2">本庄店／入間店</td></tr>
                <tr><th className="text-left py-2 pr-4 whitespace-nowrap align-top" style={th}>千葉（7）</th><td className="py-2">PLUS+千葉ニュータウン牧の原店／鎌ヶ谷店／八街店／富里店／成東店／PLUS＋茂原店／旭店</td></tr>
              </tbody>
            </table>
            <p className="text-xs mt-3 leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              富岡店（群馬）・瑞江店（東京）・下瀬谷店（神奈川）・名古屋大須店（愛知）は店舗検索の区分が「ゲーム（販売）」のみで、ゲームの買取店舗には含まれていません。出典：<a href={SEARCH_URL} target="_blank" rel="nofollow noopener" className="underline">WonderGOO 店舗検索「ゲーム（販売・買取）」</a>（32件）・<a href={SHOP_URL} target="_blank" rel="nofollow noopener" className="underline">店舗一覧</a>（{CHECKED}確認）。取り扱いは変わることがあるため、来店前に各店舗のページでご確認ください。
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
            出典：<a href={USED_URL} target="_blank" rel="nofollow noopener" className="underline">買取情報</a>・<a href={USEDGAME_URL} target="_blank" rel="nofollow noopener" className="underline">買取情報：ゲーム</a>・<a href={TEL_URL} target="_blank" rel="nofollow noopener" className="underline">お電話での在庫確認や買取価格のお問い合わせについて</a>・<a href={REXT_URL} target="_blank" rel="nofollow noopener" className="underline">REXT株式会社 会社案内</a>・<a href={OFFICIAL} target="_blank" rel="nofollow noopener" className="underline">公式トップ</a>（{CHECKED}確認）
          </p>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />こんな方におすすめ</h2>
          <div className="glass-card p-6">
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・茨城・千葉・栃木などの対応店舗の近くに住んでいて、その場で現金化したい方</li>
              <li>・限定デザインの3DSやPS Vitaなど、週間買取情報ランキングに載っている本体を売りたい方</li>
              <li>・ゲームとトレカ・フィギュアをまとめて持ち込みたい方</li>
            </ul>
            <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
              自宅から送って売りたい場合は<Link href="/method/online/" style={{ color: 'var(--color-electric-green)' }}>ゲーム宅配買取の比較</Link>、現行機の価格を比べるなら<Link href="/review/surugaya/" style={{ color: 'var(--color-electric-green)' }}>駿河屋</Link>や<Link href="/hardware/switch2/" style={{ color: 'var(--color-electric-green)' }}>Switch 2の買取価格比較</Link>もご覧ください。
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
            <li style={{ marginBottom: '0.5rem' }}><Link href="/review/wonderrex/" style={{ color: 'var(--color-electric-green)' }}>ワンダーレックス（同じREXT株式会社のリユース店）のゲーム買取</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/review/toysking/" style={{ color: 'var(--color-electric-green)' }}>トイズキングのゲーム買取（買取上限価格49件の集計）</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/area/saitama/" style={{ color: 'var(--color-electric-green)' }}>埼玉でゲームを売るならどこ？</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/price-index/" style={{ color: 'var(--color-electric-green)' }}>ゲーム買取価格インデックス（最終実測日を記載）</Link></li>
          </ul>
        </section>

        <AuthorBox />
      </div>
    </>
  );
}
