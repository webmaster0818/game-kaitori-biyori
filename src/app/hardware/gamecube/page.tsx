import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'ゲームキューブの買取価格｜本体7,500〜39,000円・エンジョイプラスパック30,000円〜・ジャンク600円（駿河屋）【2026年12月3日実測】';
const DESCRIPTION =
  'ゲームキューブの買取価格を駿河屋の公式買取検索で2026年12月3日に確認しました。本体はカラー別に7,500〜39,000円、エンジョイプラスパックは30,000〜48,000円、ジャンク品の本体は600円です。限定版・ソフト・ゲームボーイプレーヤーもまとめています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ゲームキューブ 買取', 'ゲームキューブ 買取価格', 'ゲームキューブ 本体 買取', 'ゲームキューブ ソフト 買取', 'ゲームボーイプレーヤー 買取'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/gamecube/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const SURVEY_DATE = '2026年12月3日';
const SURUGAYA_SEARCH = 'https://www.suruga-ya.jp/kaitori/search_buy?category=&search_word=';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/man/hyou/kaitorihin.html';

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const src = (q: string, label: string) => (
  <a href={`${SURUGAYA_SEARCH}${encodeURIComponent(q)}`} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

type Row = { name: string; release?: string; price: number; bihin?: number };
function PriceTable({ rows, label, showBihin = false }: { rows: Row[]; label: string; showBihin?: boolean }) {
  return (
    <div className="overflow-x-auto">
      <table className="comparison-table">
        <thead><tr><th>{label}</th><th>発売日（駿河屋の記載）</th><th>買取価格</th>{showBihin && <th>美品</th>}</tr></thead>
        <tbody>
          {rows.map((it) => (
            <tr key={it.name}>
              <td className="font-bold text-sm">{it.name}</td>
              <td className="text-sm">{it.release || '—'}</td>
              <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(it.price)}</td>
              {showBihin && <td className="text-sm">{it.bihin ? yen(it.bihin) : '—'}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 駿河屋 公式買取検索「ゲームキューブ本体」（関連順）の国内版の本体（2026-12-03）
const bodies: Row[] = [
  { name: 'ゲームキューブ本体（シルバー）', release: '2002/12/01', price: 7500, bihin: 9000 },
  { name: 'ゲームキューブ本体（ブラック）', release: '2001/11/21', price: 8000, bihin: 9600 },
  { name: 'ゲームキューブ本体（バイオレット）', release: '2001/09/14', price: 11000, bihin: 13200 },
  { name: 'ゲームキューブ本体（オレンジ）', release: '2001/11/21', price: 19000, bihin: 22800 },
  { name: 'ニンテンドーゲームキューブ本体（スターライトゴールド）', release: '2004/07/15', price: 39000, bihin: 50700 },
];

// 「ゲームキューブハード」を価格の高い順に表示した結果（同日）
const enjoy: Row[] = [
  { name: 'エンジョイプラスパック（オレンジ）', release: '2003/06/21', price: 48000, bihin: 62400 },
  { name: 'エンジョイプラスパック（ブラック）', release: '2003/06/21', price: 46000, bihin: 59800 },
  { name: 'ニンテンドーゲームキューブ エンジョイプラスパック+シルバー', release: '2004/07/22', price: 36000, bihin: 46800 },
  { name: 'エンジョイプラスパック+（プラス）2004冬', release: '2004/11/27', price: 34000, bihin: 44200 },
  { name: 'エンジョイプラスパック（バイオレット）', release: '2003/06/21', price: 30000 },
];

const specials: Row[] = [
  { name: 'クリスタルホワイトスペシャルパック（ファイナルファンタジー クリスタルクロニクル、本体同梱）', price: 660000, bihin: 800000 },
  { name: 'ゲームキューブ本体 シャア専用BOX', release: '2003/11/27', price: 130000, bihin: 156000 },
  { name: 'ゲームキューブ本体 メタルギアソリッド ツインスネークス プレミアムパッケージ', release: '2004/03/11', price: 121400, bihin: 145700 },
  { name: 'テイルズオブシンフォニア+エンジョイプラスパック シンフォニックグリーンエディション［限定版］', release: '2003/08/29', price: 78000 },
  { name: 'ニンテンドーゲームキューブ本体 ポケモンXD 闇の旋風ダーク・ルギア同梱セット', release: '2005/08/04', price: 75000, bihin: 97500 },
  { name: '阪神タイガースモデル ゲームキューブエンジョイプラス', release: '2003/09/01', price: 70000, bihin: 84000 },
];

// 「ゲームボーイプレーヤー」の検索結果（同日）
const gbp: Row[] = [
  { name: 'ゲームボーイプレーヤー（シルバー）', release: '2003/03/21', price: 4800 },
  { name: 'ゲームボーイプレーヤー（ブラック）', release: '2003/03/21', price: 6400 },
  { name: 'ゲームボーイプレーヤー（バイオレット）', release: '2003/03/21', price: 6500 },
  { name: 'ゲームボーイプレーヤー（オレンジ）', release: '2003/03/21', price: 7400 },
  { name: 'ゲームボーイプレーヤー シンフォニックグリーン', release: '2003/08/29', price: 10500 },
];

// 「ゲームキューブソフト」をゲームカテゴリで価格の高い順に表示した上位の国内版ソフト（同日・体験版やイベント用ディスクは除く）
const softs: Row[] = [
  { name: '機動戦士ガンダム～戦士達の軌跡～（角川書店連合企画 特別版）', price: 120000, bihin: 130800 },
  { name: 'お遍路さん～発心の道場（阿波国）編～3点セット', release: '2003/04/24', price: 41000, bihin: 48400 },
  { name: 'バイオハザードコレクターズボックス', release: '2003/08/07', price: 33000, bihin: 38600 },
  { name: 'メタルギア スペシャルディスク', release: '2004/03/11', price: 29000, bihin: 31300 },
  { name: 'どうぶつの森+ メモリーカード59同梱版［DXパック］', release: '2001/12/14', price: 24000, bihin: 28600 },
];

const faqs = [
  { q: 'ゲームキューブ本体の買取価格はいくらですか？', a: '2026年12月3日に駿河屋の公式買取検索で確認した掲載価格は、シルバー7,500円、ブラック8,000円、バイオレット11,000円、オレンジ19,000円、スターライトゴールド39,000円でした。付属品・状態による減額前の金額です。' },
  { q: '美品だといくら上がりますか？', a: '駿河屋では、ゲームキューブ本体に通常の買取価格とは別に「美品」の価格が掲載されています。同日の国内版の本体5色では、美品の価格は通常の1.2〜1.3倍でした（例：ブラック 8,000円→美品9,600円）。' },
  { q: '動かないゲームキューブも買い取ってもらえますか？', a: '駿河屋には「［状態：ジャンク品］ゲームキューブ本体」の商品があり、2026年12月3日の掲載価格は600円でした。動作品のブラック（8,000円）の7.5%です。' },
  { q: 'ゲームボーイプレーヤーはいくらで売れますか？', a: '同日の掲載価格は、シルバー4,800円、ブラック6,400円、バイオレット6,500円、オレンジ7,400円、シンフォニックグリーン10,500円でした。起動に使う「ゲームボーイプレーヤー スタートアップディスク」は単品で2,300円です。' },
  { q: '高く売れるゲームキューブのソフトはありますか？', a: '同日に「ゲームキューブソフト」をゲームカテゴリで価格の高い順に表示したところ、国内版の最高は「機動戦士ガンダム～戦士達の軌跡～（角川書店連合企画 特別版）」の120,000円でした。上位5本はすべて24,000円以上で、限定版・同梱版が中心です。' },
];

export default function GameCubePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'ゲームキューブの買取価格｜本体7,500〜39,000円・エンジョイプラスパック30,000円〜・ジャンク600円（駿河屋）', datePublished: '2026-12-03', dateModified: '2026-12-03', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: 'ゲームキューブ 買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ハード別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲームキューブの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>本体・エンジョイプラスパック・限定版・ソフトを駿河屋の公式ページで確認【{SURVEY_DATE}実測】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲームキューブの買取価格は、{SURVEY_DATE}の駿河屋の公式買取検索で本体7,500〜39,000円でした。色によって約5.2倍の差があり、エンジョイプラスパックや限定版はさらに高く掲載されています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{SURVEY_DATE}（価格は同日に駿河屋の公式買取検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：本体は7,500〜39,000円、色とセット内容で大きく変わります</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本体：</span>シルバー7,500円・ブラック8,000円・バイオレット11,000円・オレンジ19,000円・スターライトゴールド39,000円。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>エンジョイプラスパック：</span>30,000〜48,000円。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>限定版：</span>シャア専用BOX 130,000円など、70,000円以上の商品が6点ありました。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ジャンク品：</span>本体600円。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲームボーイプレーヤー：</span>4,800〜10,500円。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。駿河屋の買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />本体のカラー別買取価格（駿河屋・{SURVEY_DATE}実測）</h2>
          <PriceTable rows={bodies} label="本体" showBihin />
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：駿河屋 公式買取検索{src('ゲームキューブ本体', '「ゲームキューブ本体」')}（{SURVEY_DATE}確認）。北米版など海外版の本体は除いています。
          </p>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>色で最大31,500円の差：</span>スターライトゴールド（39,000円）はシルバー（7,500円）の約5.2倍、オレンジ（19,000円）はブラック（8,000円）の約2.4倍でした。本体の色を確かめてから申し込むと、査定の商品と照合しやすくなります。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>美品は1.2〜1.3倍：</span>5色とも美品の価格が掲載されており、通常の価格の1.2〜1.3倍でした。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12" id="enjoy">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />エンジョイプラスパックの買取価格</h2>
          <PriceTable rows={enjoy} label="本体セット" showBihin />
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            同じオレンジでも、本体単品（19,000円）に対してエンジョイプラスパック（48,000円）は約2.5倍の掲載価格でした。セットで購入した場合は、同梱品をそろえて送ってください。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索{src('ゲームキューブハード', '「ゲームキューブハード」')}（価格の高い順・{SURVEY_DATE}確認）。美品の価格が表示されていない商品は「—」としています。</p>
        </section>

        <section className="mb-12" id="special">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />限定版・同梱版の買取価格</h2>
          <PriceTable rows={specials} label="本体セット" showBihin />
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索{src('ゲームキューブハード', '「ゲームキューブハード」')}（価格の高い順・{SURVEY_DATE}確認）。限定版は同梱品・外箱がそろっていることが前提の価格です。</p>
        </section>

        <section className="mb-12" id="gbp">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームボーイプレーヤーの買取価格</h2>
          <PriceTable rows={gbp} label="商品" />
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            ゲームボーイプレーヤーは、本体と同じく色で価格が異なり、最も高いシンフォニックグリーン（10,500円）はシルバー（4,800円）の約2.2倍でした。起動用の「ゲームボーイプレーヤー スタートアップディスク」は単品で2,300円です。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索{src('ゲームボーイプレーヤー', '「ゲームボーイプレーヤー」')}（{SURVEY_DATE}確認）。</p>
        </section>

        <section className="mb-12" id="soft">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格の高いゲームキューブソフト</h2>
          <PriceTable rows={softs} label="ソフト" showBihin />
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索「ゲームキューブソフト」をゲームカテゴリで価格の高い順に表示し、国内版の製品版ソフトを上から5本（{SURVEY_DATE}確認）。体験版・イベント用ディスク・店頭デモ・コントローラーは除いています。</p>
        </section>

        <section className="mb-12" id="junk">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />動かない本体（ジャンク品）の買取価格</h2>
          <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
            駿河屋の「［状態：ジャンク品］ゲームキューブ本体」は600円でした。動作品のブラック（8,000円）の7.5%で、動作するかどうかで金額が大きく変わります。故障したゲーム機の売り方は<Link href="/knowledge/broken/" style={linkStyle}>壊れたゲーム機の買取</Link>で解説しています。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索{src('ゲームキューブ ジャンク', '「ゲームキューブ ジャンク」')}（{SURVEY_DATE}確認）。</p>
        </section>

        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />査定で減額される条件（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・箱（ケース）・説明書・動作に必要な付属品機器が欠品している場合は、大幅な減額対象です。</li>
            <li>・本体・付属品・パッケージの傷み・汚れ・日焼けは減額対象で、程度によっては買取不可となります。</li>
            <li>・ゲーム機本体は、内蔵電池切れがあると減額対象です。</li>
            <li>・動作不良品や、動作必需品（コントローラー・ケーブル類等）が欠品しているゲーム機は、一部商品のみ買取可能です。</li>
            <li>・古い商品の経年劣化は、減額対象とはなりません。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：<a href={SURUGAYA_RULES} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>駿河屋 減額基準リスト</a>（{SURVEY_DATE}確認）。</p>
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
            <Link href="/hardware/wii/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Wiiの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体・同梱版・周辺機器</p>
            </Link>
            <Link href="/hardware/n64/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ニンテンドー64の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体・ソフトの買取価格</p>
            </Link>
            <Link href="/software/pikmin/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ピクミンの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>シリーズのソフト</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
