import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'ゲオのゲーム買取価格表｜宅配買取の価格検索でSwitch 2・Switch・PS5・PS4の高い順と本体の価格を実測【2026年12月6日】';
const DESCRIPTION =
  'ゲオのゲーム買取価格表を、ゲオ公式の宅配買取「買取価格検索」で2026年12月6日に確認した値でまとめました。機種別の掲載件数と高い順の上位、人気ソフト9本・本体10機種の最高価格、11月18日の当サイト記録との差を掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ゲオ ゲームソフト買取価格表', 'ゲオ ゲーム買取価格表', 'ゲオ 買取価格 一覧', 'ゲオ 宅配買取 価格', 'ゲオ ゲーム機 買取価格'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/review/geo-price-list/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月6日';
const GEO_SEARCH = 'https://buy.geo-online.co.jp/search/result/';
const GEO_STORE = 'https://geo-online.co.jp/store_info/buy/';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);
const cat = (code: string) => `${GEO_SEARCH}?cate_level1=22&cate_level2=${code}&sort=3`;
const wq = (q: string) => `${GEO_SEARCH}?cate_level1=22&word=${encodeURIComponent(q)}&sort=3`;

// ゲオ 宅配買取「買取価格検索」カテゴリ別・価格が高い順（2026-12-06 20時台に確認）
const categories = [
  { name: 'Nintendo Switch 2 ソフト', count: '242件', code: '2210', top: ['REANIMAL コレクターズボックス（限定版）7,000円', 'TATSUJIN EXTREME PREMIUM BOX（限定版）7,000円', 'KINGDOM HEARTS Collection [I～III] 6,500円', 'ぽこ あ ポケモン + エキスパンションパス 6,000円', 'ゼノブレイド3 Nintendo Switch 2 Edition 6,000円'] },
  { name: 'Nintendo Switch ソフト', count: '3,239件', code: '2211', top: ['制服カノジョ3 デキ愛BOX（限定版）13,000円', 'ボクと彼女たちの実習日誌 コンプリートBOX（限定版）11,000円', 'ゴーヘルゴー業 つきおとしてゴー 完全生産限定版 10,000円', '超翼戦騎エスティーク 限定版 10,000円', 'ファイナルファンタジーⅠ-Ⅵ コレクション メモリアルパッケージ 9,500円'] },
  { name: 'PS5 ソフト', count: '1,112件', code: '2220', top: ['ELDEN RING NIGHTREIGN コレクターズエディション 15,000円', '紅の砂漠 コレクターズエディション 14,000円', 'デジモンストーリー タイムストレンジャー フィギュア付き限定版 13,000円', 'スター・ウォーズ:ギャラクティック・レーサー コレクターズエディション 12,000円', 'REANIMAL コレクターズボックス（限定版）9,000円'] },
  { name: 'PS4 ソフト', count: '2,430件', code: '2221', top: ['BIOHAZARD RE:2 LIMITED EDITION ほか限定版4種 各20,000円', 'ELDEN RING NIGHTREIGN コレクターズエディション 14,000円', 'アサシン クリード オリジンズ レジェンダリーエディション 14,000円', '【ゲオ専売】ドラゴンボールZ KAKAROT フィギュア同梱版 8,000円', 'ユニコーンオーバーロード モナークエディション 8,000円'] },
  { name: 'ゲーム機本体', count: '1,229件', code: '2250', top: ['PlayStation 5 Pro（CFI-7000B01／7100B01・30周年特別セット）各115,000円', 'Xbox Series X 1TB ディスクモデル 77,000円', 'PlayStation5 Ghost of Yotei ゴールド リミテッドエディション 71,000円', 'PlayStation 5 CFI-2000 66,000円', 'PlayStation 5 デジタル・エディション CFI-2000 59,000円'] },
];

