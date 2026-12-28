import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = '3DSソフトの買取価格｜駿河屋1,085件の価格分布と高く売れるソフト・海外版の扱い【2026年12月28日実測】';
const DESCRIPTION =
  '3DSソフトの買取価格を、駿河屋の公式買取検索で2026年12月28日に1,085件確認し、価格帯ごとの件数と高く売れるソフトをまとめました。海外版の件数、12月12日からの価格の変化、ゲオとの比較も掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['3ds ソフト 買取', '3ds ソフト 買取価格', '3dsソフト 売る', '3ds ソフト 高く売れる', '3ds ソフト 買取 比較'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/3ds-soft/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const SURVEY_DATE = '2026年12月28日';
const COMPARE_DATE = '2026年12月12日';
const SURUGAYA_LIST =
  'https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=3DS&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html';
const GEO_SEARCH = 'https://buy.geo-online.co.jp/search/result/?sort=3&word=';

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 駿河屋 公式買取検索（category=ゲーム・検索語「3DS」・ハード/ソフト=ソフト・価格の高い順）を2026-12-28 16時台に全57ページ取得（30秒間隔）。
// 全1,126件のうち種類が「ニンテンドー3DSソフト」の1,085件（[新規追加]の印つき7件を含む）。価格の掲載716件（美品・未開封の価格が並ぶ9件は通常の価格で集計）・「メールにてお見積」369件
// 12/12 は同じ検索で1,125件中1,084件（価格の掲載711件・メールにてお見積373件）
const bands = [
  { label: '300〜500円', count: 122 },
  { label: '501〜1,000円', count: 174 },
  { label: '1,001〜3,000円', count: 273 },
  { label: '3,001〜10,000円', count: 123 },
  { label: '10,001円以上', count: 24 },
];

const top = [
  { title: 'ニンテンドー3DSガイド ルーヴル美術館［日本会場限定 パッケージ版］', release: '2013/11/27', price: 85000 },
  { title: 'ニンテンドー3DSガイド ルーヴル美術館［フランス会場限定 パッケージ版］', release: '2013/11/27', price: 52000 },
  { title: 'NANO ASSAULT（ナノアサルト）［廉価版］', release: '2013/03/28', price: 45000 },
  { title: 'メタルファイトベイブレード4D×ZEROG アルティメットトーナメント 同梱版', release: '2013/12/19', price: 32000 },
  { title: 'ハコボーイ! ハコづめBOX', release: '2017/02/02', price: 31000 },
  { title: 'セガ3D復刻アーカイブス1・2・3 トリプルパック', release: '2016/12/22', price: 31000 },
  { title: 'アドベンチャー・タイム ネームレス王国の3人のプリンセス', release: '2016/12/15', price: 28000 },
  { title: '逆転裁判 1～6 COMPLETE EDITION［イーカプコン限定版］', release: '2017/11/22', price: 28000 },
  { title: 'ハイスクールD×D［限定版］', release: '2013/12/19', price: 21000 },
  { title: 'NANO ASSAULT（ナノアサルト）', release: '2012/04/19', price: 19000 },
];

