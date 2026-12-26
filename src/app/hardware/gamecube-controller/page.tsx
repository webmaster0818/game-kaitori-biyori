import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "ゲームキューブ コントローラーの買取価格｜ゲオは通常色1,000円・駿河屋は色で1,600〜37,000円 12色・スマブラ版・Switch 2用を比較【2026年12月13日】";
const DESCRIPTION = "ゲームキューブ コントローラーの買取価格を、ゲオ宅配買取と駿河屋の公式買取検索で2026年12月13日に確認しました。当時の通常色・限定色、スマブラ版、Nintendo Switch 2用を比較しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ゲームキューブ コントローラー 買取", "ゲームキューブ コントローラー 買取価格", "GCコン 買取", "スマブラ ゲームキューブ コントローラー 買取", "Switch 2 ゲームキューブ コントローラー 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/gamecube-controller/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月13日';
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// ゲオ宅配買取「ゲームキューブ コントローラー」全16件・駿河屋 買取検索（category=2）「ゲームキューブ コントローラ」を同じ商品で突き合わせ（2026-12-13 20時台確認）
const rows = [
  { name: "Nintendo Switch 2 ゲームキューブ コントローラー（BEE-A-LRDUA）", geo: "3,500円", sg: "4,500円", note: "駿河屋が1,000円高い" },
  { name: "スマブラブラック（Switch向け HAC-A-GCCKE）", geo: "1,500円", sg: "3,000円", note: "駿河屋のWii U向け（DOL-A-CKB）は3,500円" },
  { name: "スマブラホワイト（Wii U向け DOL-A-CWB）", geo: "1,500円", sg: "3,500円", note: "駿河屋が2,000円高い" },
  { name: "シンフォニックグリーン", geo: "1,000円", sg: "37,000円", note: "駿河屋が36,000円高い" },
  { name: "シャア専用カラー", geo: "1,000円", sg: "29,000円", note: "駿河屋が28,000円高い" },
  { name: "スターライトゴールド", geo: "1,000円", sg: "11,000円", note: "駿河屋が10,000円高い" },
  { name: "阪神タイガースカラー", geo: "1,000円", sg: "10,500円", note: "駿河屋が9,500円高い" },
  { name: "クリア", geo: "1,000円", sg: "5,000円", note: "駿河屋が4,000円高い" },
  { name: "ホワイト（DOL-A-CWA）", geo: "1,000円", sg: "4,100円", note: "駿河屋が3,100円高い" },
  { name: "エメラルドブルー（DOL-A-CEB）", geo: "1,000円", sg: "3,100円", note: "駿河屋が2,100円高い" },
  { name: "ブラック", geo: "1,000円", sg: "1,800円", note: "駿河屋が800円高い" },
  { name: "シルバー（DOL-A-CPLJ）", geo: "1,000円", sg: "1,600円", note: "駿河屋が600円高い" },
  { name: "バイオレット", geo: "1,000円", sg: "1,600円", note: "駿河屋が600円高い" },
  { name: "オレンジ", geo: "1,000円", sg: "メールにてお見積", note: "" },
  { name: "バイオレット＆クリア", geo: "1,000円", sg: "メールにてお見積", note: "" },
];

const faqs = [
  { q: "ゲームキューブのコントローラーはいくらで売れますか？", a: "2026年12月13日時点で、当時の純正品はゲオ宅配買取が色を問わず1,000円、駿河屋がブラック1,800円・シルバー1,600円・ホワイト4,100円などで、限定色のシンフォニックグリーンは37,000円でした。いずれも状態の良い品の上限で、状態や更新のタイミングで変わります。" },
  { q: "スマブラ版のゲームキューブ コントローラーの買取価格は？", a: "ゲオはスマブラブラック・スマブラホワイトとも1,500円、駿河屋はWii U向けのブラック・ホワイトが3,500円、Switch向けのブラックが3,000円でした（同日確認）。" },
  { q: "Switch 2用のゲームキューブ コントローラーはいくらで売れますか？", a: "ゲオ3,500円・駿河屋4,500円でした。任天堂公式の販売価格は7,980円（税込）で、Nintendo Switch Online加入者限定商品です。" },
  { q: "非純正のゲームキューブ型コントローラーも売れますか？", a: "駿河屋では非純正品にも500〜1,900円の価格が付いていました（同日確認）。純正品とは価格が大きく異なるため、商品名と型番を正確に伝えて申し込んでください。" },
];

