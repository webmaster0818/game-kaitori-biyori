import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'Switch 2の保護フィルムは必要？最初から貼られた飛散防止フィルムの扱いと純正保護シート2,980円・貼り方【2026年12月8日確認】';
const DESCRIPTION =
  'Switch 2の画面には最初から飛散防止フィルムが貼られており、任天堂ははがさないよう案内しています。保護シートを貼る場合の考え方、純正キャリングケース付属の保護シート（2,980円）、公式の貼り方、液晶修理料金と買取価格を整理しました。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['switch2 保護フィルム', 'switch2 保護フィルム 必要', 'switch2 フィルム 最初から', 'switch2 飛散防止フィルム', 'switch2 保護シート 純正'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch2-screen-protector/' },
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
const REPAIR_CHECKED = '2026年12月7日';
const SRC_SAFETY_UK = 'https://www.nintendo.com/eu/media/downloads/support_1/nintendoswitch2/NSwitch2_ImportantInformation_UK.pdf';
const SRC_SAFETY_US = 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/68548/';
const SRC_APPLY_US = 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/68574/';
const SRC_CASE_PDF = 'https://www.nintendo.com/eu/media/downloads/support_1/nintendoswitch2/NSwitch2_Information_CarryingCaseAndScreenProtector_EUR.pdf';
const SRC_ACCESSORIES = 'https://www.nintendo.com/jp/hardware/switch2/accessories/index.html';
const SRC_SCREEN_UK = 'https://www.nintendo.com/en-gb/Support/Nintendo-Switch-2/Cracks-Blotches-or-Runny-Colours-on-Nintendo-Switch-2-Screen-2896490.html';
const SRC_REPAIR = 'https://support.nintendo.com/jp/repair/price/switch2/index.html';
const SURUGAYA_SEARCH = 'https://www.suruga-ya.jp/kaitori/search_buy?category=&search_word=';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html';

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 任天堂「Nintendo Switch 2 専用周辺機器」（2026-12-08 確認・希望小売価格 税込）
const officialSheets = [
  { name: 'Nintendo Switch 2 キャリングケース', price: 2980, release: '2025年6月5日', contents: 'キャリングケース・画面の保護シート・汚れを拭き取るクロスのセット。ゲームカード6枚とJoy-Con 2 ストラップ2個を収納できる仕切りパッド付き' },
  { name: 'Nintendo Switch 2 キャリングケース ゼルダの伝説 40周年 アニバーサリーエディション（画面保護シート付き）', price: 3980, release: '2026年10月29日', contents: '特別デザインのキャリングケースと、液晶画面をキズや汚れから守る保護シートのセット' },
];

// 飛散防止フィルムと保護シートの違い（任天堂の公式資料の記載を当サイトで整理）
const filmCompare = [
  { item: '貼られている時期', anti: '購入時から画面に貼られている', sheet: '購入後に自分で貼る（純正はキャリングケースに付属）' },
  { item: '目的', anti: '破損したときに破片が飛び散るのを防ぐ', sheet: '画面をキズや汚れから守る' },
  { item: 'はがしてよいか', anti: 'はがさない（任天堂の安全に関する注意事項）', sheet: '貼り直す手順が公式に案内されている' },
  { item: 'キズを防げる範囲', anti: '公式資料に記載なし', sheet: 'キズや損傷を完全には防げないと記載' },
];

// 貼り方（任天堂の保護シートの説明書・米国公式サポートの手順を当サイトで要約）
const steps = [
  '付属のクロスで画面の指紋や汚れを拭き取り、ほこりは付属の汚れ取りシールで取ります。',
  '保護シートの「1」と表示された側の台紙をはがします。貼る前に保護シートにほこりが付いた場合は、セロハンテープで取ります。',
  '画面のふちに合わせて保護シートを置き、貼り付いた部分をクロスでならして気泡を押し出します。',
  '残りの台紙をはがし、もう半分も同じように貼ります。最後にクロスで表面をなでて、残った気泡を抜きます。',
  'ずれた場合は、保護シートの角にセロハンテープを貼ってゆっくりはがし、手順3からやり直します。',
];

