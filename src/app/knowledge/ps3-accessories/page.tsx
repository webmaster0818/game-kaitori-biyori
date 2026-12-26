import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'PS3の付属品（内容物）一覧｜型番（CECH-A00〜4000）ごとのコントローラー・電源コード・ケーブルの違いと、DUALSHOCK 3全26色・限定版の買取価格【駿河屋 2026年12月26日実測】';
const DESCRIPTION =
  'PS3の付属品（内容物）を、PlayStation公式サポート「PS3のシリーズごとの機能の違い」で型番別に一覧にしました。コントローラー・電源コード・LANケーブルの有無が型番で違います。DUALSHOCK 3は国内版・単品の26商品の買取価格を駿河屋で12月26日に確認しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ps3 付属品', 'ps3 内容物', 'ps3 同梱物', 'ps3 付属品 買取', 'dualshock3 買取'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps3-accessories/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月7日';
const PRICE_CHECKED = '2026年12月26日';
const SRC_MODELS = 'https://www.playstation.com/ja-jp/support/hardware/ps3-models-differences/';
const SURUGAYA_SEARCH = 'https://www.suruga-ya.jp/kaitori/search_buy?category=&search_word=';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/man/hyou/kaitorihin.html';

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// PlayStation公式サポート「PS3のシリーズごとの機能の違い」の「内容物」（2026-12-07 確認）を当サイトで1表にしたもの
const models = [
  { series: 'CECH-4000', pad: 'DUALSHOCK 3', power: '2芯', lan: 'なし' },
  { series: 'CECH-3000', pad: 'DUALSHOCK 3', power: '2芯', lan: 'なし' },
  { series: 'CECH-2500', pad: 'DUALSHOCK 3', power: '2芯', lan: 'なし' },
  { series: 'CECH-2100 / 2000', pad: 'DUALSHOCK 3', power: '2芯', lan: 'なし' },
  { series: 'CECH-L00', pad: 'DUALSHOCK 3', power: '3芯', lan: 'なし' },
  { series: 'CECH-H00', pad: 'SIXAXIS', power: '3芯', lan: 'なし' },
  { series: 'CECH-B00', pad: 'SIXAXIS', power: '3芯', lan: 'あり' },
  { series: 'CECH-A00', pad: 'SIXAXIS', power: '3芯', lan: 'あり' },
];

// 駿河屋 公式買取検索「DUALSHOCK3」1〜6ページ（全109件・2026-12-26 16時台・Crawl-delay 30秒）の国内版・単品のコントローラー。
// prev＝2026-12-07 の掲載価格（12/7 は検索結果の一部だけを集計していたため、未掲載の商品は null）
const pads: { name: string; price: number; prev: number | null }[] = [
  { name: 'ワイヤレスコントローラDUALSHOCK3 ディープ・レッド', price: 1300, prev: null },
  { name: 'ワイヤレスコントローラDUALSHOCK3 メタリック・ブルー', price: 1500, prev: 1500 },
  { name: 'ワイヤレスコントローラDUALSHOCK3 クラシック・ホワイト', price: 1600, prev: 1700 },
  { name: 'ワイヤレスコントローラDUALSHOCK3 クラウドブラック', price: 1600, prev: null },
  { name: 'ワイヤレスコントローラ DUALSHOCK3 (スカーレット・レッド)', price: 1800, prev: 1800 },
  { name: 'ワイヤレスコントローラDUALSHOCK3 (ガーネット・レッド)', price: 1800, prev: 1800 },
  { name: 'ワイヤレスコントローラDUALSHOCK3 サテンシルバー', price: 2000, prev: 1700 },
  { name: 'ワイヤレスコントローラDUALSHOCK3 キャンディー・ピンク', price: 2000, prev: 2000 },
  { name: 'ワイヤレスコントローラDUALSHOCK3 ジャングルグリーン', price: 2000, prev: 2100 },
  { name: 'ワイヤレスコントローラ DUALSHOCK3 真・北斗無双 LEGEND EDITION (コントローラのみ)', price: 2000, prev: null },
  { name: 'ワイヤレスコントローラDUALSHOCK3 キャンディーブルー', price: 2100, prev: 2100 },
  { name: 'ワイヤレスコントローラDUALSHOCK3 PlayStation Vita TV edition ホワイト', price: 2100, prev: null },
  { name: 'ワイヤレスコントローラDUALSHOCK3 GOD OF WAR：Ascention Ver. (コントローラ単品)', price: 2100, prev: null },
  { name: 'ワイヤレスコントローラー DUALSHOCK3 マジカル・ゴールド/二ノ国Ver. (コントローラ単品)', price: 2400, prev: null },
  { name: 'ワイヤレスコントローラ DUALSHOCK3 (タイタニウム・ブルー)', price: 2500, prev: 2500 },
  { name: 'ワイヤレスコントローラDUALSHOCK3 セラミック・ホワイト', price: 2500, prev: null },
  { name: 'ワイヤレスコントローラ DUALSHOCK3 ワンピース 海賊無双 GOLD EDITION', price: 2500, prev: null },
  { name: 'ワイヤレスコントローラ DUALSHOCK3 (アズライト・ブルー)', price: 2800, prev: 2800 },
  { name: 'ワイヤレスコントローラDUALSHOCK3 アーバンカモフラージュ', price: 3000, prev: 2800 },
  { name: 'ワイヤレスコントローラDUALSHOCK3 龍が如くゴールド', price: 3500, prev: null },
  { name: 'ワイヤレスコントローラDUALSHOCK3 メタリック・グレー', price: 3900, prev: null },
  { name: 'ワイヤレスコントローラDUALSHOCK3 クリスタル', price: 4100, prev: null },
  { name: 'ワイヤレスコントローラー DUALSHOCK3 鋼', price: 4100, prev: null },
  { name: 'ワイヤレスコントローラー DUALSHOCK3 アンチャーテッドVer. (コントローラ単品)', price: 4200, prev: 4200 },
  { name: 'ワイヤレスコントローラDUALSHOCK3 テイルズオブエクシリア2 Ver. (コントローラ単品)', price: 4400, prev: null },
  { name: 'ワイヤレスコントローラ DUALSHOCK3 (ダークブルースケルトン)', price: 6400, prev: null },
];

