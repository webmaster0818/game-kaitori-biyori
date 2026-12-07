import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'PS2の買取価格｜本体は型番別に8,000〜26,000円・限定パック最高70,000円（駿河屋）【2026年12月7日実測】';
const DESCRIPTION =
  'PS2（プレイステーション2）本体の買取価格を、駿河屋の公式買取検索で2026年12月7日に型番別に確認しました。通常カラーの本体は8,000〜26,000円、限定パックは最高70,000円です。美品の価格と、減額される条件もまとめています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ps2 買取', 'ps2 買取価格', 'プレステ2 買取', 'プレイステーション2 買取', 'ps2 本体 買取'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/ps2/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const SURVEY_DATE = '2026年12月7日';
const SURUGAYA_SEARCH = 'https://www.suruga-ya.jp/kaitori/search_buy?category=&search_word=';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/man/hyou/kaitorihin.html';

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const src = (q: string, label: string) => (
  <a href={`${SURUGAYA_SEARCH}${encodeURIComponent(q)}`} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

type Row = { name: string; model: string; release: string; price: number; good: number };
function PriceTable({ rows }: { rows: Row[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="comparison-table">
        <thead><tr><th>商品名（駿河屋の記載）</th><th>型番</th><th>発売日</th><th>買取価格</th><th>美品の価格</th></tr></thead>
        <tbody>
          {rows.map((it) => (
            <tr key={it.model}>
              <td className="font-bold text-sm">{it.name}</td>
              <td className="text-sm">{it.model}</td>
              <td className="text-sm">{it.release}</td>
              <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(it.price)}</td>
              <td className="text-sm">{yen(it.good)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 駿河屋 公式買取検索「プレイステーション2本体」（2026-12-07 20時台）の通常カラー・単体の本体。型番の数字順に並べ替え
const bodies: Row[] = [
  { name: 'プレイステーション2本体', model: 'SCPH-30000', release: '2001/04/18', price: 8800, good: 10600 },
  { name: 'プレイステーション2本体 オーシャン・ブルー', model: 'SCPH-37000L', release: '2002/07/18', price: 23000, good: 27600 },
  { name: 'プレイステーション2本体 ノーマル色', model: 'SCPH-39000', release: '2002/11/21', price: 8000, good: 10500 },
  { name: 'プレイステーション2本体 SAKURA', model: 'SCPH-39000SA', release: '2003/02/20', price: 25000, good: 30000 },
  { name: 'プレイステーション2本体', model: 'SCPH-50000', release: '2003/05/15', price: 19000, good: 22800 },
  { name: 'プレイステーション2本体 ミッドナイト・ブラック', model: 'SCPH-50000NB', release: '2003/11/13', price: 13000, good: 15600 },
  { name: 'プレイステーション2本体 チャコールブラック', model: 'SCPH-70000CB', release: '2004/11/03', price: 12000, good: 14400 },
  { name: 'プレイステーション2本体 セラミック・ホワイト', model: 'SCPH-70000CW', release: '2005/05/26', price: 12500, good: 15000 },
  { name: 'プレイステーション2本体 セラミック・ホワイト', model: 'SCPH-75000CW', release: '2005/11/01', price: 11500, good: 15000 },
  { name: 'プレイステーション2本体 チャコールブラック', model: 'SCPH-77000CB', release: '2006/09/15', price: 13000, good: 15600 },
  { name: 'プレイステーション2本体 セラミック・ホワイト', model: 'SCPH-77000CW', release: '2006/09/15', price: 16000, good: 20800 },
  { name: 'プレイステーション2本体 サテン・シルバー', model: 'SCPH-77000SS', release: '2006/11/22', price: 11000, good: 14300 },
  { name: 'プレイステーション2本体 ピンク', model: 'SCPH-77000PK', release: '2006/11/22', price: 26000, good: 31200 },
  { name: 'プレイステーション2本体 チャコール・ブラック', model: 'SCPH-90000CB', release: '2007/11/22', price: 14000, good: 16800 },
  { name: 'プレイステーション2本体 セラミック・ホワイト', model: 'SCPH-90000CW', release: '2007/11/22', price: 18000, good: 21600 },
  { name: 'プレイステーション2本体 サテンシルバー', model: 'SCPH-90000SS', release: '2007/11/22', price: 24000, good: 31200 },
];

// 同じ検索結果のうち、ソフトや周辺機器を同梱したパック（同日）
const packs: Row[] = [
  { name: 'プレイステーション2本体 Zガンダム百式ゴールドパック', model: 'SCPH-55000GU', release: '2003/12/04', price: 70000, good: 91000 },
  { name: 'プレイステーション2本体 Racing Pack セラミックホワイト', model: 'SCPH-55000GT', release: '2003/12/04', price: 25000, good: 32500 },
  { name: 'プレイステーション2本体 BB Pack ミッドナイトブルー', model: 'SCPH-50000MB/NH', release: '2003/06/12', price: 23000, good: 27600 },
  { name: 'プレイステーション2本体 GT3 Racing Pack', model: 'SCPH-35000GT', release: '2001/06/08', price: 12000, good: 14400 },
];

const faqs = [
  { q: 'PS2本体の買取価格はいくらですか？', a: '2026年12月7日に駿河屋の公式買取検索で確認した通常カラー・単体の本体16型番の掲載価格は、8,000〜26,000円でした。最も低いのはSCPH-39000（ノーマル色）の8,000円、最も高いのはSCPH-77000PK（ピンク）の26,000円です。付属品・状態による減額前の金額です。' },
  { q: 'PS2は型番によって買取価格が違いますか？', a: '同日の掲載価格では、同じ型番の数字でも色によって差がありました。SCPH-77000はサテン・シルバー11,000円・チャコールブラック13,000円・セラミック・ホワイト16,000円・ピンク26,000円で、最大15,000円の差です。型番は本体底面のラベルで確認し、型番と色が一致する商品で買取価格を調べてください。' },
  { q: '一番高く売れるPS2本体はどれですか？', a: '同日に確認した本体のうち最も高いのは、限定パックの「Zガンダム百式ゴールドパック」（SCPH-55000GU）の70,000円で、美品は91,000円でした。通常カラーではピンク（SCPH-77000PK）の26,000円が最高です。' },
  { q: '「美品」の価格とは何ですか？', a: '駿河屋の買取検索では、通常の買取価格と別に「美品」の価格が表示されます。12月7日の16型番では、美品の価格は通常の買取価格より1,800〜7,200円高く掲載されていました。美品として扱われるかは、駿河屋の査定で決まります。' },
  { q: '付属品がそろっていないと減額されますか？', a: '駿河屋の減額基準リストでは、箱・説明書・動作に必要な付属品機器が欠品している場合は大幅な減額対象とされています。動作不良品や、コントローラー・ケーブル類が欠品しているゲーム機は、一部の商品のみ買取可能です。' },
];

export default function Ps2Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'PS2の買取価格｜本体は型番別に8,000〜26,000円（駿河屋）', datePublished: '2026-12-07', dateModified: '2026-12-07', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: 'PS2 買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ハード別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS2（プレイステーション2）の買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>本体を型番・色別に駿河屋の公式ページで確認【{SURVEY_DATE}実測】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS2本体の買取価格は、{SURVEY_DATE}の駿河屋の公式買取検索で、通常カラー・単体の16型番が8,000〜26,000円でした。限定パックは最高70,000円です。同じ型番でも色によって大きく差があります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{SURVEY_DATE}（価格は同日に駿河屋の公式買取検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：本体は8,000〜26,000円、型番と色で価格が変わります</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>通常カラーの本体：</span>16型番で8,000〜26,000円（最安 SCPH-39000 ノーマル色、最高 SCPH-77000PK ピンク）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>色による差：</span>SCPH-77000は色違い4種で11,000〜26,000円と、最大15,000円の差。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>限定パック：</span>「Zガンダム百式ゴールドパック」が70,000円（美品91,000円）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>美品：</span>通常の買取価格より1,800〜7,200円高い「美品」の価格が別に掲載されています。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。駿河屋の買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS2本体の型番別の買取価格（駿河屋・{SURVEY_DATE}実測）</h2>
          <PriceTable rows={bodies} />
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：駿河屋 公式買取検索{src('プレイステーション2本体', '「プレイステーション2本体」')}（{SURVEY_DATE}確認）。検索結果に出た国内版の本体のうち、通常カラー・単体の16型番を型番順に並べています。
          </p>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>発売が新しいほど高いとは限らない：</span>最も古いSCPH-30000（2001年発売）は8,800円で、2002年発売のSCPH-39000（ノーマル色・8,000円）より高い掲載価格でした。一方、SCPH-50000（2003年発売）は19,000円です。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>色で価格が変わる：</span>SCPH-77000はサテン・シルバー11,000円・チャコールブラック13,000円・セラミック・ホワイト16,000円・ピンク26,000円、SCPH-90000はチャコール・ブラック14,000円・セラミック・ホワイト18,000円・サテンシルバー24,000円でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>型番は底面のラベルで確認：</span>同じ「PS2本体」でも型番・色で1万円以上違うため、申込みの前に型番と色が一致する商品を選んでください。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12" id="pack">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />限定パック・同梱版の買取価格</h2>
          <PriceTable rows={packs} />
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            最も高い「Zガンダム百式ゴールドパック」（70,000円）は、通常カラーで最も高いピンク（26,000円）の約2.7倍でした。パックの価格は、同梱品・付属品がそろっていることが前提です。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索{src('プレイステーション2本体', '「プレイステーション2本体」')}（{SURVEY_DATE}確認）。</p>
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
            <Link href="/hardware/ps3/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS3の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>型番別の本体価格</p>
            </Link>
            <Link href="/hardware/psp/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PSPの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>型番・色別の本体価格</p>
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
