import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'PS4の付属品（内容物）一覧｜本体に同梱されるケーブル・コントローラーと、付属品・本体の買取価格【ゲオ 2026年12月6日実測】';
const DESCRIPTION =
  'PS4の付属品を、PlayStation公式「PlayStation 4をはじめてご利用される方へ」の記載で一覧にしました。売るときにそろえたい付属品と、ゲオの宅配買取で2026年12月6日に確認したDUALSHOCK 4・縦置きスタンド・PS4本体の買取価格も掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ps4 付属品', 'ps4 内容物', 'ps4 付属品 一覧', 'ps4 付属品 買取', 'ps4 売る 付属品'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps4-accessories/' },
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
const SRC_GUIDE = 'https://www.playstation.com/ja-jp/ps4/new-user-guide/';
const SRC_DISPOSE = 'https://www.playstation.com/ja-jp/support/hardware/transfer-dispose-console/';
const GEO_SEARCH = 'https://buy.geo-online.co.jp/search/result/';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/man/hyou/kaitorihin.html';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);
const wq = (q: string) => `${GEO_SEARCH}?cate_level1=22&word=${encodeURIComponent(q)}&sort=3`;

// PlayStation公式「PlayStation 4をはじめてご利用される方へ」（2026-12-06 確認）
const contents = [
  { name: 'PS4本体', use: '—' },
  { name: 'ワイヤレスコントローラー（DUALSHOCK 4）', use: 'ゲームの操作。初めて使うときやバッテリー残量が少ないときはUSBケーブルで本体とつなぎます' },
  { name: 'HDMIケーブル', use: 'PS4本体とテレビの接続' },
  { name: '電源ケーブル', use: '本体のAC電源入力端子と家庭のコンセントの接続' },
  { name: 'USBケーブル', use: 'コントローラーの充電・初回の接続' },
  { name: 'モノラルヘッドセット', use: 'ゲーム音楽や音声チャット用のマイクとヘッドホン。コントローラーのステレオヘッドホン／マイク端子に接続' },
];

type P = { name: string; price: string; q: string };
// ゲオ 宅配買取「買取価格検索」の最高価格（2026-12-06）
const parts: P[] = [
  { name: 'ワイヤレスコントローラー（DUALSHOCK 4）ジェット・ブラック（CUH-ZCT2J／CUH-ZCT1J）', price: '2,000円', q: 'ワイヤレスコントローラー(DUALSHOCK4) ジェット・ブラック' },
  { name: 'CUH-2000/7000番台用 PlayStation 4 専用縦置きスタンド', price: '50円', q: 'PS4 縦置きスタンド' },
  { name: 'PlayStation Camera（CUH-ZEY2J）', price: '50円', q: 'PlayStation Camera' },
];
const bodies: P[] = [
  { name: 'PlayStation 4 Pro CUH-7200CB01（2TB）', price: '24,000円', q: 'CUH-7200' },
  { name: 'PlayStation 4 Pro CUH-7200BB01／BB02（1TB）', price: '22,000円', q: 'CUH-7200' },
  { name: 'PlayStation 4 CUH-2200BB01／BB02（1TB）', price: '19,000円', q: 'CUH-2200' },
  { name: 'PlayStation 4 CUH-2200AB01／AB02（500GB）', price: '18,000円', q: 'CUH-2200' },
];

const faqs = [
  { q: 'PS4の付属品には何がありますか？', a: 'PlayStation公式の「PlayStation 4をはじめてご利用される方へ」では、PS4本体とワイヤレスコントローラー（DUALSHOCK 4）のほかに、HDMIケーブル・電源ケーブル・USBケーブル・モノラルヘッドセットを使用に必要なものとして案内しています。' },
  { q: 'PS4を売るときに付属品が欠けているとどうなりますか？', a: '駿河屋の減額基準では、箱・説明書・動作に必要な付属品機器が欠品している場合は大幅な減額対象とされ、動作必需品（コントローラー・ケーブル類等）が欠品しているゲーム機は一部の商品のみ買取可能と記載されています。純正以外のケーブルを同梱した場合も減額対象です。' },
  { q: 'コントローラーだけ別に売るといくらになりますか？', a: '2026年12月6日にゲオの宅配買取の価格検索で確認したDUALSHOCK 4（ジェット・ブラック）の最高価格は2,000円でした。本体と別の商品として価格が掲載されています。' },
  { q: '縦置きスタンドやPlayStation Cameraも一緒に売れますか？', a: '同日のゲオの価格検索では、PS4専用縦置きスタンド（CUH-2000/7000番台用）とPlayStation Camera（CUH-ZEY2J）はいずれも最高価格50円でした。値段はほとんど付かないため、本体と同梱するかは申し込み先の扱いを確認してから決めてください。' },
  { q: 'PS4を売る前にやることは付属品以外にありますか？', a: 'PlayStation公式では、本体を譲ったり廃棄したりする前に、データのバックアップとトロフィーの同期を行い、［設定］＞［初期化］＞［PS4を初期化する］で本体を初期化するよう案内しています。' },
];

