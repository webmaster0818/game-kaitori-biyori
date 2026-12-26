import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'アケコン（アーケードスティック）の買取価格｜駿河屋314件の機種別相場とゲオの比較【2026年12月14日実測】';
const DESCRIPTION =
  'アケコン（アーケードスティック・レバーレスコントローラー）の買取価格を、駿河屋の公式買取検索で2026年12月14日に314件確認し、対応機種別の中央値と主なモデルの価格をまとめました。ゲオ宅配の価格検索に掲載のあるモデルは両社を比較しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['アケコン 買取', 'アーケードスティック 買取', 'アケコン 買取価格', 'レバーレス 買取', 'ファイティングスティック 買取'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/arcade-stick/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const SURVEY_DATE = '2026年12月14日';
const SURUGAYA_LIST =
  'https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%A2%E3%83%BC%E3%82%B1%E3%83%BC%E3%83%89%E3%82%B9%E3%83%86%E3%82%A3%E3%83%83%E3%82%AF&restrict[]=hardsoft=%E5%91%A8%E8%BE%BA%E6%A9%9F%E5%99%A8&rankBy=purchase_price(int):descending';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html';
const GEO_SEARCH = 'https://buy.geo-online.co.jp/search/result/?word=%E3%82%A2%E3%83%BC%E3%82%B1%E3%83%BC%E3%83%89%E3%82%B9%E3%83%86%E3%82%A3%E3%83%83%E3%82%AF&sort=3';

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 駿河屋 公式買取検索（category=ゲーム・ハード/ソフト=周辺機器・価格の高い順）で
// 「アーケードスティック」「ファイティングスティック」「アーケードコントローラー」「レバーレス」「リアルアーケード」を2026-12-14 3時台に全ページ取得し、
// 商品名で重複を除いたうえで、音楽ゲーム用コントローラー・フライトスティック・交換用パーツ・ソフト同梱品などを除いた314件（価格の掲載271件・メールにてお見積43件）
const PRICED = 271;
const bands = [
  { label: '1,000円以下', count: 13 },
  { label: '1,001〜3,000円', count: 69 },
  { label: '3,001〜10,000円', count: 133 },
  { label: '10,001〜20,000円', count: 44 },
  { label: '20,001円以上', count: 12 },
];

// 対応機種（駿河屋の分類）別の中央値（価格の掲載がある商品）
const platforms = [
  { label: 'PS5', count: 39, priced: 26, median: 10000 },
  { label: 'PS4', count: 83, priced: 72, median: 6400 },
  { label: 'Xbox Series', count: 6, priced: 6, median: 7250 },
  { label: 'Xbox 360', count: 38, priced: 32, median: 4100 },
  { label: 'Nintendo Switch', count: 12, priced: 11, median: 3600 },
  { label: 'PS3', count: 73, priced: 68, median: 2850 },
];

// 主なモデル（駿河屋 12/14）。null は「メールにてお見積」
type Model = { name: string; maker: string; sg: number | null };
const models: Model[] = [
  { name: 'Razer Panthera Arcade Stick［RZ06-01690100-R3J1］（PS4）', maker: 'Razer', sg: 20000 },
  { name: 'hitBOX Ultra レバーレスゲームコントローラー（PS5/Xbox/NS/PC）', maker: 'hitBOX', sg: 19000 },
  { name: 'PDP VICTRIX PRO FS アーケード ファイトスティック［052-008-WH-JP］（PS5）', maker: 'PDP（Victrix）', sg: 15000 },
  { name: 'QANBA OBSIDIAN2 アーケードジョイスティック［Q7］（PS5）', maker: 'Qanba', sg: 15000 },
  { name: 'ギルティギア ストライヴ ファイティングスティックα（PS5/PS4/PC）', maker: 'HORI', sg: 14000 },
  { name: 'STREET FIGHTER6 ファイティングスティックα（PS5/PS4/PC）', maker: 'HORI', sg: 12000 },
  { name: 'Victrix レバーレス アーケードファイトスティック Pro FS 12（PS5）', maker: 'PDP（Victrix）', sg: 11000 },
  { name: 'TEKKEN8 ファイティングスティックα（PS5/PS4/PC）', maker: 'HORI', sg: 10000 },
  { name: 'Razer Kitsune 薄型レバーレスコントローラー［RZ06-05020100-R3A1］（PS5）', maker: 'Razer', sg: 10000 },
  { name: 'Mayflash ワイヤレスアーケードスティック F700（PS5）', maker: 'Mayflash', sg: 10000 },
  { name: 'ファイティングスティックα（PS5/PS4/PC）', maker: 'HORI', sg: 8000 },
  { name: '8BitDo Arcade Stick for Xbox', maker: '8BitDo', sg: 6000 },
  { name: 'NOLVA Mechanical All-Button ArcadeController（PS5/Win）', maker: 'HORI', sg: 5000 },
  { name: 'ファイティングスティックmini（PS4/PS3/PC）', maker: 'HORI', sg: 1700 },
];

