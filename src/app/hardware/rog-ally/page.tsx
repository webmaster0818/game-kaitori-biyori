import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

// 2026-12-11 新設（競合参考ページ拡張・KW「rog ally 買取」）。価格は駿河屋 公式買取検索「ROG Ally」「ROG Xbox Ally」（1〜2ページ目・全27件／6件）とゲオ宅配買取「買取価格検索」を 2026-12-11 2時台に実測。
const TITLE = 'ROG Allyの買取価格｜駿河屋はROG Xbox Ally Xが94,000円・初代は46,000円から【2026年12月11日実測】';
const DESCRIPTION =
  'ROG Ally・ROG Ally X・ROG Xbox Allyの買取価格を、駿河屋の公式買取検索とゲオの宅配買取で2026年12月11日に確認しました。駿河屋は5モデルで46,000〜94,000円、ゲオの検索には本体の掲載がありません。売る前のWindowsのリセット方法もまとめています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['rog ally 買取', 'rog ally 買取価格', 'rog ally x 買取', 'rog xbox ally 買取', 'rog ally 売る'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/rog-ally/' },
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
const SURUGAYA_SEARCH = 'https://www.suruga-ya.jp/kaitori/search_buy?category=&search_word=';
const GEO_URL = 'https://buy.geo-online.co.jp/search/result/?word=ROG&sort=3';
const ASUS_X20 = 'https://www.asus.com/jp/news/rog-xbox-ally-x20-on-shelf/';
const ASUS_XALLY = 'https://rog.asus.com/jp/gaming-handhelds/rog-ally/rog-xbox-ally-2025/';
const ASUS_XALLYX = 'https://rog.asus.com/jp/gaming-handhelds/rog-ally/rog-xbox-ally-x-2025/';
const MS_RESET = 'https://support.microsoft.com/ja-jp/windows/windows-%E3%81%A7-pc-%E3%82%92%E3%83%AA%E3%82%BB%E3%83%83%E3%83%88%E3%81%99%E3%82%8B-0ef73740-b927-549b-b7c9-e6f2b48d275e';

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

type Row = { model: string; spec: string; code: string; release: string; price: number };
// 駿河屋 公式買取検索「ROG Ally」（2026-12-11 2時台）の国内版の本体。価格の高い順。発売日は駿河屋の記載（ROG Xbox Ally の2機種は駿河屋に記載なし＝ASUS公式の製品名「(2025)」のみ）
const bodies: Row[] = [
  { model: 'ROG Xbox Ally X', spec: 'Ryzen AI Z2 Extreme／メモリ24GB／SSD 1TB', code: '—（JAN 0199291152984）', release: '2025年モデル', price: 94000 },
  { model: 'ROG Ally X（ブラック）', spec: 'Ryzen Z1 Extreme／メモリ24GB／SSD 1TB', code: 'RC72LA-Z1E24G1T', release: '2024/07/24', price: 77000 },
  { model: 'ROG Xbox Ally', spec: 'Ryzen Z2 A／メモリ16GB／SSD 512GB', code: 'RC73YA-Z2A16G512', release: '2025年モデル', price: 65000 },
  { model: 'ROG Ally (2023)', spec: 'Ryzen Z1 Extreme／メモリ16GB／SSD 512GB', code: 'RC71L-Z1E512', release: '2023/06/14', price: 56000 },
  { model: 'ROG Ally (2023)', spec: 'Ryzen Z1／メモリ16GB／SSD 512GB', code: 'RC71L-Z1512', release: '—', price: 46000 },
];

// 同じ検索結果の純正・社外ケース（価格の付いたもの）
const accessories = [
  { name: 'ASUS ROG Ally Travel Case（90NV00D0-B10000）', price: '700円' },
  { name: 'RLsoco ROG Ally 収納ケース（RC71L／7インチ対応・ブラック）', price: '500円' },
  { name: 'ASUS ROG Ally Premium Hard Case（90NV00D0-P00010）', price: 'メールにてお見積' },
  { name: 'ASUS ROG Xbox Ally (2-in-1) Premium Case（90NV00D0-P00030）', price: 'メールにてお見積' },
];

