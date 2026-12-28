import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'PS2ソフトの買取価格｜駿河屋6,284件の価格分布と高く売れるソフト【2026年12月12日実測】';
const DESCRIPTION =
  'PS2（プレイステーション2）ソフトの買取価格を、駿河屋の公式買取検索で2026年12月12日に6,284件確認し、価格帯ごとの件数と上位のソフトをまとめました。人気タイトルの通常版と限定版の価格差も比較しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ps2 ソフト 買取', 'ps2 ソフト 買取価格', 'プレステ2 ソフト 買取', 'ps2 ソフト 高く売れる', 'ps2 ソフト プレミア'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/ps2-soft/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const SURVEY_DATE = '2026年12月12日';
const SURUGAYA_LIST =
  'https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PS2&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html';
const GEO_RETRO = 'https://buy.geo-online.co.jp/retrogamesoft/';

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 駿河屋 公式買取検索（category=ゲーム・検索語「PS2」・ハード/ソフト=ソフト・価格の高い順）を2026-12-12 2時台に全ページ取得（6,375件）。
// 種類が「PS2ソフト」の6,284件のうち、価格の掲載が3,730件・「メールにてお見積」が2,554件
const PRICED = 3730;
const bands = [
  { label: '300円', count: 221 },
  { label: '301〜500円', count: 524 },
  { label: '501〜1,000円', count: 866 },
  { label: '1,001〜3,000円', count: 1412 },
  { label: '3,001〜10,000円', count: 583 },
  { label: '10,001円以上', count: 124 },
];

// 発売日の記載がある市販品のうち価格の高い順（体験版・懸賞品・海外版・未開封指定の商品は除く）
const top = [
  { title: 'ペルソナ3フェス［通常版］コナミスタイル特別版', release: '2007/04/19', price: 89000, unopened: 110400 },
  { title: '雪ん娘大旋風 ～さゆきとこゆきのひえひえ大騒動～', release: '2008/12/18', price: 67000, unopened: 82400 },
  { title: 'ペルソナ3 コナミスタイル限定版', release: '2006/07/13', price: 61000, unopened: 67100 },
  { title: 'Rez 完全陶酔キット', release: '2001/11/22', price: 57000, unopened: 70100 },
  { title: 'KING’S FIELD ～DARK SIDE BOX～', release: '2007/01/25', price: 54000, unopened: 59400 },
  { title: 'バイオハザード5周年記念スペシャルパッケージ ナイトメア リターンズ', release: '2001/03/22', price: 40000, unopened: 48800 },
  { title: '悪代官3［PlayStation2 The Best］', release: '2009/02/26', price: 40000, unopened: 50000 },
  { title: '電車でGO! 旅情編［コントローラ同梱セット］', release: '2003/04/24', price: 39000, unopened: 42900 },
  { title: '探偵 神宮寺三郎 Innocent Black コナミスタイル特別版', release: '2002/10/24', price: 37000, unopened: 44400 },
  { title: '電車でGO!新幹線 山陽新幹線編 + 運転士セット［PlayStation 2 the Best］', release: '2002/10/03', price: 34000, unopened: 37400 },
];

// 同じタイトルの通常版と限定版・特別版・廉価版（駿河屋の上の全件取得から・12/12）。null は「メールにてお見積」
type Ed = { title: string; normal: number | null; other: string; otherPrice: number };
const editions: Ed[] = [
  { title: 'ペルソナ3フェス', normal: 1400, other: 'コナミスタイル特別版', otherPrice: 89000 },
  { title: 'ペルソナ3', normal: null, other: 'コナミスタイル限定版', otherPrice: 61000 },
  { title: 'ワンダと巨像', normal: null, other: 'プレミアム同梱商品', otherPrice: 31000 },
  { title: 'グランツーリスモ4', normal: null, other: 'PlayStation 2 the Best', otherPrice: 600 },
  { title: 'キングダムハーツ -ファイナル・ミックス-', normal: 500, other: 'プラチナ リミテッド', otherPrice: 9500 },
  { title: 'ペルソナ4', normal: 300, other: '廉価版', otherPrice: 600 },
  { title: '戦国BASARA X', normal: 800, other: '廉価版', otherPrice: 1200 },
  { title: 'ドラゴンクエストV 天空の花嫁', normal: null, other: 'Ultimate Hits', otherPrice: 900 },
];

