import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'PS3の掃除のしかた｜取扱説明書のお手入れ方法と使ってはいけないもの、修理受付の終了日、本体の買取価格【2026年12月8日確認】';
const DESCRIPTION =
  'PS3の掃除のしかたを、PS3取扱説明書（初期型・CECH-H00・CECH-4200）の「お手入れ」の記載でまとめました。通風孔・本体・端子・レンズ・ディスクの手入れ方法、使ってはいけないもの、型番別の修理受付終了日、ゲオの買取価格を掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ps3 掃除', 'ps3 お手入れ', 'ps3 ほこり', 'ps3 通風孔 掃除', 'ps3 修理 終了'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps3-cleaning/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月8日';
const SRC_4200 = 'https://www.jp.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECH-4200C-4.4_WEB.pdf';
const SRC_H00 = 'https://www.jp.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECHH00-2.00_1_WEB.pdf';
const SRC_00 = 'https://www.jp.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_PS3-00-1.0_1_WEB.pdf';
const SRC_REPAIR = 'https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/';
const GEO_URL = 'https://buy.geo-online.co.jp/search/result/?word=CECH&sort=3';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// PS3取扱説明書「お手入れ」（初期型 PS3-00・CECH-H00・CECH-4200C の3冊で同じ記載・2026-12-08 確認）を当サイトが部位ごとに1表にしたもの
const parts = [
  { part: '通風孔', how: 'ほこりがたまっているときは、掃除機などでほこりを取り除く', note: '設置後も1年に1度、通風孔やプラグとコンセントの間にほこりがたまっていないか点検するよう記載' },
  { part: '本体・コントローラーのプラスチック部分（キャビネット）', how: '乾いた柔らかい布でふく', note: '殺虫剤など揮発性のもの、シンナー・ベンジン・アルコール、化学ぞうきんは使わない。ゴムやビニール製品を長期間接触させない' },
  { part: '端子類（本体・電源コードなど）', how: '汚れているときは乾いた布でふき取る', note: '汚れたまま使うと正しく通電しないことがある' },
  { part: 'レンズとレンズ周辺', how: 'さわらない。ディスクの出し入れ時以外はディスクカバーを閉じておく（CECH-4200の記載）', note: '汚れたり触れたりすると正しく動作しないことがある' },
  { part: 'ディスク', how: '柔らかい布で中心から外の方向へ軽くふく', note: 'ベンジン・シンナー・レコードクリーナー・静電気防止剤は使わない' },
];

const avoid = [
  'お手入れの前に電源コードのプラグをコンセントから抜く（3冊とも冒頭に記載）',
  '端子類・通風孔（CECH-H00はディスクスロットも）に水や異物を入れない',
  '壁などから10cm以上離し、毛足の長いじゅうたん・布団の上や密閉された狭い場所に置かない',
  'ほこりやたばこの煙が多い場所に置かない（CECH-4200では、ほこりやヤニがレンズなど内部の部品に付くと故障の原因になると記載）',
];

// プレイステーション公式「アフターサービス受付終了製品」（2026-12-08 確認）
const repairs = [
  { model: 'CECH-A00／B00（初期型）', end: '2014年4月2日' },
  { model: 'CECH-H00シリーズ・CECH-Q00AC', end: '2014年7月2日' },
  { model: 'CECH-L00', end: '2016年7月31日' },
  { model: 'CECH-2000／2100シリーズ', end: '2016年3月31日' },
  { model: 'CECH-2500シリーズ', end: '2017年3月31日' },
  { model: 'CECH-3000シリーズ', end: '2019年5月31日' },
  { model: 'CECH-4000シリーズ', end: '2018年11月30日' },
  { model: 'CECH-4200シリーズ', end: '2019年9月30日' },
  { model: 'CECH-4300シリーズ', end: '2022年4月30日' },
];

type P = { name: string; price: string };
// ゲオ 宅配買取「買取価格検索」（word=CECH・価格が高い順）の最高価格（2026-12-08 3時台）
const bodies: P[] = [
  { name: 'PlayStation3 CECH-4000C／4200C／4300C（500GB）チャコール・ブラック', price: '9,000円' },
  { name: 'PlayStation3 CECH-2500B／3000B（320GB）チャコール・ブラック', price: '7,500円' },
];

const faqs = [
  { q: 'PS3の通風孔のほこりは何で取ればよいですか？', a: 'PS3の取扱説明書では、通風孔にほこりがたまっているときは掃除機などで取り除くよう記載されています。作業の前に電源コードのプラグをコンセントから抜いてください。' },
  { q: 'PS3の本体をアルコールでふいてもよいですか？', a: '取扱説明書では、表面の変質・変色を防ぐため、シンナー・ベンジン・アルコールを使わないこと、化学ぞうきんでふかないことが記載されています。本体のプラスチック部分は乾いた柔らかい布でふきます。' },
  { q: 'PS3を分解して中を掃除できますか？', a: '当サイトが確認した取扱説明書のお手入れの項目は、通風孔・本体表面・端子・ディスクで、分解して内部を掃除する手順は記載されていません。端子類や通風孔に水や異物を入れないことも注意事項に挙げられています。' },
  { q: 'PS3は今もメーカー修理に出せますか？', a: 'プレイステーション公式の「アフターサービス受付終了製品」では、PS3は最終のCECH-4300シリーズまで全機種の受付終了日が掲載されています（CECH-4300シリーズは2022年4月30日）。ディスクが本体内部から取り出せない場合は有償で対応すると記載されています。' },
  { q: '掃除してから売ると買取価格は上がりますか？', a: '買取価格への影響は業者の査定基準によるため、当サイトでは断定できません。ほこりや汚れは外観の状態として見られるため、取扱説明書の範囲で表面と通風孔のほこりを取ってから送ると、状態の確認がしやすくなります。' },
];

