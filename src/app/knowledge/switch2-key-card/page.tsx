import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "Switch 2のキーカードとは？仕組みと買取価格｜駿河屋のキーカード64件を集計・ゲオと比較【2026年12月15日】";
const DESCRIPTION = "Nintendo Switch 2の「キーカード」の仕組みを任天堂公式で確認し、駿河屋の買取検索に出るキーカードのソフト64件を2026年12月15日に集計しました。買取価格の中央値、必要な空き容量、ゲオとの価格比較を掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["switch2 キーカード", "スイッチ2 キーカード", "キーカード 買取", "switch2 キーカード 売る", "キーカード 仕組み"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch2-key-card/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月15日';
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 駿河屋 買取検索 category=2「キーカード」65件（うちXbox 1件を除く64件）の商品ページ備考を 2026-12-15 2〜3時台に全件取得、ゲオ宅配の価格検索は同時刻に8タイトル

const faqs = [
  { q: "Switch 2のキーカードとは何ですか？", a: "任天堂の説明では、キーカードはゲームデータが保存されていないゲームカードです。はじめてゲームを起動するときにインターネットからデータをダウンロードし、その後は通常のゲームカードと同じように本体に差し込んで遊びます。" },
  { q: "キーカードのソフトは買取してもらえますか？", a: "買取の対象です。2026年12月15日時点で、駿河屋の買取検索ではキーカードのSwitch 2ソフトが64件表示され、発売済み46件のうち39件に買取価格が掲載されていました。ゲオ宅配買取でも同名のSwitch 2ソフトに価格が掲載されています。" },
  { q: "キーカードのソフトの買取価格はいくらですか？", a: "駿河屋で価格が掲載されていた39件の中央値は2,200円で、最低1,000円・最高4,500円でした（2026年12月15日確認）。真・三國無双 ORIGINSは駿河屋4,400円・ゲオ3,500円、ペルソナ3 リロードは両社とも3,500円です。" },
  { q: "キーカードは別の本体でも遊べますか？", a: "遊べます。任天堂の説明では、別の本体でも最初と同じ手順で、キーカードを差し込んでデータをダウンロードすれば使えます。" },
  { q: "キーカードを売った後、本体のデータはどうなりますか？", a: "ダウンロードしたゲームデータは本体に残ります。キーカードが無いとそのソフトは起動できないため、容量を空けたい場合は本体のデータ管理から消去してください。" },
];