const faqs = [
  { q: 'PS2ソフトの買取価格はいくらですか？', a: '2026年12月12日に駿河屋の公式買取検索で確認したPS2ソフト6,284件のうち、価格が掲載されていた3,730件の中央値は1,200円でした。価格帯は1,001〜3,000円が1,412件で最も多く、最も低い掲載価格は300円です。残りの2,554件は「メールにてお見積」で、価格は掲載されていませんでした。' },
  { q: '一番高く売れるPS2ソフトは何ですか？', a: '同日に確認した市販品のうち最も高いのは「ペルソナ3フェス［通常版］コナミスタイル特別版」の89,000円で、未開封の場合は110,400円でした。10,001円以上のソフトは124件で、メーカー直販の限定版、コントローラー同梱のセット、流通量の少ないソフトが上位に並んでいます。' },
  { q: 'ドラクエ8やFF12などの有名タイトルはいくらで売れますか？', a: '12月12日時点では、ドラゴンクエストVIII・ファイナルファンタジーXII・キングダムハーツ・グランツーリスモ4・大神・ICOの通常版は、駿河屋の買取検索で「メールにてお見積」と表示され、価格は掲載されていませんでした。販売本数の多いタイトルの通常版は、掲載価格が付かない傾向があります。' },
  { q: 'ゲオではPS2ソフトを買い取っていますか？', a: 'ゲオの宅配買取のレトロゲーム買取ページでは、対象機種に「PlayStation 2」が挙げられています。ただし、12月12日にゲオの買取価格検索で「PS2」「ペルソナ3」「グランツーリスモ4」などを検索したところ、PS2ソフトの価格は表示されませんでした。ゲオの価格検索の注記には、検索結果に表示されないゲームソフトも買取を行っている旨が記載されています。' },
  { q: 'ディスクに傷があっても売れますか？', a: '駿河屋の減額基準リストでは、ディスクタイプのゲーム（プレイステーション2・パソコンソフト等）について、ディスクに修復不可能なキズがあるものは買取不可、中箱の破れ・傷み・日焼け・染み・潰れは減額対象とされています。はがき・チラシの有無は減額対象になりません（一部対象外の商品があります）。' },
];