export default function Ps4AccessoriesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'PS4の付属品（内容物）一覧と、付属品・本体の買取価格', datePublished: '2026-12-06', dateModified: '2026-12-06', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'PS4の付属品' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS4の付属品（内容物）一覧<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>同梱されるケーブル類と、付属品・本体の買取価格【{CHECKED}実測】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS4の付属品は、ワイヤレスコントローラー（DUALSHOCK 4）・HDMIケーブル・電源ケーブル・USBケーブル・モノラルヘッドセットです（PlayStation公式の案内）。売るときはこれらをそろえると減額を避けやすくなります。本ページでは付属品の役割と、ゲオの宅配買取で確認した付属品・本体の買取価格をまとめています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（付属品はPlayStation公式、買取価格はゲオの宅配買取「買取価格検索」で同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：本体のほかに5点。売るときはケーブル類を純正でそろえます</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>付属品：</span>DUALSHOCK 4・HDMIケーブル・電源ケーブル・USBケーブル・モノラルヘッドセット。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>欠品の影響：</span>コントローラーやケーブル類の欠品は大幅な減額、または買取できない場合があります（駿河屋の減額基準）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>買取価格：</span>ゲオでDUALSHOCK 4（ジェット・ブラック）2,000円、PS4本体（CUH-2200・1TB）19,000円、PS4 Pro（2TB）24,000円でした。</li>
          </ul>
        </section>

        <section className="mb-12" id="list">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS4の付属品と使いみち（PlayStation公式）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>付属品</th><th>使いみち</th></tr></thead>
              <tbody>
                {contents.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="text-sm">{r.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_GUIDE, 'PlayStation公式「PlayStation 4をはじめてご利用される方へ」')}（{CHECKED}確認）。公式ページは型番ごとの内容物を分けて記載していないため、本ページも型番別には分けていません。お手元の箱や取扱説明書の記載もあわせてご確認ください。インターネットに有線でつなぐLANケーブルは、公式ページで付属品として挙げられていません。
          </p>
        </section>

        <section className="mb-12" id="parts-price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />付属品・周辺機器の買取価格（ゲオ・{CHECKED}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（ゲオの商品名）</th><th>最高価格</th><th>出典</th></tr></thead>
              <tbody>
                {parts.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{r.price}</td>
                    <td className="text-sm">{ext(wq(r.q), '価格検索')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="font-bold mt-8 mb-3" style={{ color: 'var(--color-deep-blue)' }}>参考：PS4本体の買取価格（同日・ゲオ）</h3>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>最高価格</th><th>出典</th></tr></thead>
              <tbody>
                {bodies.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{r.price}</td>
                    <td className="text-sm">{ext(wq(r.q), '価格検索')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>単品で値が付くのはコントローラー：</span>DUALSHOCK 4は2,000円でしたが、縦置きスタンドとPlayStation Cameraは50円でした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本体は容量で差：</span>CUH-2200は1TBが19,000円、500GBが18,000円で、差は1,000円でした。</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ゲオ 宅配買取「買取価格検索」（{CHECKED}確認）。表示は状態の良い品の最高価格で、査定額を保証するものではありません。コントローラーの他社の価格は<Link href="/knowledge/ps4-controller/" style={linkStyle}>PS4コントローラーの買取</Link>、本体の他社比較は<Link href="/hardware/ps4/" style={linkStyle}>PS4の買取</Link>をご覧ください。</p>
        </section>

        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />付属品が欠品したときの減額（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・必須付属品（箱・説明書・動作に必要な付属品機器）が欠品している場合は、大幅な減額対象です。</li>
            <li>・充電用ケーブル・ACアダプターなどが付属する商品に、本来付属の純正品以外が同梱されている場合は減額です。</li>
            <li>・動作不良品や、動作必需品（コントローラー・ケーブル類等）が欠品しているゲーム機は、一部の商品のみ買取可能です。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            売る前のデータの扱いは<Link href="/knowledge/ps4-data-transfer/" style={linkStyle}>PS4のデータ移行</Link>と<Link href="/knowledge/data-delete/" style={linkStyle}>ゲーム機のデータ削除・初期化</Link>（初期化の公式手順は{ext(SRC_DISPOSE, 'PlayStation本体を手放す／廃棄する')}）、箱や付属品が無い場合は<Link href="/knowledge/boxless/" style={linkStyle}>箱なし・付属品なしでもゲームは売れる？</Link>で解説しています。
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
            <Link href="/knowledge/ps5-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5の付属品</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>モデル別の内容物と買取価格</p>
            </Link>
            <Link href="/knowledge/ps4-controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS4コントローラーの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>DUALSHOCK 4の買取価格</p>
            </Link>
            <Link href="/knowledge/ps4-lifespan/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS4の寿命</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>買い替え・売り時の目安</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