const faqs = [
  { q: 'Switch 2の画面に最初から貼ってあるフィルムははがしてもよいですか？', a: 'はがさないでください。任天堂の安全に関する注意事項（英国向け資料・米国公式サポート）では、Switch 2の画面は破損時に破片が飛び散るのを防ぐフィルムで覆われており、はがさないよう記載されています。保護シートを貼る場合は、このフィルムの上から貼ります。' },
  { q: 'Switch 2に保護フィルムは必要ですか？', a: '任天堂は保護シート付きのキャリングケース（希望小売価格2,980円）を販売していますが、保護シートを貼らなければならないという案内は確認できませんでした。持ち歩きが多い場合や、売るときに画面のキズを避けたい場合は貼っておくと安心です。ただし、保護シートの説明書には、キズや損傷を完全には防げないと書かれています。' },
  { q: '任天堂純正の保護シートだけを買えますか？', a: `${CHECKED}に任天堂のSwitch 2専用周辺機器のページを確認したところ、保護シートはキャリングケースとのセットで掲載されており、保護シート単体の商品は見当たりませんでした。単体で買う場合は他社製品になります。` },
  { q: '画面に色むらが出たときは保護シートをはがすべきですか？', a: '任天堂（英国）の公式サポートでは、画面が暗い・黄色っぽい・色むらがあるといった症状のときに、まず電源を切り、貼っている保護シートを外してから確認する手順を案内しています。外すのは後から貼った保護シートで、最初から貼られている飛散防止フィルムではありません。' },
  { q: '画面にキズがあるSwitch 2は売れますか？', a: `${CHECKED}に駿河屋の減額基準リストを確認したところ、ゲーム機本体の項目には内蔵電池切れが減額対象と書かれていましたが、画面のキズについての記載は確認できませんでした。画面のキズの扱いは買取店ごとに異なるため、申し込む前に各店へ確認してください。` },
];

