import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "Switchの有線接続のやり方｜有機ELはLANケーブルだけ、通常モデルは有線LANアダプターが必要【2026年12月】";
const DESCRIPTION = "Nintendo Switchを有線でインターネットに接続する方法を、有機ELモデル・通常モデル・Switch Liteの機種別に任天堂の案内で確認しました。必要な機器、設定の手順、認識しないときの確認、Proコントローラーの有線通信の設定も載せています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["switch 有線接続", "switch 有線lan", "switch lanアダプター", "switch lite 有線接続", "switch 有機el 有線", "プロコン 有線接続"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch-wired-connection/' },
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
  { q: "Switchの有線接続に必要なものは何ですか？", a: "有機ELモデルは、付属のドック［HEG-007］にLAN端子があるため、LANケーブルとルーターです。通常モデルは、これに別売の有線LANアダプターが加わります。Switch Liteは、有線LANアダプターとUSBハブが必要です。" },
  { q: "Switch Liteでも有線接続できますか？", a: "できます。本体にUSBハブを付け、有線LANアダプターとLANケーブルでルーターにつなぎます。任天堂は、株式会社ホリのテーブルモード専用 ポータブルUSBハブスタンド 2ポートを案内しています。" },
  { q: "有線接続にしたあと、携帯モードで接続できなくなりました。", a: "有線接続の設定だけでは、本体をドックから取り外すとインターネットに接続できません。無線接続も設定しておくと、取り外したときに無線に切り替わります。" },
  { q: "プロコンを有線で使うにはどうしますか？", a: "ドックとUSB充電ケーブルでつなぎ、「設定」→「コントローラーとセンサー」→「Proコントローラーの有線通信」を「ON」にします。有線通信中はNFCが使えません。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Nintendo Switchの有線接続のやり方と必要な機器", datePublished: '2026-12-29', dateModified: '2026-12-29', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "お役立ち", href: '/' }, { name: "Switchの有線接続" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Nintendo Switchの有線接続のやり方<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>有機EL・通常モデル・Liteの機種別に必要な機器と設定手順【2026年12月29日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Nintendo Switchの有線接続に必要な機器は、機種で違います。有機ELモデルは付属のドックにLAN端子があるため、LANケーブルをつなぐだけです。通常モデルは別売の有線LANアダプター、Switch Liteは有線LANアダプターとUSBハブが必要です。いずれも、ご家庭にルーターがあることが前提です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月29日（接続方法と機器の仕様は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>必要な機器は、本体のモデルナンバーで決まります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>有機ELモデル［HEG-001］：</span>付属のドック［HEG-007］にLAN端子があり、LANケーブルだけで接続できます。</li>
            <li>・<span className="font-bold" style={strong}>通常モデル［HAC-001］：</span>付属のドック［HAC-007］のUSB端子に、別売の有線LANアダプターをつなぎます。</li>
            <li>・<span className="font-bold" style={strong}>Switch Lite［HDH-001］：</span>ドックには差し込めません。USBハブを本体に付け、そこに有線LANアダプターをつなぎます。</li>
            <li>・<span className="font-bold" style={strong}>設定：</span>「設定」→「インターネット」→「インターネット設定」→「有線接続」→「有線でインターネットに接続」の順に選びます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>このページはNintendo Switchの案内をもとにしています。Nintendo Switch 2は任天堂サポートのSwitch 2向けのページをご確認ください。コントローラーの有線接続は、このページの後半で説明しています。</p>
        </section>

        <section className="mb-12" id="need">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />機種別に必要な機器</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>TVモードで有線接続</th><th>テーブルモードで有線接続</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"有機ELモデル［HEG-001］"}</td><td className="text-sm">{"付属ドック［HEG-007］のLAN端子にLANケーブル"}</td><td className="text-sm">{"USBハブと有線LANアダプターとLANケーブル"}</td></tr>
                <tr><td className="font-bold text-sm">{"通常モデル［HAC-001］"}</td><td className="text-sm">{"付属ドック［HAC-007］のUSB端子に有線LANアダプターとLANケーブル"}</td><td className="text-sm">{"USBハブと有線LANアダプターとLANケーブル"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Lite［HDH-001］"}</td><td className="text-sm">{"ドックに非対応"}</td><td className="text-sm">{"USBハブと有線LANアダプターとLANケーブル"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/switch/internet/wired.html", "任天堂サポート「有線でのインターネット接続方法」")}・{ext("https://support.nintendo.com/jp/switch/internet/flowchart.html", "同「インターネット接続」")}（2026年12月29日確認）。USBハブは、任天堂が株式会社ホリの「テーブルモード専用 ポータブルUSBハブスタンド」を案内しています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ドックで見分ける：</span>有線LANアダプターが要るかどうかは、使うドックで決まります。LAN端子があるのは有機ELモデル付属のドック［HEG-007］です。</li>
            <li>・<span className="font-bold" style={strong}>ルーターが必要：</span>どの機種でも、インターネット回線の契約とルーターが必要です。</li>
            <li>・<span className="font-bold" style={strong}>無線も設定しておく：</span>有線接続の設定だけでは、本体をドックから取り外すとインターネットに接続できなくなります。任天堂は、無線接続もあわせて設定しておくよう勧めています。</li>
          </ul>
        </section>
        <section className="mb-12" id="how">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />有線接続の設定手順（TVモード）</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ドックとルーターをつなぐ：</span>有機ELモデルはドック［HEG-007］のLAN端子に、通常モデルはドック［HAC-007］のUSB端子に付けた有線LANアダプターに、LANケーブルをつなぎます。</li>
            <li><span className="font-bold" style={strong}>2. 設定を開く：</span>コントローラーのHOMEボタンを押し、HOMEメニューの「設定」を選びます。</li>
            <li><span className="font-bold" style={strong}>3. インターネット設定を選ぶ：</span>「インターネット」→「インターネット設定」の順に選びます。</li>
            <li><span className="font-bold" style={strong}>4. 有線接続を選ぶ：</span>「登録済みのネットワーク」の「有線接続」を選びます。</li>
            <li><span className="font-bold" style={strong}>5. 接続を確かめる：</span>「有線でインターネットに接続」を選び、「接続しました。」と表示されれば完了です。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/switch/internet/wired.html", "任天堂サポート「有線でのインターネット接続方法」")}・{ext("https://support.nintendo.com/jp/switch/internet/flowchart.html", "同「インターネット接続」")}（2026年12月29日確認）。</p>
          <p className="text-sm mt-4" style={muted}>Switch Liteは、本体にUSBハブを付け、有線LANアダプターとルーターをLANケーブルでつないだあと、本体の画面で同じ順に設定します。エラーコードが表示された場合は<Link href="/knowledge/switch-error-code/" style={linkStyle}>Switchのエラーコード一覧</Link>で番号別の意味を説明しています。</p>
        </section>
        <section className="mb-12" id="item">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />有線LANアダプターとUSBハブの例（ホリの公式情報）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>製品（型番）</th><th>メーカー公式の価格（税込）</th><th>対応機種（公式の記載）</th><th>主な仕様</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"LANアダプター for Nintendo Switch（NSW-004）"}</td><td className="text-sm">{"3,278円"}</td><td className="text-sm">{"Nintendo Switch専用（ドック専用で、本体には接続できない）"}</td><td className="text-sm">{"100BASE-TX／10BASE-T・ケーブル長19cm・LANケーブル別売"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポータブルUSBハブスタンド 2ポート（NS2-039）"}</td><td className="text-sm">{"3,480円"}</td><td className="text-sm">{"有機ELモデル／Nintendo Switch／Switch Lite"}</td><td className="text-sm">{"USB機器を2台まで・TVモード不可"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポータブルUSBハブスタンド（NSW-078）"}</td><td className="text-sm">{"4,378円"}</td><td className="text-sm">{"Nintendo Switch専用"}</td><td className="text-sm">{"4ポート・約170g・TVモード不可"}</td></tr>
                <tr><td className="font-bold text-sm">{"ポータブルUSBハブスタンド 4ポート（NSW-820）"}</td><td className="text-sm">{"4,980円"}</td><td className="text-sm">{"有機ELモデル／Nintendo Switch／Switch Lite"}</td><td className="text-sm">{"USB機器を4台まで・約155g・TVモード不可"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：株式会社ホリの製品ページ {ext("https://hori.jp/products/nsw/lanadapter/", "NSW-004")}・{ext("https://hori.jp/products/ns2/usb_hub_stand_2_bk/", "NS2-039")}・{ext("https://hori.jp/products/nsw/usb_hub_stand/", "NSW-078")}・{ext("https://hori.jp/products/nsel/usb_hub_stand/", "NSW-820")}（2026年12月29日確認）。在庫の有無は確認していません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>通信の規格：</span>NSW-004は100BASE-TXまでの製品です。ホリは2022年12月に、1000BASE-T対応と書いていた表記を誤りとして訂正し、Nintendo Switchに接続する際には使わない規格のため影響はないと説明しています（{ext("https://hori.jp/topics/nsw-004/", "訂正のお知らせ")}）。</li>
            <li>・<span className="font-bold" style={strong}>ハブスタンドの電源：</span>ホリは、周辺機器をUSB端子につなぐときは、Nintendo Switch ACアダプター［HAC-002(JPN)］をハブスタンドに接続した状態で使うよう案内しています。</li>
            <li>・<span className="font-bold" style={strong}>本体カバー：</span>ハブスタンドは、本体に保護カバーを付けたままでは使えません。</li>
          </ul>
        </section>
        <section className="mb-12" id="trouble">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />有線LANアダプターを認識しないときの確認</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 本体を更新する：</span>「設定」→「本体」→「本体の更新」で最新の状態にします。</li>
            <li><span className="font-bold" style={strong}>2. つなぎ直す：</span>製品をいったんドックから外し、本体をドックに差し込んでから、USB端子につなぎ直します。</li>
            <li><span className="font-bold" style={strong}>3. 本体を再起動する：</span>ドックから製品を抜き、電源ボタンを3秒間押し続けて「電源オプション」→「再起動」を選びます。再起動後につなぎ直します。</li>
            <li><span className="font-bold" style={strong}>4. ほかのUSB機器で試す：</span>別のUSB機器もドックで動かない場合は、ドック側の確認に進みます。</li>
            <li><span className="font-bold" style={strong}>5. ドックをつなぎ直す：</span>USB機器を抜き、本体の電源ボタンを12秒以上押し続けてから、本体をドックから外します。ACアダプターとHDMIケーブルも抜いて30秒待ち、つなぎ直します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://hori.jp/topics/support/nsw_dock_usb/", "ホリ「ドックのUSB端子に接続して使用する製品が正常に動作しない場合の対処方法」")}（2026年12月29日確認）。LANアダプター NSW-004 も対象製品に含まれています。手順は要約です。他社の製品は、そのメーカーの案内をご確認ください。</p>
          <p className="text-sm mt-4" style={muted}>テレビに映像も出ない場合は、<Link href="/knowledge/switch-tv-no-display/" style={linkStyle}>Switchがテレビに映らないときの対処</Link>をご確認ください。</p>
        </section>
        <section className="mb-12" id="procon">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Proコントローラーを有線で使う設定</h2>
          <p className="text-sm mt-4" style={muted}>「有線接続」には、コントローラーをケーブルでつなぐ使い方もあります。Nintendo Switch Proコントローラーは、ドックとUSB充電ケーブル［HAC-010］でつないでいる間、有線で通信するように設定できます。</p>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ケーブルでつなぐ：</span>ドックのUSB端子とProコントローラーを、USB充電ケーブルでつなぎます。</li>
            <li><span className="font-bold" style={strong}>2. 設定を変える：</span>HOMEメニューの「設定」→「コントローラーとセンサー」→「Proコントローラーの有線通信」を「ON」にします。</li>
          </ol>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>NFCは使えない：</span>有線通信中は、amiiboなどの読み取りに使うNFCが使えません。</li>
            <li>・<span className="font-bold" style={strong}>USB端子が足りないとき：</span>市販のUSBハブを使う場合は、セルフパワータイプで各ポート500mA以上を供給できるものを用意するよう案内されています。すべてのUSBハブの動作を保証するものではないとも書かれています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/switch/controller/nintendoswitchpro.html", "任天堂サポート「Nintendo Switch Proコントローラー」")}（2026年12月29日確認）。</p>
          <p className="text-sm mt-4" style={muted}>充電の方法と時間は<Link href="/knowledge/procon-charging/" style={linkStyle}>プロコンの充電方法</Link>で説明しています。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売るときの確認</h2>
          <p className="text-sm mt-4" style={muted}>有機ELモデルのドック［HEG-007］と通常モデルのドック［HAC-007］は、LAN端子の有無が違います。2台以上をお持ちの場合は、本体とドックの組み合わせを型番で確かめてから売ることをおすすめします。モデル別のセット内容は<Link href="/knowledge/switch-accessories/" style={linkStyle}>Switchの付属品一覧</Link>、本体の価格は<Link href="/hardware/switch/" style={linkStyle}>Switch本体の買取価格</Link>で説明しています。</p>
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
            <Link href="/knowledge/switch-error-code/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchのエラーコード一覧</p>
              <p className="text-xs" style={muted}>番号別の意味と対処</p>
            </Link>
            <Link href="/knowledge/procon-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>プロコンの充電方法</p>
              <p className="text-xs" style={muted}>時間とランプの見方</p>
            </Link>
            <Link href="/hardware/switch/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switch本体の買取価格</p>
              <p className="text-xs" style={muted}>モデル別の相場</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
