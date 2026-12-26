import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "ドリームキャストの修理はできる？セガの受付終了と症状別の確認・買取価格【2026年12月】";
const DESCRIPTION = "ドリームキャスト本体のセガの有償修理は2007年9月28日で終了しています。電源が入らない、ディスクを読み込まないなど症状別の確認方法と、動作品13,000円・ジャンク品600円の買取価格をまとめました。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ドリームキャスト 修理", "ドリームキャスト 電源 入らない", "ドリームキャスト 読み込まない", "ドリームキャスト 日付 設定", "ドリームキャスト ジャンク 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/dreamcast-repair/' },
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
  { q: "ドリームキャストはセガで修理できますか？", a: "できません。本体の有償修理は、2007年9月28日の到着受付分で終了したとセガが発表しています。" },
  { q: "電源を入れるたびに日付の設定画面が出ます。", a: "本体内蔵の充電池が切れている可能性があります。セガは、2時間ほど本体の電源を入れて充電するよう案内していました。" },
  { q: "起動すると「ピー」と音がします。故障ですか？", a: "故障ではありません。ビジュアルメモリの電池が少ないか、入っていないときに鳴る音です。電池を交換すると鳴らなくなります。" },
  { q: "自分で分解して直してもよいですか？", a: "セガは、感電の恐れがあり大変危険なため、分解や改造を絶対にしないよう案内しています。" },
  { q: "壊れたドリームキャストは売れますか？", a: "駿河屋の買取検索ではジャンク品の本体が600円、動作不良品の一覧では50円です（2026年12月26日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ドリームキャストの修理の受付状況と症状別の確認方法", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "ドリームキャストの修理" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ドリームキャストの修理はできる？<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>セガの受付終了、症状別の確認、壊れた本体の買取価格【2026年12月26日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            セガによるドリームキャスト本体の有償修理は、2007年9月28日の到着受付分で終了しています。修理に出す先を探す前に、ケーブルの差し込みやレンズの汚れなど、セガが案内していた確認を試すと、動く場合があります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月26日（買取価格は同日に駿河屋の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>メーカー修理は終了済みです。症状別の確認で直らなければ、壊れたまま売る方法もあります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>セガの修理：</span>2007年9月28日到着受付分で終了しています。</li>
            <li>・<span className="font-bold" style={strong}>ディスクを読まない：</span>ディスクとレンズの汚れを、市販のクリーナーで取り除きます。</li>
            <li>・<span className="font-bold" style={strong}>日付の設定画面が毎回出る：</span>2時間ほど電源を入れたままにして、内蔵の充電池を充電します。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋では動作品が13,000円、ジャンク品が600円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="end">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ドリームキャストの修理の受付状況</h2>
          <p className="text-sm mt-4" style={muted}>
            セガは、ドリームキャスト本体の有償修理を2007年9月28日の到着受付分で終了したと発表しています。対象は、セガサターン本体、ドリームキャスト本体、両機種の本体に付属する周辺部品です。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>対象</th><th>セガの案内</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ドリームキャスト本体"}</td><td className="text-sm">{"有償修理は2007年9月28日到着受付分で終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体付属の周辺部品"}</td><td className="text-sm">{"本体と同じく終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体の分解・改造"}</td><td className="text-sm">{"感電の恐れがあり大変危険なため、絶対にやめるよう案内。分解・改造による事故や故障は補償しない"}</td></tr>
                <tr><td className="font-bold text-sm">{"外側のケースなどの交換用部品"}</td><td className="text-sm">{"セガは一般向けに販売していない。交換は分解・改造行為にあたる"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://web.archive.org/web/20071113202645/http://sega.jp/topics/070330_1/home.shtml', 'セガ「『セガサターン』『Dreamcast』有償修理終了のお知らせ」（2007年10月1日・Internet Archiveの保存版）')}、{ext('https://web.archive.org/web/2008/http://sega.jp/dc/attention/', 'セガ「ドリームキャスト本体の分解・改造行為に関するご注意」（同）')}（2026年12月26日確認）。セガの公式サイトの当時のページを、保存版で確認しました。</p>
          <p className="text-sm mt-4" style={muted}>
            修理を続けている民間の業者もありますが、当サイトでは料金や品質を確認していないため、個別の紹介はしていません。
          </p>
        </section>
        <section className="mb-12" id="check">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理を考える前に確かめること（症状別）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>セガが案内していた確認</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"電源が入らない"}</td><td className="text-sm">{"電源ケーブルが、本体とコンセントにしっかり差し込まれているかを確かめる"}</td></tr>
                <tr><td className="font-bold text-sm">{"ディスクを読み込まない・ゲームが始まらない"}</td><td className="text-sm">{"ディスクが正しくはまっているかを確かめる。汚れは市販のCDクリーナーか、レンズクリーニングに使うやわらかい布で取り除く。レンズの汚れは、市販のCDレンズクリーナーで改善する場合がある"}</td></tr>
                <tr><td className="font-bold text-sm">{"画像や音がまったく出ない・画像が乱れる"}</td><td className="text-sm">{"電源ケーブルとステレオAVケーブルの接続を確かめる。AVケーブルは銀色の部分が見えなくなるまで奥に差し込む。テレビの入力も、つないだ端子に合わせる"}</td></tr>
                <tr><td className="font-bold text-sm">{"コントローラーで操作できない"}</td><td className="text-sm">{"コントロールポートへの接続と、拡張ソケットに付けた周辺機器の接続を確かめる"}</td></tr>
                <tr><td className="font-bold text-sm">{"ノイズが入る・音が飛ぶ・途中で止まる"}</td><td className="text-sm">{"動作中に本体を動かさない。安定した水平な場所に置き、通風口をふさがない。テレビの上や暖房器具の上で使わない"}</td></tr>
                <tr><td className="font-bold text-sm">{"電源を入れるたびに日付と時刻の設定画面が出る"}</td><td className="text-sm">{"本体内蔵の充電池が切れている可能性がある。2時間ほど電源を入れたままにして充電する"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://web.archive.org/web/20090207170438/http://sega.jp/dc/qa/check/', 'セガ「ドリームキャストQ＆A 本体の故障かな？と思ったら」（Internet Archiveの保存版）')}（2026年12月26日確認）。症状の分け方はセガの案内のとおりで、文章は当サイトで短くまとめました。</p>
        </section>
        <section className="mb-12" id="normal">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />故障と間違えやすい症状</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>起動時に「ピー」と鳴る：</span>ビジュアルメモリの電池が少ないか、入っていないときに鳴る音です。セガは故障ではないと説明しており、セーブとロードはそのまま使えます。鳴らないようにするには、ビジュアルメモリの電池を交換します。</li>
            <li>・<span className="font-bold" style={strong}>日付の設定画面が出る：</span>購入後に初めて使うときと、しばらく使わなかったときにも表示されます。毎回出る場合だけ、上の表の充電を試します。</li>
            <li>・<span className="font-bold" style={strong}>海外向けの本体：</span>日本で使えるように改造された海外向けの本体は、使用電圧が異なり、火災や感電の原因になる可能性があると注意されています。底面のラベルが日本語表記でないこと、シリアル番号の頭の2桁がアルファベットであることが見分ける手がかりです。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://web.archive.org/web/20080403091055/http://sega.jp/dc/qa/home.shtml', 'セガ「ドリームキャストQ＆A」（同）')}、{ext('https://web.archive.org/web/20090207170438/http://sega.jp/dc/qa/check/', 'セガ「ドリームキャストQ＆A 本体の故障かな？と思ったら」（Internet Archiveの保存版）')}、{ext('https://web.archive.org/web/2008/http://sega.jp/dc/attention/', 'セガ「ドリームキャスト本体の分解・改造行為に関するご注意」（同）')}（2026年12月26日確認）。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />直らないドリームキャストを売る場合の価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>状態</th><th>駿河屋の価格</th><th>動作品に対する割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"動作品（ドリームキャスト本体 HKT-3000）"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"ジャンク品（買取検索）"}</td><td className="text-sm">{"600円"}</td><td className="text-sm">{"4.6%"}</td></tr>
                <tr><td className="font-bold text-sm">{"動作不良品の保証額"}</td><td className="text-sm">{"50円"}</td><td className="text-sm">{"0.4%"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%89%E3%83%AA%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A3%E3%82%B9%E3%83%88%E6%9C%AC%E4%BD%93%20HKT-3000&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E5%93%81%20%E3%83%89%E3%83%AA%E3%83%BC%E3%83%A0%E3%82%AD%E3%83%A3%E3%82%B9%E3%83%88%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '同（ジャンク品）')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月26日確認）。割合は当サイトの計算です。</p>
          <p className="text-sm mt-4" style={muted}>
            「ジャンク品」は買取検索に商品として登録されている価格、「動作不良品の保証額」は動作不良品の一覧に載っている金額です。2つは一致しないため、どちらが当てはまるかは申し込みの前に確かめます。
          </p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>先に上の表を試す：</span>動作品とジャンク品の差は12,400円です。ケーブルの差し直しやレンズのクリーニングで動けば、動作品として申し込めます。</li>
            <li>・<span className="font-bold" style={strong}>日付の設定画面が毎回出る場合：</span>駿河屋の減額基準では、内蔵電池切れは減額の対象です。2時間ほど通電して充電してから、もう一度確かめます。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの書き方：</span>電源が入るか、映像が出るか、ディスクを読むかを分けて書きます。駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html', '駿河屋「減額基準リスト」')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月26日確認）。</p>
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
            <Link href="/hardware/dreamcast/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ドリームキャストの買取価格</p>
              <p className="text-xs" style={muted}>本体・限定モデル・周辺機器の価格</p>
            </Link>
            <Link href="/knowledge/saturn-repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>セガサターンの修理</p>
              <p className="text-xs" style={muted}>受付の終了日と機種別の買取価格</p>
            </Link>
            <Link href="/knowledge/broken/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>壊れたゲーム機の買取</p>
              <p className="text-xs" style={muted}>ジャンク品の扱いと売り方</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
