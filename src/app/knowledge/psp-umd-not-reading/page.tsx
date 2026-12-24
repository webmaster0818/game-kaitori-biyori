import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PSPがUMDを読み込まないときの対処｜型番別の手順と修理・買取価格【2026年12月】";
const DESCRIPTION = "PSPがUMDを読み込まない・認識しないときの対処を、PSP-1000・3000・goの取扱説明書で整理しました。記録面の手入れ、結露、地域番号、PSP goにUMDドライブがないこと、修理の受付終了と買取価格も2026年12月24日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["psp umd 読み込まない", "psp umd 認識しない", "psp umd 読み込み", "psp ディスク 読み込まない", "psp umd 修理"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/psp-umd-not-reading/' },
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
  { q: "PSPがUMDを認識しません。最初に何をすればよいですか？", a: "PSPの取扱説明書は、UMDを取り出してセットし直すこと、記録面の汚れを眼鏡ふきなどのやわらかい布で軽くふくことを案内しています。" },
  { q: "海外で買ったUMDがPSPで動きません。", a: "日本のPSPで再生できるのは、地域番号に「ALL」または「2」を含むUMDです。地域番号が異なるUMDは再生できません。" },
  { q: "PSP goでUMDは使えますか？", a: "使えません。PSP goの主な仕様には、UMDドライブの項目がありません。ゲームは本体メモリー（16GB）やメモリースティック マイクロに入れて遊びます。" },
  { q: "ひびが入ったUMDを使っても大丈夫ですか？", a: "使わないでください。取扱説明書は、ひび割れ、変形、補修したUMDは本体の内部で割れ、けがや故障の原因になると案内しています。" },
  { q: "UMDを読まないPSPは修理できますか？", a: "PSPは全機種でアフターサービスの受付が終了しています。PSP-3000は2019年9月30日に終了しました。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PSPがUMDを読み込まないときの対処", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PSPがUMDを読み込まないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PSPがUMDを読み込まないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>型番別の手順、使えないUMD、売る場合の価格【2026年12月24日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PSPがUMDを読み込まないときは、UMDをセットし直し、記録面をやわらかい布でふきます。結露している場合は数時間置き、PSP-3000では電源を完全に切ってから入れ直します。日本のPSPでは、地域番号に「ALL」または「2」を含むUMDだけが再生できます。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月24日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>セットし直し、記録面の手入れ、結露、地域番号の順に確かめます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に行うこと：</span>UMDを取り出してセットし直し、記録面を眼鏡ふきなどで軽くふきます。</li>
            <li>・<span className="font-bold" style={strong}>PSP-3000：</span>POWER/HOLDスイッチを3秒以上スライドして電源を完全に切り、入れ直します。</li>
            <li>・<span className="font-bold" style={strong}>PSP go：</span>UMDドライブがないため、UMDは使えません。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>PSPは全機種で、メーカーの修理受付が終了しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PSPがUMDを読み込まないときに確かめる順番</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. UMDをセットし直す：</span>UMDを取り出して、もう一度セットし直します。PSP-2000・3000はディスクカバーを閉めます。</li>
            <li><span className="font-bold" style={strong}>2. 記録面をふく：</span>UMDの記録面が汚れていないかを確かめ、眼鏡ふきなどのやわらかい布で軽くふきます。</li>
            <li><span className="font-bold" style={strong}>3. 結露していないか確かめる：</span>寒い場所から暖かい場所へ移したときなどに結露が起きたら、UMDを本体から取り出して数時間置きます。</li>
            <li><span className="font-bold" style={strong}>4. 電源を完全に切る（PSP-3000）：</span>POWERランプが消えるまで、POWER/HOLDスイッチを上方向に3秒以上スライドして電源を完全に切り、もう一度電源を入れます。</li>
            <li><span className="font-bold" style={strong}>5. 地域番号を確かめる：</span>日本のPSPで再生できるのは、地域番号に「ALL」または「2」を含むUMDです。海外で買ったUMDは再生できない場合があります。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_1_WEB.pdf', 'PSP-1000 取扱説明書')}（故障かな？と思ったら・UMDについて）、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_2_WEB.pdf', 'PSP-3000 取扱説明書')}（同）（2026年12月24日確認）。2冊の説明書の手順を、当サイトで試す順に並べました。</p>
        </section>
        <section className="mb-12" id="model">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />型番別のUMDの扱い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>UMDドライブ</th><th>説明書の「UMDが認識されない」の対処</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PSP-1000"}</td><td className="text-sm">{"あり（再生専用UMDドライブ）"}</td><td className="text-sm">{"セットし直す、記録面をふく、結露したら数時間置く"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-2000"}</td><td className="text-sm">{"あり"}</td><td className="text-sm">{"（当サイトでは取扱説明書の該当ページを確認できていません）"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-3000"}</td><td className="text-sm">{"あり（再生専用UMDドライブ）"}</td><td className="text-sm">{"POWER/HOLDスイッチを3秒以上スライドして電源を完全に切り、入れ直す"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP go（PSP-N1000）"}</td><td className="text-sm">{"なし（本体メモリー16GB・メモリースティック マイクロを使用）"}</td><td className="text-sm">{"UMDは使えない"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_1_WEB.pdf', 'PSP-1000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_2_WEB.pdf', 'PSP-3000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-N1000-5.70_WEB.pdf', 'PSP go 取扱説明書')}（主な仕様）（2026年12月24日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            PSP goの主な仕様には、PSP-1000・3000にある「内蔵ドライブ　再生専用UMDドライブ」の項目がありません。UMDのソフトを遊ぶ場合は、PSP-1000・2000・3000のいずれかが必要です。
          </p>
        </section>
        <section className="mb-12" id="caution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />使ってはいけないUMDと、UMDの扱いの注意</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ひび割れ・変形・補修したUMD：</span>PSPの取扱説明書は、ひび割れ、変形、補修したUMDを使わないよう案内しています。本体の内部でUMDが割れ、けがや故障の原因になります。</li>
            <li>・<span className="font-bold" style={strong}>取り出すとき：</span>UMDは再生を止めてから取り出します（PSP-1000はOPENスイッチ、PSP-2000・3000はディスクカバーを開けます）。</li>
            <li>・<span className="font-bold" style={strong}>アップデートを求められたとき：</span>UMDを再生したときにシステムソフトウェアのアップデートを促す画面が出た場合は、アップデートします。アップデート中に電源を切ったり、UMDを抜いたりしないよう注意が書かれています。</li>
            <li>・<span className="font-bold" style={strong}>UMDキャッシュ（PSP-3000）：</span>「本体設定」の「UMDキャッシュ」を「入」にしていると、アドホックモードの通信が正しく行えないことがあります。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_1_WEB.pdf', 'PSP-1000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_2_WEB.pdf', 'PSP-3000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_2_WEB.pdf', 'PSP-1000 クイックリファレンス')}（2026年12月24日確認）。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の受付と、UMDを読まないPSPを売る場合の価格</h2>
          <p className="text-sm mt-4" style={muted}>
            PSPは全機種でアフターサービスの受付が終了しています（PSP-1000・2000は2014年3月31日、PSP-3000は2019年9月30日、PSP goは2016年7月31日）。説明書の手順で直らない場合、メーカーの修理は受けられません。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>動作品（買取検索）</th><th>動作不良品の一覧（型番だけの区分）</th><th>差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PSP-1000（ブラック）"}</td><td className="text-sm">{"9,600円"}</td><td className="text-sm">{"200円"}</td><td className="text-sm">{"9,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-2000（ピアノ・ブラック）"}</td><td className="text-sm">{"10,000円"}</td><td className="text-sm">{"400円"}</td><td className="text-sm">{"9,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-3000（ピアノ・ブラック）"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"15,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（本体単体・2026年12月24日深夜確認）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}（2026年12月24日確認）。差は当サイトの計算です。動作不良品の一覧には「UMDが読めない」という区分はありません。表は、一覧のうち「液晶難あり」「電源落ち、通電不可」が付かない型番だけの区分（バッテリーは査定対象外）の価格です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>動作不良の伝え方：</span>UMDを読まない本体は、動作不良品として扱われる可能性があります。駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
            <li>・<span className="font-bold" style={strong}>UMDのソフト：</span>ソフトの買取価格は<Link href="/software/psp-soft/" style={linkStyle}>PSPソフトの買取価格</Link>で、駿河屋の全件を集計しています。</li>
            <li>・<span className="font-bold" style={strong}>売る前の確認：</span>メモリースティックを抜き、本体設定から初期化してから送ります。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月24日確認）。</p>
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
            <Link href="/knowledge/psp-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPの電源が入らないとき</p>
              <p className="text-xs" style={muted}>型番別の確認と買取価格</p>
            </Link>
            <Link href="/software/psp-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPソフトの買取価格</p>
              <p className="text-xs" style={muted}>駿河屋の全件を集計</p>
            </Link>
            <Link href="/hardware/psp/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPの買取価格</p>
              <p className="text-xs" style={muted}>型番・色別の本体価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