// 同じエディション同士で比較（駿河屋は上の全件取得から、ゲオは宅配買取の買取価格検索でタイトル名を検索・いずれも12/12 2〜3時台）
type Cmp = { title: string; geoQuery: string; suruga: number | null; geo: number };
// 12/28 の全件取得で、上の人気タイトルの駿河屋の価格を再確認（ゲオは buy.geo-online.co.jp が12月下旬に接続できず再確認していない）
const changes = [
  { title: '妖怪ウォッチ2 真打', before: 4300, after: 3200 },
  { title: '妖怪ウォッチ2 元祖', before: 1800, after: 1400 },
  { title: 'ゼルダの伝説 時のオカリナ 3D', before: 1400, after: 1300 },
  { title: 'ポケットモンスター オメガルビー', before: 1300, after: 1200 },
  { title: 'ファイアーエムブレム if 暗夜王国', before: 2300, after: 2500 },
];
const compare: Cmp[] = [
  { title: '妖怪ウォッチ2 真打', geoQuery: '妖怪ウォッチ2', suruga: 4300, geo: 4000 },
  { title: 'ファイアーエムブレム無双 プレミアムBOX', geoQuery: 'ファイアーエムブレム無双', suruga: 3000, geo: 800 },
  { title: 'ドラゴンクエストVIII 空と海と大地と呪われし姫君', geoQuery: 'ドラゴンクエストVIII', suruga: 2000, geo: 3000 },
  { title: 'ファイアーエムブレム if 暗夜王国', geoQuery: 'ファイアーエムブレム if', suruga: 2300, geo: 1000 },
  { title: '妖怪ウォッチ2 元祖', geoQuery: '妖怪ウォッチ2', suruga: 1800, geo: 1500 },
  { title: '妖怪ウォッチ2 本家', geoQuery: '妖怪ウォッチ2', suruga: 1600, geo: 1500 },
  { title: 'ポケットモンスター ウルトラサン', geoQuery: 'ポケットモンスター ウルトラサン', suruga: 1600, geo: 1500 },
  { title: 'ポケットモンスター ウルトラムーン', geoQuery: 'ポケットモンスター ウルトラムーン', suruga: 1600, geo: 1300 },
  { title: 'ゼルダの伝説 時のオカリナ 3D', geoQuery: 'ゼルダの伝説 時のオカリナ 3D', suruga: 1400, geo: 500 },
  { title: 'ポケットモンスター オメガルビー', geoQuery: 'ポケットモンスター オメガルビー', suruga: 1300, geo: 1000 },
  { title: 'ポケットモンスター X', geoQuery: 'ポケットモンスター X', suruga: 800, geo: 500 },
  { title: 'ポケットモンスター ムーン', geoQuery: 'ポケットモンスター ムーン', suruga: 400, geo: 300 },
  { title: 'ポケットモンスター サン', geoQuery: 'ポケットモンスター サン', suruga: 300, geo: 300 },
  { title: 'ポケットモンスター Y', geoQuery: 'ポケットモンスター Y', suruga: null, geo: 800 },
  { title: 'ポケットモンスター アルファサファイア', geoQuery: 'ポケットモンスター アルファサファイア', suruga: null, geo: 1000 },
  { title: '星のカービィ ロボボプラネット', geoQuery: '星のカービィ ロボボプラネット', suruga: null, geo: 500 },
  { title: 'マリオカート7', geoQuery: 'マリオカート7', suruga: null, geo: 50 },
  { title: 'New スーパーマリオブラザーズ2', geoQuery: 'Newスーパーマリオブラザーズ2', suruga: null, geo: 50 },
  { title: 'スーパーマリオ3Dランド', geoQuery: 'スーパーマリオ3Dランド', suruga: null, geo: 50 },
];

const faqs = [
  { q: '3DSソフトの買取価格はいくらですか？', a: '2026年12月28日に駿河屋の公式買取検索で確認した3DSソフト1,085件のうち、価格が掲載されていた716件の中央値は1,300円でした。価格帯は1,001〜3,000円が273件で最も多く、最も低い掲載価格は300円です。残りの369件は「メールにてお見積」で、価格は掲載されていませんでした。' },
  { q: '一番高く売れる3DSソフトは何ですか？', a: '同日の駿河屋の掲載価格で最も高いのは「ニンテンドー3DSガイド ルーヴル美術館［日本会場限定 パッケージ版］」の85,000円でした（12月12日は90,000円）。10,001円以上のソフトは24件で、限定版・同梱版・まとめ売りのパックや、流通量の少ないソフトが中心です。' },
  { q: '駿河屋とゲオではどちらが高く売れますか？', a: '2026年12月12日に同じエディションで両社の掲載価格を確認できた13タイトルでは、駿河屋が高いものが11タイトル、ゲオが高いものが1タイトル（ドラゴンクエストVIII）、同額が1タイトル（ポケットモンスター サン）でした。ただし、マリオカート7など6タイトルは駿河屋が「メールにてお見積」で価格が掲載されておらず、ゲオでは50〜1,000円の価格が掲載されていました。' },
  { q: 'マリオカート7やポケモンYは駿河屋でいくらですか？', a: '12月12日と12月28日のどちらも、マリオカート7・ポケットモンスター Y・ポケットモンスター アルファサファイア・星のカービィ ロボボプラネット・New スーパーマリオブラザーズ2・スーパーマリオ3Dランドは、駿河屋の買取検索で「メールにてお見積」と表示され、価格は掲載されていませんでした。価格を事前に知りたい場合は、価格が掲載されているゲオなどの買取価格検索も合わせてご確認ください。' },
  { q: '海外版の3DSソフトも売れますか？', a: '駿河屋の買取検索では、北米版・EU版などの海外版も買取対象として掲載されています。2026年12月28日に確認した3DSソフト1,085件のうち217件が商品名に「国内版本体動作不可」と記載された海外版で、そのうち162件に価格が掲載されていました（中央値1,100円）。国内版で価格が掲載されていた554件の中央値は1,400円です。海外版は国内の3DS本体では遊べないと記載されているため、購入時に海外版と気づかずに持っている場合は、商品名と型番で検索して区別してください。' },
  { q: '箱や説明書がないと減額されますか？', a: '駿河屋の減額基準リストでは、箱（ケース）・説明書の欠品は大幅な減額対象とされています。また、パッケージの傷み・汚れ・日焼けも減額対象です。一方、説明書を取り出す際につくケース爪の跡など、通常の使用で自然につく傷みは減額対象外とされています。' },
];

