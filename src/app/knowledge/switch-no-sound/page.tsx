import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "Switchの音が出ないときの対処｜スピーカー・イヤホン・テレビ別の確認と修理料金【2026年12月】";
const DESCRIPTION = "Switchの音が出ないときの確認手順を、本体のスピーカー・イヤホン・テレビの場所別に任天堂公式の案内で整理しました。修理の参考価格（7,150円、Switch 2は8,250円）と売却の比較も2026年12月18日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["switch 音が出ない", "スイッチ 音が出ない", "switch スピーカー 音が出ない", "switch イヤホン 聞こえない", "switch2 音が出ない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch-no-sound/' },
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
  { q: "Switchの音が急に出なくなったのはなぜですか？", a: "イヤホンを抜いたときに「ヘッドホン抜け時のミュート」が働き、スピーカーが消音になっている場合があります。音量ボタンを押すと解除できます。" },
  { q: "テレビにつなぐと本体から音が出ないのは故障ですか？", a: "故障ではありません。ドックに差している間は、本体のスピーカーから音が出ない仕様です。テレビから音が出ない場合は、HDMIケーブルの接続を確認してください。" },
  { q: "片方のスピーカーだけ音が出ない場合はどうすればよいですか？", a: "更新・再起動・別のソフトでの確認をしても改善しない場合は修理の対象です。任天堂は、修理の申し込みで左右どちらかを伝えるよう案内しています。" },
  { q: "音が出ない場合の修理料金はいくらですか？", a: "任天堂の参考価格では、Switchの有機ELモデル・通常モデルの「イヤホンをさしても聞こえない」が7,150円、Switch 2の「本体内蔵スピーカーから音が出ない」が8,250円です（2026年12月18日確認・税込）。" },
  { q: "音が出ないSwitchは売れますか？", a: "ゲオ宅配では、動作に問題がある本体もジャンク品として買取の対象になります。Switch（通常モデル）のジャンク品の買取価格は5,000円です（公式表記は2026年11月30日時点）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Switchの音が出ないときの対処と修理料金", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "音が出ないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Switchの音が出ないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>場所別の確認先、スピーカーの確認手順、修理と売却の比較【2026年12月18日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Switchの音が出ないときは、まず音が出ない場所を確かめます。本体のスピーカーの場合は、イヤホンとBluetooth機器を外し、「ヘッドホン抜け時のミュート」を解除してから再起動します。改善しない場合の修理の参考価格は、イヤホンの不具合が7,150円、Switch 2のスピーカー・イヤホンの不具合が8,250円です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月18日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>音が出ない場所を確かめ、設定と接続の確認から始めます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>よくある原因：</span>イヤホンを抜いた後のミュート設定で、スピーカーが消音になっていることがあります。</li>
            <li>・<span className="font-bold" style={strong}>ドック使用中：</span>ドックに差している間は、本体のスピーカーからは音が出ません。</li>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>イヤホンの不具合は7,150円、Switch 2は8,250円です。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>音が出ないことを申し込みで伝え、初期化してから送ります。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>修理料金は参考価格で、交換箇所によって変わります。買取価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="where">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />音が出ない場所ごとの確認先</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>音が出ない場所</th><th>まず確認すること</th><th>任天堂の修理区分（参考価格・税込）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"本体のスピーカー（携帯モード・テーブルモード）"}</td><td className="text-sm">{"イヤホン・Bluetooth機器を外し、「ヘッドホン抜け時のミュート」をオフにして音量ボタンを押す"}</td><td className="text-sm">{"Switch 2：本体内蔵スピーカー 8,250円／Switch：症状の例に記載なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"イヤホン・ヘッドホン"}</td><td className="text-sm">{"奥まで差し込み、別のイヤホンで試す。「ヘッドホンの最大音量を下げる」設定も確認"}</td><td className="text-sm">{"Switch（有機ELモデル・通常モデル）7,150円／Switch 2 8,250円"}</td></tr>
                <tr><td className="font-bold text-sm">{"テレビ（TVモード）"}</td><td className="text-sm">{"映像が出ているかを確認し、HDMIケーブルをテレビとドックに直接つなぐ"}</td><td className="text-sm">{"映像も出ない場合はドック（3,300〜6,930円）の可能性"}</td></tr>
                <tr><td className="font-bold text-sm">{"特定のソフトだけ"}</td><td className="text-sm">{"別のソフトでも音が出ないかを確かめる"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22505/', '任天堂（米国）サポート「No Sound From One or Both System Speakers on Nintendo Switch」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/68485/', '任天堂（米国）サポート「No Sound From One or Both System Speakers on Nintendo Switch 2」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22717/', '任天堂（米国）サポート「No Sound From Headphones Connected to Nintendo Switch」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/68484/', '任天堂（米国）サポート「No Sound While the Nintendo Switch 2 Console is Docked」')}、{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://support.nintendo.com/jp/repair/price/switch2/index.html', '任天堂「修理の参考価格 Nintendo Switch 2」')}（2026年12月18日確認）。英語の案内を当サイトで要約し、表にまとめています。</p>
        </section>
        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />本体のスピーカーから音が出ないときの手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 本体を更新する：</span>HOMEメニューの「設定」→「本体」→「本体の更新」で最新の状態にします。</li>
            <li><span className="font-bold" style={strong}>2. イヤホンとBluetooth機器を外す：</span>携帯モードにして、イヤホンを抜き、接続しているBluetoothオーディオ機器を切断します。</li>
            <li><span className="font-bold" style={strong}>3. ミュートを解除する：</span>「ヘッドホン抜け時のミュート」がオンだと、イヤホンを抜いたときにスピーカーが消音になります。音量ボタンを押すと解除でき、設定は「本体」の項目でオフにできます。</li>
            <li><span className="font-bold" style={strong}>4. 再起動する：</span>電源ボタンを3秒以上押し、「電源オプション」から「再起動」を選びます。</li>
            <li><span className="font-bold" style={strong}>5. ソフトを起動して音量を上げる：</span>音量ボタンか、HOMEボタンの長押しで出るクイック設定で音量を上げます。</li>
            <li><span className="font-bold" style={strong}>6. 別のソフトで試す：</span>それでも片方または両方のスピーカーから音が出ない場合は、修理の対象です。片方だけの場合は、左右どちらかを伝えるよう案内されています。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22505/', '任天堂（米国）サポート「No Sound From One or Both System Speakers on Nintendo Switch」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/68485/', '任天堂（米国）サポート「No Sound From One or Both System Speakers on Nintendo Switch 2」')}（2026年12月18日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            なお、ドックに差している間は、本体のスピーカーからは音が出ない仕様です。テレビから音が出ない場合は、映像の有無も含めて<Link href="/knowledge/switch-tv-no-display/" style={linkStyle}>Switchがテレビに映らないとき</Link>もご覧ください。
          </p>
        </section>
        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理してから売る場合の比較</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>修理・交換箇所</th><th>修理の参考価格</th><th>動作品の買取価格</th><th>ジャンク品の買取価格</th><th>修理してから売る場合の差引</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"有機ELモデル"}</td><td className="text-sm">{"その他の部品"}</td><td className="text-sm">{"7,150円"}</td><td className="text-sm">{"25,000円"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"＋9,850円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch（通常モデル）"}</td><td className="text-sm">{"その他の部品"}</td><td className="text-sm">{"7,150円"}</td><td className="text-sm">{"17,000円"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"＋4,850円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=Nintendo%20Switch%20%E6%9C%AC%E4%BD%93', 'ゲオ宅配買取の買取価格検索')}（動作品・2026年12月18日確認）、{ext('https://buy.geo-online.co.jp/buyhard/', 'ゲオ宅配買取「動かないゲーム機本体」')}（ジャンク品・公式表記は2026年11月30日時点の価格・2026年12月18日閲覧）。差引は「動作品の買取価格−ジャンク品の買取価格−修理の参考価格」で当サイトが計算しました。サービスセンターへの送料と、オンライン受付の5％割引は含めていません。通常モデルは、ゲオの検索で17,000円と表示された商品の価格を使っています（15,000円の商品もあります）。。イヤホンを差しても聞こえない症状が、通常モデル・有機ELモデルの「その他の部品」（7,150円）に含まれることは公式の症状の例で確認しています</p>
          <p className="text-sm mt-4" style={muted}>
            Switch Liteは、修理の参考価格の症状の例に音に関する記載がないため、表から外しています。
          </p>
          <p className="text-sm mt-4" style={muted}>
            任天堂の修理受付ページには、2026年12月18日20時台の確認時点で「現在、オンライン修理受付はメンテナンス中」と表示されていました。申し込みの前に受付の状況をご確認ください。
          </p>
          <p className="text-sm mt-4" style={muted}>
            任天堂は、2026年12月16日以降にサービスセンターへ到着した修理品を、2027年1月5日以降に順次返却すると案内しています。年末年始に使う予定がある場合は、返却の時期も含めて判断してください。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />音が出ないSwitchを売る場合</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>申し込みで伝える：</span>音が出ないことを書き添えます。ゲオ宅配の査定基準では、動作に問題がある本体はジャンク品として扱われます。</li>
            <li>・<span className="font-bold" style={strong}>イヤホンで聞こえるか確かめる：</span>スピーカーだけの不具合か、本体全体の不具合かを伝えられると、査定のやり取りが少なくなります。</li>
            <li>・<span className="font-bold" style={strong}>初期化する：</span>任天堂は、譲渡・廃棄の前にデータを消去するよう案内しています。音が出なくても画面で操作できれば初期化できます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://buy.geo-online.co.jp/guide/assessment_standard_hard', 'ゲオ宅配買取「ゲーム機本体 査定基準」')}、{ext('https://buy.geo-online.co.jp/buyhard/', 'ゲオ宅配買取「動かないゲーム機本体」')}、{ext('https://support.nintendo.com/jp/switch/disposal/index.html', '任天堂「Nintendo Switchの譲渡/廃棄について」')}（2026年12月18日確認）。2つ目の項目は当サイトの整理です。</p>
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
            <Link href="/knowledge/switch-tv-no-display/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchがテレビに映らないとき</p>
              <p className="text-xs" style={muted}>ドック・HDMIの確認手順</p>
            </Link>
            <Link href="/knowledge/repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲーム機の修理料金</p>
              <p className="text-xs" style={muted}>任天堂・SIEの参考価格と受付状況</p>
            </Link>
            <Link href="/knowledge/broken/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>壊れたゲーム機の買取</p>
              <p className="text-xs" style={muted}>各社の扱いとジャンク品の価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