export default function Ps2SoftPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'PS2ソフトの買取価格｜駿河屋6,284件の価格分布と高く売れるソフト', datePublished: '2026-12-12', dateModified: '2026-12-12', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: 'PS2ソフト 買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS2（プレイステーション2）ソフトの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の6,284件を価格帯別に集計し、高く売れるソフトを確認【{SURVEY_DATE}実測】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS2ソフトの買取価格は、{SURVEY_DATE}の駿河屋の公式買取検索で、価格が掲載されていた3,730件の中央値が1,200円でした。10,000円を超えるソフトは124件で、限定版・特別版が上位に並びます。有名タイトルの通常版は、価格が掲載されていないものが多く見られました。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{SURVEY_DATE}（価格は同日に駿河屋の公式買取検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：中央値は1,200円、高額になるのは限定版・特別版です</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>価格の分布：</span>駿河屋のPS2ソフト6,284件のうち、価格の掲載は3,730件（中央値1,200円・最低300円）、「メールにてお見積」は2,554件でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>高く売れるソフト：</span>10,001円以上は124件で、市販品の最高は「ペルソナ3フェス コナミスタイル特別版」の89,000円です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>通常版と限定版の差：</span>ペルソナ3フェスは通常版1,400円に対し、コナミスタイル特別版は89,000円でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>有名タイトルの通常版：</span>ドラゴンクエストVIII・FFXII・グランツーリスモ4などの通常版は、価格の掲載がありませんでした。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="distribution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS2ソフトの買取価格の分布（駿河屋・{SURVEY_DATE}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している3,730件に占める割合</th></tr></thead>
              <tbody>
                {bands.map((b) => (
                  <tr key={b.label}>
                    <td className="font-bold text-sm">{b.label}</td>
                    <td className="text-sm">{b.count.toLocaleString('ja-JP')}件</td>
                    <td className="text-sm">{Math.round((b.count / PRICED) * 1000) / 10}%</td>
                  </tr>
                ))}
                <tr>
                  <td className="font-bold text-sm">メールにてお見積（価格の掲載なし）</td>
                  <td className="text-sm">2,554件</td>
                  <td className="text-sm">－</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索（ゲーム・「PS2」・ソフト・価格の高い順）')}（{SURVEY_DATE}に全6,375件を取得）。種類が「PS2ソフト」の6,284件を集計し、同じ検索に出たPSP・PS3などのソフト91件は除いています。
          </p>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>価格の掲載は全体の約6割：</span>6,284件のうち価格が掲載されていたのは3,730件（59.4%）で、残りは「メールにてお見積」でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>発売年による差：</span>発売年別の中央値は、2002〜2004年発売（各271〜452件）が1,100円、2009年発売（130件）が1,650円でした。発売本数の多い時期のソフトは、掲載価格の中央値が低い結果です。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>未開封の価格：</span>通常の価格と別に「未開封」の価格が掲載されていた394件では、未開封の価格は通常の価格の約1.1倍（中央値）でした。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格が高いPS2ソフト（駿河屋の上位10件）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>ソフト名（駿河屋の記載）</th><th>発売日</th><th>買取価格</th><th>未開封の価格</th></tr></thead>
              <tbody>
                {top.map((t, i) => (
                  <tr key={t.title}>
                    <td className="text-sm">{i + 1}</td>
                    <td className="font-bold text-sm">{t.title}</td>
                    <td className="text-sm">{t.release}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(t.price)}</td>
                    <td className="text-sm">{yen(t.unopened)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索')}（{SURVEY_DATE}確認）。発売日の記載がある市販品を対象とし、体験版・懸賞品・海外版は除いています。上位10件のうち8件が、限定版・特別版・記念パッケージや、コントローラー・周辺機器を同梱したセット商品でした。</p>
        </section>

        <section className="mb-12" id="editions">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />同じタイトルでも版によって価格が変わります</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル</th><th>通常版</th><th>別の版</th><th>別の版の価格</th></tr></thead>
              <tbody>
                {editions.map((e) => (
                  <tr key={e.title}>
                    <td className="font-bold text-sm">{e.title}</td>
                    <td className="text-sm">{e.normal === null ? 'メールにてお見積' : yen(e.normal)}</td>
                    <td className="text-sm">{e.other}</td>
                    <td className="text-sm">{yen(e.otherPrice)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            限定版・特別版は通常版より大幅に高い一方、ペルソナ4（通常版300円・廉価版600円）や戦国BASARA X（800円・1,200円）のように、廉価版のほうが高く掲載されている例もありました。お手元のソフトがどの版かを、パッケージの表記で確認してから価格を調べてください。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索')}（{SURVEY_DATE}確認）。</p>
        </section>

        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオの宅配買取でのPS2ソフトの扱い</h2>
          <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
            ゲオの宅配買取は、{ext(GEO_RETRO, 'レトロゲーム買取ページ')}で対象機種に「PlayStation 2」を挙げています。ただし、{SURVEY_DATE}にゲオの買取価格検索で「PS2」「ペルソナ3」「グランツーリスモ4」「ワンダと巨像」を検索したところ、PS2ソフトの価格は表示されず、表示されたのはPS2本体やPS3・PS4版のソフトでした。価格を事前に確かめたい場合は、価格が掲載されている駿河屋の買取検索が目安になります。
          </p>
        </section>

        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />査定で減額される条件（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・箱（ケース）・説明書（解説書）など必須付属品が欠品している場合は、大幅な減額対象です。</li>
            <li>・同梱特典品のないものは減額対象です（限定版・同梱セットで特に注意が必要です）。</li>
            <li>・ディスクタイプのゲーム（プレイステーション2等）は、中箱の破れ・傷み・日焼け・染み・潰れが減額対象、ディスクに修復不可能なキズがあるものは買取不可です。</li>
            <li>・説明書を取り出す際につくケース爪の跡など、通常の使用で自然につく傷みや汚れは減額対象外です（高額商品は少しの傷みでも減額される場合があります）。</li>
            <li>・古い商品の経年劣化は、減額対象とはなりません。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            PS2本体の型番別の価格は<Link href="/hardware/ps2/" style={linkStyle}>PS2の買取価格</Link>、旧世代のソフトの売り方は<Link href="/software/retro-soft/" style={linkStyle}>レトロゲームソフトの買取</Link>で解説しています。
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
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>駿河屋で売るときの送料・通信買取手数料・入金までの日数と、口コミの傾向は<Link href="/review/surugaya/" style={linkStyle}>駿河屋のゲーム買取の評判と手数料</Link>で、公式の記載をもとにまとめています。</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/hardware/ps2/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS2の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>型番別の本体価格</p>
            </Link>
            <Link href="/software/3ds-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>3DSソフトの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>駿河屋とゲオの比較</p>
            </Link>
            <Link href="/software/retro-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>レトロゲームソフトの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>プレミアソフトを高く売るコツ</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