export default function ThreeDsSoftPage() {
  const both = compare.filter((c) => c.suruga !== null);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '3DSソフトの買取価格｜駿河屋1,085件の価格分布と高く売れるソフト・海外版の扱い', datePublished: '2026-12-12', dateModified: '2026-12-28', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: '3DSソフト 買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            3DSソフトの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の1,085件を価格帯別に集計し、高く売れるソフトと海外版の件数を確認【{SURVEY_DATE}実測】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            3DSソフトの買取価格は、{SURVEY_DATE}の駿河屋の公式買取検索で、価格が掲載されていた716件の中央値が1,300円でした。10,000円を超えるソフトは24件で、限定版や同梱版が中心です。マリオカート7などの定番の人気タイトルは、駿河屋では価格が掲載されていないものがあります。また、1,085件のうち217件は国内の本体では動かない海外版です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{SURVEY_DATE}（駿河屋の価格は同日に公式買取検索で確認。ゲオとの比較は{COMPARE_DATE}の確認です）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：中央値は1,300円、人気タイトルは2社の価格を見比べてください</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>価格の分布：</span>駿河屋の3DSソフト1,085件のうち、価格の掲載は716件（中央値1,300円・最低300円）、「メールにてお見積」は369件でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>高く売れるソフト：</span>10,001円以上は24件で、最高はルーヴル美術館ガイドの日本会場限定パッケージ版（85,000円）です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>海外版：</span>1,085件のうち217件は「国内版本体動作不可」と記載された北米版・EU版などです。価格の掲載があった海外版の中央値は1,100円で、国内版（1,400円）より低い結果でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>駿河屋とゲオ：</span>{COMPARE_DATE}に同じエディションで比べられた13タイトルのうち、駿河屋が高いものが11タイトルでした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>価格が出ないソフト：</span>マリオカート7・スーパーマリオ3Dランドなど6タイトルは駿河屋で価格の掲載がなく、ゲオでは50〜1,000円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に各社の公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="distribution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />3DSソフトの買取価格の分布（駿河屋・{SURVEY_DATE}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している716件に占める割合</th></tr></thead>
              <tbody>
                {bands.map((b) => (
                  <tr key={b.label}>
                    <td className="font-bold text-sm">{b.label}</td>
                    <td className="text-sm">{b.count}件</td>
                    <td className="text-sm">{Math.round((b.count / 716) * 1000) / 10}%</td>
                  </tr>
                ))}
                <tr>
                  <td className="font-bold text-sm">メールにてお見積（価格の掲載なし）</td>
                  <td className="text-sm">369件</td>
                  <td className="text-sm">－</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索（ゲーム・「3DS」・ソフト・価格の高い順）')}（{SURVEY_DATE}に全1,126件を取得）。種類が「ニンテンドー3DSソフト」の1,085件を集計し、同じ検索に出たSwitch・PS4などのソフト41件は除いています。美品・未開封の価格が並んで表示される9件は、通常の価格で集計しました。{COMPARE_DATE}の取得では、同じ条件で1,084件（価格の掲載711件）でした。検索語「3DS」に当たらない3DSソフトは含まれていない可能性があります。
          </p>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>価格が掲載されるのは300円から：</span>駿河屋の掲載価格に300円未満のものはなく、価格が掲載されていないソフト（369件）は「メールにてお見積」の扱いでした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>発売年による差：</span>発売年別の中央値は、2011年発売（81件）が1,000円、2015年発売（90件）が1,900円、2017年発売（67件）が2,000円でした。後期に発売されたソフトのほうが、掲載価格の中央値が高い結果です。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>限定版・まとめ売りのパック：</span>ポケットモンスター オメガルビー・アルファサファイア ダブルパックは13,000円で、オメガルビー単品（1,200円）の約11倍でした。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格が高い3DSソフト（駿河屋の上位10件）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>ソフト名（駿河屋の記載）</th><th>発売日</th><th>買取価格</th></tr></thead>
              <tbody>
                {top.map((t, i) => (
                  <tr key={t.title}>
                    <td className="text-sm">{i + 1}</td>
                    <td className="font-bold text-sm">{t.title}</td>
                    <td className="text-sm">{t.release}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(t.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索')}（{SURVEY_DATE}確認）。同じタイトルでも通常版・限定版・廉価版で価格が大きく異なります。お手元のソフトのエディションを確認してください。</p>
        </section>

        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />人気タイトルの買取価格：駿河屋とゲオの比較（{COMPARE_DATE}確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ソフト名</th><th>駿河屋</th><th>ゲオ（宅配買取）</th><th>高いほう</th></tr></thead>
              <tbody>
                {compare.map((c) => (
                  <tr key={c.title}>
                    <td className="font-bold text-sm">{c.title}</td>
                    <td className="text-sm">{c.suruga === null ? 'メールにてお見積' : yen(c.suruga)}</td>
                    <td className="text-sm">{ext(`${GEO_SEARCH}${encodeURIComponent(c.geoQuery)}`, yen(c.geo))}</td>
                    <td className="text-sm">{c.suruga === null ? '－' : c.suruga > c.geo ? '駿河屋' : c.suruga < c.geo ? 'ゲオ' : '同額'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            両社の価格を確認できた{both.length}タイトルでは、駿河屋が高いものが11タイトルでした。差が大きかったのはファイアーエムブレム無双 プレミアムBOX（駿河屋3,000円・ゲオ800円）、ファイアーエムブレム if 暗夜王国（2,300円・1,000円）、ゼルダの伝説 時のオカリナ 3D（1,400円・500円）です。一方、マリオカート7・New スーパーマリオブラザーズ2・スーパーマリオ3Dランドはゲオで50円、駿河屋は価格の掲載がありませんでした。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索')}・ゲオの買取 公式買取価格検索（各タイトル名で検索・{COMPARE_DATE}確認）。ゲオの価格検索には「商品の状態・在庫状況及び、更新のタイミングにより価格が変動する可能性」がある旨の注記があります。ベスト版・廉価版は除き、通常版同士で比較しています。
          </p>
          <h3 className="font-bold mt-6 mb-3" style={{ color: 'var(--color-deep-blue)' }}>{COMPARE_DATE}から{SURVEY_DATE}までの駿河屋の価格の変化</h3>
          <p className="text-sm mb-3" style={{ color: 'var(--color-text-light)' }}>上の19タイトルのうち、駿河屋で価格が掲載されていた13タイトルを{SURVEY_DATE}に再確認しました。8タイトルは同額で、価格が変わったのは次の5タイトルです。価格が掲載されていなかった6タイトルは、{SURVEY_DATE}も「メールにてお見積」のままでした。</p>
          <ul className="space-y-1 text-sm" style={{ color: 'var(--color-text-light)' }}>
            {changes.map((c) => (
              <li key={c.title}>・{c.title}：{yen(c.before)} → <span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>{yen(c.after)}</span>（{c.after > c.before ? '+' : '−'}{yen(Math.abs(c.after - c.before))}）</li>
            ))}
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索')}（{COMPARE_DATE}・{SURVEY_DATE}の全件取得）。ゲオの価格は{SURVEY_DATE}には再確認していないため、上の比較表は{COMPARE_DATE}時点の両社の価格です。</p>
        </section>

        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />査定で減額される条件（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・箱（ケース）・説明書（解説書）など必須付属品が欠品している場合は、大幅な減額対象です。</li>
            <li>・同梱特典品のないものは減額対象です（限定版・同梱版で特に注意が必要です）。</li>
            <li>・パッケージの傷み・汚れ・日焼けは減額対象で、程度によっては買取不可となります。</li>
            <li>・説明書を取り出す際につくケース爪の跡など、通常の使用で自然につく傷みや汚れは減額対象外です（高額商品は少しの傷みでも減額される場合があります）。</li>
            <li>・カセットタイプのゲームは、はがき・チラシの有無は減額対象になりません（一部対象外の商品があります）。</li>
            <li>・古い商品の経年劣化は、減額対象とはなりません。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            3DS・DS本体の売り方は<Link href="/hardware/3ds/" style={linkStyle}>3DS・DSの買取</Link>、箱がないソフトの扱いは<Link href="/knowledge/boxless/" style={linkStyle}>箱なしのゲームの買取</Link>、高額になりやすいソフトの傾向は<Link href="/software/high-value/" style={linkStyle}>高価買取のゲームソフト</Link>で解説しています。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_RULES, '駿河屋 減額基準リスト')}（{COMPARE_DATE}確認）。</p>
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
            <Link href="/hardware/3ds/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>3DS・DSの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体の売り方</p>
            </Link>
            <Link href="/software/ps2-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS2ソフトの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>駿河屋の価格分布</p>
            </Link>
            <Link href="/software/switch-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switchソフトの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>任天堂ソフトを高く売るコツ</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
