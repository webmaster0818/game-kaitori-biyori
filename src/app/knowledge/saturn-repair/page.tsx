import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "セガサターンの修理はできる？受付の終了日と機種別の確認・買取価格【2026年12月】";
const DESCRIPTION = "セガサターン本体のセガの有償修理は2007年9月28日で終了しています。Vサターン・ハイサターンの扱い、修理の前に確かめる項目、動作品11,000円・ジャンク品500円など3機種の買取価格をまとめました。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["セガサターン 修理", "セガサターン 故障", "セガサターン 読み込まない", "セガサターン 電池", "セガサターン ジャンク 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/saturn-repair/' },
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
  { q: "セガサターンはセガで修理できますか？", a: "できません。本体の有償修理は、2007年9月28日の到着受付分で終了したとセガが発表しています。" },
  { q: "Vサターンやハイサターンも修理は終わっていますか？", a: "セガの告知に書かれているのは、セガサターンとドリームキャストの本体、本体付属の周辺部品です。Vサターンは日本ビクター、ハイサターンは日立の製品で、当サイトでは2機種の修理の案内を確認できていません。" },
  { q: "セーブデータが消えてしまいます。", a: "本体の内蔵RAMに保存している場合は、電池の状態を確かめます。仕様表の付属品には、リチウム電池（CR2032）が載っています。" },
  { q: "セガサターンを使える室温はありますか？", a: "セガの仕様表では、温度5〜35度、湿度20〜80％で、結露がないことと書かれています。" },
  { q: "動かないセガサターンは売れますか？", a: "駿河屋の買取検索ではジャンク品が500円、動作不良品の一覧では100円です（2026年12月26日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "セガサターンの修理の受付状況と確認すること", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "セガサターンの修理" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            セガサターンの修理はできる？<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>受付の終了日、Vサターンとの違い、壊れた本体の買取価格【2026年12月26日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            セガによるセガサターン本体の有償修理は、2007年9月28日の到着受付分で終了しています。直らない本体は、ジャンク品や動作不良品として売ることができ、価格はセガサターン・Vサターン・ハイサターンで異なります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月26日（買取価格は同日に駿河屋の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>メーカー修理は終了済みです。機種と電池を確かめたうえで、使い続けるか売るかを選びます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>セガの修理：</span>2007年9月28日到着受付分で終了しています。</li>
            <li>・<span className="font-bold" style={strong}>Vサターン・ハイサターン：</span>発売元が別の会社で、セガの告知の対象には書かれていません。</li>
            <li>・<span className="font-bold" style={strong}>データが残らない：</span>内蔵電池の状態を確かめます。電池切れは減額の対象です。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋のジャンク品は、セガサターン500円、Vサターン1,200円、ハイサターン4,600円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="end">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />セガサターンの修理の受付状況</h2>
          <p className="text-sm mt-4" style={muted}>
            セガは、セガサターン本体の有償修理を2007年9月28日の到着受付分で終了したと発表しています。本体に付属する周辺部品も、同じ日で終了しました。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>発売した会社</th><th>修理の受付</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"セガサターン（グレー・ミストグレー）"}</td><td className="text-sm">{"セガ"}</td><td className="text-sm">{"2007年9月28日到着受付分で終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"Vサターン"}</td><td className="text-sm">{"日本ビクター"}</td><td className="text-sm">{"セガの告知に記載なし（当サイトで受付の案内を確認できていません）"}</td></tr>
                <tr><td className="font-bold text-sm">{"ハイサターン・ゲーム＆カーナビ ハイサターン"}</td><td className="text-sm">{"日立"}</td><td className="text-sm">{"セガの告知に記載なし（同上）"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://web.archive.org/web/20071113202645/http://sega.jp/topics/070330_1/home.shtml', 'セガ「『セガサターン』『Dreamcast』有償修理終了のお知らせ」（2007年10月1日・Internet Archiveの保存版）')}、{ext('https://web.archive.org/web/20070602064828/http://sega.jp/archive/segahard/ss/data.html', 'セガハード大百科「セガサターン 各種データ」（Internet Archiveの保存版）')}（2026年12月26日確認）。セガの公式サイトの当時のページを、保存版で確認しました。</p>
          <p className="text-sm mt-4" style={muted}>
            セガの告知の対象は、セガサターン本体、ドリームキャスト本体、両機種の本体付属周辺部品の3つです。見た目が似たVサターンとハイサターンは発売元が別の会社のため、告知の対象に含まれるとは書かれていません。
          </p>
        </section>
        <section className="mb-12" id="check">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理を考える前に確かめること</h2>
          <p className="text-sm mt-4" style={muted}>
            セガサターンの故障時の案内は、セガの公式ページの保存版では見つかりませんでした。次の項目は、セガが公開していた仕様をもとに、当サイトで確認の順番に並べたものです。
          </p>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 電源コードとAVケーブル：</span>付属品は電源コード、ステレオAVケーブル、コントロールパッドです。いったん抜いて、奥まで差し込み直します。</li>
            <li><span className="font-bold" style={strong}>2. 使う場所の温度と湿度：</span>使用環境は温度5〜35度、湿度20〜80％で、結露がないことが条件です。寒い部屋から移した直後は、すぐに電源を入れずに置いておきます。</li>
            <li><span className="font-bold" style={strong}>3. ディスクの種類：</span>ソフトは直径12cmの専用CD-ROMです。別のソフトでも読み込まないかを確かめ、1本だけならディスクの傷や汚れを疑います。</li>
            <li><span className="font-bold" style={strong}>4. 国内版か海外版か：</span>駿河屋の買取検索では、海外版の本体に「国内ソフト使用不可」と書かれています。中古で手に入れた本体は、国内版かどうかを確かめます。</li>
            <li><span className="font-bold" style={strong}>5. セーブデータ：</span>本体の内蔵RAMに残っているデータと、パワーメモリーに保存したデータのどちらかを確かめます（下の表）。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://web.archive.org/web/20070602064828/http://sega.jp/archive/segahard/ss/data.html', 'セガハード大百科「セガサターン 各種データ」（Internet Archiveの保存版）')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%BB%E3%82%AC%E3%82%B5%E3%82%BF%E3%83%BC%E3%83%B3%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（2026年12月26日確認）。順番と、ディスクを替えて試す手順は当サイトの補足です。</p>
        </section>
        <section className="mb-12" id="save">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />セーブデータの保存先と電池</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>保存先</th><th>容量</th><th>確認しておくこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"本体の内蔵RAM"}</td><td className="text-sm">{"256Kビット"}</td><td className="text-sm">{"仕様表の付属品にリチウム電池（CR2032）がある。駿河屋の減額基準では、ゲーム機本体の内蔵電池切れは減額の対象"}</td></tr>
                <tr><td className="font-bold text-sm">{"パワーメモリー（別売り・当時4,800円）"}</td><td className="text-sm">{"4Mビット（内蔵RAMの16倍）"}</td><td className="text-sm">{"本体とは別の商品。本体だけを売る場合は、差したままにしない"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://web.archive.org/web/20070602064828/http://sega.jp/archive/segahard/ss/data.html', 'セガハード大百科「セガサターン 各種データ」（Internet Archiveの保存版）')}、{ext('https://web.archive.org/web/20070311082324/http://www.sega.jp/archive/segahard/ss/memory.html', '同「パワーメモリー」')}、{ext('https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html', '駿河屋「減額基準リスト」')}（2026年12月26日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            起動はするもののセーブデータが残らない、という場合は、修理に出す前に電池の状態を確かめます。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />直らないセガサターンを売る場合の価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>動作品</th><th>ジャンク品（買取検索）</th><th>動作不良品の保証額</th><th>ジャンク品の割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"セガサターン"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"100円"}</td><td className="text-sm">{"4.5%"}</td></tr>
                <tr><td className="font-bold text-sm">{"Vサターン（RG-JX1）"}</td><td className="text-sm">{"27,000円"}</td><td className="text-sm">{"1,200円"}</td><td className="text-sm">{"200円"}</td><td className="text-sm">{"4.4%"}</td></tr>
                <tr><td className="font-bold text-sm">{"ハイサターン（MMP-1）"}</td><td className="text-sm">{"70,000円"}</td><td className="text-sm">{"4,600円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"6.6%"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%BB%E3%82%AC%E3%82%B5%E3%82%BF%E3%83%BC%E3%83%B3%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E5%93%81%20%E3%82%BB%E3%82%AC%E3%82%B5%E3%82%BF%E3%83%BC%E3%83%B3%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '同（ジャンク品）')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月26日確認）。割合は動作品に対するジャンク品の価格で、当サイトの計算です。ジャンク品の型番の記載がないため、動作品は前期の型番で比べています。</p>
          <p className="text-sm mt-4" style={muted}>
            「ジャンク品」は買取検索に商品として登録されている価格、「動作不良品の保証額」は動作不良品の一覧に載っている金額です。2つは一致しないため、どちらが当てはまるかは申し込みの前に確かめます。
          </p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>機種を確かめてから申し込む：</span>ジャンク品でも、セガサターンは500円、ハイサターンは4,600円と差があります。本体のロゴと型番を見て、機種名を書きます。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの書き方：</span>駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月26日確認）。1番目は当サイトの補足です。</p>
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
            <Link href="/hardware/saturn/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>セガサターンの買取価格</p>
              <p className="text-xs" style={muted}>本体・スケルトン・周辺機器の価格</p>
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
