import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS5のコントローラー（DualSense）の接続方法｜USB・無線のペアリング手順、PC・スマホとの接続、つながらないときのリセット【2026年12月】";
const DESCRIPTION = "PS5のコントローラー（DualSense）をPS5やPC・スマホに接続する手順を、PlayStation公式サポートで確認してまとめました。2台目の無線ペアリング、4つのスロットの切り替え、リセットの方法と、駿河屋の買取価格も載せています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps5 コントローラー 接続", "dualsense ペアリング", "ps5 コントローラー ペアリング", "dualsense pc 接続", "ps5 コントローラー つながらない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps5-controller-pairing/' },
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
  { q: "PS5のコントローラーはどうやって接続しますか？", a: "PS5の電源を入れ、付属のUSBケーブルでコントローラーを本体につないでPSボタンを押します。ライトバーが点滅したあと、プレーヤーランプが点灯すれば完了です。" },
  { q: "ケーブルなしで2台目をつなげますか？", a: "つなげます。1台目で［設定］＞［周辺機器］＞［全般］＞［Bluetooth機器］を開き、2台目のクリエイトボタンとPSボタンを同時に長押しして、画面に出たコントローラーを選びます。" },
  { q: "DualSenseをPCやスマホにつなげますか？", a: "つなげます。クリエイトボタンを押しながらライトバーが点滅するまでPSボタンを押し続け、機器のBluetooth一覧から選びます。Windows 10（64ビット版）・Windows 11・macOS Big Sur 11.3・iOS 14.5・Android 12以降に対応しています。" },
  { q: "いくつの機器を登録できますか？", a: "1台のコントローラーに最大4つのペアリングを登録できます。PSボタンと△○×□のいずれかを押して切り替えます。" },
  { q: "つながらないときはどうすればよいですか？", a: "PS5の電源を切り、背面のリセットボタンを細いもので5秒以上押してから、USBケーブルでPS5につないでPSボタンを押します。" },
  { q: "DualSenseはいくらで売れますか？", a: "2026年12月28日の駿河屋の公式買取検索では、ホワイトのCFI-ZCT1Jが3,800円、CFI-ZCT2Jが5,200円、DualSense Edgeが16,000円でした。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS5のコントローラー（DualSense）の接続方法", datePublished: '2026-12-28', dateModified: '2026-12-28', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "お役立ち", href: '/' }, { name: "PS5のコントローラーの接続" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS5のコントローラー（DualSense）の接続方法<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>PS5・PC・スマホとのペアリング手順とリセット【2026年12月28日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS5のコントローラー（DualSense）は、PS5の電源を入れた状態で付属のUSBケーブルで本体につなぎ、PSボタンを押すとペアリングされます。2台目以降は［設定］＞［周辺機器］＞［全般］＞［Bluetooth機器］から無線でペアリングできます。PC・スマホには、クリエイトボタンを押しながらPSボタンを長押ししてBluetoothで接続します。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月28日（手順と買取価格は同日にPlayStation公式サポートと駿河屋で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>PS5への最初の接続は、USBケーブルでつないでPSボタンを押すだけです</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>PS5に初めてつなぐ：</span>PS5の電源を入れ、付属のUSBケーブルでコントローラーを本体につなぎ、PSボタンを押します。ライトバーが点滅したあと、プレーヤーランプが点灯すれば完了です。</li>
            <li>・<span className="font-bold" style={strong}>2台目を無線でつなぐ：</span>1台目のコントローラーで［設定］＞［周辺機器］＞［全般］＞［Bluetooth機器］を開き、2台目のクリエイトボタンとPSボタンを同時に長押しします。</li>
            <li>・<span className="font-bold" style={strong}>PC・スマホにつなぐ：</span>クリエイトボタンを押しながら、ライトバーが点滅するまでPSボタンを押し続け、機器のBluetooth一覧から選びます。</li>
            <li>・<span className="font-bold" style={strong}>つながらないとき：</span>PS5の電源を切り、背面のリセットボタンを細いもので5秒以上押してから、USBケーブルでPS5につないでPSボタンを押します。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>手順はPlayStation公式サポートの記載を当サイトでまとめたものです。画面の項目名は、PS5のシステムソフトウェアのバージョンによって異なる場合があります。</p>
        </section>

        <section className="mb-12" id="ps5">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS5とペアリングする手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. PS5の電源を入れる：</span>PS5の電源が入っていることを確認します。</li>
            <li><span className="font-bold" style={strong}>2. USBケーブルでつなぐ：</span>同梱のUSBケーブルを使って、コントローラーを本体に接続します。</li>
            <li><span className="font-bold" style={strong}>3. PSボタンを押す：</span>コントローラーの電源が切れている場合はPSボタンを押します。ライトバーが点滅したあと、プレーヤーランプが点灯します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/ja-jp/support/hardware/dualsense-controller-support/", "PlayStation公式「DualSense ワイヤレスコントローラーを接続する方法」")}（2026年12月28日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>別のPS5で使うとき：</span>コントローラーを他の本体で使うときは、その本体とペアリングし直す必要があります。</li>
            <li>・<span className="font-bold" style={strong}>同時に使える台数：</span>コントローラーは最大4台まで同時に使えます。PSボタンを押すと、プレーヤーごとにカラーが割り当てられます。</li>
            <li>・<span className="font-bold" style={strong}>再接続：</span>PS5に再接続するときは、USBケーブルでPS5につないでからPSボタンを押し、その後ケーブルを外すと無線で使えます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/ja-jp/support/hardware/dualsense-controller-support/", "PlayStation公式「DualSense ワイヤレスコントローラーを接続する方法」")}（2026年12月28日確認）。再接続の記載は{ext("https://www.playstation.com/ja-jp/support/hardware/pair-dualsense-controller-bluetooth/", "PlayStation公式「PC／Mac／モバイル機器でDualSense ワイヤレスコントローラーを使用する方法」")}によります。</p>
        </section>
        <section className="mb-12" id="second">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />2台目のコントローラーを無線でつなぐ手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ケーブルを外す：</span>2台目（コントローラー2）にUSBケーブルがつながっている場合は外します。</li>
            <li><span className="font-bold" style={strong}>2. ランプを消す：</span>コントローラー2のプレーヤーランプが点灯していれば、消灯するまでPSボタンを長押しします。</li>
            <li><span className="font-bold" style={strong}>3. 設定を開く：</span>1台目（コントローラー1）で、ホーム画面から［設定］＞［周辺機器］＞［全般］＞［Bluetooth機器］の順に移動します。</li>
            <li><span className="font-bold" style={strong}>4. 2台目を検出させる：</span>コントローラー2のクリエイトボタンとPSボタンを同時に長押しします。ライトバーが点滅し、コントローラー2が画面に表示されます。</li>
            <li><span className="font-bold" style={strong}>5. 選んでユーザーを決める：</span>コントローラー1で画面のコントローラー2を選び、ユーザーを選択します。ライトバーが点滅したあと、プレーヤーランプが点灯すれば完了です。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/ja-jp/support/hardware/dualsense-controller-support/", "PlayStation公式「DualSense ワイヤレスコントローラーを接続する方法」")}（2026年12月28日確認）。</p>
        </section>
        <section className="mb-12" id="slot">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS5・PC・スマホを切り替えて使う（4つのスロット）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>スロット</th><th>使うボタン（PSボタンと同時に押す）</th><th>プレーヤーランプ</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"スロット1"}</td><td className="text-sm">{"△ボタン"}</td><td className="text-sm">{"1つ点灯"}</td></tr>
                <tr><td className="font-bold text-sm">{"スロット2"}</td><td className="text-sm">{"○ボタン"}</td><td className="text-sm">{"2つ点灯"}</td></tr>
                <tr><td className="font-bold text-sm">{"スロット3"}</td><td className="text-sm">{"×ボタン"}</td><td className="text-sm">{"3つ点灯"}</td></tr>
                <tr><td className="font-bold text-sm">{"スロット4"}</td><td className="text-sm">{"□ボタン"}</td><td className="text-sm">{"4つ点灯"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/ja-jp/support/hardware/dualsense-controller-support/", "PlayStation公式「DualSense ワイヤレスコントローラーを接続する方法」")}（2026年12月28日確認）。出典：{ext("https://www.playstation.com/ja-jp/support/hardware/pair-dualsense-controller-bluetooth/", "PlayStation公式「PC／Mac／モバイル機器でDualSense ワイヤレスコントローラーを使用する方法」")}（2026年12月28日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>登録できる数：</span>1台のコントローラーに最大4つのペアリングを登録でき、それぞれにスロットが割り当てられます。</li>
            <li>・<span className="font-bold" style={strong}>スロットを決めてペアリング：</span>ペアリング前にプレーヤーランプとライトバーが消えていることを確かめ、アクションボタンのいずれかとPSボタンを5秒以上長押しします。</li>
            <li>・<span className="font-bold" style={strong}>切り替え：</span>アクションボタンの1つを長押ししたまま、PSボタンを約3秒押すと、そのスロットの機器に切り替わります。コントローラーの電源がオフでも切り替えられます。</li>
            <li>・<span className="font-bold" style={strong}>空きがないとき：</span>すべてのスロットが使用中の場合は、接続していない期間が最も長いスロットが置き換えられます。</li>
            <li>・<span className="font-bold" style={strong}>USB接続中は不可：</span>コントローラーがUSBケーブルで接続されている間は、別のPS5に無線でペアリングしたり、スロットを切り替えたりできません。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/ja-jp/support/hardware/dualsense-controller-support/", "PlayStation公式「DualSense ワイヤレスコントローラーを接続する方法」")}（2026年12月28日確認）。出典：{ext("https://www.playstation.com/ja-jp/support/hardware/pair-dualsense-controller-bluetooth/", "PlayStation公式「PC／Mac／モバイル機器でDualSense ワイヤレスコントローラーを使用する方法」")}（2026年12月28日確認）。</p>
        </section>
        <section className="mb-12" id="pc">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PC・Mac・スマホにつなぐ手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ランプを消す：</span>プレーヤーランプが点灯していれば、消灯するまでPSボタンを長押しします。USBケーブルがつながっていれば外します。</li>
            <li><span className="font-bold" style={strong}>2. ペアリングモードにする：</span>クリエイトボタンを押しながら、ライトバーが点滅するまでPSボタンを押し続けます。</li>
            <li><span className="font-bold" style={strong}>3. 機器で選ぶ：</span>機器のBluetoothを有効にし、Bluetooth機器の一覧からコントローラーを選びます。ライトバーが点滅したあと、プレーヤーランプが点灯すれば完了です。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/ja-jp/support/hardware/pair-dualsense-controller-bluetooth/", "PlayStation公式「PC／Mac／モバイル機器でDualSense ワイヤレスコントローラーを使用する方法」")}（2026年12月28日確認）。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>対応OS（公式の記載・これ以降を含む）</th><th>使えない・制限のある機能</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Windows 10（64ビット版）・Windows 11"}</td><td className="text-sm">{"ハプティックフィードバックはUSB接続が必要（対応ゲームのみ）"}</td></tr>
                <tr><td className="font-bold text-sm">{"macOS Big Sur 11.3"}</td><td className="text-sm">{"ハプティックフィードバック・内蔵マイクとスピーカーは非対応。ヘッドセット端子は有線接続が必要"}</td></tr>
                <tr><td className="font-bold text-sm">{"iOS 14.5・iPadOS 14.5・tvOS 14.5"}</td><td className="text-sm">{"ハプティックフィードバック・内蔵マイクとスピーカー・ヘッドセット端子は非対応"}</td></tr>
                <tr><td className="font-bold text-sm">{"Android 12"}</td><td className="text-sm">{"アダプティブトリガー・ハプティックフィードバック・内蔵マイクとスピーカー・ヘッドセット端子は非対応"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/ja-jp/support/hardware/pair-dualsense-controller-bluetooth/", "PlayStation公式「PC／Mac／モバイル機器でDualSense ワイヤレスコントローラーを使用する方法」")}（2026年12月28日確認）。機能の制限は、公式ページの注意書きを当サイトでOSごとに並べ直したものです。機器を変えるときは、そのつどペアリングし直す必要があります。</p>
        </section>
        <section className="mb-12" id="reset">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />つながらないときのリセット</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. PS5の電源を切る：</span>PS5の電源を切ります。</li>
            <li><span className="font-bold" style={strong}>2. ケーブルを外す：</span>USBケーブルからコントローラーを取り外します。</li>
            <li><span className="font-bold" style={strong}>3. リセットボタンを押す：</span>背面のSony®ロゴの横にある小さな穴の中のリセットボタンを、ピンなどの先が細いもので5秒以上長押しします（ピンは付属していません）。</li>
            <li><span className="font-bold" style={strong}>4. つなぎ直す：</span>付属の公式のUSBケーブルでPS5につなぎ、PSボタンを押します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/ja-jp/support/hardware/troubleshoot-dualsense/", "PlayStation公式「DualSense ワイヤレスコントローラーに問題が発生した場合の解決方法」")}（2026年12月28日確認）。リセットしても解決しない場合、公式はPS5のシステムソフトウェアのアップデートや、PlayStation Repairs（故障診断）を案内しています。</p>
          <p className="text-sm mt-4" style={muted}>修理料金と買取価格の比較は<Link href="/knowledge/dualsense-repair/" style={linkStyle}>DualSenseの修理料金</Link>、充電できないときは<Link href="/knowledge/ps5-controller-not-charging/" style={linkStyle}>PS5のコントローラーが充電できないときの対処</Link>で説明しています。</p>
        </section>
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />DualSenseの買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>商品名（駿河屋の記載）</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CFI-ZCT1J"}</td><td className="text-sm">{"ワイヤレスコントローラー DualSense（ホワイト）（2020年11月12日発売）"}</td><td className="text-sm">{"3,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CFI-ZCT1J01〜J12"}</td><td className="text-sm">{"DualSense カラー（価格掲載の12色）"}</td><td className="text-sm">{"3,300〜5,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CFI-ZCT2J"}</td><td className="text-sm">{"ワイヤレスコントローラー DualSense（ホワイト）（2025年11月21日発売）"}</td><td className="text-sm">{"5,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CFI-ZCT2J01〜J14"}</td><td className="text-sm">{"DualSense カラー（価格掲載の6色）"}</td><td className="text-sm">{"4,300〜7,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CFI-ZCP1J"}</td><td className="text-sm">{"ワイヤレスコントローラー DualSense Edge"}</td><td className="text-sm">{"16,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"CFI-ZDS1J"}</td><td className="text-sm">{"DualSense充電スタンド"}</td><td className="text-sm">{"800円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=DualSense&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「DualSense」）")}（2026年12月28日確認）。検索結果77件のうち、価格の高い順の上位60件から国内版の単品のコントローラーを型番ごとに載せています。「メールにてお見積」の商品は価格の幅に含めていません。カラーの幅は、上位60件に入った国内版の通常カラーの単品だけで集計しています（リミテッドエディション・スペシャルエディションを除く）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>型番で価格が違う：</span>同じホワイトでも、2020年発売のCFI-ZCT1Jは3,800円、2025年発売のCFI-ZCT2Jは5,200円でした。型番はコントローラーの裏面や外箱で確かめられます。</li>
            <li>・<span className="font-bold" style={strong}>売る前に：</span>コントローラーは別のPS5で使うときにペアリングし直す仕組みです（公式の記載）。売る前に、充電できることと各ボタンが反応することを確かめておきます。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>PS5本体の付属品は<Link href="/knowledge/ps5-accessories/" style={linkStyle}>PS5の付属品一覧</Link>、ほかの機種のコントローラーの相場は<Link href="/knowledge/controller/" style={linkStyle}>ゲームコントローラーの買取相場</Link>で比較しています。</p>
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
            <Link href="/knowledge/dualsense-repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>DualSenseの修理料金</p>
              <p className="text-xs" style={muted}>修理と買取の比較</p>
            </Link>
            <Link href="/knowledge/ps5-controller-not-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5のコントローラーが充電できない</p>
              <p className="text-xs" style={muted}>端子・ケーブル・設定の確認</p>
            </Link>
            <Link href="/hardware/ps5/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体の相場</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