const faqs = [
  { q: 'ROG Allyの買取価格はいくらですか？', a: '2026年12月11日に駿河屋の公式買取検索で確認した国内版の本体5モデルの掲載価格は、46,000〜94,000円でした。最も高いのはROG Xbox Ally X（1TB）の94,000円、最も低いのは初代ROG Ally (2023)のRyzen Z1モデル（RC71L-Z1512）の46,000円です。付属品・状態による減額前の金額です。' },
  { q: 'ゲオではROG Allyを買い取っていますか？', a: '2026年12月11日にゲオの宅配買取「買取価格検索」で「ROG」「ASUS」「ROG Xbox Ally」を検索したところ、ROG Ally・ROG Xbox Allyの本体は表示されませんでした（「ROG」で表示されたゲーム関連の品は、ROGブランドのコントローラーなど周辺機器のみ）。ゲオ店舗での買取可否は、ご利用予定の店舗へお問い合わせください。' },
  { q: 'ROG Ally (2023)のZ1 ExtremeとZ1では、いくら違いますか？', a: '同日の駿河屋の掲載価格は、Z1 Extremeモデル（RC71L-Z1E512）が56,000円、Z1モデル（RC71L-Z1512）が46,000円で、差は10,000円でした。型番は本体の底面ラベルや外箱で確認できます。' },
  { q: 'ROG Xbox Ally X20は買取価格が出ていますか？', a: 'ASUS JAPANは、ROGブランド設立20周年記念モデル「ROG XBOX Ally X20」を2026年10月16日に発売しました（ASUS公式ニュース）。2026年12月11日の駿河屋の買取検索では、ROG XBOX Ally X20 バンドル（RC74XA-TW004W）は「メールにてお見積」で、金額は掲載されていませんでした。' },
  { q: '売る前にWindowsはどうすればよいですか？', a: 'ROG AllyはWindows 11を搭載したポータブルゲーミングPCです。Microsoftのサポートページは、PCを譲渡・売却する場合は「すべて削除する」でリセットし、販売などを予定している場合は「データの消去」を有効にすることを案内しています。時間はかかりますが、削除したファイルを他の人が回復しにくくなります。' },
];

