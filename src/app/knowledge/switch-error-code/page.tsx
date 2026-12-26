import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "Switchのエラーコード一覧｜番号別の意味と対処・売る前の確認【2026年12月】";
const DESCRIPTION = "Switchのエラーコードの意味と対処を、任天堂公式の案内から番号別に整理しました。2110は通信、2002は保存先やダウンロードに関するものが中心です。再起動などの共通の対処と、売る前の確認も掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["switch エラーコード", "スイッチ エラーコード", "switch エラーコード 一覧", "switch エラーコード 2110", "switch2 エラーコード"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch-error-code/' },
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
  { q: "Switchのエラーコードが出たら最初に何をすればよいですか？", a: "番号を控えたうえで、電源ボタンを3秒以上押して再起動し、本体を更新します。操作できない場合は、電源ボタンを12秒押し続けて強制終了します。" },
  { q: "エラーコード2110は何を意味しますか？", a: "インターネットへの接続に関するエラーです。2110-2202などはパスワードの誤り、2110-1100は保存済みのネットワークが見つからないことを示します。" },
  { q: "エラーコード2002-2000台は何を意味しますか？", a: "2002-2000から2002-2499は、microSDカードにアクセスできない場合のエラーです。電源を切ってカードを抜き、種類と端子の汚れを確認してから差し直します。" },
  { q: "エラーコード2181-4008は直せますか？", a: "規約違反により、本体のオンライン利用が無期限で停止されていることを示す番号です。再起動や更新で解除されるものではないため、中古で購入した場合は購入店に相談してください。" },
  { q: "Switch 2でも同じ番号が表示されますか？", a: "このページで取り上げた番号は、任天堂（米国）の案内でSwitch 2とSwitchの両方が対象とされています。ただし、メニューの名称や使えるmicroSDカードの種類は異なります。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Switchのエラーコードの意味と対処", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "Switchのエラーコード" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Switchのエラーコード一覧<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>番号別の意味と対処、先頭の4桁の見方、売る前の確認【2026年12月18日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Switchのエラーコードは、先頭の4桁でおおよその種類が分かります。2110はインターネットへの接続、2002は保存先やダウンロード、2124・2813はアカウントや番号に関するものが中心です。どの番号でも、まず本体の再起動と更新を行い、改善しない場合に番号ごとの対処へ進みます。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月18日（手順は同日に任天堂の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>再起動と更新を行ってから、先頭の4桁で種類を見分けます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>通信：</span>2110・2123・2137は、パスワード、電波、サーバーの状況を確認します。</li>
            <li>・<span className="font-bold" style={strong}>保存先：</span>2002・2005は、microSDカードとデータの破損を確認します。</li>
            <li>・<span className="font-bold" style={strong}>動作：</span>2168-0000などが再起動と更新の後も続く場合は、修理の対象です。</li>
            <li>・<span className="font-bold" style={strong}>売る前：</span>エラーで初期化できない本体は買取不可とする店があります。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>修理料金は参考価格で、交換箇所によって変わります。買取価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="first">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />番号を調べる前に行う4つの確認</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 番号を控える：</span>「2110-1100」のように、4桁-4桁の番号が表示されます。画面を撮影しておくと、問い合わせのときにも使えます。</li>
            <li><span className="font-bold" style={strong}>2. 本体を再起動する：</span>電源ボタンを3秒以上押し、「電源オプション」から「再起動」を選びます。操作できない場合は、12秒押し続けて強制終了してから電源を入れます。</li>
            <li><span className="font-bold" style={strong}>3. 本体を更新する：</span>「設定」→「本体」→「本体の更新」を選びます。</li>
            <li><span className="font-bold" style={strong}>4. サービスの稼働状況を見る：</span>通信に関するエラーは、{ext('https://support.nintendo.com/jp/index.html', '任天堂サポート')}の「ネットワーク稼働状況」で障害やメンテナンスの有無を確認します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22596/', '任天堂（米国）サポート「Error Code: 2162-0002」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22624/', '任天堂（米国）サポート「Error Code: 2101-0001」')}（2026年12月18日確認）。英語の案内を当サイトで要約しています。任天堂の日本語のよくあるご質問は、当サイトの環境では表示できなかったため引用していません。設定項目の日本語名は、実際の画面の表記と異なる場合があります。</p>
        </section>
        <section className="mb-12" id="prefix">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />先頭の4桁で分かるエラーの種類</h2>
          <p className="text-sm mt-4" style={muted}>
            任天堂（米国）のサポートに掲載されているエラーコードの記事169件を、当サイトで先頭の4桁ごとに集計しました。上位6種類で101件と、全体の約60％を占めます。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>先頭の4桁</th><th>記事の件数</th><th>主な内容（記事の表題と説明からの整理）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"2002"}</td><td className="text-sm">{"23件"}</td><td className="text-sm">{"保存先（本体・microSDカード）の読み書き、ソフトのダウンロード"}</td></tr>
                <tr><td className="font-bold text-sm">{"2813"}</td><td className="text-sm">{"21件"}</td><td className="text-sm">{"ダウンロード番号やニンテンドーeショップの利用"}</td></tr>
                <tr><td className="font-bold text-sm">{"2110"}</td><td className="text-sm">{"20件"}</td><td className="text-sm">{"インターネット・無線への接続"}</td></tr>
                <tr><td className="font-bold text-sm">{"2811"}</td><td className="text-sm">{"14件"}</td><td className="text-sm">{"ニンテンドーeショップなどオンラインの機能"}</td></tr>
                <tr><td className="font-bold text-sm">{"9001"}</td><td className="text-sm">{"12件"}</td><td className="text-sm">{"ウェブ側での番号の利用・支払いなど"}</td></tr>
                <tr><td className="font-bold text-sm">{"2124"}</td><td className="text-sm">{"11件"}</td><td className="text-sm">{"ニンテンドーアカウントとの連携・オンラインの利用"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/topics/detail/p/989/c/914', '任天堂（米国）サポート「Error Codes」の一覧')}（2026年12月18日に全ページを確認）。件数は案内の記事の数で、実際に表示される頻度ではありません。範囲で案内されている記事は1件と数えています。</p>
        </section>
        <section className="mb-12" id="net">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />インターネット接続のエラー（2110・2123・2137）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>エラーコード</th><th>表示される場面・意味</th><th>主な対処</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"2110-1000〜1999"}</td><td className="text-sm">{"ルーターに接続する前の段階のエラー。設定の誤りや、ルーターが見つからない場合"}</td><td className="text-sm">{"本体とルーターを再起動し、接続の設定を見直します"}</td></tr>
                <tr><td className="font-bold text-sm">{"2110-1100"}</td><td className="text-sm">{"保存済みの設定に一致するネットワークが見つからない"}</td><td className="text-sm">{"ルーターの電源と、設定したネットワーク名を確認します"}</td></tr>
                <tr><td className="font-bold text-sm">{"2110-2004／2202／2214"}</td><td className="text-sm">{"無線のパスワードの誤り"}</td><td className="text-sm">{"大文字・小文字・記号を含めて入力し直します"}</td></tr>
                <tr><td className="font-bold text-sm">{"2110-2203"}</td><td className="text-sm">{"電波が弱い、またはパスワードの誤り"}</td><td className="text-sm">{"ルーターに近づけ、パスワードを確認します"}</td></tr>
                <tr><td className="font-bold text-sm">{"2123-0011"}</td><td className="text-sm">{"オンラインの機能やサービスを利用できない"}</td><td className="text-sm">{"本体を再起動します"}</td></tr>
                <tr><td className="font-bold text-sm">{"2137-8006"}</td><td className="text-sm">{"ダウンロード中の時間切れ。回線が遅い、電波が弱いなど"}</td><td className="text-sm">{"本体を再起動し、接続を設定し直します"}</td></tr>
                <tr><td className="font-bold text-sm">{"2137-8056"}</td><td className="text-sm">{"サーバーと通信できない"}</td><td className="text-sm">{"稼働状況を確認し、時間をおいて試します"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22594/', '任天堂（米国）サポート「Error Code: 2110-1000 to 1999」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22780/', '任天堂（米国）サポート「Error Code: 2110-1100」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/45117/', '任天堂（米国）サポート「Error Code: 2110-2202」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/43176/', '任天堂（米国）サポート「Error Code: 2110-2203」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/48626/', '任天堂（米国）サポート「Error Code: 2123-0011」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22493/', '任天堂（米国）サポート「Error Code: 2137-8006」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/28910/', '任天堂（米国）サポート「Error Code: 2137-8056」')}（2026年12月18日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            無線のパスワードに関する番号は、2110-2004・2110-2202・2110-2214の3つとも、誤ったパスワードが使われたことを示すと案内されています。
          </p>
        </section>
        <section className="mb-12" id="storage">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />保存先・ダウンロードのエラー（2002・2005）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>エラーコード</th><th>表示される場面・意味</th><th>主な対処</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"2002-0001"}</td><td className="text-sm">{"起動時などに表示"}</td><td className="text-sm">{"電源を切り、microSDカードを抜いて起動します"}</td></tr>
                <tr><td className="font-bold text-sm">{"2002-0002"}</td><td className="text-sm">{"ソフトの起動・削除・整理のときに表示"}</td><td className="text-sm">{"本体を更新・再起動し、データの破損を確認します"}</td></tr>
                <tr><td className="font-bold text-sm">{"2002-2000〜2499"}</td><td className="text-sm">{"microSDカードにアクセスできない"}</td><td className="text-sm">{"電源を切ってカードを抜き、種類と端子の汚れを確認して差し直します"}</td></tr>
                <tr><td className="font-bold text-sm">{"2002-4301〜4500"}</td><td className="text-sm">{"起動時、またはユーザーとセーブデータの引っ越し中に表示"}</td><td className="text-sm">{"再起動し、続く場合はカードを差し直します"}</td></tr>
                <tr><td className="font-bold text-sm">{"2002-4641〜4660"}</td><td className="text-sm">{"ソフトをダウンロードできない"}</td><td className="text-sm">{"本体を更新し、破損したソフトを削除して再ダウンロードします"}</td></tr>
                <tr><td className="font-bold text-sm">{"2005-0003"}</td><td className="text-sm">{"ソフトをダウンロードできない"}</td><td className="text-sm">{"本体を更新・再起動します。ダウンロードが終わるまでカードを抜きません"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/27167/', '任天堂（米国）サポート「Error Code: 2002-0001」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/54201/', '任天堂（米国）サポート「Error Code: 2002-0002」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/27693/', '任天堂（米国）サポート「Error Codes: 2002-2000 to 2499」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22768/', '任天堂（米国）サポート「Error Codes: 2002-4301 to 4500」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22771/', '任天堂（米国）サポート「Error Codes: 2002-4641 to 4660」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22393/', '任天堂（米国）サポート「Error Code: 2005-0003」')}（2026年12月18日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            microSDカードが原因と考えられる場合は、<Link href="/knowledge/switch-sd-card-not-read/" style={linkStyle}>SwitchのSDカードが読み込まないとき</Link>で、使えるカードの種類とフォーマットの注意点をご覧ください。
          </p>
        </section>
        <section className="mb-12" id="system">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />起動・動作のエラー（2005・2011・2101・2162・2168）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>エラーコード</th><th>表示される場面・意味</th><th>主な対処</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"2005-0005"}</td><td className="text-sm">{"起動時の画面から進めない"}</td><td className="text-sm">{"電源を切り、セーブデータを残す初期化を行います"}</td></tr>
                <tr><td className="font-bold text-sm">{"2011-0301"}</td><td className="text-sm">{"再起動しても表示される"}</td><td className="text-sm">{"本体を更新し、続く場合はセーブデータを残す初期化を行います"}</td></tr>
                <tr><td className="font-bold text-sm">{"2101-0001"}</td><td className="text-sm">{"使用中に表示"}</td><td className="text-sm">{"再起動と本体の更新を行います。進めない場合はメンテナンスモードから更新します"}</td></tr>
                <tr><td className="font-bold text-sm">{"2162-0002"}</td><td className="text-sm">{"使用中に表示"}</td><td className="text-sm">{"再起動します。続く場合は問い合わせます"}</td></tr>
                <tr><td className="font-bold text-sm">{"2168-0000"}</td><td className="text-sm">{"使用中に表示"}</td><td className="text-sm">{"再起動と更新を行います。続く場合は修理の対象です"}</td></tr>
                <tr><td className="font-bold text-sm">{"2168-0002"}</td><td className="text-sm">{"ソフトが突然終了した、またはSwitch 2への引っ越し中"}</td><td className="text-sm">{"ソフトと本体を更新し、データの破損を確認します"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/26930/', '任天堂（米国）サポート「Error Code: 2005-0005」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22376/', '任天堂（米国）サポート「Error Code: 2011-0301」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22624/', '任天堂（米国）サポート「Error Code: 2101-0001」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22596/', '任天堂（米国）サポート「Error Code: 2162-0002」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/28715/', '任天堂（米国）サポート「Error Code: 2168-0000」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22518/', '任天堂（米国）サポート「Error Code: 2168-0002」')}（2026年12月18日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            セーブデータを残す初期化を行っても、microSDカードに保存したソフトは使えなくなり、再ダウンロードが必要です。画面が止まる症状が続く場合は、<Link href="/knowledge/switch-freeze/" style={linkStyle}>Switchがフリーズするとき</Link>に、修理料金と売却の比較をまとめています。
          </p>
        </section>
        <section className="mb-12" id="account">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />アカウント・ニンテンドーeショップのエラー（2124・2155・2181・2813）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>エラーコード</th><th>表示される場面・意味</th><th>主な対処</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"2124-0200〜0269"}</td><td className="text-sm">{"ニンテンドーアカウントにログインしていない場合など"}</td><td className="text-sm">{"ユーザーのアイコンからログインし直します"}</td></tr>
                <tr><td className="font-bold text-sm">{"2155-0404"}</td><td className="text-sm">{"アカウントの連携中に起きる、一時的なサービスの不具合の可能性"}</td><td className="text-sm">{"時間をおいて連携し直します"}</td></tr>
                <tr><td className="font-bold text-sm">{"2181-4008"}</td><td className="text-sm">{"規約違反により、本体のオンライン利用が無期限で停止されている"}</td><td className="text-sm">{"中古で購入した場合は、購入した店舗に相談します"}</td></tr>
                <tr><td className="font-bold text-sm">{"2813-0040"}</td><td className="text-sm">{"ダウンロード番号が使用済み"}</td><td className="text-sm">{"すでにダウンロードされていないかを確認します"}</td></tr>
                <tr><td className="font-bold text-sm">{"2813-6561"}</td><td className="text-sm">{"番号の入力の誤り、または別の地域向けの番号"}</td><td className="text-sm">{"正確に入力し直し、対象の地域を確認します"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/27893/', '任天堂（米国）サポート「Error Code: 2124-0200 to 0269」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/27164/', '任天堂（米国）サポート「Error Code: 2155-0404」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/42061/', '任天堂（米国）サポート「Error Code: 2181-4008」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/27628/', '任天堂（米国）サポート「Error Code: 2813-0040」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/25870/', '任天堂（米国）サポート「Error Code: 2813-6561」')}（2026年12月18日確認）。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />エラーが出るSwitchを売る場合</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>初期化できるかを確かめる：</span>ゲオ宅配は、個人情報の消去（本体の初期化）が内部エラーなどで行えないものを買取不可としています。初期化できるうちに済ませておきます。</li>
            <li>・<span className="font-bold" style={strong}>2181-4008が出る本体：</span>オンラインの利用が停止された本体です。ゲオ宅配の査定基準では「ネットワーク利用制限端末」が買取不可とされているため、申し込みの前に扱いを確認してください。</li>
            <li>・<span className="font-bold" style={strong}>通信のエラーだけの場合：</span>ルーターやパスワードが原因であれば、本体の故障ではありません。別の場所の無線でも試すと、本体の不具合かどうかを見分けやすくなります。</li>
            <li>・<span className="font-bold" style={strong}>修理が必要な場合：</span>交換箇所によって、参考価格は7,150円から26,400円まで差があります（{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}）。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://buy.geo-online.co.jp/guide/assessment_standard_hard', 'ゲオ宅配買取「ゲーム機本体 査定基準」')}（2026年12月18日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            修理せずに売る場合の価格は<Link href="/knowledge/broken/" style={linkStyle}>壊れたゲーム機の買取</Link>で確認できます。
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
            <Link href="/knowledge/switch-freeze/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchがフリーズするとき</p>
              <p className="text-xs" style={muted}>強制終了の手順と修理料金</p>
            </Link>
            <Link href="/knowledge/switch-sd-card-not-read/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>SDカードが読み込まないとき</p>
              <p className="text-xs" style={muted}>使える種類とフォーマット</p>
            </Link>
            <Link href="/knowledge/repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲーム機の修理料金</p>
              <p className="text-xs" style={muted}>任天堂・SIEの参考価格と受付状況</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
