import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'ゴーストオブツシマの買取価格｜PS5版2,500円・PS4版800〜1,000円（ゲオ宅配の最高価格）とPS Storeのセール価格を比較【2026年12月9日】';
const DESCRIPTION =
  'ゴースト・オブ・ツシマ（Ghost of Tsushima）の買取価格を、ゲオ公式の宅配買取「買取価格検索」で2026年12月9日に確認しました。PS5版・PS4版3商品の最高価格、PS Storeのダウンロード版の価格との差、PS4ディスクを売る前に確認したいPS5アップグレードの条件を掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ゴーストオブツシマ 買取', 'ゴーストオブツシマ 買取価格', 'Ghost of Tsushima 買取', 'ゴーストオブツシマ ディレクターズカット 買取', 'ゴーストオブツシマ 売る'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/ghost-of-tsushima/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月9日';
const GEO_Q = `https://buy.geo-online.co.jp/search/result/?cate_level1=22&word=${encodeURIComponent('Ghost of Tsushima')}&sort=3`;
const GEO_CAMP = '/review/geo-campaign/';
const PS_PAGE = 'https://www.playstation.com/ja-jp/games/ghost-of-tsushima/';
const SURUGAYA_Q = `https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=${encodeURIComponent('Ghost of Tsushima')}`;

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// ゲオ 宅配買取「買取価格検索」で「Ghost of Tsushima」を検索した全3件（2026-12-09 確認）
// PS Store の価格は PlayStation 公式タイトルページの「PS Storeで購入する」欄（2026-12-09 確認・セールは 2026/12/21 02:59 PM UTC まで）
const rows = [
  { name: 'Ghost of Tsushima Director’s Cut（PS5）', geo: '2,500円', store: 'DL版 通常8,690円（セール3,649円）※PS4/PS5' },
  { name: 'Ghost of Tsushima Director’s Cut（PS4）', geo: '1,000円', store: 'DL版 通常7,590円（セール2,504円）※PS4' },
  { name: 'Ghost of Tsushima（PS4・無印）', geo: '800円', store: '—（Director’s Cut へのアップグレードを販売）' },
];

const faqs = [
  { q: 'ゴーストオブツシマはいくらで売れますか？', a: 'ゲオ公式の宅配買取「買取価格検索」では、2026年12月9日時点の最高価格がPS5版 Director’s Cut 2,500円、PS4版 Director’s Cut 1,000円、PS4版（無印）800円でした。最高価格は状態の良い品の上限で、商品の状態や更新のタイミングにより変わるとゲオは案内しています。' },
  { q: 'PS4のパッケージ版を売っても、PS5にアップグレードした分は遊べますか？', a: 'PlayStation公式のタイトルページでは、PS4用パッケージ版からPS5版にアップグレードした場合、PS5用ダウンロード版をダウンロード・プレイするたびにPS4用ディスクをPS5に入れる必要があると案内されています。ディスクを売るとアップグレードしたPS5版も遊べなくなるため、売る前にご確認ください。' },
  { q: '駿河屋の買取検索に出てこないのはなぜですか？', a: '当サイトが2026年12月9日に駿河屋の買取検索（ゲームのカテゴリ）で「Ghost of Tsushima」を検索したところ、ゲームソフトは表示されず「セーフサーチによって14件の商品が除外されています」と表示されました。本作はCERO「Z」（18才以上対象）です。除外の理由や買取価格は当サイトでは確認できていないため、駿河屋の価格は掲載していません。' },
  { q: 'ダウンロード版は売れますか？', a: 'ダウンロード版はアカウントに登録されるコンテンツで、パッケージのように中古として売ることはできません。売れるのはディスク（パッケージ版）です。' },
  { q: 'ゲオのキャンペーンで上乗せされますか？', a: 'ゲオの宅配買取では2027年1月3日まで、ゲームソフトの本数に応じて2本600円から15本6,500円まで上乗せされるキャンペーンを実施しています。本作だけを1本売る場合は対象外で、ほかのソフトと合わせて2本以上で対象になります。条件は「ゲオ買取キャンペーン」のページで整理しています。' },
];