// ゲオ宅配「買取価格検索」（アーケードスティック・アーケードコントローラー・レバーレス・NEOGEO などで検索・価格が高い順）12/14 で掲載のあった商品と、駿河屋の同じ商品
const geoRows = [
  { name: 'NACON DAIJA アーケードスティック', geo: '14,000円', sg: 'メールにてお見積', note: '駿河屋は価格の掲載なし' },
  { name: 'NEOGEO アーケードスティック Pro', geo: '8,000円', sg: '14,000円', note: '駿河屋が6,000円高い' },
  { name: 'NEOGEO アーケードスティック Pro クリスマス限定版', geo: '7,000円', sg: '29,000円', note: '駿河屋の商品名は「クリスマス限定版 2020」' },
  { name: 'NOLVA All-Button ArcadeController（PS5/PC）', geo: '7,000円', sg: '5,000円', note: 'ゲオが2,000円高い' },
];

const faqs = [
  { q: 'アケコンの買取価格はいくらですか？', a: '2026年12月14日に駿河屋の公式買取検索で確認したアケコン（アーケードスティック・レバーレスコントローラー）314件のうち、価格が掲載されていた271件の中央値は5,100円でした。3,001〜10,000円が133件で最も多く、最高はPS2用の「リアルアーケードPro. Special Edition」の37,000円です。' },
  { q: '高く売れるアケコンはどれですか？', a: '同日の駿河屋では、Razer Panthera Arcade Stick（PS4・20,000円）、hitBOX Ultra（19,000円）、Victrix Pro FS（PS5・15,000円）、QANBA OBSIDIAN2（15,000円）などが高めでした。対応機種別の中央値はPS5用が10,000円、PS4用が6,400円、PS3用が2,850円で、新しい機種に対応したモデルほど高い傾向です。' },
  { q: 'ゲオでアケコンは売れますか？', a: 'ゲオ宅配の買取価格検索では、12月14日時点でNACON DAIJA アーケードスティック（14,000円）、NEOGEO アーケードスティック Pro（8,000円）、NOLVA（7,000円）など数点の価格が掲載されていました。HORIのファイティングスティックαやRazer・Qanbaのモデルは検索結果に表示されませんでした。' },
  { q: '同じモデルでも価格が違うのはなぜですか？', a: '対応機種や版が違うと別の商品として扱われます。たとえば駿河屋では、リアルアーケードPro.V HAYABUSAのPS4/PS3/PC用は3,500円、Nintendo Switch用は11,000円でした。コラボモデルも価格が分かれ、Razer Kitsuneは通常モデル10,000円に対し、SF6 Chun-Li Editionは20,000円でした。' },
  { q: '箱がなくても売れますか？', a: '駿河屋の減額基準リストでは、箱（ケース）・説明書・動作に必要な付属品の欠品は大幅な減額対象とされています。アケコンはケーブルやレバーの交換パーツが付属するモデルもあるため、購入時の付属品をそろえてから査定に出すことをおすすめします。' },
];