export default function RogAllyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'ROG Allyの買取価格｜駿河屋はROG Xbox Ally Xが94,000円・初代は46,000円から', datePublished: '2026-12-11', dateModified: '2026-12-11', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: 'ROG Ally 買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ハード別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ROG Allyの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>ROG Ally・Ally X・ROG Xbox Allyを駿河屋・ゲオの公式ページで確認【{SURVEY_DATE}実測】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ASUSのポータブルゲーミングPC「ROG Ally」シリーズの買取価格は、{SURVEY_DATE}の駿河屋の公式買取検索で、国内版の本体5モデルが46,000〜94,000円でした。ゲオの宅配買取の検索には本体の掲載がありませんでした。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{SURVEY_DATE}（価格は同日に駿河屋の公式買取検索とゲオの宅配買取「買取価格検索」で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：駿河屋の掲載は46,000〜94,000円、ゲオの宅配には掲載なし</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>最高値：</span>ROG Xbox Ally X（1TB）が94,000円。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>初代 ROG Ally (2023)：</span>Z1 Extremeが56,000円、Z1が46,000円（差10,000円）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>同じ年のモデルでも差が大きい：</span>ROG Xbox Ally X（94,000円）とROG Xbox Ally（65,000円）の差は29,000円。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオ：</span>宅配買取の価格検索に、ROG Ally・ROG Xbox Allyの本体は表示されませんでした。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に各社の公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />モデル別の買取価格（駿河屋・{SURVEY_DATE}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>モデル</th><th>CPU／メモリ／SSD</th><th>型番</th><th>発売</th><th>買取価格</th></tr></thead>
              <tbody>
                {bodies.map((r) => (
                  <tr key={r.code + r.model}>
                    <td className="font-bold text-sm">{r.model}</td>
                    <td className="text-sm">{r.spec}</td>
                    <td className="text-sm">{r.code}</td>
                    <td className="text-sm">{r.release}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(r.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：駿河屋 公式買取検索{ext(`${SURUGAYA_SEARCH}${encodeURIComponent('ROG Ally')}`, '「ROG Ally」')}（全27件・1〜2ページ目）・{ext(`${SURUGAYA_SEARCH}${encodeURIComponent('ROG Xbox Ally')}`, '「ROG Xbox Ally」')}（全6件）、{SURVEY_DATE}確認。発売日は駿河屋の商品情報の記載です。ROG Xbox Ally・ROG Xbox Ally Xは駿河屋に発売日の記載がなく、ASUS公式の製品ページ（{ext(ASUS_XALLY, 'ROG Xbox Ally (2025)')}・{ext(ASUS_XALLYX, 'ROG Xbox Ally X (2025)')}）の製品名にある「2025」年モデルと表記しました。海外版のROG Ally（ホワイト）は「メールにてお見積」で、金額の掲載はありませんでした。
          </p>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>メモリ24GB・SSD 1TBの上位モデルが高い：</span>ROG Ally X（77,000円）は、同じZ1 Extremeを積む初代ROG Ally (2023)（56,000円）より21,000円高く掲載されていました。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>CPUの違いで1万円以上の差：</span>初代のZ1 ExtremeとZ1の差は10,000円、ROG Xbox Ally XとROG Xbox Allyの差は29,000円です。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>新しいモデルは金額が出ていないことも：</span>2026年10月16日発売のROG XBOX Ally X20（{ext(ASUS_X20, 'ASUS公式ニュース')}）は、駿河屋では「メールにてお見積」でした。</li>
            </ul>
            <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>差額は当サイトが上の掲載価格から計算したものです。</p>
          </div>
        </section>

        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオ宅配買取の掲載状況（{SURVEY_DATE}確認）</h2>
          <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
            ゲオの宅配買取「買取価格検索」で「ROG」（全51件）「ASUS」（全3件）「ROG Xbox Ally」（0件）を検索しましたが、ROG Ally・ROG Xbox Allyの本体は表示されませんでした。「ROG」で表示されたゲーム関連の品は、ROG Raikiri II XBOX Wireless（15,000円）やROG Cetra Core（500円）などの周辺機器です。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(GEO_URL, 'ゲオ 宅配買取「買取価格検索」')}（{SURVEY_DATE}確認・価格が高い順）。掲載がないことは、店舗で買取を受け付けていないという意味ではありません。</p>
        </section>

        <section className="mb-12" id="accessories">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ケースなど付属品の買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品</th><th>買取価格</th></tr></thead>
              <tbody>
                {accessories.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="text-sm">{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索{ext(`${SURUGAYA_SEARCH}${encodeURIComponent('ROG Ally')}`, '「ROG Ally」')}（{SURVEY_DATE}確認）。ケース類の多くは「メールにてお見積」で、金額が掲載されていたのは上の2件でした。</p>
        </section>

        <section className="mb-12" id="reset">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前の準備：Windowsのリセット</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・ROG AllyはWindows 11を搭載したPCのため、売る前にPCを初期状態に戻します。</li>
            <li>・Microsoftのサポートページでは、PCを譲渡・売却する場合は「すべて削除する」（Windowsを再インストールし、個人用ファイル・アプリ・設定を削除）が最適と案内されています。</li>
            <li>・あわせて「データの消去」を有効にすると、ファイルの削除に加えてドライブが消去され、削除したファイルを他の人が回復しにくくなります（時間がかかる場合があります）。</li>
            <li>・リセットの前に、必要なファイルをバックアップしてください。デバイスが暗号化されている場合は、BitLocker回復キーを確認しておくよう案内されています。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(MS_RESET, 'Microsoft サポート「PC を初期状態に戻す」')}（{SURVEY_DATE}確認）。ほかのゲーム機の初期化は<Link href="/knowledge/data-delete/" style={linkStyle}>データ削除・初期化方法</Link>で解説しています。</p>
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
            <Link href="/hardware/steam-deck/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Steam Deckの買取相場</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>同じポータブルPCの価格</p>
            </Link>
            <Link href="/hardware/xbox/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Xboxの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>Series X/S・Xbox One</p>
            </Link>
            <Link href="/hardware/ranking/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>本体の買取価格ランキング</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>Switch 2・PS5など</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
