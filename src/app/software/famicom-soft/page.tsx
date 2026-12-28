import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'ファミコンソフトの買取価格｜駿河屋1,266件の価格分布と高く売れるソフト【2026年12月14日実測】';
const DESCRIPTION =
  'ファミコンソフトの買取価格を、駿河屋の公式買取検索で2026年12月14日に国内版1,266件とディスクシステム189件を確認し、価格帯ごとの件数、発売年別の中央値、高く売れるソフトと有名タイトルの価格をまとめました。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ファミコンソフト 買取', 'ファミコンソフト 買取価格', 'ファミコン カセット 買取', 'ファミコンソフト 高く売れる', 'ファミコン プレミアソフト'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/famicom-soft/' },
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
  'https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%95%E3%82%A1%E3%83%9F%E3%82%B3%E3%83%B3&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html';
const GEO_RETRO = 'https://buy.geo-online.co.jp/retrogamesoft/';

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 駿河屋 公式買取検索（category=ゲーム・検索語「ファミコン」・ハード/ソフト=ソフト・価格の高い順）を2026-12-14 3時台に全ページ取得（3,883件）。
// 種類が「ファミコンソフト」の1,313件から北米版など海外版47件を除いた国内版1,266件：価格の掲載1,179件・「メールにてお見積」87件
const PRICED = 1179;
const bands = [
  { label: '1,000円以下', count: 105 },
  { label: '1,001〜3,000円', count: 330 },
  { label: '3,001〜10,000円', count: 397 },
  { label: '10,001〜50,000円', count: 252 },
  { label: '50,001円以上', count: 95 },
];

// 発売日の記載がある国内版の価格の中央値（発売年別）
const years = [
  { label: '1983〜1985年', count: 102, median: 3150 },
  { label: '1986〜1988年', count: 342, median: 3300 },
  { label: '1989〜1991年', count: 442, median: 4350 },
  { label: '1992〜1994年', count: 91, median: 12000 },
];

// 発売日の記載がある市販品のうち価格の高い順（ゴールドカートリッジ・懸賞品・非売品・データROM・ふるさと納税品・海外版は除く）
const top = [
  { title: 'データック バトルラッシュ', release: '1993/11/13', price: 1200000, bihin: 1332000 },
  { title: 'バトルフォーミュラ', release: '1991/09/27', price: 280000, bihin: 330400 },
  { title: 'バブルボブル2', release: '1993/03/05', price: 210000, bihin: 220000 },
  { title: '地底戦空バゾルダー', release: '1991/11/15', price: 200000, bihin: 236000 },
  { title: 'スノーブラザーズ', release: '1991/12/06', price: 170000, bihin: 204000 },
  { title: '聖鈴伝説リックル', release: '1992/06/26', price: 170000, bihin: 204000 },
  { title: 'バイオミラクルぼくってウパ', release: '1993/02/26', price: 160000, bihin: 184000 },
  { title: '囲碁名鑑', release: '1990/01/12', price: 150000, bihin: 178500 },
  { title: 'オーバーホライゾン', release: '1991/04/26', price: 140000, bihin: 161000 },
  { title: '高橋名人の冒険島4', release: '1994/06/24', price: 130000, bihin: 148200 },
];

// 有名タイトル（駿河屋の上の全件取得から・12/14）。null は「メールにてお見積」
type Famous = { title: string; release: string; price: number | null };
const famous: Famous[] = [
  { title: 'ロックマン', release: '1988/12/20', price: 80000 },
  { title: '魂斗羅', release: '1988/02/09', price: 30000 },
  { title: 'ロックマン2', release: '1988/12/20', price: 29000 },
  { title: 'ファイナルファンタジー', release: '1987/12/18', price: 12000 },
  { title: 'MOTHER', release: '1989/07/27', price: 11000 },
  { title: 'ドンキーコング', release: '1983/07/15', price: 11000 },
  { title: 'ドラゴンクエスト', release: '1986/05/27', price: 7500 },
  { title: 'スーパーマリオUSA', release: '1992/09/14', price: 3700 },
  { title: 'スーパーマリオブラザーズ3', release: '1988/10/23', price: 2200 },
  { title: 'ドラゴンクエストII', release: '1987/01/26', price: 2200 },
  { title: 'ファイナルファンタジーIII', release: '1990/04/27', price: 1600 },
  { title: 'ドラゴンクエストIV', release: '1990/02/11', price: 1600 },
  { title: 'ゼビウス', release: '1984/11/08', price: 900 },
  { title: 'テトリス', release: '1988/12/22', price: 300 },
  { title: 'スーパーマリオブラザーズ', release: '1985/09/13', price: null },
  { title: 'ドラゴンクエストIII', release: '1988/02/10', price: null },
];

