import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

// 2026-12-11 新設（競合参考ページ拡張・KW「プレイステーション 買取」）。ゲオ宅配買取「買取価格検索」で PlayStation5／PlayStation 5／PlayStation4／PlayStation3／PlayStation2／PlayStation Vita／PlayStation Portable／PlayStation SCPH／PS one を検索（価格が高い順・全ページ）し、カテゴリ「ゲーム機本体」の商品を世代別に当サイトが集計（2026-12-11 2時台）。
const TITLE = 'プレイステーションの買取価格｜PS5〜初代PSまで世代別に比較（ゲオ宅配買取の本体約520件）【2026年12月11日実測】';
const DESCRIPTION =
  'プレイステーション本体の買取価格を、ゲオの宅配買取で2026年12月11日に世代別に確認しました。PS5は37,000〜115,000円、PS4は16,000〜24,000円、PS3は4,500〜9,000円、初代PSは1,000〜2,000円です。型番ごとの差もまとめています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['プレイステーション 買取', 'プレステ 買取', 'プレイステーション 本体 買取', 'プレステ 買取価格', 'playstation 買取'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/playstation/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const SURVEY_DATE = '2026年12月11日';
const GEO = (w: string) => `https://buy.geo-online.co.jp/search/result/?word=${encodeURIComponent(w)}&sort=3`;

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 世代別のまとめ（通常モデル＝同梱版・限定版・ソフト付属なしの記念モデル等を除く）
const gens = [
  { gen: 'PS5', count: 33, range: '37,000〜115,000円', top: 'PS5 Pro（CFI-7000B01・CFI-7100B01）115,000円', href: '/hardware/ps5/', word: 'PlayStation 5' },
  { gen: 'PS4', count: 235, range: '16,000〜24,000円', top: 'PS4 Pro 2TB（CUH-7200CB01）24,000円', href: '/hardware/ps4/', word: 'PlayStation4' },
  { gen: 'PS3', count: 77, range: '4,500〜9,000円', top: '500GB（CECH-4000C・4200C・4300C）9,000円', href: '/hardware/ps3/', word: 'PlayStation3' },
  { gen: 'PS Vita', count: 155, range: '11,000〜20,000円', top: 'PlayStation Vita TV（VTE-1000AB01）20,000円', href: '/hardware/ps-vita/', word: 'PlayStation Vita' },
  { gen: 'PS2', count: 13, range: '2,500円', top: 'SCPH-10000・15000・18000・30000 いずれも2,500円', href: '/hardware/ps2/', word: 'PlayStation2' },
  { gen: '初代PS・PS one', count: 10, range: '1,000〜2,000円', top: 'SCPH-9000・PS one（SCPH-100）2,000円', href: '/hardware/ps1/', word: 'PlayStation SCPH' },
];

// 型番別（ゲオ・最高価格）
const models = [
  { gen: 'PS5', model: 'PS5 Pro（CFI-7000B01／CFI-7100B01）', price: '115,000円' },
  { gen: 'PS5', model: 'PS5（CFI-2000）／デジタル・エディション（CFI-2000）', price: '66,000円／59,000円' },
  { gen: 'PS5', model: 'PS5（CFI-1200）／デジタル・エディション（CFI-1200）', price: '54,000円／47,000円' },
  { gen: 'PS5', model: 'PS5（CFI-1000・1100）／デジタル・エディション（CFI-1000・1100）', price: '49,000円／42,000円' },
  { gen: 'PS5', model: 'デジタル・エディション 日本語専用', price: '37,000円' },
  { gen: 'PS4', model: 'PS4 Pro（CUH-7000〜7200）', price: '22,000〜24,000円' },
  { gen: 'PS4', model: '薄型（CUH-2000〜2200）', price: '18,000〜19,000円' },
  { gen: 'PS4', model: '初期型（CUH-1000〜1200）', price: '16,000〜19,000円' },
  { gen: 'PS3', model: '後期型（CECH-4000〜4300）', price: '7,000〜9,000円' },
  { gen: 'PS3', model: '薄型（CECH-2000〜3000）', price: '5,000〜7,500円' },
  { gen: 'PS3', model: '初期型（CECH-A00〜L00）', price: '4,500〜6,500円' },
  { gen: 'PS Vita', model: 'PlayStation Vita TV（VTE-1000AB01）', price: '20,000円' },
  { gen: 'PS Vita', model: 'Wi-Fiモデル PCH-2000（12色）', price: '13,000円' },
  { gen: 'PS Vita', model: 'Wi-Fiモデル PCH-1000（4色）', price: '11,000円' },
];

