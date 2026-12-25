import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS2がフリーズするときの対処｜赤い点滅・異音の見分け方と買取価格【2026年12月】";
const DESCRIPTION = "PS2がフリーズする・止まるときの対処を、SCPH-10000・77000・90000の取扱説明書で整理しました。ランプの赤い点滅、初代PSソフトの読み込み速度、異音の見分け方、修理の受付終了と買取価格も掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps2 フリーズ", "ps2 止まる", "ps2 赤く点滅", "ps2 異音", "ps2 音がうるさい"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps2-freeze/' },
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
  { q: "PS2が急に止まりました。どうすればいいですか？", a: "ディスクの回転が止まってから電源を切り、電源コードのプラグをコンセントに差し込み直して、もう一度電源を入れます。取扱説明書は、静電気の影響などで正常に動作しなくなることがあると説明しています。" },
  { q: "PS2のランプが赤く点滅して操作できません。", a: "本体内部の温度が上がっています。点滅しなくなるまで放置し、高温の場所や通風孔をふさぐ置き方を避けます。" },
  { q: "PS2から大きな回転音がします。故障ですか？", a: "PS2規格のソフトは高速回転で読み込むため、振動や音が大きくなることがあると取扱説明書に書かれています。ただし、変な音がする場合は使用を中止し、電源コードを抜くよう警告されています。" },
  { q: "初代PlayStationのソフトだけ止まります。", a: "一部の初代PlayStation規格のソフトは、PS2で正常に動作しない場合があります。SCPH-77000では、ディスク読み込み速度を「標準」にすることも確かめます。" },
  { q: "フリーズするPS2は売れますか？", a: "駿河屋の動作不良品の一覧では、SCPH-10000〜55000が150円、薄型のSCPH-70000〜90000が400円です（2026年12月25日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS2がフリーズするときの対処", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS2がフリーズするとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS2がフリーズするときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>電源コードの差し直し、赤い点滅、異音の見分け方【2026年12月25日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS2がフリーズしたときは、ディスクの回転が止まってから電源を切り、電源コードのプラグをコンセントに差し込み直して、もう一度電源を入れます。前面のランプが赤く点滅して操作できない場合は、本体内部の温度が上がっているため、点滅が止まるまで置いておきます。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月25日（手順・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>電源コードの差し直しと、熱・ディスクの確認で直るかを確かめます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に試すこと：</span>電源を切り、電源コードを差し込み直してから電源を入れます。</li>
            <li>・<span className="font-bold" style={strong}>ランプが赤く点滅：</span>本体が熱くなっています。点滅が止まるまで置き、通風孔をふさがない場所に移します。</li>
            <li>・<span className="font-bold" style={strong}>異音：</span>PS2のソフトは回転が速く、音が大きくなることがあります。変な音がする場合は使用を中止します。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋の動作不良品の一覧では、SCPH-10000〜55000が150円、薄型が400円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS2がフリーズしたときの手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ディスクを取り出すのは回転が止まってから：</span>止まったソフトのディスクを取り出す場合は、ディスクの回転が完全に止まっていることを確かめます。回転中のディスクに触ると、けがやディスクの傷、本機の故障の原因になると書かれています。</li>
            <li><span className="font-bold" style={strong}>2. 電源を切り、電源コードを差し直す：</span>静電気の影響などで、本体が正常に動作しなくなることがあります。電源を切ってから電源コードのプラグをコンセントに差し込み直し、もう一度電源を入れます。</li>
            <li><span className="font-bold" style={strong}>3. ランプが赤く点滅していないかを見る：</span>前面の電源ランプが赤く点滅して操作できない場合は、本体内部の温度が上がっています。点滅が止まるまで、そのまま置いておきます。</li>
            <li><span className="font-bold" style={strong}>4. 置き場所と通風孔を見直す：</span>異常に高温な場所や、通風孔をふさいだ状態で使うと、操作ができなくなります。壁や棚から離し、通風孔のほこりも確かめます。</li>
            <li><span className="font-bold" style={strong}>5. ディスクを確かめる：</span>ディスクの傷や汚れ、結露も、映像の乱れや読み込みの不具合の原因になります。寒い場所から暖かい部屋に移した直後は、ディスクを取り出し、電源コードを抜いて数時間置きます。</li>
            <li><span className="font-bold" style={strong}>6. ほかのソフトで試す：</span>特定のソフトだけで止まる場合は、本体ではなくソフト側の問題が考えられます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-77000CB_WEB.pdf', 'PS2（SCPH-77000）取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_2_WEB.pdf', 'PS2（SCPH-90000）クイックリファレンス')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-10000_WEB.pdf', 'PS2（SCPH-10000）取扱説明書')}（2026年12月25日確認）。3冊の「故障かな？と思ったら」と使用上のご注意を、当サイトで試す順に並べました。6は当サイトで加えた確認です。</p>
        </section>
        <section className="mb-12" id="model">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />型番別の「正常に動作しない」の記載</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>正常に動作しないとき</th><th>ランプが赤く点滅し、操作できないとき</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"SCPH-10000"}</td><td className="text-sm">{"電源コードを抜き差しして、もう一度動作させる"}</td><td className="text-sm">{"点滅しなくなるまで放置する。高温の場所や通風孔をふさいだ使用で内部が異常に熱くなっている"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-77000"}</td><td className="text-sm">{"電源を切り、電源コードを差し込み直してから、電源ボタン（|/1/RESET）で電源を入れる"}</td><td className="text-sm">{"点滅しなくなるまで放置する。高温の場所や通風孔をふさいだ使用で内部の温度が上がる"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-90000"}</td><td className="text-sm">{"電源コードのプラグを差し込み直したあと、もう一度電源を入れる"}</td><td className="text-sm">{"点滅しなくなるまで放置する。高温の場所や通風孔をふさいだ使用で内部の温度が上がる"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-10000_WEB.pdf', 'PS2（SCPH-10000）取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-77000CB_WEB.pdf', 'PS2（SCPH-77000）取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_2_WEB.pdf', 'PS2（SCPH-90000）クイックリファレンス')}（2026年12月25日確認）。3冊を比べて、当サイトで表にしました。「正常に動作しない」の原因として、3冊とも静電気の影響が挙げられています。</p>
          <p className="text-sm mt-4" style={muted}>
            赤い点滅は、電源が入っていない状態の赤い点灯とは異なります。点灯している場合は、電源ボタンを押して緑色にします。
          </p>
        </section>
        <section className="mb-12" id="ps1">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />初代PlayStationのソフトで止まる場合</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>一部のソフトは動作しません：</span>SCPH-77000とSCPH-90000の取扱説明書には、一部の初代PlayStation規格のソフトは、本機で正常に動作しない場合があると書かれています。</li>
            <li>・<span className="font-bold" style={strong}>ディスク読み込み速度の設定：</span>SCPH-77000では、初代PlayStation規格のソフトを「高速」で読み込む設定があります。「高速」にしても効果がわかりにくいソフトや、高速での読み込みに対応していないソフトでは、「標準」を選ぶよう書かれています。</li>
            <li>・<span className="font-bold" style={strong}>設定を戻す：</span>初代PlayStationのソフトで止まる場合は、本体情報画面でディスク読み込み速度が「標準」になっているかを確かめます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-77000CB_WEB.pdf', 'PS2（SCPH-77000）取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_2_WEB.pdf', 'PS2（SCPH-90000）クイックリファレンス')}（2026年12月25日確認）。3番目は当サイトの補足です。</p>
          <p className="text-sm mt-4" style={muted}>
            ディスクを読み込まない場合の手順は、<Link href="/knowledge/ps2-disc-not-reading/" style={linkStyle}>PS2がディスクを読み込まないときの対処</Link>で説明しています。
          </p>
        </section>
        <section className="mb-12" id="noise">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />異音がするときに、故障かどうかを見分ける目安</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>音の状態</th><th>取扱説明書の説明</th><th>行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PS2のソフトで回転音や振動が大きい"}</td><td className="text-sm">{"PS2規格のソフトは初代PlayStation規格のソフトより高速回転で読み込むため、振動や音が大きくなることがある"}</td><td className="text-sm">{"そのまま使える"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体や周辺機器から変な音がする"}</td><td className="text-sm">{"すぐに使用を中止し、電源コードのプラグをコンセントから抜く"}</td><td className="text-sm">{"使用を中止して相談する"}</td></tr>
                <tr><td className="font-bold text-sm">{"変な音やにおいがする・異常に熱い・煙が出ている"}</td><td className="text-sm">{"電源を切り、電源コードを抜く（SCPH-90000）"}</td><td className="text-sm">{"使用を中止して相談する"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-77000CB_WEB.pdf', 'PS2（SCPH-77000）取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_2_WEB.pdf', 'PS2（SCPH-90000）クイックリファレンス')}（2026年12月25日確認）。「行うこと」は、取扱説明書の案内をもとに当サイトで整理しました。</p>
          <p className="text-sm mt-4" style={muted}>
            取扱説明書は、そのまま使い続けると火災や感電の原因になると警告しています。本体を開ける、分解する、改造することも禁じられています。回転音が普段より明らかに大きい場合や、こすれるような音が続く場合は、上の表の「変な音」として扱います。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の受付と、止まるPS2を売る場合の価格</h2>
          <p className="text-sm mt-4" style={muted}>
            SIEのPS2のアフターサービスは、すべての型番で終了しています。最後のSCPH-90000シリーズは、2018年8月31日に終了しました。取扱説明書には、部品単品の販売は一切行っていないとも書かれています。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>動作品（買取検索）</th><th>動作不良品の保証額</th><th>差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"SCPH-30000"}</td><td className="text-sm">{"8,800円"}</td><td className="text-sm">{"150円"}</td><td className="text-sm">{"8,650円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-39000（ノーマル色）"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"150円"}</td><td className="text-sm">{"7,850円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-70000CB（チャコールブラック）"}</td><td className="text-sm">{"12,000円"}</td><td className="text-sm">{"400円"}</td><td className="text-sm">{"11,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-77000CB（チャコールブラック）"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"400円"}</td><td className="text-sm">{"12,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-90000CB（チャコール・ブラック）"}</td><td className="text-sm">{"14,000円"}</td><td className="text-sm">{"400円"}</td><td className="text-sm">{"13,600円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%97%E3%83%AC%E3%82%A4%E3%82%B9%E3%83%86%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B32%E6%9C%AC%E4%BD%93%20SCPH&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（本体単体）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}（2026年12月25日確認）。差は当サイトの計算で、送料などは含みません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>売る前に置き場所を変えて試す：</span>動作品と動作不良品の差は、表の型番で7,850円〜13,600円です。熱や静電気が原因であれば、置き場所を変えて電源コードを差し直すだけで動く場合があります。</li>
            <li>・<span className="font-bold" style={strong}>ときどき止まる場合：</span>動作するときもある本体は、止まる場面や頻度を、申し込みの際に具体的に書きます。</li>
            <li>・<span className="font-bold" style={strong}>異音がする場合：</span>変な音がする本体は使い続けず、動作を確かめないまま動作不良品として申し込みます。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの書き方：</span>駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月25日確認）。1〜3番目は当サイトの補足です。</p>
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
            <Link href="/knowledge/ps2-disc-not-reading/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS2がディスクを読み込まないとき</p>
              <p className="text-xs" style={muted}>取扱説明書の手順と使えるディスク</p>
            </Link>
            <Link href="/knowledge/ps2-no-picture/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS2がテレビに映らないとき</p>
              <p className="text-xs" style={muted}>端子別のケーブルと映像出力の設定</p>
            </Link>
            <Link href="/hardware/ps2/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS2の買取価格</p>
              <p className="text-xs" style={muted}>型番・色別の本体価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
