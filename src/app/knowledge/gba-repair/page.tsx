import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "ゲームボーイアドバンスの修理はできる？受付終了と壊れた本体の買取価格【2026年12月】";
const DESCRIPTION = "ゲームボーイアドバンス・SP・ミクロは、任天堂の修理の受付が終了しています。壊れたときの選択肢と、ジャンク品3,100円・3,000円・9,700円の買取価格、色別の動作品との差をまとめました。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ゲームボーイアドバンス 修理", "ゲームボーイアドバンスSP 修理", "ゲームボーイミクロ 修理", "GBA 修理", "ゲームボーイアドバンス ジャンク 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/gba-repair/' },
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
  { q: "ゲームボーイアドバンスは任天堂で修理できますか？", a: "できません。任天堂サポートの「修理の受付が終了した商品」に、ゲームボーイアドバンス、SP、ミクロが載っています。" },
  { q: "壊れたゲームボーイアドバンスは売れますか？", a: "駿河屋の買取検索ではジャンク品が3,100円、動作不良品の一覧では1,000円です（2026年12月26日確認）。" },
  { q: "壊れたゲームボーイアドバンスSPはいくらですか？", a: "駿河屋の買取検索ではジャンク品が3,000円、動作不良品の一覧では1,300円です（2026年12月26日確認）。" },
  { q: "本体が壊れてもソフトは遊べますか？", a: "ニンテンドーDSとDS Liteは、ゲームボーイアドバンス用ソフトに対応しています。テレビで遊ぶ場合は、ゲームキューブとゲームボーイプレーヤーを使う方法があります。" },
  { q: "電源が入らないだけでも動作不良品ですか？", a: "電池切れや充電不足の場合もあります。乾電池を新しくするか、純正のACアダプタで充電してから確かめます。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ゲームボーイアドバンスの修理の受付状況と壊れた本体の買取価格", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "ゲームボーイアドバンスの修理" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲームボーイアドバンスの修理はできる？<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>任天堂の受付終了、壊れたときの選択肢、SP・ミクロとの価格比較【2026年12月26日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            任天堂は、ゲームボーイアドバンス、ゲームボーイアドバンスSP、ゲームボーイミクロの修理の受付を終了しています。壊れた本体は、別の本体に替えて遊ぶか、ジャンク品として売る方法があります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月26日（買取価格は同日に駿河屋の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>任天堂の修理は3機種とも終了しています。壊れた本体にも買取価格が付いています</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>任天堂の修理：</span>ゲームボーイアドバンス・SP・ミクロのすべてで受付が終了しています。</li>
            <li>・<span className="font-bold" style={strong}>ジャンク品の価格：</span>ゲームボーイアドバンス3,100円、SP3,000円、ミクロ9,700円です（駿河屋）。</li>
            <li>・<span className="font-bold" style={strong}>動作品の価格：</span>通常色で、ゲームボーイアドバンスは12,000円〜23,000円です。</li>
            <li>・<span className="font-bold" style={strong}>売る前の確認：</span>電池と充電器を替えて、動くかどうかを試します。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="end">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームボーイアドバンスの修理の受付状況</h2>
          <p className="text-sm mt-4" style={muted}>
            任天堂サポートの「修理の受付が終了した商品」には、ゲームボーイアドバンス、ゲームボーイアドバンスSP、ゲームボーイミクロの3機種がすべて載っています。本体を任天堂に送って修理してもらうことはできません。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>任天堂の修理</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ゲームボーイアドバンス"}</td><td className="text-sm">{"受付終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイアドバンスSP"}</td><td className="text-sm">{"受付終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイミクロ"}</td><td className="text-sm">{"受付終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイ（初代・ポケット・ライト・カラー）"}</td><td className="text-sm">{"受付終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドーDS・DS Lite"}</td><td className="text-sm">{"受付終了"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/syuryou.html', '任天堂サポート「修理の受付が終了した商品」')}（2026年12月26日確認）。DS・DS Liteはゲームボーイアドバンス用ソフトを使える機種として、あわせて載せました。</p>
          <p className="text-sm mt-4" style={muted}>
            一覧には終了した日付の記載がありません。周辺機器についても、受付が終わっている商品があるため、問い合わせ窓口で事前に確認するよう案内されています。
          </p>
        </section>
        <section className="mb-12" id="choice">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />壊れたときの選択肢</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>選択肢</th><th>確認すること</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"別の本体で遊ぶ"}</td><td className="text-sm">{"ソフトだけが残っている場合は、動く本体を中古で用意する。ニンテンドーDS・DS Liteも、ゲームボーイアドバンス用ソフトに対応する"}</td></tr>
                <tr><td className="font-bold text-sm">{"テレビで遊ぶ"}</td><td className="text-sm">{"ニンテンドー ゲームキューブとゲームボーイプレーヤーを組み合わせる方法がある。専用のディスクが必要"}</td></tr>
                <tr><td className="font-bold text-sm">{"壊れた本体を売る"}</td><td className="text-sm">{"ジャンク品や動作不良品として扱う店に申し込む（下の表）"}</td></tr>
                <tr><td className="font-bold text-sm">{"民間の修理業者に頼む"}</td><td className="text-sm">{"当サイトでは料金や品質を確認していない。見積もりと、直らなかった場合の費用を先に確かめる"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={muted}>
            テレビで遊ぶ方法と必要なものは、<Link href="/hardware/gameboy-player/" style={linkStyle}>ゲームボーイプレーヤーの買取価格</Link>のページで説明しています。DSの状態に不安がある場合は、<Link href="/knowledge/ds-repair/" style={linkStyle}>DSの修理と症状別の対処</Link>もご確認ください。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />壊れたゲームボーイアドバンスを売る場合の価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>動作品（通常色）</th><th>ジャンク品（買取検索）</th><th>動作不良品の保証額</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ゲームボーイアドバンス"}</td><td className="text-sm">{"12,000円〜23,000円"}</td><td className="text-sm">{"3,100円"}</td><td className="text-sm">{"1,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイアドバンスSP"}</td><td className="text-sm">{"15,000円〜23,000円"}</td><td className="text-sm">{"3,000円"}</td><td className="text-sm">{"1,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイミクロ"}</td><td className="text-sm">{"26,000円〜42,000円"}</td><td className="text-sm">{"9,700円"}</td><td className="text-sm">{"2,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%83%9C%E3%83%BC%E3%82%A4%E3%82%A2%E3%83%89%E3%83%90%E3%83%B3%E3%82%B9%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E5%93%81%20%E3%82%B2%E3%83%BC%E3%83%A0%E3%83%9C%E3%83%BC%E3%82%A4%E3%82%A2%E3%83%89%E3%83%90%E3%83%B3%E3%82%B9&rankBy=purchase_price(int):descending', '同（ジャンク品）')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月26日確認）。動作品は、下の表に載せた国内版の通常色の範囲です。</p>
          <p className="text-sm mt-4" style={muted}>
            「ジャンク品」は買取検索に商品として登録されている価格、「動作不良品の保証額」は動作不良品の一覧に載っている金額です。2つは一致しないため、どちらが当てはまるかは申し込みの前に確かめます。
          </p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ミクロは壊れていても価格が残りやすい：</span>ジャンク品の価格は、ミクロが9,700円で、ゲームボーイアドバンス（3,100円）の約3.1倍です。</li>
            <li>・<span className="font-bold" style={strong}>ジャンク品の色の指定：</span>駿河屋のジャンク品は、色を分けずに1つの商品として登録されています。限定色が壊れている場合は、申し込みの前に扱いを確かめます。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの書き方：</span>電源が入るか、画面が映るか、音が出るか、ボタンが反応するかを分けて書きます。駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月26日確認）。倍率は当サイトの計算です。</p>
        </section>
        <section className="mb-12" id="color">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />色別の動作品の価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>色</th><th>買取価格</th><th>ジャンク品との差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ゲームボーイアドバンス"}</td><td className="text-sm">{"ホワイト"}</td><td className="text-sm">{"23,000円"}</td><td className="text-sm">{"19,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイアドバンス"}</td><td className="text-sm">{"ブラック"}</td><td className="text-sm">{"20,000円"}</td><td className="text-sm">{"16,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイアドバンス"}</td><td className="text-sm">{"ミルキーピンク"}</td><td className="text-sm">{"17,000円"}</td><td className="text-sm">{"13,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイアドバンス"}</td><td className="text-sm">{"バイオレット"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"12,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイアドバンス"}</td><td className="text-sm">{"ミルキーブルー"}</td><td className="text-sm">{"12,000円"}</td><td className="text-sm">{"8,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイアドバンスSP"}</td><td className="text-sm">{"パールピンク"}</td><td className="text-sm">{"23,000円"}</td><td className="text-sm">{"20,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイアドバンスSP"}</td><td className="text-sm">{"アズライトブルー"}</td><td className="text-sm">{"18,000円"}</td><td className="text-sm">{"15,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイアドバンスSP"}</td><td className="text-sm">{"オニキスブラック"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"12,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイアドバンスSP"}</td><td className="text-sm">{"パールブルー"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"12,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイミクロ"}</td><td className="text-sm">{"ブラック"}</td><td className="text-sm">{"42,000円"}</td><td className="text-sm">{"32,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイミクロ"}</td><td className="text-sm">{"ブルー"}</td><td className="text-sm">{"36,000円"}</td><td className="text-sm">{"26,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイミクロ"}</td><td className="text-sm">{"パープル"}</td><td className="text-sm">{"35,000円"}</td><td className="text-sm">{"25,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームボーイミクロ"}</td><td className="text-sm">{"シルバー"}</td><td className="text-sm">{"26,000円"}</td><td className="text-sm">{"16,300円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%83%9C%E3%83%BC%E3%82%A4%E3%82%A2%E3%83%89%E3%83%90%E3%83%B3%E3%82%B9%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（2026年12月26日確認）。国内版の本体単体のうち、通常色を抜き出しました。海外版、同梱版、限定モデルは含みません。差は当サイトの計算です。</p>
          <p className="text-sm mt-4" style={muted}>
            動作品とジャンク品の差が大きいため、電池や充電器を替えて動くかどうかを確かめてから申し込みます。
          </p>
        </section>
        <section className="mb-12" id="before">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />動作不良と判断する前に確かめること</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>電池と充電器：</span>ゲームボーイアドバンスは乾電池、SPとミクロは充電式の電池で動きます。乾電池は新しいものに替え、SPとミクロは純正のACアダプタで充電してから電源を入れます。</li>
            <li>・<span className="font-bold" style={strong}>端子のさびと液漏れ：</span>駿河屋の減額基準では、電池を使う機器の端子部分にさびや液漏れがあると、減額か買取不可になる場合があります。</li>
            <li>・<span className="font-bold" style={strong}>ソフトを替える：</span>1本のソフトだけが起動しない場合は、本体ではなくソフト側の問題が考えられます。別のソフトでも試します。</li>
            <li>・<span className="font-bold" style={strong}>ボタンの反応：</span>一部のボタンが反応しない場合も、減額か買取不可になる場合があります。すべてのボタンを試します。</li>
            <li>・<span className="font-bold" style={strong}>付属品：</span>純正品以外のACアダプタが入っていると、減額になると書かれています。純正品があれば一緒に送ります。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html', '駿河屋「減額基準リスト」')}（2026年12月26日確認）。電池・充電器とソフトの確認は、当サイトの補足です。</p>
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
            <Link href="/hardware/gameboy/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲームボーイの買取</p>
              <p className="text-xs" style={muted}>GB・GBC・GBAの買取相場</p>
            </Link>
            <Link href="/software/gba-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>GBAソフトの買取価格</p>
              <p className="text-xs" style={muted}>価格の分布と高い例</p>
            </Link>
            <Link href="/knowledge/ds-repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>DSの修理</p>
              <p className="text-xs" style={muted}>受付終了と症状別の対処</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
