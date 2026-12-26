import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "Switch 2の互換性｜遊べるSwitchソフトと使えない周辺機器・売る前の確認【2026年12月】";
const DESCRIPTION = "Switch 2の互換性を任天堂公式で確認しました。Switchソフトの多くは遊べますが、初代のJoy-Conが必要なソフトが10本あり、ドックやmicroSDカードは使えません。初代を売る前の確認も整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["switch2 互換性", "switch2 互換性 ソフト", "switch2 switch ソフト 遊べる", "switch2 互換性 周辺機器", "switch2 プロコン 使える"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch2-compatibility/' },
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
  { q: "Switchのソフトは全部Switch 2で遊べますか？", a: "全部ではありません。任天堂は、ハードウェアが異なるため一部のタイトルは完全な互換性を実現できないと説明しています。ソフトごとの対応状況は、任天堂の互換性のページで検索できます。" },
  { q: "SwitchのプロコンはSwitch 2で使えますか？", a: "使えます。無線で接続でき、USBケーブルで本体とつなぐと充電もできます。" },
  { q: "SwitchのmicroSDカードはSwitch 2で使えますか？", a: "従来のmicroSDカードは使えません。Switch 2は、microSD Expressカード専用です。" },
  { q: "リングフィット アドベンチャーはSwitch 2で遊べますか？", a: "初代のJoy-Conがあれば遊べます。リングコンやレッグバンドにJoy-Con 2をセットできないため、Switch 2だけでは遊べません。" },
  { q: "Switch 2を買ったら初代Switchは売ってもよいですか？", a: "よく遊ぶソフトが対応していて、初代のJoy-Conが必要なソフトを使わない場合は、手放しやすいと考えられます。売る前に、データの引っ越しと初期化を済ませてください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Switch 2とNintendo Switchの互換性", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "Switch 2の互換性" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Switch 2の互換性<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>遊べるソフト、初代のJoy-Conが必要なソフト、使えない周辺機器、初代を売る前の確認【2026年12月18日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Switch 2では、Nintendo Switchのソフトの多くを遊べますが、一部は対応していません。任天堂は、初代のJoy-Conが必要な自社ソフトとして10本を挙げています。周辺機器では、Proコントローラーは使えますが、ドックと、microSD Expressではない従来のmicroSDカードは使えません。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月18日（互換性・買取価格は同日に公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>手持ちのソフトと周辺機器を確認してから、初代を売るかどうかを決めます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>ソフト：</span>完全な互換性ではないため、ソフトごとに公式の検索で対応状況を確認します。</li>
            <li>・<span className="font-bold" style={strong}>Joy-Con：</span>初代のJoy-Conが必要な任天堂ソフトが10本あり、Switch 2の本体では充電できません。</li>
            <li>・<span className="font-bold" style={strong}>使えない周辺機器：</span>ドック、充電スタンド（フリーストップ式）、従来のmicroSDカードです。</li>
            <li>・<span className="font-bold" style={strong}>売る前：</span>データの引っ越しと初期化を済ませ、microSDカードを抜きます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>修理料金は参考価格で、交換箇所によって変わります。買取価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="soft">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ソフトの互換性：多くは遊べるが、完全な互換性ではない</h2>
          <p className="text-sm mt-4" style={muted}>
            Switch 2では、Nintendo Switchのパッケージ版・ダウンロード版のうち、対応するソフトを遊べます。ただし任天堂は、ハードウェアが異なるため、一部のタイトルは完全な互換性を実現できないと説明しています。
          </p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>対応状況は変わる：</span>今後の検証と更新で動作するタイトルが増える可能性がある一方、対応が遅れるものや、対応できないものもあるとされています。</li>
            <li>・<span className="font-bold" style={strong}>確認のしかた：</span>任天堂の互換性のページでソフト名を検索すると、対応状況を確認できます。</li>
            <li>・<span className="font-bold" style={strong}>検索に出ないソフト：</span>パッケージ版だけのソフトや、ニンテンドーeショップでの取り扱いが終わったソフトは、動作確認に問題があったものだけが検索結果に表示されます。</li>
            <li>・<span className="font-bold" style={strong}>遊べないと明記されたもの：</span>任天堂（米国）は、本体をゴーグルに差し込めないためNintendo Labo Toy-Con 04: VR Kitは遊べないとしています。動画アプリのニコニコ、ABEMA、Huluなども使えないものに挙げています（2025年6月5日時点の情報）。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.com/jp/hardware/switch2/compatibility/index.html', '任天堂「Nintendo Switchとの互換性について（ソフト）」')}（2026年12月18日確認）。パッケージ版・ダウンロード版の記載と、遊べないものの例は{ext('https://www.nintendo.com/us/gaming-systems/switch-2/transfer-guide/compatible-games/', '任天堂（米国）「Nintendo Switch Game Compatibility with Nintendo Switch 2」')}によります。</p>
        </section>
        <section className="mb-12" id="joycon">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />初代のJoy-Conが必要な任天堂ソフト10本（2026年12月18日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ソフト</th><th>初代のJoy-Conが必要になる範囲</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1-2-Switch"}</td><td className="text-sm">{"モーションIRカメラを使うミニゲーム"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nintendo Labo Toy-Con 01: Variety Kit"}</td><td className="text-sm">{"ソフト全体（本体をセットできないToy-Conがあり、本来の体験と異なる）"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nintendo Labo Toy-Con 02: Robot Kit"}</td><td className="text-sm">{"ソフト全体（Joy-Con 2をセットできない）"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nintendo Labo Toy-Con 03: Drive Kit"}</td><td className="text-sm">{"ソフト全体（画面スタンドに本体をセットできず、本来の体験と異なる）"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nintendo Switch Sports"}</td><td className="text-sm">{"レッグバンド専用モード「シュート対決」"}</td></tr>
                <tr><td className="font-bold text-sm">{"エブリバディ 1-2-Switch!"}</td><td className="text-sm">{"ミニゲーム「Joy-Conかくし」（必要に応じて）"}</td></tr>
                <tr><td className="font-bold text-sm">{"超おどる メイドインワリオ"}</td><td className="text-sm">{"モーションIRカメラを使うプチゲーム"}</td></tr>
                <tr><td className="font-bold text-sm">{"脳を鍛える大人のNintendo Switchトレーニング"}</td><td className="text-sm">{"「後出勝負テスト」「指計算」「指体操」"}</td></tr>
                <tr><td className="font-bold text-sm">{"ナビつき！ つくってわかる はじめてゲームプログラミング"}</td><td className="text-sm">{"「モーションIRカメラノードン」など一部の機能"}</td></tr>
                <tr><td className="font-bold text-sm">{"リングフィット アドベンチャー"}</td><td className="text-sm">{"ソフト全体（リングコンとレッグバンドにJoy-Con 2をセットできない）"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.com/jp/hardware/switch2/compatibility/index.html', '任天堂「Nintendo Switchとの互換性について（ソフト）」')}（2026年12月18日確認）。範囲の説明は公式の記載を当サイトで要約しています。</p>
          <p className="text-sm mt-4" style={muted}>
            これらのソフトを続けて遊ぶ場合は、初代のJoy-Conを売らずに残してください。Switch 2の本体ではJoy-Conを充電できないため、「Joy-Con 充電グリップ」や「Joy-Con 充電スタンド（2way）」などの周辺機器も必要です。初代の本体を残しておけば、本体で充電することもできます。
          </p>
        </section>
        <section className="mb-12" id="accessory">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />周辺機器の互換性と、手放してよいもの</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>Switchの周辺機器</th><th>Switch 2で使えるか（公式の記載）</th><th>本体を売るときの考え方（当サイトの整理）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Joy-Con"}</td><td className="text-sm">{"無線接続で使える。本体では充電できない"}</td><td className="text-sm">{"上の10本を遊ぶ場合は残す"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nintendo Switch Proコントローラー"}</td><td className="text-sm">{"無線接続で使える。USBケーブルで充電できる"}</td><td className="text-sm">{"そのまま使えるため、急いで売る必要はない"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパーファミコン・NINTENDO 64・メガドライブのコントローラー"}</td><td className="text-sm">{"無線接続で使える。USBケーブルで充電できる"}</td><td className="text-sm">{"そのまま使える"}</td></tr>
                <tr><td className="font-bold text-sm">{"ファミリーコンピュータ コントローラー"}</td><td className="text-sm">{"無線接続で使える。本体では充電できない"}</td><td className="text-sm">{"充電スタンドなどが必要"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームキューブ コントローラ接続タップ"}</td><td className="text-sm">{"使える"}</td><td className="text-sm">{"そのまま使える"}</td></tr>
                <tr><td className="font-bold text-sm">{"ACアダプター"}</td><td className="text-sm">{"本体の充電はできるが、TVモードでは使えない"}</td><td className="text-sm">{"本体の付属品のため、本体と一緒に売る"}</td></tr>
                <tr><td className="font-bold text-sm">{"ドック"}</td><td className="text-sm">{"使えない"}</td><td className="text-sm">{"本体の付属品のため、本体と一緒に売る"}</td></tr>
                <tr><td className="font-bold text-sm">{"付属のHDMIケーブル"}</td><td className="text-sm">{"規格が異なり対応していない"}</td><td className="text-sm">{"本体の付属品のため、本体と一緒に売る"}</td></tr>
                <tr><td className="font-bold text-sm">{"充電スタンド（フリーストップ式）"}</td><td className="text-sm">{"使えない"}</td><td className="text-sm">{"使わない場合は売却の候補"}</td></tr>
                <tr><td className="font-bold text-sm">{"microSDカード"}</td><td className="text-sm">{"使えない（microSD Express専用）"}</td><td className="text-sm">{"売る前に必ず抜く。写真や動画は先に保存する"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.com/jp/hardware/switch2/compatibility/accessories.html', '任天堂「Nintendo Switchとの互換性について（周辺機器）」')}（2026年12月18日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            付属品が欠けると査定額が下がることがあります。セット内容は<Link href="/knowledge/switch-accessories/" style={linkStyle}>Switchの付属品</Link>で確認できます。
          </p>
        </section>
        <section className="mb-12" id="keep">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />初代Switchを売る前に確認すること</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 手持ちのソフトの対応状況を調べる：</span>よく遊ぶソフトを公式の検索で確認します。問題のあるソフトが残る場合は、本体を手元に置く選択肢もあります。</li>
            <li><span className="font-bold" style={strong}>2. 初代のJoy-Conが必要なソフトを確認する：</span>上の表の10本に当てはまる場合は、充電の手段も含めて考えます。</li>
            <li><span className="font-bold" style={strong}>3. ユーザーとセーブデータを引っ越す：</span>本体を初期化すると、本体内のデータはすべて消えます。先に<Link href="/knowledge/switch-data-transfer/" style={linkStyle}>データ移行</Link>を済ませます。</li>
            <li><span className="font-bold" style={strong}>4. microSDカードを抜いて初期化する：</span>手順は<Link href="/knowledge/data-delete/" style={linkStyle}>売る前のデータ消去</Link>にまとめています。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/switch/disposal/index.html', '任天堂「Nintendo Switchの譲渡/廃棄について」')}（2026年12月18日確認）。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>初代の機種</th><th>ゲオ宅配の買取価格（動作品）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"有機ELモデル"}</td><td className="text-sm">{"25,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch（通常モデル）"}</td><td className="text-sm">{"15,000〜17,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Lite"}</td><td className="text-sm">{"15,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=Nintendo%20Switch%20%E6%9C%AC%E4%BD%93', 'ゲオ宅配買取の買取価格検索')}（2026年12月18日確認・通常の色の価格）。付属品・状態による減額前の金額です。</p>
          <p className="text-sm mt-4" style={muted}>
            Switch 2で遊べるソフトは、本体を買い替えても売る必要はありません。遊び終えたソフトだけを手放す場合は、<Link href="/software/high-value/" style={linkStyle}>ゲームソフトの買取価格</Link>で相場を確認できます。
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
            <Link href="/hardware/switch/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchの買取</p>
              <p className="text-xs" style={muted}>機種別の買取価格</p>
            </Link>
            <Link href="/knowledge/switch-data-transfer/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchのデータ移行</p>
              <p className="text-xs" style={muted}>引っ越しの手順と注意点</p>
            </Link>
            <Link href="/knowledge/switch2-key-card/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switch 2のキーカード</p>
              <p className="text-xs" style={muted}>通常のソフトとの違いと売却</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
