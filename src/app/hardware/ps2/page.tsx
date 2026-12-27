import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'PS2の買取価格｜本体32型番は8,000〜31,000円・限定版は最高237,600円（駿河屋）【2026年12月27日実測】';
const DESCRIPTION =
  'PS2（プレイステーション2）本体の買取価格を、駿河屋の公式買取検索で2026年12月27日に型番・色別に確認しました。国内版の本体32型番は8,000〜31,000円（中央値16,000円）、限定版・同梱パックは最高237,600円です。12月7日との比較と減額条件もまとめています。';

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

const SURVEY_DATE = '2026年12月27日';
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
      <table className="comparison-table" style={{ minWidth: 0 }}>
        <thead><tr><th style={{ padding: '8px 4px' }}>商品（型番・発売日）</th><th style={{ padding: '8px 4px' }}>買取価格</th><th style={{ padding: '8px 4px' }}>美品</th></tr></thead>
        <tbody>
          {rows.map((it) => (
            <tr key={it.model}>
              <td className="text-sm" style={{ padding: '8px 4px' }}><span className="font-bold">{it.name}</span><br /><span className="text-xs">{it.model}・{it.release}</span></td>
              <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)', padding: '8px 4px', whiteSpace: 'nowrap' }}>{yen(it.price)}</td>
              <td className="text-sm" style={{ padding: '8px 4px', whiteSpace: 'nowrap' }}>{yen(it.good)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 駿河屋 公式買取検索「プレイステーション2本体」（2026-12-27 16時台・関連順1〜5ページと価格の高い順1〜3ページ）の国内版・単体の本体。発売日順
const bodies: Row[] = [
  { name: '色の記載なし', model: 'SCPH-10000', release: '2000/03/04', price: 10000, good: 12000 },
  { name: '色の記載なし', model: 'SCPH-15000', release: '2000/06/01', price: 9600, good: 12500 },
  { name: '色の記載なし', model: 'SCPH-18000', release: '2000/12/08', price: 8400, good: 10900 },
  { name: '色の記載なし', model: 'SCPH-30000', release: '2001/04/18', price: 8800, good: 10600 },
  { name: 'オーシャン・ブルー', model: 'SCPH-37000L', release: '2002/07/18', price: 23000, good: 27600 },
  { name: 'ゼン・ブラック', model: 'SCPH-37000B', release: '2002/08/01', price: 22000, good: 28600 },
  { name: 'ノーマル色', model: 'SCPH-39000', release: '2002/11/21', price: 8000, good: 10500 },
  { name: 'SILVER', model: 'SCPH-39000S', release: '2003/02/13', price: 17000, good: 20400 },
  { name: 'SAKURA', model: 'SCPH-39000SA', release: '2003/02/20', price: 25000, good: 30000 },
  { name: 'AQUA', model: 'SCPH-39000AQ', release: '2003/02/20', price: 16000, good: 20800 },
  { name: '色の記載なし', model: 'SCPH-50000', release: '2003/05/15', price: 20000, good: 24000 },
  { name: 'ミッドナイトブルー', model: 'SCPH-50000MB/NH', release: '2003/06/12', price: 16000, good: 20800 },
  { name: 'ミッドナイト・ブラック', model: 'SCPH-50000NB', release: '2003/11/13', price: 13000, good: 15600 },
  { name: 'セラミック・ホワイト', model: 'SCPH-50000CW', release: '2004/03/18', price: 28000, good: 36400 },
  { name: 'SAKURA', model: 'SCPH-50000SA', release: '2004/03/25', price: 28000, good: 36400 },
  { name: 'パール・ホワイト', model: 'SCPH-50000PW', release: '2004/07/15', price: 31000, good: 40300 },
  { name: 'チャコールブラック', model: 'SCPH-70000CB', release: '2004/11/03', price: 12000, good: 14400 },
  { name: 'セラミック・ホワイト', model: 'SCPH-70000CW', release: '2005/05/26', price: 12500, good: 15000 },
  { name: 'セラミック・ホワイト', model: 'SCPH-75000CW', release: '2005/11/01', price: 11500, good: 15000 },
  { name: 'サテン・シルバー', model: 'SCPH-75000SSS', release: '2005/11/23', price: 13000, good: 16900 },
  { name: 'チャコールブラック', model: 'SCPH-75000CB', release: '2005/12/12', price: 12000, good: 14400 },
  { name: 'チャコールブラック', model: 'SCPH-77000CB', release: '2006/09/15', price: 13000, good: 15600 },
  { name: 'セラミック・ホワイト', model: 'SCPH-77000CW', release: '2006/09/15', price: 16000, good: 20800 },
  { name: 'サテン・シルバー', model: 'SCPH-77000SS', release: '2006/11/22', price: 11000, good: 14300 },
  { name: 'ピンク', model: 'SCPH-77000PK', release: '2006/11/22', price: 26000, good: 31200 },
  { name: 'チャコールブラック', model: 'SCPH-79000CB', release: '2007/07/05', price: 20000, good: 24000 },
  { name: 'サテン・シルバー', model: 'SCPH-79000SS', release: '2007/07/12', price: 17000, good: 20400 },
  { name: 'セラミック・ホワイト', model: 'SCPH-79000CW', release: '2007/07/19', price: 13000, good: 16900 },
  { name: 'チャコール・ブラック', model: 'SCPH-90000CB', release: '2007/11/22', price: 14000, good: 16800 },
  { name: 'セラミック・ホワイト', model: 'SCPH-90000CW', release: '2007/11/22', price: 18000, good: 21600 },
  { name: 'サテンシルバー', model: 'SCPH-90000SS', release: '2007/11/22', price: 24000, good: 31200 },
  { name: 'シナバー・レッド', model: 'SCPH-90000CR', release: '2008/07/03', price: 25000, good: 32500 },
];

// 同じ検索結果のうち、限定版・ソフトや周辺機器を同梱したパック（同日・国内版）。価格の高い順
const packs: Row[] = [
  { name: 'ヨーロピアンオートモービル・カラーコレクション（メタリック・シルバー）', model: 'SCPH-30000RMS', release: '2001/11/08', price: 237600, good: 285100 },
  { name: 'ヨーロピアンオートモービル・カラーコレクション アストラル・ブルー', model: 'SCPH-30000RAB', release: '2001/11/08', price: 184800, good: 221800 },
  { name: 'Zガンダム百式ゴールドパック', model: 'SCPH-55000GU', release: '2003/12/04', price: 70000, good: 91000 },
  { name: '遙かなる時空の中で ～八葉抄～［綾なす想いスペシャルパック］', model: 'KOEI-00038', release: '2005/04/01', price: 31000, good: 40300 },
  { name: '三國無双4 ＆ PS2本体 一騎当千パック', model: 'KOEI-00036', release: '2005/02/24', price: 27000, good: 35100 },
  { name: 'Racing Pack セラミックホワイト', model: 'SCPH-55000GT', release: '2003/12/04', price: 25000, good: 32500 },
  { name: 'ファイナルファンタジーXII Pack', model: 'SCPH-75000FF', release: '2006/03/16', price: 24000, good: 31200 },
  { name: 'トイザらス限定 トイズブルー『ラチェット＆クランク』パック', model: 'SCPH-39000TB', release: '2002/12/03', price: 24000, good: 31200 },
  { name: 'BB Pack ミッドナイトブルー', model: 'SCPH-50000MB/NH', release: '2003/06/12', price: 23000, good: 27600 },
  { name: 'わくわく「アイトーイ」パック', model: 'SCJH-11001', release: '2004/12/16', price: 17000, good: 22100 },
  { name: 'レーシングパック', model: 'SCPH-70000GT', release: '2004/12/28', price: 16000, good: 20800 },
  { name: 'SCPH-10000［ヤマダ電機冬季限定パッケージ］', model: 'SCPH-10000', release: '—', price: 13000, good: 16900 },
  { name: 'GT3 Racing Pack', model: 'SCPH-35000GT', release: '2001/06/08', price: 12000, good: 14400 },
  { name: 'Ratchet ＆ Clank Action Pack', model: 'SCPH-39000RC', release: '2002/12/03', price: 11000, good: 14300 },
];

const faqs = [
  { q: 'PS2本体の買取価格はいくらですか？', a: '2026年12月27日に駿河屋の公式買取検索で確認した国内版・単体の本体32型番の掲載価格は、8,000〜31,000円（中央値16,000円）でした。最も低いのはSCPH-39000（ノーマル色）の8,000円、最も高いのはSCPH-50000PW（パール・ホワイト）の31,000円です。付属品・状態による減額前の金額です。' },
  { q: 'PS2は型番によって買取価格が違いますか？', a: '同じ型番の数字でも色によって差があります。12月27日の掲載価格では、SCPH-50000はミッドナイト・ブラック13,000円・ミッドナイトブルー16,000円・無印20,000円・セラミック・ホワイトとSAKURA 28,000円・パール・ホワイト31,000円で、最大18,000円の差でした。型番は本体底面のラベルで確認し、型番と色が一致する商品で買取価格を調べてください。' },
  { q: '一番高く売れるPS2本体はどれですか？', a: '同日に確認した国内版のうち最も高いのは、限定版「ヨーロピアンオートモービル・カラーコレクション（メタリック・シルバー）」（SCPH-30000RMS）の237,600円でした。同梱パックでは「Zガンダム百式ゴールドパック」の70,000円、通常の単体本体ではパール・ホワイト（SCPH-50000PW）の31,000円が最高です。' },
  { q: '初期型（SCPH-10000）はいくらですか？', a: '12月27日の駿河屋の掲載価格は、SCPH-10000が10,000円（美品12,000円）、SCPH-15000が9,600円、SCPH-18000が8,400円でした。初期型だから高いとは限らず、後期の色違いモデルのほうが高い掲載価格でした。' },
  { q: '12月7日の掲載から価格は変わりましたか？', a: '12月7日に掲載した16型番のうち、価格が変わったのはSCPH-50000（19,000円→20,000円）の1型番だけで、ほかの15型番は同額でした。' },
  { q: '付属品がそろっていないと減額されますか？', a: '駿河屋の減額基準リストでは、箱・説明書・動作に必要な付属品機器が欠品している場合は大幅な減額対象とされています。動作不良品や、コントローラー・ケーブル類が欠品しているゲーム機は、一部の商品のみ買取可能です。ジャンク品の本体はSCPH-90000が2,700円で、それ以外の型番は「メールにてお見積」でした（12月27日）。' },
];

export default function Ps2Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'PS2の買取価格｜本体32型番は8,000〜31,000円（駿河屋）', datePublished: '2026-12-07', dateModified: '2026-12-27', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: 'PS2 買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ハード別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS2（プレイステーション2）の買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>本体を型番・色別に駿河屋の公式ページで確認【{SURVEY_DATE}実測】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS2本体の買取価格は、{SURVEY_DATE}の駿河屋の公式買取検索で、国内版・単体の32型番が8,000〜31,000円（中央値16,000円）でした。限定版・同梱パックは最高237,600円です。同じ型番でも色によって最大18,000円の差があります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{SURVEY_DATE}（価格は同日に駿河屋の公式買取検索で確認。前回は2026年12月7日）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：本体は8,000〜31,000円、型番と色で価格が変わります</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>国内版の単体の本体：</span>32型番で8,000〜31,000円、中央値16,000円（最安 SCPH-39000 ノーマル色、最高 SCPH-50000PW パール・ホワイト）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>色による差：</span>SCPH-50000は色違い6種で13,000〜31,000円と、最大18,000円の差。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>限定版・パック：</span>「ヨーロピアンオートモービル・カラーコレクション」が184,800円・237,600円、「Zガンダム百式ゴールドパック」が70,000円。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>美品：</span>通常の買取価格より1,800〜9,300円高い「美品」の価格が別に掲載されています。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。駿河屋の買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS2本体の型番別の買取価格（駿河屋・{SURVEY_DATE}実測）</h2>
          <PriceTable rows={bodies} />
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：駿河屋 公式買取検索{src('プレイステーション2本体', '「プレイステーション2本体」')}（{SURVEY_DATE}確認）。関連順の1〜5ページ（100件）と、価格の高い順の1〜3ページ（60件・15,000円まで）を取得し、国内版・単体の本体32型番を発売日順に並べています。該当件数は1,242件（ソフト・周辺機器を含む）で、6ページ目以降は確認していないため、15,000円未満の本体に漏れがある可能性があります。海外版・開発機・同梱パックは除いています。
          </p>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>初期型・通常色は1万円前後：</span>SCPH-10000（10,000円）・15000（9,600円）・18000（8,400円）・30000（8,800円）・39000 ノーマル色（8,000円）は、32型番の中で低い価格帯でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>色で価格が変わる：</span>SCPH-50000はミッドナイト・ブラック13,000円〜パール・ホワイト31,000円、SCPH-77000はサテン・シルバー11,000円〜ピンク26,000円、SCPH-90000はチャコール・ブラック14,000円〜シナバー・レッド25,000円でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>12月7日からの変化：</span>前回掲載の16型番のうち、変わったのはSCPH-50000（19,000円→20,000円）だけでした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>型番は底面のラベルで確認：</span>同じ「PS2本体」でも型番・色で1万円以上違うため、申込みの前に型番と色が一致する商品を選んでください。</li>
            </ul>
          </div>
          <p className="text-xs mt-4 p-3 rounded" style={{ color: 'var(--color-text-light)', background: 'rgba(245,158,11,0.08)' }}>
            【訂正】2026年12月7日の版では、検索結果の1ページ目だけを集計し「通常カラーの本体は16型番・8,000〜26,000円」「限定パックは最高70,000円」と記載していました。12月27日に検索結果を取り直したところ、国内版の単体の本体は32型番・最高31,000円、限定版の最高は237,600円でした。お詫びして訂正します。
          </p>
        </section>

        <section className="mb-12" id="pack">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />限定版・同梱パックの買取価格（国内版14商品）</h2>
          <PriceTable rows={packs} />
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            最も高い「ヨーロピアンオートモービル・カラーコレクション（メタリック・シルバー）」（237,600円）は、単体の本体で最も高いパール・ホワイト（31,000円）の約7.7倍でした。パックの価格は、同梱品・付属品がそろっていることが前提です。同じ検索結果では、海外版の本体（北米版 SCPH-90001 チャコールブラックの43,000円など）や開発機（Debugging Station DTL-H50000 の64,000円）にも価格が付いていました。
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