const faqs = [
  { q: 'プレイステーション本体の買取価格はいくらですか？', a: '2026年12月11日にゲオの宅配買取「買取価格検索」で確認した通常モデルの最高価格は、PS5が37,000〜115,000円、PS4が16,000〜24,000円、PS3が4,500〜9,000円、PS Vitaが11,000〜20,000円、PS2が2,500円、初代PlayStation・PS oneが1,000〜2,000円でした。表示は状態の良い品の最高価格で、状態や付属品により下がります。' },
  { q: '一番高く売れるプレイステーションはどれですか？', a: '同日のゲオの検索結果で最も高いのは、PS5 Pro（CFI-7000B01・CFI-7100B01）の115,000円でした。PS5 Pro 30周年 特別セット（限定版）も115,000円です。' },
  { q: 'PS2や初代プレステはまだ売れますか？', a: 'ゲオの宅配買取では、PS2はSCPH-10000・15000・18000・30000の通常モデルがいずれも2,500円、初代PlayStationはSCPH-1000〜7500が1,000円、SCPH-9000とPS one（SCPH-100）が2,000円でした（2026年12月11日確認）。古い世代は買取店ごとの差が大きいため、PS2・初代PSの個別ページで駿河屋の価格もご確認ください。' },
  { q: '同じPS5でも型番で価格は変わりますか？', a: '変わります。同日のゲオの価格では、ディスクドライブ搭載のPS5はCFI-2000が66,000円、CFI-1200が54,000円、CFI-1000・1100が49,000円でした。デジタル・エディションは同じ型番で7,000円前後低く、日本語専用のデジタル・エディションは37,000円です。型番は本体のラベルや外箱で確認できます。' },
  { q: 'PSPはいくらで売れますか？', a: '2026年12月11日にゲオの宅配買取で「PlayStation Portable」を検索したところ、本体として表示されたのは同梱版2件（いずれも6,000円）のみでした。PSPの型番別の価格は、駿河屋などの価格を掲載したPSPの買取価格ページでご確認ください。' },
];