// 人気ソフト（通常版・ソフト単体）の最高価格（2026-12-06）。店頭=当サイト記録 2026-11-19 の店頭「高価買取品」リストの参考買取価格
const soft = [
  { name: 'マリオカート ワールド（Switch 2）', geo: '4,000円', store: '4,000円', q: 'マリオカート ワールド' },
  { name: 'ドンキーコング バナンザ（Switch 2）', geo: '3,500円', store: '—', q: 'ドンキーコング バナンザ' },
  { name: 'スプラトゥーン3（Switch）', geo: '3,000円', store: '3,000円', q: 'スプラトゥーン3' },
  { name: '大乱闘スマッシュブラザーズ SPECIAL（Switch）', geo: '3,000円', store: '3,500円', q: '大乱闘スマッシュブラザーズ SPECIAL' },
  { name: 'マリオカート8 デラックス（Switch）', geo: '2,000円', store: '—', q: 'マリオカート' },
  { name: 'ゼルダの伝説 ティアーズ オブ ザ キングダム（Switch）', geo: '2,000円', store: '—', q: 'ゼルダの伝説 ティアーズ オブ ザ キングダム' },
  { name: 'スーパーマリオブラザーズ ワンダー（Switch）', geo: '2,000円', store: '—', q: 'スーパーマリオブラザーズ ワンダー' },
  { name: 'ポケットモンスター スカーレット（Switch）', geo: '1,500円', store: '—', q: 'ポケットモンスター スカーレット' },
  { name: 'あつまれ どうぶつの森（Switch）', geo: '1,500円', store: '—', q: 'あつまれ どうぶつの森' },
];

// 本体の最高価格（2026-12-06）と、当サイトの2026-11-18実測（同じ宅配買取の価格検索）
const hw = [
  { name: 'Nintendo Switch 2（日本語・国内専用）', now: '37,000円', prev: '35,000円', q: 'Nintendo Switch 2' },
  { name: 'Nintendo Switch 2（多言語対応）', now: '55,000円', prev: '55,000円', q: 'Nintendo Switch 2' },
  { name: 'Nintendo Switch 有機ELモデル（ホワイト／ネオン）', now: '25,000円', prev: '25,000円', q: 'Nintendo Switch 有機ELモデル' },
  { name: 'Nintendo Switch（バッテリー拡張モデル・ネオン KABAH）', now: '17,000円', prev: '17,000円', q: 'Nintendo Switch Joy-Con(L) ネオンブルー' },
  { name: 'Nintendo Switch Lite（グレー・イエローなど）', now: '15,000円', prev: '15,000円', q: 'Nintendo Switch Lite' },
  { name: 'PlayStation 5 Pro（CFI-7100B01）', now: '115,000円', prev: '—', q: 'PlayStation5 Pro' },
  { name: 'PlayStation 5（CFI-2000）', now: '66,000円', prev: '60,000円', q: 'CFI-2000' },
  { name: 'PlayStation 5 デジタル・エディション（CFI-2000）', now: '59,000円', prev: '53,000円', q: 'CFI-2000' },
  { name: 'PlayStation 4 Pro（CUH-7200CB01・2TB）', now: '24,000円', prev: '—', q: 'CUH-7200' },
  { name: 'PlayStation 4（CUH-2200BB01・1TB）', now: '19,000円', prev: '—', q: 'CUH-2200' },
];