export default function GamecubeControllerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ゲームキューブ コントローラーの買取価格｜ゲオ・駿河屋で15商品を比較", datePublished: '2026-12-13', dateModified: '2026-12-13', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "ハード別", href: '/' }, { name: "ゲームキューブ コントローラーの買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲームキューブ コントローラーの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>当時の12色・スマブラ版・Switch 2用をゲオ・駿河屋で比較【{CHECKED}確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲームキューブ コントローラーの買取価格は、{CHECKED}時点でゲオ宅配買取が当時の純正品12色すべて1,000円、駿河屋が色によって1,600円から37,000円でした。限定色やキャンペーン品は駿河屋の価格が大きく上がるため、色と型番を確かめてから売り先を選ぶと差が出ます。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（ゲオ公式の宅配買取「買取価格検索」・駿河屋公式の買取検索・任天堂公式サイトで同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：ゲオは色を問わず1,000円、駿河屋は色で価格が大きく変わる</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>当時の純正品：</span>ゲオは確認した12色すべて1,000円でした。駿河屋はブラック1,800円・シルバー1,600円などの通常色でもゲオを上回り、シンフォニックグリーン37,000円・シャア専用カラー29,000円など限定色は数万円になります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>スマブラ版（Wii U・Switch向け）：</span>ゲオ1,500円に対し、駿河屋はWii U向けのブラック・ホワイトが3,500円、Switch向けのブラックが3,000円でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>Nintendo Switch 2用：</span>ゲオ3,500円・駿河屋4,500円です。任天堂公式の販売価格は7,980円（税込）です。</li>
          </ul>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオ・駿河屋の買取価格（15商品・12/13確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品</th><th>ゲオ宅配の最高価格</th><th>駿河屋の買取価格</th><th>メモ</th></tr></thead>
              <tbody>
                {rows.map((r) => (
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
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>両社に価格がある13商品はすべて駿河屋が高い：</span>ゲオは当時の純正品を色で区別せず1,000円としており、駿河屋との差は600円（シルバー・バイオレット）から36,000円（シンフォニックグリーン）まででした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>駿河屋だけに価格がある限定品：</span>ワリオ コントローラ37,000円、クラブニンテンドー オリジナルデザインコントローラ17,000円、ルイージ コントローラ8,800円、マリオ コントローラ5,500円、ワイヤレスコントローラ ウェーブバード（レシーバー同梱）8,800円でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>接続タップ：</span>駿河屋ではSwitch向けの「ニンテンドー ゲームキューブ コントローラ接続タップ」（HAC-A-GGGKA）が2,500円です。ゲオの「GCコントローラー用 接続タップ」は50円でした（型番の表示がないため同じ商品かは確認できていません）。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>非純正品：</span>駿河屋では非純正のゲームキューブ型コントローラーにも500〜1,900円の価格が付いていました。純正品と非純正品では価格が大きく異なるため、裏面の表記を確認してから申し込むことをおすすめします。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext("https://buy.geo-online.co.jp/search/result/?word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A5%E3%83%BC%E3%83%96%20%E3%82%B3%E3%83%B3%E3%83%88%E3%83%AD%E3%83%BC%E3%83%A9%E3%83%BC&sort=3", "ゲオ 宅配買取「買取価格検索」で「ゲームキューブ コントローラー」を検索した全16件")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A5%E3%83%BC%E3%83%96%20%E3%82%B3%E3%83%B3%E3%83%88%E3%83%AD%E3%83%BC%E3%83%A9", "駿河屋 買取検索（ゲーム）で「ゲームキューブ コントローラ」を検索した結果")}（いずれも{CHECKED}確認）。ゲオは、商品の状態・在庫状況・更新のタイミングにより価格が変動する可能性があると案内しています。駿河屋の価格は状態の良い品の買取価格で、「メールにてお見積」は価格が掲載されていない商品です。比較・件数・差額は当サイトの集計です。
          </p>
        </section>

        <section className="mb-12" id="official">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />任天堂公式の販売価格と修理の参考価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>任天堂公式の記載（税込）</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">ニンテンドー ゲームキューブ コントローラー（Switch 2用）の販売価格</td><td className="text-sm">7,980円（Nintendo Switch Online加入者限定商品・12/13時点で注文受付中）</td></tr>
                <tr><td className="text-sm font-bold">同コントローラーの修理の参考価格</td><td className="text-sm">4,950円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>Switch 2用のゲームキューブ コントローラーは、駿河屋の買取価格4,500円が公式の販売価格7,980円の約56%、ゲオの3,500円が約44%です（当サイトの計算）。不具合がある場合は、修理の参考価格4,950円と買取価格を比べてから、修理して使うか売るかを判断できます。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext('https://www.nintendo.com/jp/nintendo-switch-online/nintendo-classics/index.html', '任天堂「Nintendo Classics｜Nintendo Switch Online」')}、{ext('https://support.nintendo.com/jp/repair/price_else.html', '任天堂サポート「修理の参考価格 周辺機器」')}（いずれも{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="where">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る先を選ぶときのポイント</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>限定色・キャンペーン品：</span>駿河屋はシンフォニックグリーン・シャア専用カラー・スターライトゴールド・阪神タイガースカラーに1万円以上の価格を付けています。ゲオは1,000円のため、売り先による差が最も大きくなります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>通常色（ブラック・シルバー・バイオレット）：</span>駿河屋の方が600〜800円高い結果でした。本体と一緒に売る場合は<Link href="/hardware/gamecube/" style={linkStyle}>ゲームキューブ本体の買取価格</Link>もご覧ください。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>Switch・Switch 2のコントローラーと合わせて売る：</span><Link href="/knowledge/controller/" style={linkStyle}>ゲームコントローラーの買取相場</Link>でJoy-Con・Proコントローラーの価格を確認できます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>動作の確認：</span>スティックやボタンの不具合は減額の対象になります。申し込み前に動作を確かめ、不具合があれば申告してください。</li>
          </ul>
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
            <Link href="/hardware/gamecube/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲームキューブ本体の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体・エンジョイプラスパック・ソフト</p>
            </Link>
            <Link href="/knowledge/controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲームコントローラーの買取相場</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>Joy-Con・DualSense・Proコントローラー</p>
            </Link>
            <Link href="/hardware/switch2/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Nintendo Switch 2の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体の買取価格の比較</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
