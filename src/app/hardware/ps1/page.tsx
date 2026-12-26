import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'プレステ1（初代PlayStation）の買取価格｜本体は型番別に4,800〜29,000円・PS one 12,000円（駿河屋）【2026年12月8日実測】';
const DESCRIPTION =
  'プレステ1（初代プレイステーション）本体の買取価格を、駿河屋の公式買取検索で2026年12月8日に型番別に確認しました。SCPH-1000〜9000の本体は4,800〜29,000円、PS oneは11,000〜12,000円です。美品の価格と減額条件もまとめています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['プレステ1 買取', 'ps1 買取', '初代プレステ 買取', 'プレイステーション 本体 買取', 'ps one 買取'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/ps1/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const SURVEY_DATE = '2026年12月8日';
const SURUGAYA_SEARCH = 'https://www.suruga-ya.jp/kaitori/search_buy?category=&search_word=';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html';

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const src = (q: string, label: string) => (
  <a href={`${SURUGAYA_SEARCH}${encodeURIComponent(q)}`} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

type Row = { name: string; model: string; release: string; price: number; good?: number };
function PriceTable({ rows }: { rows: Row[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="comparison-table">
        <thead><tr><th>商品名（駿河屋の記載）</th><th>型番</th><th>発売日</th><th>買取価格</th><th>美品の価格</th></tr></thead>
        <tbody>
          {rows.map((it) => (
            <tr key={it.name}>
              <td className="font-bold text-sm">{it.name}</td>
              <td className="text-sm">{it.model}</td>
              <td className="text-sm">{it.release}</td>
              <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(it.price)}</td>
              <td className="text-sm">{it.good ? yen(it.good) : '表示なし'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 駿河屋 公式買取検索「プレイステーション本体」「PSone」（2026-12-08 3時台）の国内版の本体。型番順
const bodies: Row[] = [
  { name: 'プレイステーション本体(SCPH-1000)', model: 'SCPH-1000', release: '1994/12/03', price: 29000, good: 34800 },
  { name: 'プレイステーション本体(SCPH-3000)', model: 'SCPH-3000', release: '1995/07/21', price: 4800 },
  { name: 'プレイステーション本体 SCPH-3500 [ファイティングBOX]', model: 'SCPH-3500', release: '1996/03/28', price: 7100, good: 9300 },
  { name: 'プレイステーション本体(SCPH-5000)', model: 'SCPH-5000', release: '1996/06/22', price: 5900, good: 7000 },
  { name: 'プレイステーション本体(SCPH-5500)', model: 'SCPH-5500', release: '1996/11/15', price: 5300, good: 6300 },
  { name: 'プレイステーション本体(SCPH-7000)', model: 'SCPH-7000', release: '1997/11/13', price: 5600 },
  { name: 'プレイステーション本体(SCPH-7500)', model: 'SCPH-7500', release: '1998/12/31', price: 8500, good: 10200 },
  { name: 'プレイステーション本体(SCPH-9000)', model: 'SCPH-9000', release: '1999/05/31', price: 6500, good: 8400 },
  { name: 'PSone本体(グレー箱)[SCPH-100]', model: 'SCPH-100', release: '2000/07/07', price: 12000, good: 14400 },
  { name: 'PSone本体(イエロー箱)[SCPH-100]', model: 'SCPH-100', release: '2000/07/07', price: 11000, good: 14300 },
];

// 同じ検索結果の特別なモデル（同日）
const special: Row[] = [
  { name: 'プレイステーション本体 10 Million Model(SCPH-7000)', model: '—', release: '—', price: 660000, good: 792000 },
  { name: 'プレイステーション本体【黒ステ】[DTL-H3000]', model: 'DTL-H3000', release: '—', price: 132000, good: 158400 },
];

// ゲオ 宅配買取「買取価格検索」（word=SCPH-・価格が高い順）の最高価格（2026-12-08 3時台）と駿河屋の同じ型番の比較
const geoCompare = [
  { model: 'SCPH-1000', geo: 1000, suruga: 29000 },
  { model: 'SCPH-3000', geo: 1000, suruga: 4800 },
  { model: 'SCPH-3500', geo: 1000, suruga: 7100 },
  { model: 'SCPH-5000', geo: 1000, suruga: 5900 },
  { model: 'SCPH-5500', geo: 1000, suruga: 5300 },
  { model: 'SCPH-7000', geo: 1000, suruga: 5600 },
  { model: 'SCPH-9000', geo: 2000, suruga: 6500 },
  { model: 'PSone SCPH-100', geo: 2000, suruga: 12000 },
];
const GEO_URL = 'https://buy.geo-online.co.jp/search/result/?word=SCPH-&sort=3';

const faqs = [
  { q: 'プレステ1本体の買取価格はいくらですか？', a: '2026年12月8日に駿河屋の公式買取検索で確認した国内版のSCPH-1000〜9000の本体8商品の掲載価格は、4,800〜29,000円でした。最も低いのはSCPH-3000の4,800円、最も高いのは初期型SCPH-1000の29,000円です。付属品・状態による減額前の金額です。' },
  { q: 'プレステ1は型番によって買取価格が違いますか？', a: '同日の掲載価格では、1994年発売の初期型SCPH-1000だけが29,000円と突出して高く、ほかの7商品は4,800〜8,500円でした。型番は本体底面のラベルで確認し、型番が一致する商品で買取価格を調べてください。' },
  { q: 'PS oneの買取価格はいくらですか？', a: '同日の駿河屋では、PSone本体（SCPH-100）がグレー箱12,000円・イエロー箱11,000円で、外箱の色違いで別の商品として掲載されていました。美品の価格はそれぞれ14,400円・14,300円です。' },
  { q: '高額で買い取られるプレステ1はありますか？', a: '同日の駿河屋では「10 Million Model（SCPH-7000）」が660,000円（美品792,000円）、「黒ステ」（DTL-H3000）が132,000円（美品158,400円）で掲載されていました。通常の本体とは別の商品として扱われています。' },
  { q: 'ゲオと駿河屋ではどちらが高いですか？', a: '2026年12月8日の確認では、同じ型番で比べた8商品すべてで駿河屋の掲載価格がゲオの最高価格を上回りました。SCPH-1000はゲオ1,000円・駿河屋29,000円、PS one（SCPH-100）はゲオ2,000円・駿河屋12,000円でした。駿河屋の価格は付属品・状態による減額前の金額です。' },
  { q: '海外版のプレステ1も買い取ってもらえますか？', a: '同日の駿河屋では、北米版（SCPH-1001・SCPH-7001）とアジア版（SCPH-5503）が各2,400円で掲載されていました。国内版より低い価格です。' },
];

export default function Ps1Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'プレステ1（初代PlayStation）の買取価格｜本体は型番別に4,800〜29,000円（駿河屋）', datePublished: '2026-12-08', dateModified: '2026-12-08', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: 'プレステ1 買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ハード別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            プレステ1（初代PlayStation）の買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>本体を型番別に駿河屋の公式ページで確認【{SURVEY_DATE}実測】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            プレステ1本体の買取価格は、{SURVEY_DATE}の駿河屋の公式買取検索で、国内版のSCPH-1000〜9000の8商品が4,800〜29,000円、PS one（SCPH-100）が11,000〜12,000円でした。初期型のSCPH-1000だけが突出して高い価格です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{SURVEY_DATE}（価格は同日に駿河屋の公式買取検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：本体は4,800〜29,000円、初期型SCPH-1000が最も高い</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>SCPH-1000〜9000：</span>8商品で4,800〜29,000円（最安 SCPH-3000、最高 SCPH-1000）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>初期型以外：</span>7商品は4,800〜8,500円の範囲。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS one：</span>グレー箱12,000円・イエロー箱11,000円。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>特別なモデル：</span>「10 Million Model」660,000円、「黒ステ」132,000円。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。駿河屋の買取価格は随時変わるため、売却の直前に公式ページでご確認ください。同日にゲオの宅配買取「買取価格検索」も確認し、比較を下の表にまとめています。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />プレステ1本体の型番別の買取価格（駿河屋・{SURVEY_DATE}実測）</h2>
          <PriceTable rows={bodies} />
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：駿河屋 公式買取検索{src('プレイステーション本体', '「プレイステーション本体」')}・{src('PSone', '「PSone」')}（{SURVEY_DATE}確認）。国内版の本体を型番順に並べています。説明書のみ・外箱のみの商品と海外版は除いています。「表示なし」は美品の価格が掲載されていなかった商品です。
          </p>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>初期型だけが高い：</span>SCPH-1000（29,000円）は、2番目に高いSCPH-7500（8,500円）の約3.4倍でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>小型のPS oneは通常の本体より高い：</span>PS one（11,000〜12,000円）は、SCPH-3000〜9000の7商品（4,800〜8,500円）を上回りました。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>美品の価格：</span>美品の価格が掲載されていた8商品では、通常の買取価格より1,000〜5,800円高い金額でした。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオと駿河屋の比較（{SURVEY_DATE}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>ゲオ（最高価格）</th><th>駿河屋（掲載価格）</th><th>差</th></tr></thead>
              <tbody>
                {geoCompare.map((r) => (
                  <tr key={r.model}>
                    <td className="font-bold text-sm">{r.model}</td>
                    <td className="text-sm">{yen(r.geo)}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(r.suruga)}</td>
                    <td className="text-sm">{yen(r.suruga - r.geo)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：<a href={GEO_URL} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>ゲオ 宅配買取「買取価格検索」</a>（「SCPH-」の検索結果）・駿河屋 公式買取検索（いずれも{SURVEY_DATE}確認）。両社に掲載のあった型番だけを並べ、差は当サイトが計算しました。ゲオは状態の良い品の最高価格、駿河屋は付属品・状態による減額前の金額で、条件が同じではありません。</p>
        </section>

        <section className="mb-12" id="special">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />特別なモデルの買取価格（駿河屋）</h2>
          <PriceTable rows={special} />
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索{src('プレイステーション本体', '「プレイステーション本体」')}（{SURVEY_DATE}確認）。発売日・型番が検索結果に掲載されていない項目は「—」としました。通常の本体とは別の商品として掲載されています。</p>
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
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            動かない本体の扱いは<Link href="/knowledge/broken/" style={linkStyle}>壊れたゲーム機の買取</Link>、旧世代の本体・ソフトの売り方は<Link href="/hardware/retro/" style={linkStyle}>レトロゲームの買取</Link>で解説しています。
          </p>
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
            <Link href="/hardware/ps2/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS2の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>型番・色別の本体価格</p>
            </Link>
            <Link href="/hardware/ps3/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS3の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>型番別の本体価格</p>
            </Link>
            <Link href="/hardware/retro/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>レトロゲームの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>旧世代の本体・ソフト</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