const faqs = [
  { q: 'ゲオのゲーム買取価格表はどこで見られますか？', a: 'ゲオ公式では、宅配買取の「買取価格検索」（buy.geo-online.co.jp）でタイトル名や型番を入れて検索するか、カテゴリ（Switch 2・Switch・PS5・PS4・ゲーム機本体など）を選んで一覧を表示できます。並び順は「一致順」「発売が新しい順」「発売が古い順」「価格が高い順」から選べます。店頭向けには、GEO ONLINEの「高価買取品／店舗買取」に機種別のリストがあります。' },
  { q: '宅配買取の価格検索に出ている金額で必ず売れますか？', a: '表示は「最高価格」で、状態の良い品の上限です。ゲオは検索結果のページで、商品の状態・在庫状況・更新のタイミングにより価格が変動する可能性があると案内しています。' },
  { q: '申し込んだあとに価格が下がった場合はどうなりますか？', a: 'ゲオの宅配買取では、買取強化中の商品は申し込み日の最低買取価格が保証されます。保証の対象は、申込日から土日祝日を含めた14日以内にゲオに到着した品物です（価格検索ページの記載・2026年12月6日確認）。' },
  { q: '価格検索に出てこないソフトは買い取ってもらえませんか？', a: 'ゲオは、更新のタイミングによりカートに入らない商品や、検索結果に表示されないゲームソフトも買取を行っていると案内しています。価格は査定時に決まります。' },
  { q: 'ゲオの店頭と宅配では買取価格が違いますか？', a: '同じ金額とは限りません。当サイトが2026年11月19日に記録した店頭「高価買取品」リストの参考買取価格と、12月6日の宅配の最高価格を比べると、スプラトゥーン3とマリオカート ワールドは同額、大乱闘スマッシュブラザーズ SPECIALは店頭3,500円・宅配3,000円でした。確認日が異なるため、売る前に両方を確認してください。' },
];