export default function PlayStationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'プレイステーションの買取価格｜PS5〜初代PSまで世代別に比較（ゲオ宅配買取）', datePublished: '2026-12-11', dateModified: '2026-12-11', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: 'プレイステーション 買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ハード別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            プレイステーションの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>PS5〜初代PSまで世代別にゲオの宅配買取で比較【{SURVEY_DATE}実測】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            プレイステーション本体の買取価格は、{SURVEY_DATE}のゲオの宅配買取で、通常モデルの最高価格がPS5 37,000〜115,000円、PS4 16,000〜24,000円、PS3 4,500〜9,000円、PS Vita 11,000〜20,000円、PS2 2,500円、初代PS 1,000〜2,000円でした。世代ごとの詳しい価格は、各機種のページで駿河屋などと比べています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{SURVEY_DATE}（価格は同日にゲオの宅配買取「買取価格検索」で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：新しい世代ほど高く、PS3より前は1万円未満です</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS5：</span>最高はPS5 Proの115,000円。通常のPS5は型番で37,000〜66,000円。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS4・PS Vita：</span>PS4は16,000〜24,000円、PS Vitaは11,000〜20,000円で、1万円台が中心。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS3以前：</span>PS3は最高9,000円、PS2は2,500円、初代PSは2,000円まで。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>掲載価格は状態の良い品の最高価格で、査定額を保証するものではありません。売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="gens">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />世代別の買取価格（ゲオ宅配買取・{SURVEY_DATE}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>世代</th><th>本体の表示件数</th><th>通常モデルの最高価格</th><th>最も高い通常モデル</th><th>詳しい価格</th></tr></thead>
              <tbody>
                {gens.map((r) => (
                  <tr key={r.gen}>
                    <td className="font-bold text-sm">{ext(GEO(r.word), r.gen)}</td>
                    <td className="text-sm">{r.count}件</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{r.range}</td>
                    <td className="text-sm">{r.top}</td>
                    <td className="text-sm"><Link href={r.href} style={linkStyle}>{r.gen}の買取</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：ゲオ 宅配買取「買取価格検索」（世代名のリンク先の検索結果・価格が高い順・全ページ、{SURVEY_DATE}確認）。表示件数は、検索結果のうちカテゴリが「ゲーム機本体」の商品の数で、同梱版・限定版を含みます（合計523件）。「通常モデル」は、同梱版・限定版・セット・ソフトの付属しない記念モデルを除いた本体で、当サイトが商品名から分類しました。初代PSの「PSone&液晶モニター COMBO」（4,000円）はモニターとのセットのため通常モデルから除きました。PS2は通常モデルの表示が4件のみで、後期の薄型モデルは検索結果にありませんでした。
          </p>
        </section>

        <section className="mb-12" id="models">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />型番別の買取価格（ゲオ・{SURVEY_DATE}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>世代</th><th>モデル・型番</th><th>最高価格</th></tr></thead>
              <tbody>
                {models.map((r) => (
                  <tr key={r.model}>
                    <td className="text-sm">{r.gen}</td>
                    <td className="font-bold text-sm">{r.model}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：上と同じゲオの検索結果（{SURVEY_DATE}確認）。同じ型番でもカラー・容量で価格が違うものは範囲で示しています。</p>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>同じ世代でも後期の型番ほど高い：</span>PS5はCFI-2000（66,000円）がCFI-1000（49,000円）より17,000円、PS3は後期型（最高9,000円）が初期型（最高6,500円）より2,500円高く表示されていました。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS5のデジタル・エディションは7,000円前後低い：</span>CFI-2000・1200・1000/1100のいずれも、ディスクドライブ搭載モデルより7,000円低い価格でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS Vitaは新型が2,000円高い：</span>PCH-2000（13,000円）はPCH-1000（11,000円）より2,000円高く、据え置き型のVita TVは20,000円でした。</li>
            </ul>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>差額は当サイトが上の掲載価格から計算したものです。</p>
          </div>
        </section>

        <section className="mb-12" id="before">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前の準備</h2>
          <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
            PS5・PS4・PS3は、売る前にアカウントのサインアウトと本体の初期化が必要です。手順は<Link href="/knowledge/data-delete/" style={linkStyle}>データ削除・初期化方法</Link>、PS3は<Link href="/knowledge/ps3-reset/" style={linkStyle}>PS3の初期化</Link>で解説しています。付属品の確認は<Link href="/knowledge/ps5-accessories/" style={linkStyle}>PS5の付属品</Link>・<Link href="/knowledge/ps4-accessories/" style={linkStyle}>PS4の付属品</Link>をご覧ください。宅配でまとめて売る場合の申込条件・入金までの日数の違いは、<Link href="/compare/bookoff-vs-netoff/" style={linkStyle}>ブックオフとネットオフの違い</Link>で比べています。
          </p>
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
            <Link href="/hardware/ranking/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>本体の買取価格ランキング</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>4社の公式価格で比較</p>
            </Link>
            <Link href="/hardware/psp/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PSPの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>型番別の価格</p>
            </Link>
            <Link href="/hardware/psvr/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PSVRの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>型番別の価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