const faqs = [
  { q: 'PS3に付属しているものは何ですか？', a: 'PlayStation公式サポートの「内容物」では、CECH-4000シリーズはワイヤレスコントローラー（DUALSHOCK 3）・電源コード（2芯）・AVケーブル・USBケーブルが各1点です。初期のCECH-A00・B00シリーズは、コントローラーがSIXAXIS、電源コードが3芯で、LANケーブルも付属しています。' },
  { q: 'HDMIケーブルは付属していますか？', a: 'どの型番の内容物にもHDMIケーブルは含まれていません。公式サポートでは、CECH-4000・3000シリーズでBlu-ray Disc映像ソフトをHD画質で楽しむにはHDMIケーブルが必要と案内しています。' },
  { q: '自分のPS3の型番はどこで分かりますか？', a: '本体に記載された型名で確認できます。型名がCECH-L00以降ならコントローラーはDUALSHOCK 3、CECH-2000以降なら電源コードは2芯です（公式サポートの内容物の記載より）。' },
  { q: '付属品がそろっていないと減額されますか？', a: '駿河屋の減額基準リストでは、箱・説明書・動作に必要な付属品機器が欠品している場合は大幅な減額対象とされています。動作必需品（コントローラー・ケーブル類等）が欠品しているゲーム機は、一部商品のみ買取可能です。' },
  { q: 'DUALSHOCK 3だけでも売れますか？', a: '売れます。12月26日に駿河屋の公式買取検索（全109件）で確認した国内版・単品のDUALSHOCK 3は、価格が表示されている26商品で1,300〜6,400円でした。最も高いのはダークブルースケルトンの6,400円、最も低いのはディープ・レッドの1,300円です。ブラックは「メールにてお見積」の表示でした。' },
  { q: 'DUALSHOCK 3の充電スタンドも売れますか？', a: '12月26日の駿河屋の公式買取検索では、「DUALSHOCK3 充電スタンド」の掲載価格は3,000円でした。本体の付属品ではありませんが、単品で買取の対象になっています。' },
];

