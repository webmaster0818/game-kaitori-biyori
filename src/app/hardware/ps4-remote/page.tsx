import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS4のリモコンは2種類｜HORIのBD/TVマルチリモコンとリモートコントローラーの違い・ペアリング方法・買取価格【2026年12月】";
const DESCRIPTION = "PS4で使えるリモコンとして、HORIの「BD/TV マルチリモコン」（PS4-051）と「リモートコントローラー」（PS4-089）の違いを公式の仕様で比較しました。ペアリング方法、反応しないときの確認、PS5で使えない点、買取価格も載せています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps4 リモコン", "ps4 リモコン 使い方", "ps4 リモコン ペアリング", "ps4-051", "ps4-089", "ps4 リモコン 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/ps4-remote/' },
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
  { q: "PS4に純正のリモコンはありますか？", a: "当サイトでは、ソニー・インタラクティブエンタテインメントが販売するPS4用リモコンの公式情報を確認できませんでした。PS4用としては、HORIの「BD/TV マルチリモコン」（PS4-051）と「リモートコントローラー」（PS4-089）があります。" },
  { q: "PS4のリモコンでゲームはできますか？", a: "できません。HORIの製品ページに、2機種ともゲームを操作することはできないと書かれています。ブルーレイディスクの再生、動画視聴アプリ、torne PlayStation®4の操作に使います。" },
  { q: "PS4のリモコンはPS5で使えますか？", a: "使えません。HORIの製品ページに、2機種ともPlayStation®5では使用できないと書かれています。PS5ではPS5用のメディアリモコンを使います。" },
  { q: "ペアリングのしかたを教えてください。", a: "PS4の［設定］→［周辺機器］→［Bluetooth機器］を開き、リモコンのSHAREボタンを押しながらPSボタンを約5秒以上長押しします。一覧に出る「Remote controller」を選ぶと完了です。PS4-051は、先にDEVICESボタンでPS4の操作モードに切り替えます。" },
  { q: "PS4のリモコンは売れますか？", a: "2026年12月29日の駿河屋の公式買取検索では、PS4-051が4,700円、PS4-089が3,800円でした。いずれもHORIの製品ページの本体価格を上回っていました。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS4のリモコン2種類の違いとペアリング方法", datePublished: '2026-12-29', dateModified: '2026-12-29', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "ハード別", href: '/' }, { name: "PS4のリモコン" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>周辺機器</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS4のリモコン<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>HORIの2機種の違い・ペアリング方法・反応しないときの確認と買取価格【2026年12月29日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS4で使えるリモコンとして、HORIは「BD/TV マルチリモコン for PlayStation®4」（PS4-051・2016年7月発売）と「リモートコントローラー for PlayStation®4」（PS4-089・2017年11月発売）を販売しています。テレビやAVアンプも操作したい場合はPS4-051、PS4だけを操作する場合はPS4-089が対象です。どちらもゲームの操作には使えず、PS5でも使えません。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月29日（仕様と価格はHORIの製品ページで、買取価格は駿河屋の公式買取検索で同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>テレビも操作するならPS4-051、PS4だけならPS4-089です</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>PS4-051：</span>PS4はBluetooth、テレビとAVアンプは赤外線で操作します。HORIの本体価格は4,378円（税込）です。</li>
            <li>・<span className="font-bold" style={strong}>PS4-089：</span>PS4だけを操作するリモコンです。テレビは操作できません。HORIの本体価格は3,278円（税込）です。</li>
            <li>・<span className="font-bold" style={strong}>共通：</span>ブルーレイディスクの再生、動画視聴アプリ、torne PlayStation®4を操作できます。ゲームは操作できず、PS5では使えません。</li>
            <li>・<span className="font-bold" style={strong}>買取価格：</span>駿河屋ではPS4-051が4,700円、PS4-089が3,800円でした（2026年12月29日確認）。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>HORIの製品ページには、いずれも「PS5動作確認×」「PlayStation®5では使用できません」と書かれています。PS5用のリモコンは<Link href="/hardware/ps5-media-remote/" style={linkStyle}>PS5のメディアリモコン</Link>で説明しています。</p>
        </section>

        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />HORIのPS4用リモコン2機種の違い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>BD/TV マルチリモコン</th><th>リモートコントローラー</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"型番・JAN"}</td><td className="text-sm">{"PS4-051／4961818026100"}</td><td className="text-sm">{"PS4-089／4961818027800"}</td></tr>
                <tr><td className="font-bold text-sm">{"発売"}</td><td className="text-sm">{"2016年7月"}</td><td className="text-sm">{"2017年11月"}</td></tr>
                <tr><td className="font-bold text-sm">{"本体価格（税込）"}</td><td className="text-sm">{"4,378円"}</td><td className="text-sm">{"3,278円"}</td></tr>
                <tr><td className="font-bold text-sm">{"操作できる機器"}</td><td className="text-sm">{"PS4・テレビ・AVアンプ"}</td><td className="text-sm">{"PS4のみ（テレビは操作できない）"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4との通信"}</td><td className="text-sm">{"Bluetooth"}</td><td className="text-sm">{"Bluetooth"}</td></tr>
                <tr><td className="font-bold text-sm">{"テレビ・AVアンプとの通信"}</td><td className="text-sm">{"赤外線"}</td><td className="text-sm">{"—"}</td></tr>
                <tr><td className="font-bold text-sm">{"電源"}</td><td className="text-sm">{"単4形乾電池2個（別売り）"}</td><td className="text-sm">{"単4形アルカリ乾電池2個（別売り）"}</td></tr>
                <tr><td className="font-bold text-sm">{"外形寸法"}</td><td className="text-sm">{"約235×45×22mm"}</td><td className="text-sm">{"約147×39×21mm"}</td></tr>
                <tr><td className="font-bold text-sm">{"質量"}</td><td className="text-sm">{"約110g"}</td><td className="text-sm">{"約60g（乾電池を除く）"}</td></tr>
                <tr><td className="font-bold text-sm">{"動作温度範囲"}</td><td className="text-sm">{"5〜35℃"}</td><td className="text-sm">{"0〜40℃"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5"}</td><td className="text-sm">{"使用できない"}</td><td className="text-sm">{"使用できない"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://hori.jp/products/p4/p4_bd_remote/", "HORI「BD/TV マルチリモコン for PlayStation®4」")}・{ext("https://hori.jp/products/p4/remote_controller/", "HORI「リモートコントローラー for PlayStation®4」")}（2026年12月29日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>PS4-051で操作できるテレビ：</span>ソニー、パナソニック、東芝、日立、三菱、ビクター、シャープ、パイオニア、サンヨーです。</li>
            <li>・<span className="font-bold" style={strong}>PS4-051で操作できるAVアンプ：</span>ソニー、DENON、ONKYO、パイオニア、ヤマハです。</li>
            <li>・<span className="font-bold" style={strong}>PS4-089の動画アプリ：</span>取扱説明書の対応表（2017年9月現在）には、torne PlayStation®4、YouTube、Amazon ビデオ、NETFLIX、アニマックス PLUS、Twitch、DMM.com、Huluが載っています。アプリによって対応するボタンが異なります。</li>
            <li>・<span className="font-bold" style={strong}>使えない機器：</span>PS4-089の取扱説明書には、PlayStation®Vita TV、PS3、PS2、初代PlayStation、PS oneでは使えないと書かれています。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>torne PlayStation®4は、nasneと組み合わせて使うテレビアプリです。nasneの機能の終了予定は<Link href="/hardware/nasne/" style={linkStyle}>nasneの買取価格と機能の終了予定</Link>で説明しています。</p>
        </section>
        <section className="mb-12" id="pair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS4とのペアリング方法</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. PS4の電源を入れる：</span>リモコンに単4形乾電池2本をセットしておきます。</li>
            <li><span className="font-bold" style={strong}>2. PS4の設定を開く：</span>ワイヤレスコントローラー（DUALSHOCK 4）で、ホーム画面の［設定］→［周辺機器］→［Bluetooth機器］を選びます。</li>
            <li><span className="font-bold" style={strong}>3. リモコンをペアリングモードにする：</span>リモコンのSHAREボタンを押しながら、PSボタンを約5秒以上長押しします。LEDインジケーターが点滅し、約60秒間ペアリングモードになります。</li>
            <li><span className="font-bold" style={strong}>4. PS4で選ぶ：</span>Bluetooth機器の一覧から「Remote controller」を選ぶと、ペアリングが完了します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://hori.jp/image/2017/11/manual-2.pdf", "HORI「リモートコントローラー for PlayStation®4」取扱説明書（PDF）")}（2026年12月29日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>PS4-051の場合：</span>先にDEVICESボタンでPS4の操作モードに切り替えてから、PSボタンとSHAREボタンを5秒以上長押しします（HORIのトラブルシューティング）。</li>
            <li>・<span className="font-bold" style={strong}>別のPS4に登録したとき：</span>PS4-089は、別のPS4に登録すると、もとのPS4への登録は無効になります。</li>
            <li>・<span className="font-bold" style={strong}>電源：</span>どちらかのボタンを押すとPS4の電源が入ります。PS4-089の取扱説明書には、電源を切る機能はないと書かれています。</li>
            <li>・<span className="font-bold" style={strong}>推奨のシステムソフトウェア：</span>PS4-089はVer.4.50以降、PS4-051はVer.3.15以降が推奨されています。</li>
          </ul>
        </section>
        <section className="mb-12" id="trouble">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />リモコンが反応しないときの確認</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>確かめること</th><th>HORIの案内</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"どの機器も動かない"}</td><td className="text-sm">{"乾電池の向きと残量"}</td><td className="text-sm">{"乾電池の＋−を確かめ、新しい乾電池に交換する。PS4の操作中は、PSボタンの長押しで画面に電池残量が出る"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4が動かない（PS4-051）"}</td><td className="text-sm">{"操作モード"}</td><td className="text-sm">{"DEVICESボタンでPS4の操作モードに切り替える"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4が動かない"}</td><td className="text-sm">{"システムソフトウェアとアプリ"}</td><td className="text-sm">{"PS4を最新のシステムソフトウェアにする。使っているアプリが対応表にあるか確かめる"}</td></tr>
                <tr><td className="font-bold text-sm">{"ペアリングできない"}</td><td className="text-sm">{"長押しの時間と周囲の電波"}</td><td className="text-sm">{"PSボタンとSHAREボタンを5秒以上長押しする。電波を妨げる機器が近くにないか確かめる"}</td></tr>
                <tr><td className="font-bold text-sm">{"ペアリングしたのに反応しない"}</td><td className="text-sm">{"PS4の登録"}</td><td className="text-sm">{"PS4に登録されているリモコンを削除し、もう一度ペアリングする"}</td></tr>
                <tr><td className="font-bold text-sm">{"途中で切れる"}</td><td className="text-sm">{"2台目のリモコン"}</td><td className="text-sm">{"リモコンは2台同時に接続できない。先に接続したリモコンの接続が解除される"}</td></tr>
                <tr><td className="font-bold text-sm">{"テレビが動かない（PS4-051）"}</td><td className="text-sm">{"受光部とメーカーの設定"}</td><td className="text-sm">{"受光部に向けて押す。障害物を取り除く。メーカーの設定をやり直す。反応しないボタンがあれば、同じメーカーの別の番号で設定する"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://hori.jp/image/2017/11/trouble_shooting.pdf", "HORI「BD/TV マルチリモコン for PlayStation®4」トラブルシューティング（PDF）")}・{ext("https://hori.jp/image/2017/11/manual-2.pdf", "「リモートコントローラー for PlayStation®4」取扱説明書（PDF）")}（2026年12月29日確認）。トラブルシューティングはPS4-051の資料です。</p>
          <p className="text-sm mt-4" style={muted}>DUALSHOCK 4が反応しない場合は、<Link href="/knowledge/ps4-controller-not-responding/" style={linkStyle}>PS4のコントローラーが反応しないときの対処</Link>で説明しています。</p>
        </section>
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS4用リモコンの買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（駿河屋の記載）</th><th>型番</th><th>買取価格</th><th>HORIの本体価格（税込）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"BD・TV マルチリモコン for PS4"}</td><td className="text-sm">{"PS4-051"}</td><td className="text-sm">{"4,700円"}</td><td className="text-sm">{"4,378円"}</td></tr>
                <tr><td className="font-bold text-sm">{"リモートコントローラー for PS4"}</td><td className="text-sm">{"PS4-089"}</td><td className="text-sm">{"3,800円"}</td><td className="text-sm">{"3,278円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>買取価格は、当サイトが2026年12月29日に駿河屋の公式買取検索で確認した価格です（「PS4 リモコン」とJANコードで検索）。状態による減額前の金額で、現在の価格とは異なる場合があります。本体価格はHORIの製品ページの表示です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の比較：</span>2機種とも、駿河屋の買取価格がHORIの製品ページの本体価格を上回っていました。HORIの製品ページには販売状況の記載がないため、当サイトでは新品の入手しやすさは確認できていません。</li>
            <li>・<span className="font-bold" style={strong}>売る前の確認：</span>電池カバーがそろっているか、各ボタンが反応するかを確かめます。電池は抜いてから送ります。</li>
            <li>・<span className="font-bold" style={strong}>PS5のリモコンとの比較：</span>PS5純正のメディアリモコン（CFI-ZMR1J）は、2026年12月27日の駿河屋で1,200円でした（<Link href="/hardware/ps5-media-remote/" style={linkStyle}>PS5のメディアリモコン</Link>）。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>PS4本体の価格は<Link href="/hardware/ps4/" style={linkStyle}>PS4の買取価格</Link>、型番ごとの違いは<Link href="/knowledge/ps4-models/" style={linkStyle}>PS4の型番の違い</Link>で説明しています。</p>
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
            <Link href="/hardware/ps5-media-remote/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5のメディアリモコン</p>
              <p className="text-xs" style={muted}>ペアリング手順と買取価格</p>
            </Link>
            <Link href="/hardware/nasne/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>nasneの買取価格</p>
              <p className="text-xs" style={muted}>torneと機能の終了予定</p>
            </Link>
            <Link href="/hardware/ps4/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4の買取価格</p>
              <p className="text-xs" style={muted}>型番別の相場</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
