import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "プロコンの充電方法と時間｜フル充電は約6時間、充電中はランプが点灯し完了で消灯【2026年12月】";
const DESCRIPTION = "Nintendo Switch Proコントローラー（プロコン）の充電方法を任天堂の案内で確認しました。フル充電は約6時間で、ドックかACアダプターにつなぎます。充電ランプの見方、Joy-Conとの違い、ケーブルの価格、充電できないときの確認も載せています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["プロコン 充電", "プロコン 充電時間", "プロコン 充電 ランプ", "プロコン 充電 ケーブル", "proコントローラー 充電", "プロコン 充電できない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/procon-charging/' },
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
  { q: "プロコンの充電時間はどれくらいですか？", a: "任天堂の案内では、フル充電まで約6時間です。Joy-Conの約3時間30分より長くかかります。" },
  { q: "プロコンの充電が終わったかどうかは、どこで分かりますか？", a: "充電ランプで分かります。充電中は点灯し、充電が完了すると消灯します。" },
  { q: "プロコンはドックがなくても充電できますか？", a: "できます。本体セット付属のACアダプター［HAC-002(JPN)］を直接つなぎます。Switch Liteをお使いの場合もこの方法です。" },
  { q: "プロコンの充電ケーブルだけを買えますか？", a: "任天堂のパーツ販売に、USB充電ケーブル（1.5m）が1,320円（税込）で載っています（2026年12月29日確認）。在庫と送料は販売ページでご確認ください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "プロコンの充電方法と充電時間・ランプの見方", datePublished: '2026-12-29', dateModified: '2026-12-29', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "お役立ち", href: '/' }, { name: "プロコンの充電方法" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            プロコンの充電方法と充電時間<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>ドック・ACアダプターでの充電、ランプの見方、充電できないときの確認【2026年12月29日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            プロコン（Nintendo Switch Proコントローラー）のフル充電にかかる時間は、約6時間です。付属のUSB充電ケーブルでドックにつなぐか、本体セット付属のACアダプターを直接つないで充電します。充電中は充電ランプが点灯し、完了すると消灯します。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月29日（充電方法とケーブルの価格は同日に任天堂の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>フル充電は約6時間、充電ランプが消えたら完了です</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>充電方法は2つ：</span>ACアダプターをつないだドックにUSB充電ケーブルで接続するか、ACアダプター［HAC-002(JPN)］を直接つなぎます。</li>
            <li>・<span className="font-bold" style={strong}>充電時間：</span>約6時間です。Joy-Conの約3時間30分、本体の約3時間より長くかかります。</li>
            <li>・<span className="font-bold" style={strong}>ランプの見方：</span>充電中は点灯し、充電が完了すると消灯します。</li>
            <li>・<span className="font-bold" style={strong}>ケーブル：</span>付属のUSB充電ケーブル（1.5m）は、任天堂のパーツ販売で1,320円（税込）です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>このページはNintendo Switch用のProコントローラーの案内です。Nintendo Switch 2用のProコントローラーは対象に含めていません。</p>
        </section>

        <section className="mb-12" id="how">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />プロコンの充電方法</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>方法</th><th>用意するもの</th><th>つなぎ方</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ドックで充電する"}</td><td className="text-sm">{"ドック［HEG-007］または［HAC-007］、ACアダプター［HAC-002(JPN)］、USB充電ケーブル"}</td><td className="text-sm">{"ACアダプターを接続したドックに、USB充電ケーブルでつなぐ"}</td></tr>
                <tr><td className="font-bold text-sm">{"ACアダプターで充電する"}</td><td className="text-sm">{"本体セット付属のACアダプター［HAC-002(JPN)］"}</td><td className="text-sm">{"ACアダプターをProコントローラーに直接つなぐ"}</td></tr>
                <tr><td className="font-bold text-sm">{"USB ACアダプターで充電する"}</td><td className="text-sm">{"別売のニンテンドーUSB ACアダプター、USB充電ケーブル"}</td><td className="text-sm">{"ドックの代わりにUSB ACアダプターへつなぐ"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/switch/power/index.html", "任天堂サポート「充電のしかた」")}（2026年12月29日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ドックには電源が要る：</span>ドックで充電するには、ドックにACアダプターを接続しておく必要があります。</li>
            <li>・<span className="font-bold" style={strong}>Switch Liteの場合：</span>Switch Liteはドックに対応していないため、ACアダプターを直接つなぐ方法が案内されています。</li>
            <li>・<span className="font-bold" style={strong}>つなぐと登録もされる：</span>TVモードで遊んでいるときにUSB充電ケーブルでドックとつなぐと、充電とあわせて本体への登録も行われます（{ext("https://support.nintendo.com/jp/switch/controller/nintendoswitchpro.html", "任天堂サポート「Nintendo Switch Proコントローラー」")}）。</li>
          </ul>
        </section>
        <section className="mb-12" id="time">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />充電時間の比較（任天堂の案内）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>製品</th><th>フル充電にかかる時間</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Nintendo Switch Proコントローラー"}</td><td className="text-sm">{"約6時間"}</td></tr>
                <tr><td className="font-bold text-sm">{"Joy-Con"}</td><td className="text-sm">{"約3時間30分"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパーファミコン コントローラー（Switch用）"}</td><td className="text-sm">{"約3時間30分"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nintendo Switch本体"}</td><td className="text-sm">{"約3時間"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/switch/power/index.html", "任天堂サポート「充電のしかた」")}・{ext("https://support.nintendo.com/jp/switch/controller/superfamicom.html", "同「スーパーファミコン コントローラーの使いかた」")}（2026年12月29日確認）。</p>
          <p className="text-sm mt-4" style={muted}>プロコンの充電時間は、Joy-Conより約2時間30分長くなります。本体の約3時間は、スリープして充電したときの時間です。</p>
        </section>
        <section className="mb-12" id="cable">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />充電ケーブルをなくしたとき</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>純正のケーブル：</span>任天堂のパーツ販売に、USB充電ケーブル（1.5m・USB Type-C端子）が1,320円（税込）で載っています。プロコンのほか、Joy-Con充電グリップとJoy-Con充電スタンド（2way）に付属しているものと同じです。</li>
            <li>・<span className="font-bold" style={strong}>ケーブルがなくても充電できる：</span>本体セット付属のACアダプターを直接つなげば、USB充電ケーブルがなくても充電できます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://onlineshop.nintendo.co.jp/item-detail/1230018", "任天堂パーツ販売「USB充電ケーブル（1.5m長）」")}、{ext("https://support.nintendo.com/jp/switch/power/index.html", "任天堂サポート「充電のしかた」")}（2026年12月29日確認）。送料と在庫は販売ページでご確認ください。</p>
        </section>
        <section className="mb-12" id="wired">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />充電しながら有線で使う設定</h2>
          <p className="text-sm mt-4" style={muted}>ドックとUSB充電ケーブルでつないでいる間は、有線で通信するように設定できます。HOMEメニューの「設定」→「コントローラーとセンサー」→「Proコントローラーの有線通信」を「ON」にします。有線通信中はNFCが使えません。</p>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/switch/controller/nintendoswitchpro.html", "任天堂サポート「Nintendo Switch Proコントローラー」")}（2026年12月29日確認）。</p>
          <p className="text-sm mt-4" style={muted}>本体をインターネットに有線でつなぐ方法は<Link href="/knowledge/switch-wired-connection/" style={linkStyle}>Switchの有線接続のやり方</Link>で説明しています。</p>
        </section>
        <section className="mb-12" id="trouble">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />充電できないときに確かめること</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 充電ランプを見る：</span>点灯していれば充電中です。消えている場合は、充電が完了しているか、充電が始まっていないかのどちらかです。</li>
            <li><span className="font-bold" style={strong}>2. ドックの電源を確かめる：</span>ドックにACアダプターが接続されているかを確かめます。</li>
            <li><span className="font-bold" style={strong}>3. つなぎ方を変える：</span>ドックで充電できない場合は、ACアダプターを直接つなぎます。充電が始まれば、ドックかケーブルの側に原因があると考えられます。</li>
            <li><span className="font-bold" style={strong}>4. 修理を検討する：</span>ACアダプターを直接つないでも充電が始まらない場合は、修理の対象になる可能性があります。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>手順は、任天堂サポートの充電方法とランプの説明（2026年12月29日確認）をもとに当サイトで整理したものです。</p>
          <p className="text-sm mt-4" style={muted}>修理の参考価格は4,290円です（当サイトで2026年12月18日に確認）。バッテリー交換も同じ金額に含まれます。新品や買取価格との比較は<Link href="/knowledge/procon-repair/" style={linkStyle}>プロコンの修理料金</Link>で説明しています。Joy-Conが充電できない場合は<Link href="/knowledge/joycon-not-charging/" style={linkStyle}>ジョイコンが充電できないときの対処</Link>をご確認ください。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売るときの買取価格</h2>
          <p className="text-sm mt-4" style={muted}>通常モデルのプロコンの買取価格は、2026年12月18日の確認で、ゲオの宅配買取が2,000円、駿河屋が1,800円でした。付属のUSB充電ケーブルも一緒に出せるよう、そろえておくことをおすすめします。限定モデルを含む一覧は<Link href="/knowledge/controller/" style={linkStyle}>コントローラーの買取相場</Link>に掲載しています。</p>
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
            <Link href="/knowledge/procon-repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>プロコンの修理料金</p>
              <p className="text-xs" style={muted}>買い替え・買取価格との比較</p>
            </Link>
            <Link href="/knowledge/switch-wired-connection/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchの有線接続のやり方</p>
              <p className="text-xs" style={muted}>機種別に必要な機器</p>
            </Link>
            <Link href="/knowledge/joycon-not-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ジョイコンが充電できないとき</p>
              <p className="text-xs" style={muted}>条件と確認手順</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
