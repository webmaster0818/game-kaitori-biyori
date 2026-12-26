import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "ゲームギアの修理はできる？電源の確認方法と壊れた本体の買取価格【2026年12月】";
const DESCRIPTION = "ゲームギアの修理について、セガの案内の有無を確認しました。電池・ACアダプタなど電源別の確認、ゲームギアミクロが起動しないときの手順、動作品38,000円・ジャンク品1,500円の買取価格もまとめています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ゲームギア 修理", "ゲームギア 電源 入らない", "ゲームギア 映らない", "ゲームギアミクロ 起動しない", "ゲームギア ジャンク 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/gamegear-repair/' },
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
  { q: "ゲームギアはセガで修理できますか？", a: "当サイトで2026年12月26日に調べた範囲では、ゲームギア本体の修理を受け付けているという案内は見つかりませんでした。受付の有無は、セガQ＆Aサイトの問い合わせ先でご確認ください。" },
  { q: "ゲームギアの電池はどのくらい持ちますか？", a: "セガの仕様表では、単3アルカリ乾電池6本で約3〜4時間です。" },
  { q: "メガドライブのACアダプタは使えますか？", a: "セガの仕様表では、マークIII、マスターシステム、メガドライブのACアダプタを使えると書かれています。" },
  { q: "ゲームギアミクロの画面が割れました。修理できますか？", a: "セガは、使用による破損は保証の対象外で、修理は行っていないと案内しています。" },
  { q: "動かないゲームギアは売れますか？", a: "駿河屋の買取検索ではジャンク品が1,500円、動作不良品の一覧では2,000円です（2026年12月26日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ゲームギアの修理の案内と電源の確認方法", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "ゲームギアの修理" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲームギアの修理はできる？<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>セガの案内、電源別の確認、ミクロの扱い、壊れた本体の買取価格【2026年12月26日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲームギア本体の修理を受け付けているというセガの案内は、確認できませんでした。電源が入らない場合は、単3アルカリ乾電池6本をすべて新しくし、ACアダプタでも起動するかを試してから、故障かどうかを判断します。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月26日（買取価格は同日に駿河屋の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>メーカー修理の案内は確認できません。電源を替えて試し、直らなければ売却も選べます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>セガの修理：</span>ゲームギア本体の受付の案内は見つかりませんでした。</li>
            <li>・<span className="font-bold" style={strong}>電源が入らない：</span>乾電池6本を新しくし、ACアダプタでも試します。</li>
            <li>・<span className="font-bold" style={strong}>ゲームギアミクロ：</span>使用による破損は保証の対象外で、修理は行っていません。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋では動作品が38,000円、ジャンク品が1,500円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="end">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームギアの修理の受付状況</h2>
          <p className="text-sm mt-4" style={muted}>
            1990年に発売されたゲームギア本体について、セガの修理の受付案内は確認できませんでした。セガが2007年に出した修理終了の告知は、セガサターンとドリームキャストが対象で、ゲームギアの記載はありません。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>確認できた案内</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ゲームギア（1990年発売）"}</td><td className="text-sm">{"セガQ＆Aサイトの公開記事4,691件を2026年12月26日に調べた範囲では、本体の修理に関する記事なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームギアミクロ"}</td><td className="text-sm">{"使用による破損（液晶の割れ、ボタンの故障など）は保証の対象外で、修理は行っていない"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://faq.sega.jp/hc/ja', 'セガQ＆Aサイト')}、{ext('https://faq.sega.jp/hc/ja/articles/360055223294', '同「液晶ディスプレイが割れてしまった／ボタンが壊れました」')}、{ext('https://web.archive.org/web/20071113202645/http://sega.jp/topics/070330_1/home.shtml', 'セガ「『セガサターン』『Dreamcast』有償修理終了のお知らせ」（2007年10月1日・Internet Archiveの保存版）')}（2026年12月26日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            家庭用ゲーム機の問い合わせ先は、セガQ＆Aサイトに案内があります。修理を希望する場合は、先に受付の有無を問い合わせます。
          </p>
        </section>
        <section className="mb-12" id="power">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />電源が入らないときに確かめること（ゲームギア）</h2>
          <p className="text-sm mt-4" style={muted}>
            ゲームギアは消費電力が約3Wあり、アルカリ乾電池6本でも約3〜4時間しか使えません。故障と判断する前に、電源を替えて試します。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>電源</th><th>セガの仕様・説明</th><th>確認すること</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"単3アルカリ乾電池6本"}</td><td className="text-sm">{"約3〜4時間の連続使用"}</td><td className="text-sm">{"6本とも新しい電池に替え、向きを確かめる"}</td></tr>
                <tr><td className="font-bold text-sm">{"ACアダプタ（SA-150A）"}</td><td className="text-sm">{"マークIII、マスターシステム、メガドライブのものも使える"}</td><td className="text-sm">{"電池を使わずに起動するかを試す"}</td></tr>
                <tr><td className="font-bold text-sm">{"バッテリーパック（HGG-3005）"}</td><td className="text-sm">{"約8時間の充電で約3時間使える"}</td><td className="text-sm">{"充電が済んでいるかを確かめる"}</td></tr>
                <tr><td className="font-bold text-sm">{"パワーバッテリー（HGG-3017）"}</td><td className="text-sm">{"クイック充電は約2.5時間。連続使用は約3時間"}</td><td className="text-sm">{"乾電池かACアダプタでも試す"}</td></tr>
                <tr><td className="font-bold text-sm">{"カーアダプタ"}</td><td className="text-sm">{"自動車のシガレットライターソケットから給電"}</td><td className="text-sm">{"乾電池かACアダプタでも試す"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://web.archive.org/web/20070819215852/http://sega.jp/archive/segahard/gg/data.html', 'セガハード大百科「ゲームギア 各種データ」（Internet Archiveの保存版）')}、{ext('https://web.archive.org/web/20070826165814/http://sega.jp/archive/segahard/gg/battery.html', '同「補助電源アクセサリー」')}（2026年12月26日確認）。「確認すること」は当サイトの補足です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>電池の端子を見る：</span>駿河屋の減額基準では、電池を使う機器の端子部分にさびや液漏れがあると、減額か買取不可になる場合があります。使わないときは電池を抜いておきます。</li>
            <li>・<span className="font-bold" style={strong}>古い充電式の電源：</span>パワーバッテリーなどは発売から長い年月がたっています。膨らみや液漏れがあるものは使わず、乾電池で動作を確かめます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html', '駿河屋「減額基準リスト」')}（2026年12月26日確認）。2番目は当サイトの補足です。</p>
        </section>
        <section className="mb-12" id="micro">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームギアミクロが起動しないとき</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 電池を入れ直す：</span>単4形アルカリ乾電池の向きを確かめて、セットし直します。</li>
            <li><span className="font-bold" style={strong}>2. 電池を替える：</span>新しい乾電池に取り替えます。</li>
            <li><span className="font-bold" style={strong}>3. ACアダプターとケーブルを確かめる：</span>5V/1.0A以上のACアダプターと、Type-BのmicroUSBケーブルを接続し直します。</li>
            <li><span className="font-bold" style={strong}>4. 給電元を替える：</span>別のACアダプターや、別のUSB端子で試します。</li>
            <li><span className="font-bold" style={strong}>5. 電池だけで起動するか試す：</span>ACアダプターを使っている場合は、単4形アルカリ乾電池2本で起動するかを確かめます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://faq.sega.jp/hc/ja/articles/360055223494', 'セガQ＆Aサイト「パワースイッチをONにしても起動できない。」')}（2026年12月26日確認）。セガの案内を順番に並べました。</p>
          <p className="text-sm mt-4" style={muted}>
            画面の明るさは保存されない仕様です。起動するたびに明るさが戻っても、故障ではありません。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />直らないゲームギアを売る場合の価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>動作品</th><th>ジャンク品（買取検索）</th><th>動作不良品の保証額</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ゲームギア"}</td><td className="text-sm">{"38,000円"}</td><td className="text-sm">{"1,500円（3.9%）"}</td><td className="text-sm">{"2,000円（5.3%）"}</td></tr>
                <tr><td className="font-bold text-sm">{"キッズギア"}</td><td className="text-sm">{"6,800円"}</td><td className="text-sm">{"5,000円（73.5%）"}</td><td className="text-sm">{"2,500円（36.8%）"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B2%E3%83%BC%E3%83%A0%E3%82%AE%E3%82%A2%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E5%93%81%20%E3%82%B2%E3%83%BC%E3%83%A0%E3%82%AE%E3%82%A2%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '同（ジャンク品）')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月26日確認）。かっこ内は動作品に対する割合で、当サイトの計算です。</p>
          <p className="text-sm mt-4" style={muted}>
            「ジャンク品」は買取検索に商品として登録されている価格、「動作不良品の保証額」は動作不良品の一覧に載っている金額です。2つは一致しないため、どちらが当てはまるかは申し込みの前に確かめます。
          </p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ゲームギアは動くかどうかの差が大きい：</span>動作品とジャンク品の差は36,500円です。電池とACアダプタの両方で試してから、動作不良品かどうかを判断します。</li>
            <li>・<span className="font-bold" style={strong}>キッズギアは差が小さい：</span>ジャンク品でも5,000円で、動作品との差は1,800円です。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの書き方：</span>電源は入るか、画面は映るか、音は出るかを分けて書きます。駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月26日確認）。1番目の判断方法は当サイトの補足です。</p>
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
            <Link href="/hardware/gamegear/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲームギアの買取価格</p>
              <p className="text-xs" style={muted}>カラー別・同梱版・ミクロの価格</p>
            </Link>
            <Link href="/knowledge/dreamcast-repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ドリームキャストの修理</p>
              <p className="text-xs" style={muted}>受付終了と症状別の確認</p>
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
