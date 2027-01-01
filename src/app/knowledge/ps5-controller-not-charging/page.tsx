import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS5のコントローラーが充電できないときの対処｜端子・ケーブル・設定の確認【2026年12月】";
const DESCRIPTION = "PS5のコントローラー（DualSense）が充電できないときの確認手順を、PlayStation公式の案内で整理しました。使えないケーブル、型番別のUSB端子の位置、レストモードの設定、修理料金7,480円も2026年12月22日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps5 コントローラー 充電できない", "dualsense 充電できない", "ps5 コントローラー 充電 ランプ", "ps5 コントローラー 充電 ケーブル", "ps5 レストモード 充電"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps5-controller-not-charging/' },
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
  { q: "PS5のコントローラーはスマートフォン用のケーブルで充電できますか？", a: "「充電／同期」用または「充電／データ」用のUSBケーブルであれば試せます。充電専用のケーブルは使えないと、PlayStation公式が案内しています。" },
  { q: "PS5のコントローラーをコンセントから充電できますか？", a: "USB規格に対応した充電器を使えます。ただし、すべてのUSB充電器で充電できるとは限らないと案内されています。" },
  { q: "レストモードで充電されないのはなぜですか？", a: "「レストモード中に使う機能」の「USB端子に給電する」がオフになっている可能性があります。「常に」か「3時間」に設定してください。" },
  { q: "充電が完了したかはどこで分かりますか？", a: "レストモード中は、オレンジ色で点滅していたライトバーが消えると完了です。PS5の起動中は、コントロールセンターの「周辺機器」で残量を確認できます。" },
  { q: "充電できないコントローラーの修理代はいくらですか？", a: "購入から1年以内で、正常な使い方での故障であれば無料です。期間外の参考料金は7,480円（税込）です（2026年12月22日確認）。" },
  { q: "充電できないPS5のコントローラーは売れますか？", a: "駿河屋の買取検索では、ジャンク品のDualSenseが1,000円で掲載されています（2026年12月22日確認）。故障の状態を申し込みのときに伝えてください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS5のコントローラーが充電できないときの対処", datePublished: '2026-12-22', dateModified: '2027-01-01', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS5コントローラーの充電" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS5のコントローラーが充電できないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>USB端子とケーブル、レストモードの設定、修理料金【2026年12月22日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS5のコントローラー（DualSense）が充電できないときは、PS5の別のUSB端子と、データ通信に対応したUSBケーブルで試します。充電専用のケーブルは使えません。改善しない場合は背面のリセットボタンを押します。保証期間外の修理料金は7,480円です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2027年1月1日（SIEの年末年始の修理の案内は同日に確認。手順・料金・買取価格は2026年12月22日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>端子とケーブルを替え、リセットしても直らなければ保証と修理を確認します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に試すこと：</span>別のUSB Type-A端子につなぎ、データ通信に対応したケーブルに替えます。</li>
            <li>・<span className="font-bold" style={strong}>見落としやすい点：</span>PS5の電源がオフの間は充電されません。レストモードでは給電の設定が必要です。</li>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>購入から1年以内の正常な使用での故障は無料、期間外は7,480円です。</li>
            <li>・<span className="font-bold" style={strong}>買取価格：</span>駿河屋の通常カラーは中央値4,350円、ジャンク品は1,000円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS5のコントローラーが充電できないときの確認手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 別のUSB端子につなぐ：</span>PS5に付属のUSBケーブルを、PS5のほかのUSB Type-A端子に差し替えます。端子の位置は次の表のとおりです。</li>
            <li><span className="font-bold" style={strong}>2. ケーブルを替える：</span>「充電／同期」用または「充電／データ」用のUSBケーブルで試します。充電専用のケーブルは使えないと案内されています。</li>
            <li><span className="font-bold" style={strong}>3. USB充電器で試す：</span>USB規格に対応した充電器でも充電できます。ただし、すべての充電器で充電できるとは限りません。</li>
            <li><span className="font-bold" style={strong}>4. コントローラーをリセットする：</span>PS5の電源を切り、USBケーブルを外します。背面のSonyロゴの横にある小さな穴のリセットボタンを、先の細いもので5秒以上押します。そのあと付属のケーブルでPS5につなぎ、PSボタンを押します。</li>
            <li><span className="font-bold" style={strong}>5. PS5を更新する：</span>PS5を操作できる場合は、システムソフトウェアを最新にします。</li>
            <li><span className="font-bold" style={strong}>6. 故障診断を使う：</span>改善しない場合は、PlayStation Repairs（故障診断）で症状を選び、修理の案内を確認します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/dualsense-controller-support/', 'PlayStation「DualSense ワイヤレスコントローラーを接続する方法」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/troubleshoot-dualsense/', 'PlayStation「DualSenseに問題が発生した場合の解決方法」')}（2026年12月22日確認）。2つの案内を当サイトで1つの手順にまとめています。</p>
        </section>
        <section className="mb-12" id="port">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS5の型番で異なるUSB端子の位置</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>PS5の型番</th><th>前面</th><th>背面</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CFI-1000シリーズ"}</td><td className="text-sm">{"Type-A×1、Type-C×1"}</td><td className="text-sm">{"Type-A×2"}</td></tr>
                <tr><td className="font-bold text-sm">{"CFI-2000シリーズ・CFI-7000シリーズ（PS5 Pro）"}</td><td className="text-sm">{"Type-C×2"}</td><td className="text-sm">{"Type-A×2"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-usb-ports-guide/', 'PlayStation「PS5のUSB端子ガイド」')}（2026年12月22日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            前面にType-A端子があるのは、CFI-1000シリーズだけです。CFI-2000以降でType-AのUSBケーブルを使う場合は、背面の端子につなぎます。DualSenseは、PS5のUSB端子に、本体またはコントローラーに付属するケーブルでつなぐよう案内されています。
          </p>
        </section>
        <section className="mb-12" id="rest">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />レストモード中に充電できない場合の設定</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>設定の場所：</span>ホーム画面の「設定」→「システム」→「省電力」→「レストモード中に使う機能」→「USB端子に給電する」を、「常に」か「3時間」にします。</li>
            <li>・<span className="font-bold" style={strong}>アダプティブ充電：</span>CFI-2000シリーズでは、残量に応じて充電時間を調整する「アダプティブ充電」を選べます。付属のUSB Type-Cケーブルで、PS5のType-C端子につなぐ必要があります。別の機器をつなぐと、充電されない場合があります。</li>
            <li>・<span className="font-bold" style={strong}>ライトバーの見方：</span>レストモード中は、充電している間、ライトバーがオレンジ色でゆっくり点滅し、完了すると消えます。</li>
            <li>・<span className="font-bold" style={strong}>PS5の起動中の見方：</span>PSボタンを押してコントロールセンターを開き、「周辺機器」を選ぶと残量を確認できます。充電中は稲妻マークの付いたアイコンが表示されます。</li>
            <li>・<span className="font-bold" style={strong}>PS5の電源がオフのとき：</span>電源がオフの間は、コントローラーを充電できません。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/charge-rest-mode/', 'PlayStation「コントローラーや周辺機器を充電する方法」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/dualsense-controller-support/', 'PlayStation「DualSense ワイヤレスコントローラーを接続する方法」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-ps4-power-indicator-lights/', 'PlayStation「PS5とPS4の電源ランプ」')}（2026年12月22日確認）。</p>
        </section>
        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />直らないときの修理料金と買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>選び方</th><th>金額</th><th>条件</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"保証期間内の修理"}</td><td className="text-sm">{"無料"}</td><td className="text-sm">{"新品の購入日から1年以内で、正常な使い方での故障。購入証明の原本が必要"}</td></tr>
                <tr><td className="font-bold text-sm">{"保証期間外の修理／交換"}</td><td className="text-sm">{"7,480円（税込）"}</td><td className="text-sm">{"オンラインで申し込む場合も、それ以外の場合も同額"}</td></tr>
                <tr><td className="font-bold text-sm">{"充電スタンドの交換"}</td><td className="text-sm">{"2,985円（税込）"}</td><td className="text-sm">{"DualSense ワイヤレスコントローラー充電スタンドの不具合の場合"}</td></tr>
                <tr><td className="font-bold text-sm">{"ジャンク品として売る場合"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"駿河屋の「[状態：ジャンク品]」のDualSense"}</td></tr>
                <tr><td className="font-bold text-sm">{"動作品として売る場合"}</td><td className="text-sm">{"中央値4,350円"}</td><td className="text-sm">{"駿河屋で価格が出ている通常カラー20件"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-after-service-terms/', 'PlayStation「アフターサービス規定」')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=DualSense&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「DualSense」')}（該当77件を2026年12月22日に全件確認し、DualSense Edgeとリミテッドエディションなどを除いて集計）。</p>
          <p className="text-sm mt-4" style={muted}>
            駿河屋の通常カラー20件のうち、修理料金の7,480円以上の価格が付いていたのは、クロマ インディゴ（CFI-ZCT2J11・7,800円）の1件だけです。売ることを目的に、保証期間外で修理すると割高になります。料金の内訳や申し込みの注意点は<Link href="/knowledge/dualsense-repair/" style={linkStyle}>DualSenseの修理料金</Link>で説明しています。
          </p>
          <p className="text-sm mt-4" style={muted}>
            充電できないまま売る場合、駿河屋の買取検索には「[状態：ジャンク品]ワイヤレスコントローラー DualSense」が1,000円で掲載されています。動作不良品の一覧にはDualSenseの掲載がないため、申し込みの前に状態を伝えて、この商品として扱われるかを確認してください。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月22日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            SIEは、2026年12月24日から2027年1月5日までは、オンライン修理の申し込みのキャンセルや変更を受け付けないと案内しています（年内の返却は、2026年12月23日までに修理拠点へ到着した製品で締め切られました）。申し込みが多く、返却まで最大1か月かかる場合があることも告知されています（2027年1月1日確認）。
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
            <Link href="/knowledge/dualsense-repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>DualSenseの修理料金</p>
              <p className="text-xs" style={muted}>保証の条件と買取価格との比較</p>
            </Link>
            <Link href="/knowledge/ps4-controller-not-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4コントローラーの充電</p>
              <p className="text-xs" style={muted}>リセットの方法と修理料金</p>
            </Link>
            <Link href="/knowledge/controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>コントローラーの買取</p>
              <p className="text-xs" style={muted}>機種別の買取価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
