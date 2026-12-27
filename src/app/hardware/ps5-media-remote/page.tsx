import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS5のメディアリモコンの使い方と買取価格｜ペアリング手順・できること、駿河屋1,200円【2026年12月】";
const DESCRIPTION = "PS5のメディアリモコン（CFI-ZMR1）でできることとペアリングの手順を、PlayStation公式の製品ページと取扱説明書で確認しました。駿河屋の買取価格は1,200円です。PS4・PS3向けのリモコンの買取価格も比較しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps5 メディアリモコン", "ps5 リモコン", "メディアリモコン 設定", "cfi-zmr1j", "ps5 メディアリモコン 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/ps5-media-remote/' },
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
  { q: "PS5のメディアリモコンはいくらで売れますか？", a: "2026年12月27日の駿河屋の公式買取検索では1,200円でした。" },
  { q: "メディアリモコンの設定方法は？", a: "PS5のホーム画面から［設定］＞［周辺機器］＞［メディアリモコン］＞［メディアリモコンを設定］を選び、画面に従ってペアリングとテレビの設定をします。" },
  { q: "メディアリモコンでテレビは操作できますか？", a: "赤外線送信機を内蔵しており、対応するテレビの音量調整と電源の入切ができます。PS5のシステムソフトウェアのアップデートが必要な場合があると書かれています。" },
  { q: "1つのリモコンで複数のPS5を操作できますか？", a: "できません。取扱説明書には、1台のメディアリモコンで操作できるPS5は1台と書かれています。" },
  { q: "マイクボタンは使えますか？", a: "製品ページと取扱説明書では、マイクボタンは今後対応予定と記載されています（2026年12月27日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS5のメディアリモコンの使い方と買取価格", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: "PS5のメディアリモコン" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS5のメディアリモコン<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>できること・ペアリング手順・買取価格【2026年12月27日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS5のメディアリモコン（CFI-ZMR1）は、PS5の電源・メニュー・動画の再生と、対応するテレビの音量・電源を操作できるリモコンです。PS5の［設定］＞［周辺機器］＞［メディアリモコン］からペアリングします。2026年12月27日の駿河屋の買取価格は1,200円でした。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月27日（手順・仕様・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>PS5のメディアリモコンの買取価格は1,200円（駿河屋）です</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>できること：</span>PS5の電源オン・メニュー操作・再生操作、4つのアプリの起動、対応テレビの音量と電源の操作です。</li>
            <li>・<span className="font-bold" style={strong}>設定：</span>PS5の［設定］＞［周辺機器］＞［メディアリモコン］＞［メディアリモコンを設定］から行います。</li>
            <li>・<span className="font-bold" style={strong}>注意：</span>1台のリモコンで操作できるPS5は1台です。テレビを替えたら設定し直します。</li>
            <li>・<span className="font-bold" style={strong}>買取価格：</span>駿河屋では1,200円、PS4向けの他社製マルチリモコンは4,700円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="what">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />メディアリモコンでできること（公式の記載）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>内容</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"型番"}</td><td className="text-sm">{"CFI-ZMR1（駿河屋の登録はCFI-ZMR1J）"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5の操作"}</td><td className="text-sm">{"PS5本体の電源を入れる、メニューの操作、再生／一時停止・早送り・早戻し"}</td></tr>
                <tr><td className="font-bold text-sm">{"アプリ専用ボタン"}</td><td className="text-sm">{"PS5本体の電源がオフでも、ボタンひとつで4つのエンタテインメントアプリを起動できる（インターネット接続とPlayStationのアカウントが必要）"}</td></tr>
                <tr><td className="font-bold text-sm">{"テレビの操作"}</td><td className="text-sm">{"赤外線送信機を内蔵し、対応するテレビの音量調整と電源の入切ができる（PS5のシステムソフトウェアのアップデートが必要な場合がある）"}</td></tr>
                <tr><td className="font-bold text-sm">{"マイクボタン"}</td><td className="text-sm">{"今後対応予定と記載"}</td></tr>
                <tr><td className="font-bold text-sm">{"電源"}</td><td className="text-sm">{"単3乾電池2個"}</td></tr>
                <tr><td className="font-bold text-sm">{"大きさ"}</td><td className="text-sm">{"約45mm×145mm×26mm（幅×高さ×奥行、突起部を含まない）"}</td></tr>
                <tr><td className="font-bold text-sm">{"無線"}</td><td className="text-sm">{"2.4GHz帯"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/accessories/media-remote/', 'PlayStation公式「メディアリモコン」')}、{ext('https://manuals.playstation.net/document/pdf/CFI-ZMR1J-1.pdf', 'メディアリモコン（CFI-ZMR1）取扱説明書')}（2026年12月27日確認）。製品ページには、Disney+、Netflix、Spotify、YouTubeの商標表記があります。</p>
        </section>
        <section className="mb-12" id="setup">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS5とのペアリングの手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 電池を入れる：</span>背面のPUSHボタンを押してカバーを外し、単3乾電池2個を＋／－の向きどおりに入れ、カチッと音がするまでカバーを押し込みます。</li>
            <li><span className="font-bold" style={strong}>2. PS5で設定を開く：</span>PS5のホーム画面から［設定］＞［周辺機器］＞［メディアリモコン］＞［メディアリモコンを設定］を選びます。</li>
            <li><span className="font-bold" style={strong}>3. 画面に従ってペアリングとテレビの設定をする：</span>PS5とのペアリングのあと、テレビのリモコンとして使えるように設定します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://manuals.playstation.net/document/pdf/CFI-ZMR1J-1.pdf', 'メディアリモコン（CFI-ZMR1）取扱説明書')}（2026年12月27日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>1台につき1台：</span>1台のメディアリモコンで操作できるPS5は1台です。</li>
            <li>・<span className="font-bold" style={strong}>テレビを替えたとき：</span>使用するテレビを変える場合は、設定し直すよう書かれています。</li>
            <li>・<span className="font-bold" style={strong}>動作が不安定なとき：</span>電池が消耗すると正常に動作しなくなったり、動作距離が短くなったりするため、2個とも新しい電池に交換します。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://manuals.playstation.net/document/pdf/CFI-ZMR1J-1.pdf', 'メディアリモコン（CFI-ZMR1）取扱説明書')}（2026年12月27日確認）。</p>
        </section>
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />メディアリモコンと歴代リモコンの買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>商品名（駿河屋の記載）</th><th>区分</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PS5"}</td><td className="text-sm">{"メディアリモコン（CFI-ZMR1J）"}</td><td className="text-sm">{"SIE"}</td><td className="text-sm">{"1,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5"}</td><td className="text-sm">{"メディアリモコン用シリコンカバー"}</td><td className="text-sm">{"周辺機器"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4"}</td><td className="text-sm">{"BD・TV マルチリモコン for PS4"}</td><td className="text-sm">{"他社製"}</td><td className="text-sm">{"4,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS3"}</td><td className="text-sm">{"BD/DVDミニリモコン"}</td><td className="text-sm">{"他社製"}</td><td className="text-sm">{"2,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS3"}</td><td className="text-sm">{"BDリモートコントローラ（CECH-ZRC1J）"}</td><td className="text-sm">{"SIE"}</td><td className="text-sm">{"2,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS3"}</td><td className="text-sm">{"BDリモートコントローラ（CECH-ZR1J）"}</td><td className="text-sm">{"SIE"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS2"}</td><td className="text-sm">{"PSX用リモコン リモートコマンダー"}</td><td className="text-sm">{"PSX用"}</td><td className="text-sm">{"2,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Xbox One"}</td><td className="text-sm">{"メディアリモコン"}</td><td className="text-sm">{"Microsoft"}</td><td className="text-sm">{"2,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Xbox One"}</td><td className="text-sm">{"海外版 Media Remote"}</td><td className="text-sm">{"Microsoft"}</td><td className="text-sm">{"1,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Xbox 360"}</td><td className="text-sm">{"ユニバーサル メディア リモコン"}</td><td className="text-sm">{"Microsoft"}</td><td className="text-sm">{"350円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%A1%E3%83%87%E3%82%A3%E3%82%A2%E3%83%AA%E3%83%A2%E3%82%B3%E3%83%B3&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索（「メディアリモコン」）')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%AA%E3%83%A2%E3%82%B3%E3%83%B3&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索（「リモコン」）')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=BD%E3%83%AA%E3%83%A2%E3%83%BC%E3%83%88%E3%82%B3%E3%83%B3%E3%83%88%E3%83%AD%E3%83%BC%E3%83%A9&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索（「BDリモートコントローラ」）')}（2026年12月27日確認）。「区分」は駿河屋の商品名と型番から当サイトで分けたものです。「リモコン」の検索結果は421件あり、価格の高い順の上位60件に含まれたPlayStation向けの商品と、「BDリモートコントローラ」で検索したSIEの国内版を載せています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>PS5のメディアリモコン：</span>駿河屋の買取価格は1,200円でした。駿河屋の登録上の発売日は2020年11月12日です。</li>
            <li>・<span className="font-bold" style={strong}>PS4のリモコン：</span>PS4向けは他社製の「BD・TV マルチリモコン for PS4」が4,700円で、表の中で最も高い掲載価格でした。</li>
            <li>・<span className="font-bold" style={strong}>セットで売るか単品で売るか：</span>メディアリモコンはPS5本体の付属品ではないため、本体とは別の商品として査定されます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%A1%E3%83%87%E3%82%A3%E3%82%A2%E3%83%AA%E3%83%A2%E3%82%B3%E3%83%B3&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索（「メディアリモコン」）')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%AA%E3%83%A2%E3%82%B3%E3%83%B3&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索（「リモコン」）')}（2026年12月27日確認）。付属品の扱いは当サイトの整理で、各社の査定結果を保証するものではありません。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />メディアリモコンを売る前に確かめること</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 電池を抜く：</span>取扱説明書は、電池を使い切ったときや長期間使わないときは、液漏れを防ぐため電池を取り出すよう書いています。</li>
            <li><span className="font-bold" style={strong}>2. 外観を拭く：</span>乾いた柔らかい布で拭き、シンナー、ベンジン、アルコールは使わないよう書かれています。</li>
            <li><span className="font-bold" style={strong}>3. 本体側の登録：</span>1台のメディアリモコンで操作できるPS5は1台のため、買った人は自分のPS5で［メディアリモコンを設定］からペアリングし直します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://manuals.playstation.net/document/pdf/CFI-ZMR1J-1.pdf', 'メディアリモコン（CFI-ZMR1）取扱説明書')}（2026年12月27日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            PS5本体の付属品は<Link href="/knowledge/ps5-accessories/" style={linkStyle}>PS5の付属品一覧</Link>、本体の買取価格は<Link href="/hardware/ps5/" style={linkStyle}>PS5の買取価格</Link>で説明しています。
          </p>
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
            <Link href="/hardware/ps5/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体の相場</p>
            </Link>
            <Link href="/knowledge/ps5-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5の付属品一覧</p>
              <p className="text-xs" style={muted}>モデル別の内容物と買取価格</p>
            </Link>
            <Link href="/knowledge/ps5-external-ssd/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5の外付けSSDの使い方</p>
              <p className="text-xs" style={muted}>USB拡張ストレージとM.2 SSDの違い</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