export default function Ps3AccessoriesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'PS3の付属品（内容物）一覧｜型番ごとの違いとDUALSHOCK 3の買取価格', datePublished: '2026-12-07', dateModified: '2026-12-26', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'PS3の付属品' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS3の付属品（内容物）一覧<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>型番ごとの違いと、DUALSHOCK 3の買取価格</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS3の付属品は、コントローラー・電源コード・AVケーブル・USBケーブルが各1点です。ただし型番によって、コントローラー（SIXAXIS／DUALSHOCK 3）、電源コード（3芯／2芯）、LANケーブルの有無が違います。本ページではPlayStation公式サポートの記載を型番別に整理しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>確認日：{CHECKED}（PlayStation公式サポート・駿河屋の減額基準）／{PRICE_CHECKED}（駿河屋の買取価格）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：付属品は4点（初期型は5点）。型番でコントローラーと電源コードが違います</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>全型番に共通：</span>ワイヤレスコントローラー・電源コード・AVケーブル・USBケーブルが各1点。HDMIケーブルは付属しません。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>コントローラー：</span>CECH-A00・B00・H00はSIXAXIS、CECH-L00以降はDUALSHOCK 3。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>電源コード：</span>CECH-L00までは3芯、CECH-2000以降は2芯。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>LANケーブル：</span>CECH-A00・B00だけに付属。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：PlayStation公式サポート{ext(SRC_MODELS, '「PS3のシリーズごとの機能の違い」')}の「内容物」（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="models">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />型番別の付属品一覧</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>シリーズ</th><th>コントローラー</th><th>電源コード</th><th>AVケーブル</th><th>USBケーブル</th><th>LANケーブル</th></tr></thead>
              <tbody>
                {models.map((m) => (
                  <tr key={m.series}>
                    <td className="font-bold text-sm">{m.series}</td>
                    <td className="text-sm">{m.pad}</td>
                    <td className="text-sm">{m.power}</td>
                    <td className="text-sm">あり</td>
                    <td className="text-sm">あり</td>
                    <td className="text-sm">{m.lan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：PlayStation公式サポート{ext(SRC_MODELS, '「PS3のシリーズごとの機能の違い」')}（{CHECKED}確認）。各シリーズの「内容物」の記載を当サイトで1表にしています。数量はいずれも各1点です。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />DUALSHOCK 3の買取価格（駿河屋・{PRICE_CHECKED}実測）</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>
            駿河屋の公式買取検索「DUALSHOCK3」の全109件（6ページ）を確認し、国内版・単品のコントローラーで価格が表示されている26商品を安い順に並べました。最も高いのはダークブルースケルトンの6,400円で、最も低いディープ・レッドの1,300円の約4.9倍です。3,500円以上の7商品のうち3商品（龍が如くゴールド・アンチャーテッドVer.・テイルズオブエクシリア2 Ver.）はゲームとのコラボ版でした。ブラックは「メールにてお見積」の表示で、金額は掲載されていません。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品名（駿河屋の記載・「ワイヤレスコントローラ」を省略）</th><th>買取価格<br />（12/26）</th><th>12/7の掲載</th></tr></thead>
              <tbody>
                {pads.map((p) => (
                  <tr key={p.name}>
                    <td className="font-bold text-sm" style={{ whiteSpace: 'normal' }}>{p.name.replace(/^ワイヤレスコントローラー?\s*/, '')}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)', whiteSpace: 'nowrap' }}>{yen(p.price)}</td>
                    <td className="text-sm" style={{ whiteSpace: 'nowrap' }}>{p.prev === null ? '未集計' : p.prev === p.price ? '同額' : yen(p.prev)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            12月7日に掲載していた12商品のうち、12月26日に価格が変わったのは4商品です（サテンシルバー 1,700→2,000円、アーバンカモフラージュ 2,800→3,000円、クラシック・ホワイト 1,700→1,600円、ジャングルグリーン 2,100→2,000円。ほかの8商品は同額）。海外版・アジア版は国内版より安い傾向で、たとえばアジア版のメタリック・ブルーは600円、北米版のブラックは750円でした。予備のコントローラーを持っている場合は、色・限定版の名前まで照合して買取価格を確認すると取りこぼしを防げます。
          </p>
          <p className="text-xs mt-3 rounded-lg p-3" style={{ color: 'var(--color-text-light)', border: '1px solid rgba(245,194,107,0.6)' }}>
            訂正（2026年12月26日）：12月7日の版では、検索結果の一部だけを集計して「国内版・単品は12商品で1,500〜4,200円」と記載していました。全ページを確認したところ、国内版・単品で価格が表示されている商品は26商品あり、最高額は4,200円ではなく6,400円（ダークブルースケルトン）でした。また、12月7日に国内版として掲載したアーバンカモフラージュは、駿河屋では国内版（3,000円）と海外版（2,600円）の2商品に分かれています。表と本文を訂正しました。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索{ext(`${SURUGAYA_SEARCH}${encodeURIComponent('DUALSHOCK3')}`, '「DUALSHOCK3」')}の検索結果（全109件）から、国内版・単品のコントローラーを抜粋（{PRICE_CHECKED}確認）。ソフト同梱版・本体同梱版・海外版・アジア版・充電スタンドなどの周辺機器は表から除いています。掲載価格は状態による減額前の金額で、日々変わります。</p>
        </section>

        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />付属品の欠品と減額（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・箱（ケース）・説明書・動作に必要な付属品機器が欠品している場合は、大幅な減額対象です。</li>
            <li>・動作不良品や、動作必需品（コントローラー・ケーブル類等）が欠品しているゲーム機は、一部商品のみ買取可能です。</li>
            <li>・ゲーム機本体は、内蔵電池切れがあると減額対象です。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            PS3本体の型番別の買取価格は<Link href="/hardware/ps3/" style={linkStyle}>PS3の買取価格</Link>、売る前のデータの扱いは<Link href="/knowledge/ps3-data-transfer/" style={linkStyle}>PS3のデータ移行</Link>と<Link href="/knowledge/ps3-reset/" style={linkStyle}>PS3の初期化</Link>で解説しています。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_RULES, '駿河屋 減額基準リスト')}（{CHECKED}確認）。</p>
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
            <Link href="/knowledge/ps4-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS4の付属品</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体に同梱されるもの</p>
            </Link>
            <Link href="/hardware/ps2/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS2の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>型番・色別の本体価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