const faqs = [
  { q: 'ファミコンソフトの買取価格はいくらですか？', a: '2026年12月14日に駿河屋の公式買取検索で確認した国内版のファミコンソフト1,266件のうち、価格が掲載されていた1,179件の中央値は4,300円でした。価格帯は3,001〜10,000円が397件で最も多く、最も低い掲載価格は300円です。残りの87件は「メールにてお見積」で、価格は掲載されていませんでした。' },
  { q: '一番高く売れるファミコンソフトは何ですか？', a: '同日に確認した市販品のうち最も高いのは「データック バトルラッシュ」の1,200,000円でした。ゴールドカートリッジや懸賞品などの非売品を含めると、50,001円以上のソフトは95件あり、市販品の上位10件のうち9件は1991〜1994年に発売されたソフトでした。' },
  { q: 'スーパーマリオやドラクエは高く売れますか？', a: '有名タイトルの多くは価格が低めです。12月14日時点で、スーパーマリオブラザーズ3とドラゴンクエストIIは2,200円、ドラゴンクエストIVとファイナルファンタジーIIIは1,600円、テトリスは300円でした。スーパーマリオブラザーズとドラゴンクエストIIIは「メールにてお見積」で価格は掲載されていませんでした。一方、ロックマン（80,000円）や魂斗羅（30,000円）のように有名タイトルでも高いものがあります。' },
  { q: '箱や説明書がないカセットだけでも売れますか？', a: '駿河屋の減額基準リストでは、箱（ケース）・説明書（解説書）など必須付属品の欠品は大幅な減額対象とされています。カセットタイプのゲーム（ファミコン等）は、はがき・チラシの有無は減額対象になりません（一部対象外の商品があります）。古い商品の経年劣化は減額対象とはならないと記載されています。' },
  { q: 'ゲオではファミコンソフトを買い取っていますか？', a: 'ゲオの宅配買取のレトロゲーム買取ページでは、対象機種に「ファミコン/NEWファミコン」が挙げられています。ただし、12月14日にゲオの買取価格検索で「ファミコン」「ロックマン」「スーパーマリオブラザーズ3」などを検索したところ、ファミコンソフトの価格は表示されませんでした。' },
];