export default function GhostOfTsushimaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'ゴーストオブツシマの買取価格｜ゲオ宅配の最高価格とPS Storeの価格を比較', datePublished: '2026-12-09', dateModified: '2027-01-01', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: 'ゴーストオブツシマの買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゴーストオブツシマの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>PS5版・PS4版の最高価格とダウンロード版の価格【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゴースト・オブ・ツシマ（Ghost of Tsushima）の買取価格は、ゲオ公式の宅配買取で{CHECKED}時点、PS5版 Director’s Cutが最高2,500円、PS4版はDirector’s Cut 1,000円・無印800円でした。PS4のパッケージ版は、売る前にPS5版へのアップグレードの扱いを確認しておく必要があります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（ゲオ公式の宅配買取「買取価格検索」・PlayStation公式タイトルページで同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <GeoTakuhaiNotice />
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：PS5版は2,500円、PS4版は1,000円以下。PS4ディスクはアップグレードの有無を確認してから</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>買取価格：</span>ゲオの宅配買取の最高価格はPS5版 Director’s Cut 2,500円・PS4版 Director’s Cut 1,000円・PS4版（無印）800円です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>新品の価格との差：</span>PS Storeのダウンロード版は12月21日までのセールで、PS5対応のDirector’s Cutが3,649円（通常8,690円）でした（セールは終了しています）。セール中の価格とPS5版の買取価格2,500円との差は1,149円でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS4ディスクの注意：</span>PS4パッケージ版からPS5版にアップグレードした場合、PS5で遊ぶたびにPS4のディスクが必要です。</li>
          </ul>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオ宅配買取の最高価格とPS Storeの価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品</th><th>ゲオ宅配の最高価格（12/9）</th><th>PS Storeのダウンロード版（12/9）</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{r.geo}</td>
                    <td className="text-sm">{r.store}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>PS5版はPS4版の2.5倍：</span>同じDirector’s Cutでも、PS5版2,500円に対しPS4版は1,000円でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>無印とDirector’s Cutの差は200円：</span>PS4版の無印は800円で、追加ストーリー「壹岐之譚」を収録したDirector’s Cutとの差は小さめです。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>セール中はダウンロード版との差が縮まる：</span>PS4版 Director’s Cutのダウンロード版はセールで2,504円（通常7,590円）です。PS Storeのセールは2026年12月21日 02:59 PM（UTC）までと表示されています。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(GEO_Q, 'ゲオ 宅配買取「買取価格検索」で「Ghost of Tsushima」を検索した全3件')}、{ext(PS_PAGE, 'PlayStation公式「Ghost of Tsushima Director’s Cut」タイトルページ')}の「PS Storeで購入する」欄（いずれも{CHECKED}確認）。ゲオは、商品の状態・在庫状況・更新のタイミングにより価格が変動する可能性があると案内しています。PS Storeの価格はダウンロード版の販売価格で、パッケージ版の店頭価格ではありません。差額は当サイトの計算です。
          </p>
        </section>

        <section className="mb-12" id="upgrade">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS4のディスクを売る前に確認したいこと（PlayStation公式の記載）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・PS4用の『Ghost of Tsushima』または『Director’s Cut』を持っている場合、アップグレードを購入するとPS5用『Director’s Cut』ダウンロード版を入手できます。</li>
            <li>・PS4用パッケージ版からアップグレードした場合、PS5用ダウンロード版をダウンロード・プレイするには、その都度PS4用ディスクをPS5に入れる必要があります。</li>
            <li>・PS5デジタル・エディション（ディスクドライブ非搭載）では、パッケージ版からのアップグレードは利用できません。</li>
            <li>・本作はCERO「Z」（18才以上対象）で、PlayStation公式は「18才未満の方には販売しておりません」としています。</li>
            <li>・Director’s CutはPlayStation Plus エクストラのゲームカタログに含まれると表示されています（加入中は購入しなくても遊べます）。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            このため、PS4のディスクからPS5版にアップグレードして遊んでいる場合は、ディスクを売るとPS5版も遊べなくなります。売ってからまた遊びたい場合は、ダウンロード版の購入かPlayStation Plus エクストラの利用が別に必要です。買取の年齢条件は<Link href="/knowledge/age-restriction/" style={linkStyle}>ゲーム買取の年齢制限</Link>で解説しています。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(PS_PAGE, 'PlayStation公式タイトルページ「PS4版からPS5版へのアップグレード」ほか')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="where">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る先を選ぶときのポイント</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオ：</span>宅配買取の価格検索で事前に最高価格が分かります。2027年1月3日までは、ほかのソフトと2本以上まとめると本数に応じた上乗せがあります（<Link href={GEO_CAMP} style={linkStyle}>ゲオ買取キャンペーン</Link>）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>駿河屋：</span>当サイトが{ext(SURUGAYA_Q, '買取検索（ゲーム）')}で確認した時点では、本作はセーフサーチで除外され表示されませんでした。価格は当サイトでは確認できていません。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>まとめ売り：</span>本作だけでは金額が小さいため、ほかのPS4・PS5ソフトと合わせて売ると手間に見合いやすくなります。各社の比較は<Link href="/software/ps4-soft/" style={linkStyle}>PS4ソフトの買取</Link>・<Link href="/software/ps5-soft/" style={linkStyle}>PS5ソフトの買取</Link>をご覧ください。</li>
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
            <Link href="/software/ps5-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5ソフトの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>各社の買取価格の比較</p>
            </Link>
            <Link href="/review/geo-price-list/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲオのゲーム買取価格表</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>宅配の価格検索を機種別に実測</p>
            </Link>
            <Link href={GEO_CAMP} className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲオ買取キャンペーン</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>2027年1月3日までの上乗せ条件</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