export default function Switch2ScreenProtectorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'Switch 2の保護フィルムは必要？飛散防止フィルムの扱いと純正保護シート・貼り方', datePublished: '2026-12-08', dateModified: '2026-12-08', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'Switch 2の保護フィルム' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Switch 2の保護フィルムは必要？<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>最初から貼られた飛散防止フィルムの扱いと、純正保護シート・貼り方</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Switch 2の画面には、購入時から破片の飛散を防ぐフィルムが貼られており、任天堂ははがさないよう案内しています。保護シートを貼る場合はこのフィルムの上から貼ります。任天堂純正の保護シートはキャリングケース（希望小売価格2,980円）に付属しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>確認日：{CHECKED}（任天堂の公式資料・公式サポート・駿河屋の減額基準リスト）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：最初のフィルムははがさず、保護シートはその上から貼ります</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>最初から貼られたフィルム：</span>破損時に破片が飛び散るのを防ぐためのもので、はがさないよう記載されています。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>保護シート：</span>貼る義務はありません。純正品はキャリングケース（2,980円）とのセットで、単体の商品は任天堂のページに見当たりませんでした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>効果の範囲：</span>任天堂の説明書では、保護シートはキズや損傷を完全には防げないとされています。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>売るとき：</span>液晶ユニットの修理参考価格は16,500円で、本体の買取価格（駿河屋37,000円）の半分近くにあたります。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            日本の任天堂サポートのよくある質問は、当サイトの環境から{CHECKED}に表示できなかったため、任天堂の英国向け資料と米国公式サポート（いずれも英語）の記載を当サイトで日本語にまとめています。
          </p>
        </section>

        <section className="mb-12" id="anti-scatter">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />最初から貼られた飛散防止フィルムと保護シートの違い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>飛散防止フィルム（購入時から）</th><th>保護シート（後から貼る）</th></tr></thead>
              <tbody>
                {filmCompare.map((r) => (
                  <tr key={r.item}>
                    <td className="font-bold text-sm">{r.item}</td>
                    <td className="text-sm">{r.anti}</td>
                    <td className="text-sm">{r.sheet}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            任天堂の英国向け資料「Important Information Nintendo Switch 2」には「画面は破損時に破片が飛び散るのを防ぐフィルムで覆われています。はがさないでください」という趣旨の記載があり、米国の公式サポート「Health &amp; Safety Precautions: Nintendo Switch 2」にも、本体の画面から飛散防止フィルムをはがさないよう記載されています。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_SAFETY_UK, '任天堂 Important Information Nintendo Switch 2（英国向け・PDF）')}・{ext(SRC_SAFETY_US, '任天堂（米国）Health & Safety Precautions: Nintendo Switch 2')}・{ext(SRC_CASE_PDF, '任天堂 Nintendo Switch 2 carrying case & screen protector（説明書・PDF）')}（{CHECKED}確認・当サイトで要約）。
          </p>
        </section>

        <section className="mb-12" id="official">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />任天堂純正の保護シート（キャリングケース付属）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品名</th><th>希望小売価格（税込）</th><th>発売日</th><th>セット内容</th></tr></thead>
              <tbody>
                {officialSheets.map((s) => (
                  <tr key={s.name}>
                    <td className="font-bold text-sm">{s.name}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(s.price)}</td>
                    <td className="text-sm">{s.release}</td>
                    <td className="text-sm">{s.contents}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            任天堂のSwitch 2専用周辺機器のページでは、画面の保護シートはどちらもキャリングケースとのセットで、保護シート単体の商品は見当たりませんでした。Switch 2専用の周辺機器は、一部を除き初代Nintendo Switchでは使えないと案内されています。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SRC_ACCESSORIES, '任天堂「Nintendo Switch 2 専用周辺機器」')}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="how-to">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />保護シートの貼り方（任天堂の説明書の手順）</h2>
          <ol className="space-y-3 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            {steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            説明書の注意事項では、保護シートを折り曲げないこと、タッチスクリーンを強く押さないことも挙げられています。手順は純正の保護シートについてのもので、他社製品は各製品の説明書に従ってください。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_CASE_PDF, '任天堂 Nintendo Switch 2 carrying case & screen protector（説明書・PDF）')}・{ext(SRC_APPLY_US, '任天堂（米国）How to Apply the Screen Protector Included with Select Nintendo Switch 2 Carrying Cases')}（{CHECKED}確認・当サイトで要約）。
          </p>
        </section>

        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売るときの画面のキズ：修理料金と買取価格の比較（当サイト調べ）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>金額</th><th>出典・確認日</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">液晶ユニットの修理参考価格（画面の割れ・映像の不具合・タッチ操作の不良など）</td><td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(16500)}</td><td className="text-sm">任天堂サポート（{REPAIR_CHECKED}確認）</td></tr>
                <tr><td className="font-bold text-sm">Nintendo Switch 2本体（日本語・国内専用）の買取価格</td><td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(37000)}</td><td className="text-sm">駿河屋 公式買取検索（{REPAIR_CHECKED}確認）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            液晶ユニットの修理参考価格は、本体の買取価格の半分近くにあたります。{CHECKED}に駿河屋の減額基準リストを確認したところ、ゲーム機本体の項目には内蔵電池切れが減額対象と書かれていましたが、画面のキズについての記載は確認できませんでした。画面のキズの扱いは買取店ごとに異なるため、申し込む前に確認してください。保護シートを貼ったまま送ってよいかも、各店の案内を確認してください。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_REPAIR, '任天堂サポート「修理の参考価格 Nintendo Switch 2」')}・駿河屋 公式買取検索{ext(`${SURUGAYA_SEARCH}${encodeURIComponent('Nintendo Switch 2本体')}`, '「Nintendo Switch 2本体」')}・{ext(SURUGAYA_RULES, '駿河屋 減額基準リスト')}・{ext(SRC_SCREEN_UK, '任天堂（英国）画面の色むらなどのサポート')}。
          </p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            本体の買取価格の詳細は<Link href="/hardware/switch2/" style={linkStyle}>Switch 2の買取価格</Link>、売る前の準備は<Link href="/knowledge/preparation/" style={linkStyle}>ゲーム機を売る前の準備</Link>、付属品は<Link href="/knowledge/switch-accessories/" style={linkStyle}>Switchの付属品</Link>で解説しています。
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
            <Link href="/hardware/switch2/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switch 2の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体・セット別</p>
            </Link>
            <Link href="/knowledge/switch-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switchの付属品</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>セット内容と欠品の扱い</p>
            </Link>
            <Link href="/knowledge/switch2-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switch 2が起動しないとき</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>対処と修理料金</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