export default function Ps3CleaningPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'PS3の掃除のしかた｜取扱説明書のお手入れ方法と使ってはいけないもの', datePublished: '2026-12-08', dateModified: '2026-12-08', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'PS3の掃除' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS3の掃除のしかた<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>取扱説明書のお手入れ方法と修理受付の終了日【{CHECKED}確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS3の掃除は、電源コードのプラグを抜いてから、通風孔のほこりを掃除機などで取り除き、本体は乾いた柔らかい布でふきます。シンナー・ベンジン・アルコールは使いません。本ページでは、初期型・CECH-H00・CECH-4200の3冊の取扱説明書の「お手入れ」を部位ごとに1表にまとめ、型番別の修理受付終了日とPS3本体の買取価格も掲載しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（お手入れはPS3取扱説明書、修理受付はプレイステーション公式、買取価格はゲオの宅配買取「買取価格検索」で同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：プラグを抜き、通風孔は掃除機、本体は乾いた布で手入れします</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>通風孔：</span>ほこりは掃除機などで取り除く。設置後も1年に1度は点検する。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本体・端子：</span>乾いた柔らかい布でふく。シンナー・ベンジン・アルコール・化学ぞうきんは使わない。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>注意：</span>レンズにはさわらない。端子類や通風孔に水や異物を入れない。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>修理：</span>PS3は全機種でメーカーのアフターサービス受付が終了しています（最終のCECH-4300シリーズは2022年4月30日）。</li>
          </ul>
        </section>

        <section className="mb-12" id="parts">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />部位別のお手入れ方法（取扱説明書の記載）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>部位</th><th>お手入れ方法</th><th>注意点</th></tr></thead>
              <tbody>
                {parts.map((p) => (
                  <tr key={p.part}>
                    <td className="font-bold text-sm">{p.part}</td>
                    <td className="text-sm">{p.how}</td>
                    <td className="text-sm">{p.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_00, 'PS3取扱説明書（初期型）')}・{ext(SRC_H00, 'PS3取扱説明書（CECH-H00）')}・{ext(SRC_4200, 'PS3取扱説明書（CECH-4200C）')}（いずれもPDF・{CHECKED}確認）。当サイトが3冊の「お手入れ」「使用上のご注意」「安全のために」を読み比べ、部位ごとに整理しました。通風孔・本体・端子の記載は3冊で同じで、レンズの項目はCECH-4200の取扱説明書にあります。
          </p>
        </section>

        <section className="mb-12" id="avoid">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />掃除の前後に守ること</h2>
          <div className="glass-card p-6">
            <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
              {avoid.map((a) => (<li key={a}>・{a}</li>))}
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：上記3冊の取扱説明書「安全のために」「使用上のご注意」（{CHECKED}確認）。動作が不安定な場合の確認は<Link href="/knowledge/ps3-reset/" style={linkStyle}>PS3の初期化方法</Link>、手放す前のデータの扱いは<Link href="/knowledge/ps3-data-transfer/" style={linkStyle}>PS3のデータ移行</Link>で解説しています。
          </p>
        </section>

        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />型番別のアフターサービス受付終了日</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>受付終了日</th></tr></thead>
              <tbody>
                {repairs.map((r) => (
                  <tr key={r.model}>
                    <td className="font-bold text-sm">{r.model}</td>
                    <td className="text-sm">{r.end}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_REPAIR, 'プレイステーション公式「アフターサービス受付終了製品」')}（{CHECKED}確認）。公式ページには、アフターサービスが終了した機種でもディスクが本体内部から取り出せない場合は有償で対応すると記載されています。メーカー修理に出せないため、取扱説明書の範囲で手入れを行い、異物を入れないことが重要です。
          </p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />参考：PS3本体の買取価格（ゲオ・{CHECKED}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>最高価格</th></tr></thead>
              <tbody>
                {bodies.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(GEO_URL, 'ゲオ 宅配買取「買取価格検索」')}（{CHECKED}確認・型番「CECH」の検索結果37件から抜粋）。表示は状態の良い品の最高価格で、査定額を保証するものではありません。他社との比較は<Link href="/hardware/ps3/" style={linkStyle}>PS3の買取価格</Link>をご覧ください。</p>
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
            <Link href="/knowledge/ps3-reset/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS3の初期化</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>3つの初期化メニューの違い</p>
            </Link>
            <Link href="/knowledge/ps3-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS3の付属品</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>シリーズ別の内容物</p>
            </Link>
            <Link href="/hardware/ps3/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS3の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>型番別に各社の公式価格を比較</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
