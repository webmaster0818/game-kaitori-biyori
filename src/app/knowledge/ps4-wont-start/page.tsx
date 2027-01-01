import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS4の電源がつかないときの対処｜ランプ別の確認と、修理できる型番・売却価格【2026年12月】";
const DESCRIPTION = "PS4の電源がつかないときの対処を、電源ランプの色別にPlayStation公式の案内で整理しました。メーカー修理を受け付けているのはCUH-2200だけです。型番別の受付終了日と、動作不良品の買取価格も2026年12月22日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps4 電源つかない", "ps4 電源 入らない", "ps4 起動しない", "ps4 青ランプ 点滅", "ps4 修理 電源"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps4-wont-start/' },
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
  { q: "PS4の電源がまったくつかない原因は何ですか？", a: "公式の案内では、電源コードや電源タップの接続、本体の熱、システムの不具合、本体の故障が確認の対象になっています。壁のコンセントに直接つなぎ、電源コードを抜いて3分以上待ってから試してください。" },
  { q: "PS4のランプが青く点滅したまま起動しません。", a: "SIEは、青のまま白に変わらない場合は本体がフリーズしていると案内しています。電源プラグを抜いて3分待ってからつなぎ直し、続く場合はセーフモードでシステムソフトウェアを再インストールします。再インストールの方法によってはデータが消えます。" },
  { q: "PS4の修理はまだできますか？", a: "2026年12月22日の確認では、CUH-2200シリーズは受付終了の一覧に載っていません。CUH-1000〜2100とPS4 Pro（CUH-7000〜7200）は受付が終了しています。" },
  { q: "電源がつかないPS4の修理代はいくらですか？", a: "CUH-2200の参考料金は、オンラインで申し込む場合、電源ブロックの交換が6,600円、メイン基板の交換が16,500円です（税込）。実際の料金は診断後に決まります。" },
  { q: "電源がつかないPS4は売れますか？", a: "駿河屋の動作不良品の一覧では、シールとHDDがある状態でPS4が6,000円、薄型が7,000円、PS4 Proが8,500円です。破損の場合は2,500円です（2026年12月22日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS4の電源がつかないときの対処と、修理・売却の比較", datePublished: '2026-12-22', dateModified: '2027-01-01', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS4の電源がつかないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS4の電源がつかないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>電源ランプ別の確認、修理できる型番、売却との比較【2026年12月22日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS4の電源がつかないときは、電源コードを抜いて3分以上待ち、壁のコンセントに直接つなぎ直します。改善しない場合は、セーフモードでの起動を試します。メーカーの修理を受け付けているのはCUH-2200シリーズだけで、ほかの型番は受付が終了しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2027年1月1日（SIEの年末年始の修理の案内は同日に確認。手順・料金・買取価格は2026年12月22日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>コードの抜き差しとセーフモードを試し、だめなら型番で修理か売却かを決めます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に試すこと：</span>電源コードを抜いて3分以上待ち、壁のコンセントに直接つなぎます。</li>
            <li>・<span className="font-bold" style={strong}>データを残したい場合：</span>「データベースを再構築する」ではデータは消えません。「初期化」は全データが消えます。</li>
            <li>・<span className="font-bold" style={strong}>修理できる型番：</span>CUH-2200シリーズだけです。電源ブロックは6,600円、メイン基板は16,500円です。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋では、動作しないPS4が型番により6,000〜8,500円で掲載されています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="lamp">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />電源ランプの色で状態を確かめる</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>PS4の電源ランプ</th><th>状態</th><th>公式の対処</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"消えたまま"}</td><td className="text-sm">{"電源がオフ、または電気が来ていない"}</td><td className="text-sm">{"電源コードの接続を確認し、壁のコンセントに直接つなぐ"}</td></tr>
                <tr><td className="font-bold text-sm">{"青のまま白に変わらない・白で点滅が続く"}</td><td className="text-sm">{"本体のエラー（フリーズ）"}</td><td className="text-sm">{"電源プラグを抜いて3分待ち、つなぎ直す。続く場合はセーフモードでソフトウェアを再インストールする"}</td></tr>
                <tr><td className="font-bold text-sm">{"赤で点滅"}</td><td className="text-sm">{"本体のオーバーヒート"}</td><td className="text-sm">{"電源を切って冷まし、風通しのよい場所に移す。通風孔がふさがっていないか確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"白で点灯しているのに映らない"}</td><td className="text-sm">{"電源は入っている"}</td><td className="text-sm">{"HDMIケーブルの接続や、テレビの入力切り替えを確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"オレンジで点灯"}</td><td className="text-sm">{"スタンバイモード"}</td><td className="text-sm">{"コントローラーのPSボタンを押す"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-ps4-power-indicator-lights/', 'PlayStation「PS5とPS4の電源ランプ」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-power-troubleshooting/', 'PlayStation「PS4の電源が勝手に落ちる／電源が入らない場合」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（症状から探す）（2026年12月22日確認）。「消えたまま」の対処は、電源が入らない場合の案内を当サイトで対応させたものです。</p>
        </section>
        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />電源が入らないときに試す順番</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 電源コードをつなぎ直す：</span>電源が切れていることを確かめ、電源コードを抜いて3分以上待ちます。専用の電源コード以外は使わないよう案内されています。</li>
            <li><span className="font-bold" style={strong}>2. 壁のコンセントに直接つなぐ：</span>電源タップを使っている場合は外し、壁のコンセントで起動できるかを試します。</li>
            <li><span className="font-bold" style={strong}>3. ケーブルを確認する：</span>電源コードとHDMIケーブルが正しく接続されているかを確認します。</li>
            <li><span className="font-bold" style={strong}>4. セーフモードで起動する：</span>電源が切れた状態で電源ボタンを押し続け、1度目の電子音から約7秒後の2度目の電子音で指を離します。コントローラーをUSBケーブルでつなぎ、PSボタンを押します。</li>
            <li><span className="font-bold" style={strong}>5. データベースを再構築する：</span>セーフモードの「5. データベースを再構築する」を選びます。ゲームデータやセーブデータは削除されません。</li>
            <li><span className="font-bold" style={strong}>6. PS4を初期化する：</span>「6. PS4を初期化する」は、内蔵HDDのデータがすべて消えます。元に戻せないため、最後の手段として検討してください。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-power-troubleshooting/', 'PlayStation「PS4の電源が勝手に落ちる／電源が入らない場合」')}（2026年12月22日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            セーフモードも起動しない場合について、SIEは別のUSB・HDMI・電源ケーブルを1本ずつ試すことと、電源ケーブルを抜いて20分間そのままにしてからつなぎ直すことを案内しています。それでも起動しない場合は、本体の不具合の可能性があります。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/cannot-start-playstation-safe-mode/', 'PlayStation「セーフモードを起動できない」')}（2026年12月22日確認）。</p>
        </section>
        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理に出せるのはCUH-2200シリーズだけです</h2>
          <p className="text-sm mt-4" style={muted}>
            SIEの電源トラブルの案内では、改善しない場合に修理を申し込むよう記載されています。ただし、PS4の多くの型番はアフターサービスの受付が終了しています。本体に記載された型番を先に確認してください。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>型番</th><th>修理受付の終了日</th><th>動作品の買取価格</th><th>動作不良品の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PS4"}</td><td className="text-sm">{"CUH-1000"}</td><td className="text-sm">{"2020年12月25日"}</td><td className="text-sm">{"9,700円"}</td><td className="text-sm">{"6,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4"}</td><td className="text-sm">{"CUH-1100"}</td><td className="text-sm">{"2020年12月25日"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"6,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4"}</td><td className="text-sm">{"CUH-1200"}</td><td className="text-sm">{"2022年1月31日"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"6,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4（薄型）"}</td><td className="text-sm">{"CUH-2000"}</td><td className="text-sm">{"2022年12月22日"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"7,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4（薄型）"}</td><td className="text-sm">{"CUH-2100"}</td><td className="text-sm">{"2023年10月31日"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"7,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4（薄型）"}</td><td className="text-sm">{"CUH-2200"}</td><td className="text-sm">{"一覧に記載なし（受付中）"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"7,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4 Pro"}</td><td className="text-sm">{"CUH-7000"}</td><td className="text-sm">{"2023年1月31日"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"8,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4 Pro"}</td><td className="text-sm">{"CUH-7100"}</td><td className="text-sm">{"2023年12月20日"}</td><td className="text-sm">{"14,000円"}</td><td className="text-sm">{"8,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4 Pro"}</td><td className="text-sm">{"CUH-7200"}</td><td className="text-sm">{"2025年11月30日"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"8,500円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-2200AB01&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（各型番のジェット・ブラック、本体単体。CUH-7000番台は1TB、ほかは500GB）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（シールとHDDがある場合）（いずれも2026年12月22日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            修理を受け付けているCUH-2200の参考料金（オンラインで申し込む場合・税込）は、電源ブロックの交換が6,600円、メイン基板の交換が16,500円です。オンライン以外では、それぞれ7,700円、18,700円です。見積額が10,500円以上になった場合は連絡があり、修理するかキャンセルするかを選べます。
          </p>
          <p className="text-sm mt-4" style={muted}>
            SIEは、2026年12月24日から2027年1月5日までは、オンライン修理の申し込みのキャンセルや変更を受け付けないと案内しています（年内の返却は、2026年12月23日までに修理拠点へ到着した製品で締め切られました）。申し込みが多く、返却まで最大1か月かかる場合があることも告知されています（2027年1月1日確認）。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（2026年12月22日確認）。料金は検査料・部品代・送料を含んだ金額と案内されています。</p>
        </section>
        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />電源が入らないCUH-2200は、修理と売却のどちらがよいか</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>故障箇所</th><th>修理の参考料金</th><th>動作品の買取価格</th><th>動作不良品の買取価格</th><th>修理してから売る場合の差引</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"電源ブロック"}</td><td className="text-sm">{"6,600円"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"7,000円"}</td><td className="text-sm">{"＋1,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"メイン基板"}</td><td className="text-sm">{"16,500円"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"7,000円"}</td><td className="text-sm">{"−8,500円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、駿河屋 公式買取検索（CUH-2200AB01・2026年12月22日確認）。差引は「動作品の買取価格−動作不良品の買取価格−修理の参考料金」で当サイトが計算しました。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>電源ブロックの故障：</span>修理してから売っても差引は1,400円にとどまります。使い続ける予定がなければ、動作不良品として売る方法も選べます。</li>
            <li>・<span className="font-bold" style={strong}>メイン基板の故障：</span>修理料金が動作品の買取価格を上回るため、売るための修理は割高です。</li>
            <li>・<span className="font-bold" style={strong}>ほかの型番：</span>メーカーの修理は選べません。駿河屋では、動作不良のPS4が「シールとHDDあり」の状態なら6,000〜8,500円、破損の場合は2,500円で掲載されています。</li>
            <li>・<span className="font-bold" style={strong}>買取検索での表示：</span>買取検索の「[状態：ジャンク品]」のPS4本体は、価格が出ず「メールにてお見積」と表示されています（{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E5%93%81%20PS4&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「ジャンク品 PS4」')}）。</li>
            <li>・<span className="font-bold" style={strong}>送るときの注意：</span>駿河屋は、動作不良品であることをフォームに記入し、商品にも「不良品」と書いたメモを貼るよう案内しています。価格は検品後に確定します。</li>
            <li>・<span className="font-bold" style={strong}>データの扱い：</span>電源が入らないと初期化ができません。売る前の備えは<Link href="/knowledge/data-delete/" style={linkStyle}>ゲーム機のデータ消去</Link>をご覧ください。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月22日確認）。</p>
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
            <Link href="/knowledge/ps4-lifespan/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4の寿命</p>
              <p className="text-xs" style={muted}>型番別の修理受付の終了日</p>
            </Link>
            <Link href="/knowledge/broken/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>壊れたゲーム機の買取</p>
              <p className="text-xs" style={muted}>各社の扱いとジャンク品の価格</p>
            </Link>
            <Link href="/hardware/ps4/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