export default function GeoPriceListPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'ゲオのゲーム買取価格表｜宅配買取の価格検索で機種別の高い順と本体の価格を実測', datePublished: '2026-12-06', dateModified: '2026-12-06', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'レビュー', href: '/' }, { name: 'ゲオのゲーム買取価格表' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲオのゲーム買取価格表<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>宅配買取の価格検索で機種別・本体別に確認【{CHECKED}実測】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲオのゲーム買取価格は、公式の宅配買取「買取価格検索」で一覧できます。{CHECKED}時点の掲載件数はSwitchソフト3,239件・PS4ソフト2,430件・ゲーム機本体1,229件などで、表示されるのは状態の良い品の「最高価格」です。本ページでは、機種別の高い順の上位、人気ソフト9本と本体10機種の価格を当サイトで確認してまとめています。
          </p>
          <GeoTakuhaiNotice />
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（価格はゲオ公式の宅配買取「買取価格検索」で同日20時台に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：価格表は「宅配買取の価格検索」で機種別に見られます</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>見方：</span>{ext(GEO_SEARCH, '買取価格検索')}でカテゴリを選び、並び順を「価格が高い順」にすると、その機種で高く売れる順に並びます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>人気ソフトの水準：</span>マリオカート ワールド4,000円、スプラトゥーン3・スマブラSPECIAL各3,000円、ポケモン スカーレット・あつ森各1,500円でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本体の変化：</span>11月18日の当サイト実測と比べ、Switch 2（日本語・国内専用）は35,000円→37,000円、PS5（CFI-2000）は60,000円→66,000円に上がっていました。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>価格保証：</span>買取強化中の商品は、申込日から14日以内に到着すれば申込日の最低買取価格が保証されます。</li>
          </ul>
        </section>

        <section className="mb-12" id="category">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />機種別の掲載件数と、高い順の上位5件</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>カテゴリ</th><th>掲載件数</th><th>価格が高い順の上位（最高価格）</th></tr></thead>
              <tbody>
                {categories.map((c) => (
                  <tr key={c.code}>
                    <td className="font-bold text-sm">{ext(cat(c.code), c.name)}</td>
                    <td className="text-sm">{c.count}</td>
                    <td className="text-sm">{c.top.map((t) => (<span key={t} className="block">・{t}</span>))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：ゲオ 宅配買取「買取価格検索」の各カテゴリを「価格が高い順」で表示した1ページ目（{CHECKED}確認）。件数と順位は当サイトが同日に数えたもので、ゲオの更新により変わります。ソフトの上位は限定版・コレクターズエディションが中心で、通常版の価格は次の表をご覧ください。
          </p>
        </section>

        <section className="mb-12" id="soft">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />人気ソフトの買取価格（通常版・ソフト単体）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル</th><th>宅配の最高価格（12/6）</th><th>店頭の参考買取価格（11/19・当サイト記録）</th><th>出典</th></tr></thead>
              <tbody>
                {soft.map((s) => (
                  <tr key={s.name}>
                    <td className="font-bold text-sm">{s.name}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{s.geo}</td>
                    <td className="text-sm">{s.store}</td>
                    <td className="text-sm">{ext(wq(s.q), '価格検索')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            宅配の最高価格はゲオ 宅配買取「買取価格検索」（{CHECKED}確認）。店頭の参考買取価格は、当サイトが2026年11月19日に{ext(GEO_STORE, 'GEO ONLINEの高価買取品リスト')}で記録した値です。当時のリストに掲載がなかったタイトルと、当サイトの記録対象外のタイトルは「—」としています。{CHECKED}は店頭リストのページを当サイトから取得できなかったため、店頭の最新値は掲載していません。エキスパンション・パス付きなどのセット品は価格が異なります（例：スプラトゥーン3 + エキスパンション・パス 3,500円、ポケットモンスター スカーレット+ゼロの秘宝 5,000円）。
          </p>
        </section>

        <section className="mb-12" id="hardware">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲーム機本体の買取価格と、11月18日からの変化</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>12/6 最高価格</th><th>11/18 当サイト実測</th><th>出典</th></tr></thead>
              <tbody>
                {hw.map((h) => (
                  <tr key={h.name}>
                    <td className="font-bold text-sm">{h.name}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{h.now}</td>
                    <td className="text-sm">{h.prev}</td>
                    <td className="text-sm">{ext(wq(h.q), '価格検索')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS5は2週間あまりで上昇：</span>CFI-2000は通常版・デジタル・エディションとも6,000円上がっていました。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>Switch系は据え置き：</span>有機ELモデル・バッテリー拡張モデル・Liteは11月18日と同額でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>同梱版も同水準：</span>Switch 2の各ソフトセット（マリオカート ワールド セットなど）は、本体単体と同じ37,000円でした。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            11/18の値は当サイトが同じ宅配買取の価格検索で記録したものです（PS5 Pro・PS4は当時の比較対象外のため「—」）。他社との比較は<Link href="/software/high-value/" style={linkStyle}>ゲームソフトの買取価格ランキング</Link>、機種別の相場は<Link href="/hardware/switch2/" style={linkStyle}>Switch 2</Link>・<Link href="/hardware/ps5/" style={linkStyle}>PS5</Link>の各ページをご覧ください。
          </p>
        </section>

        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />価格表を見るときの注意点（ゲオの公式記載）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・商品の状態・在庫状況、更新のタイミングにより価格が変動する可能性があります。</li>
            <li>・更新のタイミングによりカートに入らない商品や、検索結果に表示されないゲームソフトも買取を行っています。</li>
            <li>・買取強化中の商品は、申し込み日の最低買取価格が保証されます。保証は申込日から土日祝日を含めた14日以内に到着した品物に限ります。</li>
            <li>・申し込み時に登録した商品が到着時に不足していた場合は、そのまま査定が進められます。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            送料・振込・梱包などゲオ宅配買取の使い方は<Link href="/review/geo/" style={linkStyle}>ゲオ宅配買取の評判と使い方</Link>で解説しています。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(GEO_SEARCH, 'ゲオ 宅配買取 買取価格検索の各ページ下部の注記')}（{CHECKED}確認）。</p>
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
            <Link href="/review/geo/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲオ宅配買取の評判</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>送料・梱包・入金までの流れ</p>
            </Link>
            <Link href="/software/high-value/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ソフトの買取価格ランキング</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>ゲオ・ブックオフ・駿河屋の比較</p>
            </Link>
            <Link href="/review/hardoff/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ハードオフの買取価格表</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>公開状況と買取強化の品目</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
