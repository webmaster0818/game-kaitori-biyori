import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "ジョイコンが認識しないときの対処｜取り付け・無線・Joy-Con 2別の確認と修理料金【2026年12月】";
const DESCRIPTION = "ジョイコンが本体に付けても認識しない、無線で接続と切断を繰り返すときの確認手順を、任天堂の案内で場面別に整理しました。修理の参考価格（1本2,860円）と売るときの注意も2026年12月18日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ジョイコン 認識しない", "ジョイコン 反応しない", "Joy-Con 認識しない", "ジョイコン 接続 切れる", "Joy-Con 2 認識しない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/joycon-not-recognized/' },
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
  { q: "ジョイコンを本体に付けても認識しないのはなぜですか？", a: "Joy-Conのリセットや付け直しで改善する場合があります。改善せず、別のJoy-Conは認識される場合は、そのJoy-Conの不具合と考えられます。" },
  { q: "別のJoy-Conが無い場合はどうすればよいですか？", a: "任天堂の案内では、ほかのJoy-Conが無い場合は、本体と認識しないJoy-Conの両方を修理に出すことになります。" },
  { q: "無線で使うと接続が切れるのはなぜですか？", a: "電波を妨げる物の影響が考えられます。任天堂は、本体をテレビの裏や金属の物の下に置かないことや、機内モードでの確認を案内しています。" },
  { q: "ジョイコンの修理料金はいくらですか？", a: "任天堂の参考価格では、Joy-Conは1本2,860円、Joy-Con 2は1本3,960円です（2026年12月18日確認・税込）。" },
  { q: "認識しないジョイコンは売れますか？", a: "駿河屋の動作不良品の買取では、左右セットのJoy-Conが400円です。片方だけは対象外とされています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ジョイコンが認識しないときの対処", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "ジョイコンが認識しないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ジョイコンが認識しないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>場面別の確認先、取り付け直しの手順、修理の参考価格【2026年12月18日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ジョイコン（Joy-Con）が本体に付けても認識しないときは、本体を更新して再起動し、Joy-Conを外してSYNCボタンでリセットしてから、カチッと音がするまで付け直します。別のJoy-Conが認識されればJoy-Conだけ、どれも認識されなければ本体も修理の対象です。Joy-Conの修理の参考価格は1本2,860円です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月18日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>更新・リセット・付け直しを行い、別のJoy-Conで原因を切り分けます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に試すこと：</span>本体の更新と再起動、SYNCボタンでのリセットを行います。</li>
            <li>・<span className="font-bold" style={strong}>原因の切り分け：</span>別のJoy-Conが使えるかで、Joy-Conと本体のどちらが原因かを判断します。</li>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>Joy-Conは1本2,860円、Joy-Con 2は3,960円です。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>切り分けた結果を申し込みのときに伝えます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>修理料金は参考価格で、交換箇所によって変わります。買取価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="case">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />認識しない場面ごとの確認先</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>場面</th><th>まず確認すること</th><th>改善しない場合（公式の案内）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"本体に取り付けても認識しない"}</td><td className="text-sm">{"本体の更新と再起動、Joy-Conを外してSYNCボタンでリセット、向きを確かめて奥まで差し込む"}</td><td className="text-sm">{"別のJoy-Conが使えればJoy-Conだけ、どれも使えなければ本体とJoy-Conの修理"}</td></tr>
                <tr><td className="font-bold text-sm">{"初めて設定するときに認識しない"}</td><td className="text-sm">{"電源が入った状態でJoy-Conを外し、SYNCボタンでリセットしてから付け直す"}</td><td className="text-sm">{"同上"}</td></tr>
                <tr><td className="font-bold text-sm">{"無線で使うと接続・切断を繰り返す"}</td><td className="text-sm">{"ドックから外して更新・再起動、コントローラーの更新、機内モードでの確認、電波を妨げる物の確認"}</td><td className="text-sm">{"Joy-Conの修理"}</td></tr>
                <tr><td className="font-bold text-sm">{"Joy-Con 2が本体に付けても認識しない"}</td><td className="text-sm">{"本体の更新と再起動、外してSYNCボタンでリセット、カチッと音がするまで取り付ける"}</td><td className="text-sm">{"別のJoy-Con 2が使えればJoy-Con 2だけの修理"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22725/', '任天堂（米国）サポート「Joy-Con not recognized as attached to the console」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22613/', '任天堂（米国）サポート「Joy-Con is not recognized during first-time setup」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/26324/', '任天堂（米国）サポート「Joy-Con repeatedly connects/disconnects when used wirelessly」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/68509/', '任天堂（米国）サポート「Joy-Con 2 Not Recognized or Not Registering While Attached to the Nintendo Switch 2 Console」')}（2026年12月18日確認）。英語の案内を当サイトで要約し、表にまとめています。</p>
        </section>
        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />本体に付けても認識しないときの手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 本体を更新して再起動する：</span>タッチ画面で本体を更新し、最新の場合は電源ボタンを3秒以上押して「再起動」を選びます。</li>
            <li><span className="font-bold" style={strong}>2. Joy-Conを外してリセットする：</span>背面のリリースボタンを押しながら上へスライドして外し、SYNCボタンを1回押します。続けて別のボタンを押して電源を入れます。</li>
            <li><span className="font-bold" style={strong}>3. 向きを確かめて取り付ける：</span>左のJoy-Con（－ボタン）を本体の左上、右のJoy-Con（＋ボタン）を右上に合わせ、カチッと音がするまで差し込みます。</li>
            <li><span className="font-bold" style={strong}>4. 付け外しを数回繰り返す：</span>改善しない場合は、何度か付け直します。</li>
            <li><span className="font-bold" style={strong}>5. 別のJoy-Conで試す：</span>別のJoy-Conが認識されれば、認識しないJoy-Conだけを修理に出します。どれも認識されない場合は、本体とJoy-Conの両方を修理に出すよう案内されています。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22725/', '任天堂（米国）サポート「Joy-Con not recognized as attached to the console」')}（2026年12月18日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            本体に付けると認識しなくても、無線では使える場合があります。その場合も、取り付けたときの認識は修理の対象です。
          </p>
        </section>
        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の参考価格（2026年12月18日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>製品</th><th>参考価格（税込）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Joy-Con（1本）"}</td><td className="text-sm">{"2,860円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Joy-Con 2（1本）"}</td><td className="text-sm">{"3,960円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://support.nintendo.com/jp/repair/price/switch2/index.html', '任天堂「修理の参考価格 Nintendo Switch 2」')}（2026年12月18日確認）。本体側のレールや端子が原因の場合の料金は、症状の例に記載がないため掲載していません。</p>
          <p className="text-sm mt-4" style={muted}>
            新品との比較やJoy-Conの買取価格は<Link href="/knowledge/joycon-repair/" style={linkStyle}>ジョイコンの修理料金</Link>をご覧ください。
          </p>
          <p className="text-sm mt-4" style={muted}>
            任天堂の修理受付ページには、2026年12月18日20時台の確認時点で「現在、オンライン修理受付はメンテナンス中」と表示されていました。申し込みの前に受付の状況をご確認ください。
          </p>
          <p className="text-sm mt-4" style={muted}>
            任天堂は、2026年12月16日以降にサービスセンターへ到着した修理品を、2027年1月5日以降に順次返却すると案内しています。年末年始に使う予定がある場合は、返却の時期も含めて判断してください。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />認識しないJoy-Conや本体を売る場合</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>どちらが原因かを確かめる：</span>別のJoy-Conで試した結果を、申し込みのときに書き添えます。</li>
            <li>・<span className="font-bold" style={strong}>駿河屋の動作不良品の買取：</span>「Switch Joy-con L&R（LRセットのみ買取可）」が400円で、片方だけは対象外です。</li>
            <li>・<span className="font-bold" style={strong}>本体が原因の場合：</span>ゲオ宅配では、動作に問題がある本体もジャンク品として買取の対象になります。Switch（通常モデル）のジャンク品は5,000円です（公式表記は2026年11月30日時点）。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「壊れたゲーム機本体買取強化中」')}、{ext('https://buy.geo-online.co.jp/buyhard/', 'ゲオ宅配買取「動かないゲーム機本体」')}、{ext('https://buy.geo-online.co.jp/guide/assessment_standard_hard', 'ゲオ宅配買取「ゲーム機本体 査定基準」')}（2026年12月18日確認）。1つ目の項目は当サイトの整理です。</p>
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
            <Link href="/knowledge/joycon-repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ジョイコンの修理料金</p>
              <p className="text-xs" style={muted}>買い替え・売却との比較</p>
            </Link>
            <Link href="/knowledge/joycon-not-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ジョイコンが充電できないとき</p>
              <p className="text-xs" style={muted}>充電の条件と確認手順</p>
            </Link>
            <Link href="/knowledge/controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>コントローラーの買取</p>
              <p className="text-xs" style={muted}>Joy-Conや限定モデルの買取価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
