import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "ジョイコンが充電できないときの対処｜充電の条件と確認手順・修理2,860円【2026年12月】";
const DESCRIPTION = "ジョイコンが充電できないときの確認手順を、任天堂公式の「充電のしかた」と米国サポートの案内で整理しました。本体の電源がOFFだと充電されないなどの条件と、修理の参考価格（1本2,860円）を2026年12月18日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ジョイコン 充電できない", "ジョイコン 充電されない", "Joy-Con 充電できない", "ジョイコン 充電 ランプ", "ジョイコン 充電グリップ 充電できない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/joycon-not-charging/' },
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
  { q: "ジョイコンを本体に付けているのに充電されないのはなぜですか？", a: "本体の電源がOFFになっていると、ドックに差していても充電されません。電源をONかスリープにしてください。充電していない本体に付けた場合は、残量が少ないときだけ半分ほど充電されます。" },
  { q: "付属のグリップで充電できないのは故障ですか？", a: "故障ではありません。本体付属のJoy-Conグリップ（HAC-011）には充電機能がありません。充電できるのは別売のJoy-Con充電グリップ（HAC-012）です。" },
  { q: "ジョイコンのフル充電にはどれくらいかかりますか？", a: "任天堂は約3時間30分と案内しています。" },
  { q: "ジョイコンのバッテリー交換はいくらですか？", a: "任天堂の修理の参考価格では、バッテリー交換を含むJoy-Conの修理は1本2,860円、Joy-Con 2は3,960円です（2026年12月18日確認・税込）。" },
  { q: "Switch Liteでジョイコンを充電できますか？", a: "Switch LiteにはJoy-Conを取り付けられないため、別売の充電グリップか充電スタンドが必要です。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ジョイコンが充電できないときの対処", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "ジョイコンが充電できないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ジョイコンが充電できないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>充電できる方法と条件、確認する手順、修理の参考価格【2026年12月18日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ジョイコン（Joy-Con）は、電源がONかスリープの本体に取り付けたときに充電されます。本体の電源がOFFの場合や、本体付属のJoy-Conグリップに付けた場合は充電されません。条件を満たしても充電できないときは、ACアダプターの確認とSYNCボタンでのリセットを行い、改善しなければ修理（1本2,860円）を検討します。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月18日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>充電の条件を確かめ、ACアダプター・リセット・取り付け直しの順に確認します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>よくある原因：</span>本体の電源がOFF、または付属のJoy-Conグリップでは充電されません。</li>
            <li>・<span className="font-bold" style={strong}>確認する手順：</span>ACアダプターの型番と傷、SYNCボタンでのリセット、取り付け直しを行います。</li>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>Joy-Conは1本2,860円、Joy-Con 2は3,960円です。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋の動作不良品の買取は左右セットのみで400円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>修理料金は参考価格で、交換箇所によって変わります。買取価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="ways">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Joy-Conを充電できる方法と条件</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>充電の方法</th><th>条件・注意（公式の記載）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"充電中のSwitch本体に取り付ける"}</td><td className="text-sm">{"本体の電源がONかスリープのときに充電されます。電源がOFFだと、ドックに差していても充電されません"}</td></tr>
                <tr><td className="font-bold text-sm">{"充電していない本体に取り付ける"}</td><td className="text-sm">{"Joy-Conの残量が少ないときだけ充電され、本体の残量が減り過ぎないよう半分ほどで止まります"}</td></tr>
                <tr><td className="font-bold text-sm">{"Joy-Con充電グリップ（別売・HAC-012）"}</td><td className="text-sm">{"ドックにUSB充電ケーブルでつなぐか、ACアダプターを直接つなぎます"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体付属のJoy-Conグリップ（HAC-011）"}</td><td className="text-sm">{"充電できません。ケーブルをつなぐ端子もありません"}</td></tr>
                <tr><td className="font-bold text-sm">{"Joy-Con充電スタンド（2way）・Joy-Con拡張バッテリー（別売）"}</td><td className="text-sm">{"取り付けて充電します"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Lite"}</td><td className="text-sm">{"Joy-Conを取り付けられないため、充電グリップか充電スタンドが必要です"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/switch/power/index.html', '任天堂「充電のしかた」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/28175/', '任天堂（米国）サポート「Joy-Con Do Not Charge While Attached to the Charging Grip」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22361/', '任天堂（米国）サポート「How to Charge the Joy-Con Controllers」')}（2026年12月18日確認）。フル充電にかかる時間は約3時間30分と案内されています。</p>
        </section>
        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />充電できないときに確認する手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ACアダプターを確かめる：</span>コンセントと本体の両方から30秒以上抜き、型番がHAC-002（Switch 2の場合はNGN-01）か、ケーブルに傷や折れがないかを確認します。</li>
            <li><span className="font-bold" style={strong}>2. Joy-Conを外してリセットする：</span>Joy-Conを本体から外し、SYNCボタンを1回押してリセットします。</li>
            <li><span className="font-bold" style={strong}>3. 本体に取り付け直す：</span>カチッと音がするまでレールに沿って差し込みます。</li>
            <li><span className="font-bold" style={strong}>4. ACアダプターを本体とコンセントに直接つなぐ：</span>電源タップやドックを通さずに充電し、HOMEメニューの「コントローラー」で充電中の表示を確かめます。</li>
            <li><span className="font-bold" style={strong}>5. 充電グリップの場合はランプを見る：</span>充電中はUSB端子の横の充電ランプが点灯し、満充電で消えます。点灯しない場合は、グリップかドックのUSB端子の不具合が考えられます。</li>
            <li><span className="font-bold" style={strong}>6. 別のJoy-Conで試す：</span>ほかのJoy-Conが充電できれば、充電できないJoy-Conだけの修理になります。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22265/', '任天堂（米国）サポート「Joy-Con power issues」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/28175/', '任天堂（米国）サポート「Joy-Con Do Not Charge While Attached to the Charging Grip」')}（2026年12月18日確認）。英語の案内を当サイトで要約し、6つ目の項目は当サイトの整理です。</p>
        </section>
        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の参考価格（2026年12月18日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>製品</th><th>症状の例（公式）</th><th>参考価格（税込）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Joy-Con（1本）"}</td><td className="text-sm">{"スティック、ボタン操作ができない、バッテリー交換など"}</td><td className="text-sm">{"2,860円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Joy-Con 2（1本）"}</td><td className="text-sm">{"同上"}</td><td className="text-sm">{"3,960円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://support.nintendo.com/jp/repair/price/switch2/index.html', '任天堂「修理の参考価格 Nintendo Switch 2」')}（2026年12月18日確認）。左右2本の場合は2本分の料金です。</p>
          <p className="text-sm mt-4" style={muted}>
            新品との比較、ゲオ・駿河屋の買取価格は<Link href="/knowledge/joycon-repair/" style={linkStyle}>ジョイコンの修理料金</Link>にまとめています。
          </p>
          <p className="text-sm mt-4" style={muted}>
            任天堂の修理受付ページには、2026年12月18日20時台の確認時点で「現在、オンライン修理受付はメンテナンス中」と表示されていました。申し込みの前に受付の状況をご確認ください。
          </p>
          <p className="text-sm mt-4" style={muted}>
            任天堂は、2026年12月16日以降にサービスセンターへ到着した修理品を、2027年1月5日以降に順次返却すると案内しています。年末年始に使う予定がある場合は、返却の時期も含めて判断してください。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />充電できないJoy-Conを売る場合</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>駿河屋の動作不良品の買取：</span>「Switch Joy-con L&R（LRセットのみ買取可）」が400円で、片方だけは対象外です。</li>
            <li>・<span className="font-bold" style={strong}>本体と一緒に売る場合：</span>Joy-Conの不具合を申し込みのときに書き添えます。</li>
            <li>・<span className="font-bold" style={strong}>充電グリップが原因の場合：</span>本体付属のJoy-Conグリップ（HAC-011）では充電できないため、故障と判断する前に型番を確かめます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「壊れたゲーム機本体買取強化中」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/28175/', '任天堂（米国）サポート「Joy-Con Do Not Charge While Attached to the Charging Grip」')}（2026年12月18日確認）。</p>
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
            <Link href="/knowledge/switch-not-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switch本体が充電できないとき</p>
              <p className="text-xs" style={muted}>本体の確認手順</p>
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
