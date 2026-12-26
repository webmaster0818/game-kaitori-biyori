import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "ジョイコンの修理料金は1本2,860円｜買い替え・売却との比較と修理前の確認【2026年12月】";
const DESCRIPTION = "ジョイコンの修理料金は、任天堂の参考価格で1本2,860円、Joy-Con 2は3,960円です。新品8,228円や買取価格との比較、スティックの補正など修理前の確認手順、申し込みの注意点を2026年12月17日に公式で確認しました。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ジョイコン 修理", "ジョイコン 修理 料金", "Joy-Con 修理 値段", "ジョイコン 修理 任天堂", "Joy-Con 2 修理"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/joycon-repair/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const muted = { color: 'var(--color-text-light)' } as const;
const strong = { color: 'var(--color-deep-blue)' } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

const faqs = [
  { q: "ジョイコンの修理料金はいくらですか？", a: "任天堂の参考価格では、Joy-Conは1本2,860円、左右2本で5,720円です。Joy-Con 2は1本3,960円です。オンライン修理受付で申し込むと5％割引になります（2026年12月17日確認・税込）。" },
  { q: "修理と買い替えはどちらが安いですか？", a: "1本だけの不具合なら修理のほうが安く、新品の2本セット（希望小売価格8,228円）より5,368円低い金額です。2本とも修理する場合は5,720円で、差は2,508円です。" },
  { q: "修理にはどのくらいかかりますか？", a: "任天堂は、修理品の到着後、通常10〜14日ほどと案内しています。2026年12月16日以降に到着した修理品は、2027年1月5日以降に順次返却されます。" },
  { q: "自分で分解して直しても売れますか？", a: "ゲオ宅配の査定基準では、自分で修理した跡のあるものは買取の対象外とされています。売却の予定がある場合は、分解しないことをおすすめします。" },
  { q: "Switch Liteのスティックも同じ料金ですか？", a: "Switch Liteはコントローラーが本体と一体のため、本体の修理として扱われます。スティック・ボタンの不具合の参考価格は7,150円です。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ジョイコンの修理料金と、買い替え・売却との比較", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "ジョイコンの修理" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ジョイコンの修理料金<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>任天堂の参考価格、新品・買取価格との比較、修理前に確認する手順【2026年12月17日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ジョイコン（Joy-Con）の修理料金は、任天堂の参考価格で1本2,860円、Switch 2用のJoy-Con 2は1本3,960円です（税込）。オンラインで申し込むと5％割引になります。スティックの不具合は、更新や補正で改善する場合もあるため、申し込む前に確認することをおすすめします。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月17日（料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>1本の不具合なら修理、2本とも不具合なら新品との差額を確認します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>Joy-Conは1本2,860円、2本で5,720円です。新品の2本セットの希望小売価格は8,228円です。</li>
            <li>・<span className="font-bold" style={strong}>修理の前に：</span>本体とJoy-Conの更新、スティックの補正、周りの清掃を試します。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>動作品はゲオ宅配で1本1,500円のため、修理してから売る利点は小さいと考えられます。</li>
            <li>・<span className="font-bold" style={strong}>年末年始：</span>12月16日以降に到着した修理品は、1月5日以降の返却と案内されています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>修理料金は参考価格で、交換箇所によって変わります。買取価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Joy-Con・Proコントローラーの修理の参考価格（2026年12月17日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>製品</th><th>対象の症状（公式の記載）</th><th>参考価格（税込）</th><th>2本分</th><th>オンライン受付の5％割引後（計算値）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Joy-Con（1本）"}</td><td className="text-sm">{"スティック・ボタン操作ができない、バッテリー交換など"}</td><td className="text-sm">{"2,860円"}</td><td className="text-sm">{"5,720円"}</td><td className="text-sm">{"1本 2,717円／2本 5,434円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Joy-Con 2（1本）"}</td><td className="text-sm">{"同上"}</td><td className="text-sm">{"3,960円"}</td><td className="text-sm">{"7,920円"}</td><td className="text-sm">{"1本 3,762円／2本 7,524円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nintendo Switch Proコントローラー"}</td><td className="text-sm">{"同上"}</td><td className="text-sm">{"4,290円"}</td><td className="text-sm">{"－"}</td><td className="text-sm">{"4,075円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nintendo Switch 2 Proコントローラー"}</td><td className="text-sm">{"同上"}</td><td className="text-sm">{"6,490円"}</td><td className="text-sm">{"－"}</td><td className="text-sm">{"6,165円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Lite（本体と一体）"}</td><td className="text-sm">{"スティック・ボタン操作ができない"}</td><td className="text-sm">{"7,150円"}</td><td className="text-sm">{"－"}</td><td className="text-sm">{"6,792円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://support.nintendo.com/jp/repair/price/switch2/index.html', '任天堂「修理の参考価格 Nintendo Switch 2」')}、{ext('https://support.nintendo.com/jp/repair/online.html', '任天堂「オンライン修理受付」')}（いずれも2026年12月17日確認）。5％割引後の金額は当サイトの計算値（1円未満切り捨て）で、実際の請求額と端数が異なる場合があります。</p>
          <p className="text-sm mt-4" style={muted}>
            Joy-Conの価格は左右それぞれ1本の金額です。任天堂は、左右2本セットの場合は2本分の価格が必要と案内しています。Switch Liteはコントローラーが本体と一体のため、スティックの不具合は本体の修理として扱われます。
          </p>
          <p className="text-sm mt-4" style={muted}>
            水濡れや落下、改造による故障は、交換箇所が複数になり、参考価格を超える場合があります（{ext('https://support.nintendo.com/jp/repair/price/index.html', '任天堂「修理の参考価格」の注記')}）。
          </p>
        </section>
        <section className="mb-12" id="check">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理に出す前に確認する手順</h2>
          <p className="text-sm mt-4" style={muted}>
            スティックが反応しない、勝手に動くといった症状は、設定や更新で改善する場合があります。任天堂（米国）のサポートでは、次の順に確認するよう案内しています。
          </p>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 本体を更新する：</span>HOMEメニューの「設定」→「本体」→「本体の更新」で、最新の状態にします。</li>
            <li><span className="font-bold" style={strong}>2. 本体に取り付けて認識を確かめる：</span>「コントローラー」の画面で、本体の絵にJoy-Conが付いた状態で表示されるかを確認します。</li>
            <li><span className="font-bold" style={strong}>3. Joy-Conを更新する：</span>「設定」→「コントローラーとセンサー」→「コントローラーの更新」を選びます。</li>
            <li><span className="font-bold" style={strong}>4. ボタンの割り当てを確かめる：</span>割り当てを変更していると、故障のように感じることがあります。スリープから復帰するときに、割り当てを戻す選択肢が表示されます。</li>
            <li><span className="font-bold" style={strong}>5. カバーを外してスティックを補正する：</span>「設定」→「コントローラーとセンサー」→「スティックの補正」を選び、画面の案内に従います。</li>
            <li><span className="font-bold" style={strong}>6. 別のソフトで試す：</span>特定のソフトだけで起きる場合は、ソフトの更新と、ソフト内の傾き操作の設定を確認します。</li>
          </ol>
          <p className="text-sm mt-4" style={muted}>
            スティックが固い、押し込んだまま戻らないという場合は、電源を切り、清潔で乾いた歯ブラシでスティックの周りをやさしくブラッシングし、やわらかい乾いた布で汚れを拭き取ってから補正する方法が案内されています。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22381/', '任天堂（米国）サポート「Joy-Con control sticks are not responding while attached to the console」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22641/', '任天堂（米国）サポート「Joy-Con Control Sticks Are Stuck or Difficult to Move」')}（2026年12月17日確認）。英語の案内を当サイトで要約しています。任天堂の日本語のよくあるご質問は、当サイトの環境では表示できなかったため引用していません。設定項目の日本語名は、実際の画面の表記と異なる場合があります。</p>
        </section>
        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理・買い替え・売却の金額の比較</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th></th><th>Joy-Con（左右2本）</th><th>Joy-Con 2（左右2本）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1本だけ修理する"}</td><td className="text-sm">{"2,860円"}</td><td className="text-sm">{"3,960円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2本とも修理する"}</td><td className="text-sm">{"5,720円"}</td><td className="text-sm">{"7,920円"}</td></tr>
                <tr><td className="font-bold text-sm">{"新品の2本セット（希望小売価格）"}</td><td className="text-sm">{"8,228円"}</td><td className="text-sm">{"9,980円"}</td></tr>
                <tr><td className="font-bold text-sm">{"動作品を駿河屋で売る"}</td><td className="text-sm">{"2,700〜4,600円"}</td><td className="text-sm">{"4,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"動作品をゲオ宅配で売る"}</td><td className="text-sm">{"1本1,500円"}</td><td className="text-sm">{"1本2,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：修理は{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}・{ext('https://support.nintendo.com/jp/repair/price/switch2/index.html', '任天堂「修理の参考価格 Nintendo Switch 2」')}、新品は{ext('https://www.nintendo.com/jp/hardware/switch/accessories/index.html', '任天堂「周辺機器（Nintendo Switch）」')}・{ext('https://www.nintendo.com/jp/hardware/switch2/accessories/index.html', '同（Nintendo Switch 2）')}、買取は{ext('https://www.suruga-ya.jp/kaitori/search_buy?search_word=4902370536027', '駿河屋 公式買取検索')}・{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=Joy-Con', 'ゲオ宅配買取の買取価格検索')}（いずれも2026年12月17日確認）。駿河屋のJoy-Conは、左ネオンブルー・右ネオンレッドが4,600円、グレーが3,000円、左ネオンレッド・右ネオンブルーが2,700円でした。Joy-Con 2は左ライトブルー・右ライトレッドの価格です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>1本だけ不具合がある場合：</span>修理は2,860円で、新品の2本セットより5,368円安く済みます。使い続ける場合は、修理が有力な選択肢です。</li>
            <li>・<span className="font-bold" style={strong}>2本とも不具合がある場合：</span>修理は5,720円で、新品との差は2,508円に縮まります。保証期間や送料も含めて比べることをおすすめします。</li>
            <li>・<span className="font-bold" style={strong}>売るために修理する場合：</span>1本の修理代2,860円は、ゲオ宅配の1本1,500円を上回ります。売却だけが目的であれば、修理してから売る利点は小さいと考えられます。</li>
          </ul>
        </section>
        <section className="mb-12" id="junk">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />壊れたJoy-Conは売れるか</h2>
          <p className="text-sm mt-4" style={muted}>
            駿河屋の動作不良品の買取リストには「Switch Joy-con L&amp;R（LRセットのみ買取可）」があり、保証額は400円です。片方だけの場合は、このリストの対象になりません。送るときは「不良品」と書いたメモを貼るなど、不良品であることを明記する必要があります。
          </p>
          <p className="text-sm mt-4" style={muted}>
            Switch本体と一緒に売る場合、ゲオ宅配の査定基準では「ボタンやスティックが効かない」ものはジャンク品に分類されます。自分で修理した跡があるものは買取の対象外とされているため、分解してスティックを交換した場合は売却先が限られます。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「壊れたゲーム機本体買取強化中」')}、{ext('https://buy.geo-online.co.jp/guide/assessment_standard_hard', 'ゲオ宅配買取「ゲーム機本体 査定基準」')}（2026年12月17日確認）。駿河屋は、買取価格はあくまで参考価格で、検品したうえで確定するとしています。</p>
        </section>
        <section className="mb-12" id="flow">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の申し込みで確認しておくこと</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>送るもの：</span>任天堂（米国）のサポートでは、Joy-Conだけの不具合であれば本体を送る必要はないと案内しています。</li>
            <li>・<span className="font-bold" style={strong}>申し込み方法：</span>オンライン修理受付は修理代金が5％割引になり、進み具合をメールで確認できます。利用しない場合は修理依頼書の同封が必要で、支払いは代金引換の現金のみです（{ext('https://support.nintendo.com/jp/repair/offline/index.html', '任天堂「オンライン修理受付を利用しない場合」')}）。</li>
            <li>・<span className="font-bold" style={strong}>持ち込み：</span>任天堂への持ち込みによる修理受付は行われていません。宅配便で送ります。</li>
            <li>・<span className="font-bold" style={strong}>期間：</span>通常は到着後10〜14日ほどです。任天堂は、2026年12月16日以降にサービスセンターへ到着した修理品を、2027年1月5日以降に順次返却すると案内しています。年末年始に使う予定がある場合は、返却の時期も含めて判断してください。</li>
            <li>・<span className="font-bold" style={strong}>他社製のコントローラー：</span>HORIなど他社の製品は、任天堂では修理できません。背面に「Nintendo」のロゴがあるかを確認してください。</li>
            <li>・<span className="font-bold" style={strong}>被災した場合：</span>令和8年熊本地震で災害救助法が適用された地域にお住まいの方の修理依頼は、原則として保証の有無を問わず無償で対応すると、任天堂が案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/online.html', '任天堂「オンライン修理受付」')}、{ext('https://support.nintendo.com/jp/repair/offline/index.html', '任天堂「オンライン修理受付を利用しない場合」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22381/', '任天堂（米国）サポート「Joy-Con control sticks are not responding while attached to the console」')}（2026年12月17日確認）。</p>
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
          <h3 className="font-bold mb-4" style={strong}>関連記事</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/knowledge/controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>コントローラーの買取</p>
              <p className="text-xs" style={muted}>Joy-Conや限定モデルの買取価格</p>
            </Link>
            <Link href="/knowledge/repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲーム機の修理料金</p>
              <p className="text-xs" style={muted}>任天堂・SIEの参考価格と受付状況</p>
            </Link>
            <Link href="/knowledge/controller-disposal/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>コントローラーの捨て方</p>
              <p className="text-xs" style={muted}>売れない場合の自治体の分別</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
