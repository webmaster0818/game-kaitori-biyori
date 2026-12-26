import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "SwitchのSDカードが読み込まないときの対処｜使える種類とフォーマットの注意【2026年12月】";
const DESCRIPTION = "SwitchのSDカードが読み込まないときの確認手順を、任天堂公式の案内で整理しました。使えるmicroSDカードの種類、フォーマットで消えるデータ、修理の参考価格7,150円と売却の比較を2026年12月18日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["switch sdカード 読み込まない", "スイッチ sdカード 認識しない", "switch microsd 認識しない", "switch sdカード フォーマット", "switch2 sdカード 使えない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch-sd-card-not-read/' },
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
  { q: "SDカードが読み込まないとセーブデータは消えますか？", a: "消えません。Switchのセーブデータは本体の保存メモリーに保存され、microSDカードには保存されません。" },
  { q: "SwitchのSDカードをSwitch 2に差しても使えないのはなぜですか？", a: "Switch 2はmicroSD Expressカード専用のためです。初代で使っていた従来のmicroSDカードは使えません。" },
  { q: "フォーマットするとソフトは買い直しになりますか？", a: "買い直す必要はありません。カード内のソフトは消えますが、購入時のニンテンドーアカウントで再ダウンロードできます。" },
  { q: "カードと本体のどちらが原因かを見分けるにはどうすればよいですか？", a: "対応している別のカードを差して確かめます。別のカードが使えれば元のカード、複数のカードが読み込めなければ本体の不具合の可能性があります。" },
  { q: "修理料金はいくらですか？", a: "任天堂の参考価格では「SDカードが読み込まない」場合、Switchの有機ELモデルと通常モデルが7,150円、Switch 2が8,250円です（2026年12月18日確認・税込）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "SwitchのSDカードが読み込まないときの対処", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "SDカードが読み込まないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            SwitchのSDカードが読み込まないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>確認する手順、使えるカードの種類、フォーマットで消えるデータ、修理料金【2026年12月18日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            SwitchのSDカードが読み込まないときは、電源を切ってカードを抜き、端子の汚れと種類を確認してから差し直します。64GB以上のmicroSDXCカードは本体の更新が必要です。セーブデータは本体に保存されているため、カードをフォーマットしても消えませんが、カード内の画面写真や動画は元に戻せません。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月18日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>差し直しと種類の確認を先に行い、フォーマットは最後に検討します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に試すこと：</span>電源を切って差し直し、本体を更新します。</li>
            <li>・<span className="font-bold" style={strong}>種類の違い：</span>初代はmicroSD・SDHC・SDXC、Switch 2はmicroSD Expressだけが使えます。</li>
            <li>・<span className="font-bold" style={strong}>フォーマット：</span>セーブデータは残りますが、カード内の写真・動画・ソフトは消えます。</li>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>有機ELモデルと通常モデルは7,150円、Switch 2は8,250円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>修理料金は参考価格で、交換箇所によって変わります。買取価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />SDカードが読み込まないときに確認する手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 電源を切ってカードを抜く：</span>電源ボタンを3秒以上押して「電源オプション」から電源を切り、カードを一度奥に押し込んでから抜きます。</li>
            <li><span className="font-bold" style={strong}>2. 向きと汚れを確認する：</span>端子が汚れている場合は、やわらかい乾いた布でやさしく拭きます。差込口にほこりなどが入っていないかも確かめます。</li>
            <li><span className="font-bold" style={strong}>3. カードの種類を確認する：</span>下の表で、お使いの本体に対応した種類と容量かを確かめます。</li>
            <li><span className="font-bold" style={strong}>4. カチッと音がするまで差し直す：</span>本体の電源が入った状態で差した場合は、本体の再起動が必要です。</li>
            <li><span className="font-bold" style={strong}>5. 本体を更新する：</span>microSDXCカード（64GB以上）を使うには、インターネットに接続して本体を更新する必要があります。</li>
            <li><span className="font-bold" style={strong}>6. 別のカードで試す：</span>別のカードが使えれば、元のカードの不具合と考えられます。複数のカードが読み込めない場合は、本体の修理の対象です。</li>
            <li><span className="font-bold" style={strong}>7. フォーマットする：</span>ほかの方法で改善しない場合に行います。カード内のデータはすべて消えるため、先に次の節をご確認ください。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/switch/data_management/microsdcard/index.html', '任天堂「microSDカードについて」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22482/', '任天堂（米国）サポート「microSD Card is Not Recognized in Nintendo Switch」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/27693/', '任天堂（米国）サポート「Error Codes: 2002-2000 to 2002-2499」')}（2026年12月18日確認）。英語の案内は当サイトで要約し、手順の順番を整理しています。</p>
        </section>
        <section className="mb-12" id="type">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />使えるmicroSDカードの種類</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>種類</th><th>容量</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Switch（有機ELモデル・Liteを含む）"}</td><td className="text-sm">{"microSDメモリーカード"}</td><td className="text-sm">{"〜2GB"}</td></tr>
                <tr><td className="font-bold text-sm">{"同上"}</td><td className="text-sm">{"microSDHCメモリーカード"}</td><td className="text-sm">{"4GB〜32GB"}</td></tr>
                <tr><td className="font-bold text-sm">{"同上"}</td><td className="text-sm">{"microSDXCメモリーカード（本体の更新が必要）"}</td><td className="text-sm">{"64GB〜2TB"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch 2"}</td><td className="text-sm">{"microSD Expressカードのみ"}</td><td className="text-sm">{"〜2TB"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/switch/data_management/microsdcard/index.html', '任天堂「microSDカードについて」')}、{ext('https://www.nintendo.com/jp/hardware/switch2/compatibility/accessories.html', '任天堂「Nintendo Switchとの互換性について（周辺機器）」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/27693/', '任天堂（米国）サポート「Error Codes: 2002-2000 to 2002-2499」')}（2026年12月18日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>Switch 2に差し替えた場合：</span>初代で使っていたカードは、microSD Expressでなければ使えません。故障ではなく、規格の違いによるものです。</li>
            <li>・<span className="font-bold" style={strong}>速度の目安：</span>任天堂は、初代のSwitchではUHS-I対応、読み込み速度60〜95MB/秒のカードを目安として示しています。UHS-IIのカードは使えますが、UHS-IIの速度にはなりません。</li>
            <li>・<span className="font-bold" style={strong}>表示される容量が少ない場合：</span>カードの表記と本体に表示される容量の差が1GBを超える場合は、購入店に問い合わせるよう案内されています。</li>
          </ul>
        </section>
        <section className="mb-12" id="data">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />フォーマットで消えるもの・残るもの</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>データ</th><th>保存先</th><th>フォーマットした場合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"セーブデータ"}</td><td className="text-sm">{"本体の保存メモリー"}</td><td className="text-sm">{"残る"}</td></tr>
                <tr><td className="font-bold text-sm">{"ダウンロードソフト・更新データ・追加コンテンツ"}</td><td className="text-sm">{"本体またはmicroSDカード"}</td><td className="text-sm">{"カード内のものは消える。購入時のニンテンドーアカウントで再ダウンロードできる"}</td></tr>
                <tr><td className="font-bold text-sm">{"画面写真・動画"}</td><td className="text-sm">{"本体またはmicroSDカード"}</td><td className="text-sm">{"カード内のものは消え、元に戻せない。先にパソコンへコピーする"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/switch/data_management/microsdcard/index.html', '任天堂「microSDカードについて」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22482/', '任天堂（米国）サポート「microSD Card is Not Recognized in Nintendo Switch」')}（2026年12月18日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            ほかの本体で使っていたカードを差すと、データの消去を求める画面が表示されます。ここで「消去する」を選んだ場合、ソフトのデータは消えますが、画面写真と動画はカードに残ります。フォーマットとは消える範囲が異なるため、写真を残したい場合は区別してください。
          </p>
        </section>
        <section className="mb-12" id="code">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />表示される番号とメッセージ</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>番号・表示</th><th>対象</th><th>対処</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"2002-2000〜2499／「microSDカードにアクセスできない」という内容の表示"}</td><td className="text-sm">{"カードの読み書き"}</td><td className="text-sm">{"差し直し、種類と端子の確認、データの破損の確認を行います"}</td></tr>
                <tr><td className="font-bold text-sm">{"2016-0247"}</td><td className="text-sm">{"カードへのソフトのダウンロード"}</td><td className="text-sm">{"電源を切ってカードを抜き、対応する種類かを確かめます"}</td></tr>
                <tr><td className="font-bold text-sm">{"2002-0001"}</td><td className="text-sm">{"起動時などに表示"}</td><td className="text-sm">{"カードを抜いて起動できるかを確かめます"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/27693/', '任天堂（米国）サポート「Error Codes: 2002-2000 to 2002-2499」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22720/', '任天堂（米国）サポート「Error Code: 2016-0247」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/27167/', '任天堂（米国）サポート「Error Code: 2002-0001」')}（2026年12月18日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            ほかの番号は<Link href="/knowledge/switch-error-code/" style={linkStyle}>Switchのエラーコード一覧</Link>で確認できます。
          </p>
        </section>
        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の参考価格と売却の比較（2026年12月18日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>「SDカードが読み込まない」の参考価格（税込）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Switch（有機ELモデル）"}</td><td className="text-sm">{"7,150円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch（通常モデル）"}</td><td className="text-sm">{"7,150円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Lite"}</td><td className="text-sm">{"症状の例に記載なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch 2"}</td><td className="text-sm">{"8,250円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://support.nintendo.com/jp/repair/price/switch2/index.html', '任天堂「修理の参考価格 Nintendo Switch 2」')}（2026年12月18日確認）。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>修理・交換箇所</th><th>修理の参考価格</th><th>動作品の買取価格</th><th>ジャンク品の買取価格</th><th>修理してから売る場合の差引</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"有機ELモデル"}</td><td className="text-sm">{"その他の部品"}</td><td className="text-sm">{"7,150円"}</td><td className="text-sm">{"25,000円"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"＋9,850円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch（通常モデル）"}</td><td className="text-sm">{"その他の部品"}</td><td className="text-sm">{"7,150円"}</td><td className="text-sm">{"17,000円"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"＋4,850円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=Nintendo%20Switch%20%E6%9C%AC%E4%BD%93', 'ゲオ宅配買取の買取価格検索')}（動作品・2026年12月18日確認）、{ext('https://buy.geo-online.co.jp/buyhard/', 'ゲオ宅配買取「動かないゲーム機本体」')}（ジャンク品・公式表記は2026年11月30日時点の価格・2026年12月18日閲覧）。差引は「動作品の買取価格−ジャンク品の買取価格−修理の参考価格」で当サイトが計算しました。サービスセンターへの送料と、オンライン受付の5％割引は含めていません。通常モデルは、ゲオの検索で17,000円と表示された商品の価格を使っています（15,000円の商品もあります）。</p>
          <p className="text-sm mt-4" style={muted}>
            SDカードの差込口の不具合だけであれば、修理してから売るほうが計算上は高くなります。ただし、送料や傷による減額は含めていないため、見積もりを受けてから判断してください。
          </p>
          <p className="text-sm mt-4" style={muted}>
            任天堂は、2026年12月16日以降にサービスセンターへ到着した修理品を、2027年1月5日以降に順次返却すると案内しています。年末年始に使う予定がある場合は、返却の時期も含めて判断してください。
          </p>
          <p className="text-sm mt-4" style={muted}>
            令和8年熊本地震で災害救助法が適用された地域にお住まいの方の修理依頼は、原則として保証の有無を問わず無償で対応すると、任天堂が案内しています。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />SDカードを読み込まないSwitchを売る場合</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>カードを抜いておく：</span>任天堂は、本体を譲渡・廃棄する前にmicroSDカードを抜くよう案内しています。読み込めないカードが残っていないかも確かめます。</li>
            <li>・<span className="font-bold" style={strong}>初期化はカードなしで行える：</span>本体のデータは、本体の初期化で消去します。初期化すると、カードに保存したソフトのデータも使えなくなります。</li>
            <li>・<span className="font-bold" style={strong}>症状を伝える：</span>本体だけで遊べる場合も、SDカードを読み込まないことを申し込みのときに書き添えます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/switch/disposal/index.html', '任天堂「Nintendo Switchの譲渡/廃棄について」')}（2026年12月18日確認）。2つ目の見出しと3つ目の項目は当サイトの整理です。</p>
          <p className="text-sm mt-4" style={muted}>
            初期化の手順は<Link href="/knowledge/data-delete/" style={linkStyle}>売る前のデータ消去</Link>、動作に問題がある本体の買取は<Link href="/knowledge/broken/" style={linkStyle}>壊れたゲーム機の買取</Link>をご覧ください。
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
            <Link href="/knowledge/switch-card-not-recognized/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchのソフトを認識しないとき</p>
              <p className="text-xs" style={muted}>ゲームカードの確認手順</p>
            </Link>
            <Link href="/knowledge/switch-error-code/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchのエラーコード一覧</p>
              <p className="text-xs" style={muted}>番号別の意味と対処</p>
            </Link>
            <Link href="/knowledge/microsd-express/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>microSD Expressカード</p>
              <p className="text-xs" style={muted}>Switch 2で使えるカード</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
