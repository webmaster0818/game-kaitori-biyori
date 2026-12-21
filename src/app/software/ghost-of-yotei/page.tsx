import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'ゴーストオブヨーテイの買取価格｜通常版3,000円・Complete Edition 4,000円（ゲオ宅配の最高価格）と同梱版PS5・限定コントローラー【2026年12月9日】';
const DESCRIPTION =
  'ゴースト・オブ・ヨウテイ（Ghost of Yōtei）の買取価格を、ゲオ公式の宅配買取「買取価格検索」で2026年12月9日に確認しました。通常版とComplete Editionの最高価格の差、PS Storeのアップグレード価格との比較、同梱版PS5本体と限定コントローラーの価格を掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ゴーストオブヨーテイ 買取', 'ゴーストオブヨウテイ 買取', 'Ghost of Yotei 買取', 'ゴーストオブヨーテイ 買取価格', 'ゴーストオブヨーテイ 売る'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/ghost-of-yotei/' },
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
const GEO_Q = `https://buy.geo-online.co.jp/search/result/?cate_level1=22&word=${encodeURIComponent('ゴースト')}&sort=3`;
const GEO_CAMP_PAGE = 'https://buy.geo-online.co.jp/camp';
const PS_PAGE = 'https://www.playstation.com/ja-jp/games/ghost-of-yotei/';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// ゲオ 宅配買取「買取価格検索」で「ゴースト」を価格が高い順に検索した結果のうち Ghost of Yotei の商品（2026-12-09 確認）
const rows = [
  { name: 'PlayStation5 Ghost of Yotei ゴールド リミテッドエディション（同梱版）', kind: 'ゲーム機本体', geo: '71,000円' },
  { name: 'DualSense ワイヤレスコントローラー Ghost of Yotei ゴールド リミテッドエディション', kind: '周辺機器', geo: '4,500円' },
  { name: 'DualSense ワイヤレスコントローラー Ghost of Yotei ブラック リミテッドエディション', kind: '周辺機器', geo: '4,500円' },
  { name: 'Ghost of Yotei Complete Edition（PS5）', kind: 'ソフト', geo: '4,000円' },
  { name: 'Ghost of Yotei（PS5）', kind: 'ソフト', geo: '3,000円' },
];

const faqs = [
  { q: 'ゴーストオブヨーテイはいくらで売れますか？', a: 'ゲオ公式の宅配買取「買取価格検索」では、2026年12月9日時点の最高価格が通常版3,000円、Complete Edition 4,000円でした。ゲオの買取キャンペーンページでも、通常版の参考買取価格は3,000円（2026年12月7日時点）と掲載されています。' },
  { q: '通常版にComplete Editionのアップグレードを買ってから売ると高くなりますか？', a: 'PS Storeの「Complete Edition アップグレード」は1,480円のダウンロードの追加コンテンツです。PlayStation公式は、追加コンテンツのダウンロードにはPlayStationのアカウントが必要と案内しています。ゲオの買取価格は、パッケージがComplete Editionの商品（4,000円）と通常版（3,000円）で分かれており、通常版のディスクにアップグレードを足しても、買取では通常版として扱われると考えられます。売る予定なら、アップグレードは買わずに通常版のまま売るほうが無駄がありません。' },
  { q: '限定版のPS5本体はいくらですか？', a: 'ゲオの宅配買取では、PlayStation5 Ghost of Yotei ゴールド リミテッドエディション（同梱版）の最高価格が71,000円でした（2026年12月9日）。当サイトが12月6日に記録した値も71,000円で、3日間で変わっていません。' },
  { q: '年齢の制限はありますか？', a: '本作はCERO「Z」（18才以上対象）で、PlayStation公式は「18才未満の方には販売しておりません」としています。買取店の年齢条件は各社で異なり、当サイトの「ゲーム買取の年齢制限」で整理しています。' },
];