export default function Switch2KeyCardPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Switch 2のキーカードとは？仕組みと買取価格の集計", datePublished: '2026-12-15', dateModified: '2026-12-15', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "買取の基礎知識", href: '/' }, { name: "Switch 2のキーカード" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>公式情報と買取価格</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Switch 2のキーカードとは<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>仕組み・キーカードのソフト64件の買取価格と空き容量【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Nintendo Switch 2の「キーカード」は、ゲームデータを持たず、起動のための鍵だけが入ったゲームカードです。はじめて遊ぶときにデータをダウンロードし、その後は通常のゲームカードと同じように差し込んで遊びます。本ページでは任天堂公式の説明に加え、駿河屋の買取検索に表示されるキーカードのソフト64件を当サイトで集計し、ゲオの価格と比べました。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（任天堂公式「『キーカード』について」・駿河屋公式の買取検索と商品ページ・ゲオ宅配買取の「買取価格検索」で同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：キーカードのソフトも通常のソフトと同じく買取の対象です</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>仕組み：</span>キーカードにはゲームデータが入っておらず、初回の起動時にダウンロードします。2回目以降は差し込むだけで遊べます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>買取価格：</span>駿河屋の発売済みのキーカード46件のうち39件に価格があり、中央値は2,200円（1,000〜4,500円）でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲオとの比較：</span>8本を比べると、5本は駿河屋が100〜900円高く、3本は同額でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>空き容量：</span>ダウンロードに必要な容量は0.7GBから90GBまで幅があり、64件の中央値は16.65GBでした。</li>
          </ul>
        </section>

        <section className="mb-12" id="what">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />「キーカード」とは：公式の説明</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>中身：</span>「キーカード」にはゲームデータが保存されていません。はじめて起動するときにインターネットを通じてゲームデータをダウンロードします。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>2回目以降：</span>同じ本体なら、通常のゲームカードと同じように差し込むだけで遊べます。インターネット接続も不要です（オンライン対戦などを除く）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>別の本体：</span>別の本体でも、最初と同じ手順（差し込み→ダウンロード）で使えます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>空き容量：</span>必要な空き容量はパッケージ下部に記載されています。Nintendo Switch 2で使えるSDカードは「microSD Expressカード」だけです。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.nintendo.com/jp/games/switch2/key-card/index.html", "任天堂「『キーカード』について｜Nintendo Switch 2」")}（{CHECKED}確認）。microSD Expressカードの買取価格と選び方は<Link href="/knowledge/microsd-express/" style={linkStyle}>microSD Expressカードの解説</Link>にまとめています。</p>
        </section>

        <section className="mb-12" id="count">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />駿河屋の買取検索で見たキーカードのソフト（64件の集計）</h2>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>駿河屋の買取検索（ゲーム）で「キーカード」と検索すると、{CHECKED}時点でNintendo Switch 2ソフトが64件表示されました。当サイトで64件すべての商品ページを開き、備考に「本作のパッケージ版は『キーカード』での販売となります」と書かれていることを確認したうえで集計しています。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>区分</th><th>件数</th><th>買取価格</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">発売済み</td><td className="text-sm">46件</td><td className="text-sm">価格掲載39件（中央値2,200円・最低1,000円・最高4,500円）／メールにてお見積7件</td></tr>
                <tr><td className="text-sm font-bold">発売前（2027年1〜3月発売予定・発売日未定）</td><td className="text-sm">18件</td><td className="text-sm">18件すべて「メールにてお見積」</td></tr>
                <tr><td className="text-sm font-bold">ダウンロードに必要な空き容量（64件）</td><td className="text-sm">—</td><td className="text-sm">中央値16.65GB・最小0.7GB・最大90GB。50GB以上は11件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%AD%E3%83%BC%E3%82%AB%E3%83%BC%E3%83%89", "駿河屋 買取検索（ゲーム）「キーカード」")}と各商品ページの備考（{CHECKED}確認・件数・中央値は当サイトの集計）。駿河屋の価格は状態の良い品の買取価格で、「メールにてお見積」は価格が掲載されていない商品です。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />キーカードのソフトの買取価格（ゲオ・駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ソフト（Switch 2版）</th><th>駿河屋</th><th>ゲオ宅配の最高価格</th><th>必要な空き容量</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">真・三國無双 ORIGINS</td><td className="text-sm">4,400円</td><td className="text-sm">3,500円</td><td className="text-sm">27GB</td></tr>
                <tr><td className="text-sm font-bold">ドラゴンボール Sparking! ZERO</td><td className="text-sm">4,000円</td><td className="text-sm">4,000円</td><td className="text-sm">25GB</td></tr>
                <tr><td className="text-sm font-bold">ペルソナ3 リロード</td><td className="text-sm">3,500円</td><td className="text-sm">3,500円</td><td className="text-sm">30GB</td></tr>
                <tr><td className="text-sm font-bold">FINAL FANTASY VII REMAKE INTERGRADE</td><td className="text-sm">2,000円</td><td className="text-sm">2,000円</td><td className="text-sm">90GB</td></tr>
                <tr><td className="text-sm font-bold">メタファー：リファンタジオ</td><td className="text-sm">2,000円</td><td className="text-sm">1,500円</td><td className="text-sm">60GB</td></tr>
                <tr><td className="text-sm font-bold">ドラゴンクエストVII Reimagined</td><td className="text-sm">1,900円</td><td className="text-sm">1,500円</td><td className="text-sm">7GB</td></tr>
                <tr><td className="text-sm font-bold">It Takes Two</td><td className="text-sm">1,800円</td><td className="text-sm">1,500円</td><td className="text-sm">38GB</td></tr>
                <tr><td className="text-sm font-bold">龍が如く 極2</td><td className="text-sm">1,100円</td><td className="text-sm">1,000円</td><td className="text-sm">36GB</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>8本のうち5本は駿河屋が100〜900円高く、3本は同額でした（当サイトの比較）。ゲオの買取価格検索でも、8本とも「Nintendo Switch 2」の区分で価格が掲載されていました。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%AD%E3%83%BC%E3%82%AB%E3%83%BC%E3%83%89", "駿河屋 買取検索（ゲーム）「キーカード」")}、ゲオ宅配買取「買取価格検索」で各ソフト名を検索した結果（いずれも{CHECKED}確認）。ゲオは、商品の状態・在庫状況・更新のタイミングにより価格が変動する可能性があると案内しています。</p>
        </section>

        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />キーカードを売る前に確認すること</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>カード本体とケース：</span>キーカードは本体に差し込んでゲームを起動する仕組みのため、カードが無いとソフトとして売れません。売るときはカードとケースをそろえます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本体に残ったデータ：</span>ダウンロードしたゲームデータは本体側に残ります。本体の空き容量を空けたい場合は、データ管理からソフトのデータを消去します。本体も売る場合の手順は<Link href="/knowledge/data-delete/" style={linkStyle}>ゲーム機のデータ消去</Link>をご覧ください。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>発売前・発売直後のソフト：</span>駿河屋では発売前の18件はすべて「メールにてお見積」でした。価格が出ていない場合は、価格の掲載を待つか、ゲオなど他社の価格と比べてから申し込みます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>キーカードかどうかの確認：</span>駿河屋では、キーカードのソフトの商品ページの備考に「本作のパッケージ版は『キーカード』での販売となります」と記載されています。</li>
          </ul>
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
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>関連記事</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/hardware/switch2/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Nintendo Switch 2の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体の買取価格の比較</p>
            </Link>
            <Link href="/knowledge/microsd-express/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>microSD Expressカード</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>Switch 2で使えるSDカード</p>
            </Link>
            <Link href="/knowledge/virtual-game-card/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>バーチャルゲームカード</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>ダウンロード版の貸し借り</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