export default function FamicomSoftPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'ファミコンソフトの買取価格｜駿河屋1,266件の価格分布と高く売れるソフト', datePublished: '2026-12-14', dateModified: '2026-12-14', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: 'ファミコンソフト 買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ファミコンソフトの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の国内版1,266件を価格帯別・発売年別に集計【{SURVEY_DATE}実測】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ファミコンソフトの買取価格は、{SURVEY_DATE}の駿河屋の公式買取検索で、価格が掲載されていた国内版1,179件の中央値が4,300円でした。1992〜1994年発売のソフトは中央値12,000円と高く、スーパーマリオブラザーズ3など有名タイトルの多くは2,000円前後以下でした。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{SURVEY_DATE}（価格は同日に駿河屋の公式買取検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：中央値は4,300円、後期に発売されたソフトほど高い傾向です</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>価格の分布：</span>国内版1,266件のうち、価格の掲載は1,179件（中央値4,300円・最低300円）、「メールにてお見積」は87件でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>発売年による差：</span>1983〜1988年発売の中央値は3,000円台、1992〜1994年発売（91件）は12,000円でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>高く売れるソフト：</span>50,001円以上は95件で、市販品の最高は「データック バトルラッシュ」の1,200,000円です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>有名タイトル：</span>スーパーマリオブラザーズ3・ドラゴンクエストIIは2,200円、ロックマンは80,000円と、同じ有名作でも差が大きくなっています。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="distribution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ファミコンソフトの買取価格の分布（駿河屋・{SURVEY_DATE}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している1,179件に占める割合</th></tr></thead>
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
                  <td className="text-sm">87件</td>
                  <td className="text-sm">－</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索（ゲーム・「ファミコン」・ソフト・価格の高い順）')}（{SURVEY_DATE}に全3,883件を取得）。種類が「ファミコンソフト」の1,313件から北米版など海外版47件を除いた1,266件を集計しています。同じ検索に出たスーパーファミコンソフト1,659件などは含めていません。
          </p>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>価格の掲載は約9割：</span>1,266件のうち価格が掲載されていたのは1,179件（93.1%）でした。駿河屋で確認したPS2ソフト（59.4%）より、価格の掲載率が高い結果です。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>「美品」の価格：</span>通常の価格と別に「美品」の価格が掲載されていた429件では、美品の価格は通常の価格の約1.19倍（中央値）でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ディスクシステムは低め：</span>種類が「ファミコンソフト(ディスクシステム)」の189件は、価格の掲載182件の中央値が2,400円で、カセットの国内版（4,300円）より低い結果でした。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12" id="years">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />発売年別の買取価格の中央値</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>発売年</th><th>件数（価格の掲載あり）</th><th>中央値</th></tr></thead>
              <tbody>
                {years.map((y) => (
                  <tr key={y.label}>
                    <td className="font-bold text-sm">{y.label}</td>
                    <td className="text-sm">{y.count}件</td>
                    <td className="text-sm">{yen(y.median)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            駿河屋の記載では、ファミコンソフトは1994年まで発売されています。1992〜1994年発売の91件は中央値が12,000円で、それ以前の時期（3,150〜4,350円）を大きく上回りました。上位10件のうち9件も1991〜1994年の発売です。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索')}（{SURVEY_DATE}確認）。発売日の記載がある国内版を集計しています（1995年以降の復刻品などは除外）。</p>
        </section>

        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格が高いファミコンソフト（駿河屋の上位10件）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>ソフト名（駿河屋の記載）</th><th>発売日</th><th>買取価格</th><th>美品の価格</th></tr></thead>
              <tbody>
                {top.map((t, i) => (
                  <tr key={t.title}>
                    <td className="text-sm">{i + 1}</td>
                    <td className="font-bold text-sm">{t.title}</td>
                    <td className="text-sm">{t.release}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(t.price)}</td>
                    <td className="text-sm">{yen(t.bihin)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索')}（{SURVEY_DATE}確認）。発売日の記載がある市販品を対象とし、ゴールドカートリッジ・懸賞品・非売品・データROM・ふるさと納税の返礼品・海外版は除いています。これらを含めると、ゴールドカートリッジなどの非売品が上位に入ります。</p>
        </section>

        <section className="mb-12" id="famous">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />有名タイトルの買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル</th><th>発売日</th><th>買取価格</th></tr></thead>
              <tbody>
                {famous.map((f) => (
                  <tr key={f.title}>
                    <td className="font-bold text-sm">{f.title}</td>
                    <td className="text-sm">{f.release}</td>
                    <td className="text-sm">{f.price === null ? 'メールにてお見積' : yen(f.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            スーパーマリオブラザーズ3やドラゴンクエストII・IVは2,000円前後以下だった一方、ロックマン（80,000円）や魂斗羅（30,000円）には高い価格が付いていました。有名作でも価格は大きく異なるため、タイトルごとに確認してください。同じタイトルでもディスクシステム版は別の商品として扱われ、たとえばスーパーマリオブラザーズのディスクシステム版は2,700円でした。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索')}（{SURVEY_DATE}確認）。国内版のカセットの価格です。</p>
        </section>

        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオの宅配買取でのファミコンソフトの扱い</h2>
          <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
            ゲオの宅配買取は、{ext(GEO_RETRO, 'レトロゲーム買取ページ')}で対象機種に「ファミコン/NEWファミコン」を挙げています。ただし、{SURVEY_DATE}にゲオの買取価格検索で「ファミコン」「ロックマン」「スーパーマリオブラザーズ3」「ドラゴンクエストIII」を検索したところ、ファミコンソフトの価格は表示されず、表示されたのはファミコン関連の本体やSwitch・PS4版のソフトでした。価格を事前に確かめたい場合は、価格が掲載されている駿河屋の買取検索が目安になります。
          </p>
        </section>

        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />査定で減額される条件（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・箱（ケース）・説明書（解説書）など必須付属品が欠品している場合は、大幅な減額対象です。</li>
            <li>・同梱特典品のないものは減額対象です。</li>
            <li>・カセットタイプのゲーム（ファミコン・メガドライブ・ゲームボーイ等）は、はがき・チラシの有無は減額対象になりません（一部対象外の商品があります）。</li>
            <li>・説明書を取り出す際につく傷みや箱を開けるときにつく折れなど、通常の使用で自然につく傷みは減額対象外です（高額商品は少しの傷みでも減額される場合があります）。</li>
            <li>・古い商品の経年劣化は、減額対象とはなりません。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            ファミコン本体の価格や売り先は<Link href="/hardware/retro/" style={linkStyle}>レトロゲーム機の買取</Link>、レトロゲーム全般のソフトの売り方は<Link href="/software/retro-soft/" style={linkStyle}>レトロゲームソフトの買取</Link>、実家でまとめて見つかった場合は<Link href="/software/retro-sell-guide/" style={linkStyle}>実家のレトロゲームを売るなら</Link>で解説しています。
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
            <Link href="/software/retro-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>レトロゲームソフトの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>プレミアソフトを高く売るコツ</p>
            </Link>
            <Link href="/software/ps2-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS2ソフトの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>駿河屋6,284件の価格分布</p>
            </Link>
            <Link href="/hardware/retro/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>レトロゲーム機の買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>ファミコン・スーファミの本体</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