export default function ArcadeStickPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'アケコン（アーケードスティック）の買取価格｜駿河屋314件の機種別相場とゲオの比較', datePublished: '2026-12-14', dateModified: '2026-12-14', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: 'アケコン 買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            アケコン（アーケードスティック）の買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の314件を対応機種別に集計し、ゲオと比較【{SURVEY_DATE}実測】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            アケコンの買取価格は、{SURVEY_DATE}の駿河屋の公式買取検索で、価格が掲載されていた271件の中央値が5,100円でした。PS5対応モデルの中央値は10,000円、PS3対応モデルは2,850円です。ゲオ宅配の価格検索で価格を確認できたアケコンは数点にとどまりました。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{SURVEY_DATE}（価格は同日に駿河屋の公式買取検索・ゲオ宅配の買取価格検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：中央値は5,100円、PS5対応モデルは1万円前後です</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>価格の分布：</span>駿河屋のアケコン314件のうち、価格の掲載は271件（中央値5,100円）、「メールにてお見積」は43件でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>対応機種による差：</span>PS5対応の中央値10,000円に対し、PS4対応は6,400円、PS3対応は2,850円でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>主なモデル：</span>Razer Panthera（PS4）20,000円、Victrix Pro FS（PS5）15,000円、ファイティングスティックα（PS5/PS4/PC）8,000円でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオとの比較：</span>両社に価格がある3商品のうち、NEOGEO アーケードスティック Pro は駿河屋、NOLVA はゲオが高い結果でした。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="distribution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />アケコンの買取価格の分布（駿河屋・{SURVEY_DATE}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している271件に占める割合</th></tr></thead>
              <tbody>
                {bands.map((b) => (
                  <tr key={b.label}>
                    <td className="font-bold text-sm">{b.label}</td>
                    <td className="text-sm">{b.count}件</td>
                    <td className="text-sm">{Math.round((b.count / PRICED) * 1000) / 10}%</td>
                  </tr>
                ))}
                <tr>
                  <td className="font-bold text-sm">メールにてお見積（価格の掲載なし）</td>
                  <td className="text-sm">43件</td>
                  <td className="text-sm">－</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索（ゲーム・周辺機器・価格の高い順）')}で「アーケードスティック」「ファイティングスティック」「アーケードコントローラー」「レバーレス」「リアルアーケード」を検索し、{SURVEY_DATE}に全件を取得。商品名の重複を除き、音楽ゲーム用コントローラー・フライトスティック・交換用パーツ・ソフト同梱品を除いた314件を集計しています。
          </p>
        </section>

        <section className="mb-12" id="platform">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />対応機種別の買取価格の中央値</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>対応機種（駿河屋の分類）</th><th>件数</th><th>価格の掲載</th><th>中央値</th></tr></thead>
              <tbody>
                {platforms.map((p) => (
                  <tr key={p.label}>
                    <td className="font-bold text-sm">{p.label}</td>
                    <td className="text-sm">{p.count}件</td>
                    <td className="text-sm">{p.priced}件</td>
                    <td className="text-sm">{yen(p.median)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>新しい機種に対応したモデルほど高い：</span>PS5対応の中央値（10,000円）は、PS3対応（2,850円）の約3.5倍でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>同じシリーズでも対応機種で差がある：</span>リアルアーケードPro.V HAYABUSAは、PS4/PS3/PC用が3,500円、Nintendo Switch用が11,000円でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>レバーレスは中央値8,500円：</span>商品名に「レバーレス」「All-Button」などが入るモデル33件（価格の掲載23件）の中央値は8,500円で、全体の中央値より高い結果でした。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索')}（{SURVEY_DATE}確認）。件数が5件以下の機種（Xbox One・PS2・ネオジオなど）は表から省いています。</p>
        </section>

        <section className="mb-12" id="models">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />主なモデルの買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（駿河屋の記載）</th><th>メーカー</th><th>買取価格</th></tr></thead>
              <tbody>
                {models.map((m) => (
                  <tr key={m.name}>
                    <td className="font-bold text-sm">{m.name}</td>
                    <td className="text-sm">{m.maker}</td>
                    <td className="text-sm">{m.sg === null ? 'メールにてお見積' : yen(m.sg)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            コラボモデルは通常モデルより高い例が見られました。ファイティングスティックαは通常モデル8,000円に対し、ギルティギア ストライヴ版14,000円・STREET FIGHTER6版12,000円・TEKKEN8版10,000円、Razer Kitsuneは通常モデル10,000円に対しSF6 Chun-Li Edition 20,000円・Cammy Edition 17,000円でした。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索')}（{SURVEY_DATE}確認）。メーカーは商品名・型番の表記によります。</p>
        </section>

        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオ宅配と駿河屋の比較</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品</th><th>ゲオ宅配</th><th>駿河屋</th><th>メモ</th></tr></thead>
              <tbody>
                {geoRows.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="text-sm">{r.geo}</td>
                    <td className="text-sm">{r.sg}</td>
                    <td className="text-xs">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            ゲオ宅配の買取価格検索で「アーケードスティック」「アーケードコントローラー」「レバーレス」「ファイティングスティック」「Kitsune」「hitBOX」などを検索したところ、価格が表示されたアケコンは上の4点と「レバーレスアーケードコントローラー ブラック」（4,000円）だけでした。HORIのファイティングスティックα・Razer・Qanba・Victrixのモデルは表示されませんでした。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(GEO_SEARCH, 'ゲオ宅配 買取価格検索')}・{ext(SURUGAYA_LIST, '駿河屋 公式買取検索')}（いずれも{SURVEY_DATE}確認）。ゲオは、商品の状態・在庫状況・更新のタイミングにより価格が変動する可能性があると案内しています。</p>
        </section>

        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />査定で減額される条件（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・箱（ケース）・説明書（解説書）または動作に必要な付属品機器が欠品している場合は、大幅な減額対象です。</li>
            <li>・同梱特典品のないものは減額対象です（コラボモデルの特典に注意が必要です）。</li>
            <li>・箱を開けるときにつく折れなど、通常の使用で自然につく傷みは減額対象外です（高額商品は少しの傷みでも減額される場合があります）。</li>
            <li>・古い商品の経年劣化は、減額対象とはなりません。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            パッド型のコントローラーの価格は<Link href="/knowledge/controller/" style={linkStyle}>ゲームコントローラーの買取相場</Link>、PS5本体と一緒に売る場合は<Link href="/hardware/ps5/" style={linkStyle}>PS5の買取価格</Link>をご覧ください。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_RULES, '駿河屋 減額基準リスト')}（{SURVEY_DATE}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details key={i} className="faq-item">
                <summary>{faq.q}</summary>
                <div className="faq-answer">{faq.a}</div>
              </details>
            ))}
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })) }) }} />
        </section>

        <section className="mt-12">
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>関連記事</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/knowledge/controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲームコントローラーの買取相場</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>Joy-Con・DualSenseなど</p>
            </Link>
            <Link href="/hardware/gamecube-controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲームキューブコントローラーの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>ゲオと駿河屋の比較</p>
            </Link>
            <Link href="/hardware/ps5/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>型番別の本体価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