export default function GhostOfYoteiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'ゴーストオブヨーテイの買取価格｜通常版とComplete Editionの最高価格', datePublished: '2026-12-09', dateModified: '2026-12-09', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: 'ゴーストオブヨーテイの買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゴーストオブヨーテイの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>通常版・Complete Edition・同梱版PS5の最高価格【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゴースト・オブ・ヨウテイ（Ghost of Yōtei）の買取価格は、ゲオ公式の宅配買取で{CHECKED}時点、通常版が最高3,000円、Complete Editionが最高4,000円でした。同梱版のPS5本体は71,000円、限定デザインのDualSenseは各4,500円です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（ゲオ公式の宅配買取「買取価格検索」・PlayStation公式タイトルページで同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <GeoTakuhaiNotice />
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：通常版3,000円、Complete Editionは1,000円高い4,000円</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ソフト：</span>通常版3,000円・Complete Edition 4,000円（ゲオ宅配の最高価格）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>アップグレードとの比較：</span>PS Storeの「Complete Edition アップグレード」は1,480円で、買取価格の差1,000円より高くなっています。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>限定品：</span>同梱版PS5本体（ゴールド リミテッドエディション）71,000円、限定DualSense（ゴールド・ブラック）各4,500円。</li>
          </ul>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオ宅配買取の最高価格（Ghost of Yotei 関連の全商品）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品</th><th>種類</th><th>最高価格（12/9）</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="text-sm">{r.kind}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{r.geo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>前作より高い水準：</span>同じ日に確認した前作『Ghost of Tsushima Director’s Cut』（PS5）の最高価格は2,500円で、本作の通常版は500円高くなっていました。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>宅配と店頭の参考価格は同額：</span>ゲオの買取キャンペーンページに載っている通常版の参考買取価格（店頭・12月7日時点）も3,000円でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本体同梱版は通常のPS5より高い：</span>同梱版の71,000円は、当サイトが12月6日に記録した通常のPS5（CFI-2000）66,000円を5,000円上回っています。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(GEO_Q, 'ゲオ 宅配買取「買取価格検索」で「ゴースト」を価格が高い順に検索した結果')}のうちGhost of Yoteiの商品（{CHECKED}確認）、{ext(GEO_CAMP_PAGE, 'ゲオ 買取金額UPキャンペーンページの高価買取品例')}（2026年12月7日時点の参考買取価格）。PS5（CFI-2000）の値は<Link href="/review/geo-price-list/" style={linkStyle}>ゲオのゲーム買取価格表</Link>の当サイト記録です。ゲオは、商品の状態・在庫状況・更新のタイミングにより価格が変動する可能性があると案内しています。差額は当サイトの計算です。
          </p>
        </section>

        <section className="mb-12" id="edition">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Complete Edition とアップグレードの内容（PlayStation公式の記載）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・Complete Editionには、ゲーム本編、ストーリー拡張「Echoes of Sekigahara／関ケ原 慕情譚」、戦闘サバイバルモード「Most Wanted／剣客戯譚」、デジタルデラックス版のゲーム内アイテムなどが含まれます。PS Storeの価格は8,980円です。</li>
            <li>・通常版を持っている場合は、「Ghost of Yōtei Complete Edition アップグレード」（追加コンテンツパック・1,480円）でも上記の追加コンテンツを遊べます。</li>
            <li>・オンライン協力プレイ「Legends／冥人奇譚」は、本編を持っている全員に無料配信される大型アップデートです。</li>
            <li>・本作はCERO「Z」（18才以上対象）です。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            ゲオの買取価格は、パッケージの種類（通常版／Complete Edition）で分かれています。売る予定がある場合は、アップグレードの購入額1,480円が、買取価格の差1,000円を上回る点に注意が必要です。年齢の条件は<Link href="/knowledge/age-restriction/" style={linkStyle}>ゲーム買取の年齢制限</Link>をご覧ください。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(PS_PAGE, 'PlayStation公式「Ghost of Yōtei」タイトルページ')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="where">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売るときのポイント</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・ゲオの宅配買取では2027年1月3日まで、ゲーム機本体の買取価格が10%UP、ソフトは2本以上で本数に応じた上乗せがあります（<Link href="/review/geo-campaign/" style={linkStyle}>ゲオ買取キャンペーン</Link>）。同梱版PS5は本体の10%UPの対象になる可能性がありますが、同梱版の扱いは公式に個別の記載がないため申し込み前にご確認ください。</li>
            <li>・ほかのPS5ソフトと各社の価格を比べる場合は<Link href="/software/ps5-soft/" style={linkStyle}>PS5ソフトの買取</Link>、前作は<Link href="/software/ghost-of-tsushima/" style={linkStyle}>ゴーストオブツシマの買取価格</Link>をご覧ください。</li>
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
            <Link href="/software/ghost-of-tsushima/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゴーストオブツシマの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>前作のPS5版・PS4版の最高価格</p>
            </Link>
            <Link href="/hardware/ps5/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5の買取相場</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体の型番別の買取価格</p>
            </Link>
            <Link href="/review/geo-campaign/" className="glass-card p-4 card-hover block">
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
