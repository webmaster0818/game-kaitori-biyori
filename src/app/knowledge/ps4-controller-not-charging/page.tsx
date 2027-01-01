import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS4のコントローラーが充電できないときの対処｜確認手順と修理4,950円・買取価格【2026年12月】";
const DESCRIPTION = "PS4のコントローラー（DUALSHOCK 4）が充電できないときの確認手順を、PlayStation公式の案内で整理しました。リセットの方法、充電中のランプの見分け方、修理料金4,950円と買取価格の比較も2026年12月22日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps4 コントローラー 充電できない", "dualshock4 充電できない", "ps4 コントローラー 充電 ランプ", "ps4 コントローラー リセット", "ps4 コントローラー 修理"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps4-controller-not-charging/' },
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
  { q: "PS4のコントローラーが充電できているかはどこで分かりますか？", a: "スタンバイモード中は、ライトバーがオレンジ色でゆっくり点滅し、充電が完了すると消えます。PS4の起動中は、PSボタンを長押しすると残量とバッテリーのアイコンを確認できます。" },
  { q: "PS4のコントローラーのリセットボタンはどこにありますか？", a: "背面の小さな穴の中にあります。PS4の電源を切ってケーブルを外し、つまようじなど先の細いもので5秒以上押します。" },
  { q: "充電にはどのくらいかかりますか？", a: "残量がない状態から完了まで、約2時間と案内されています。" },
  { q: "PS4のコントローラーの修理代はいくらですか？", a: "PlayStation公式の参考料金では、DUALSHOCK 4の修理／交換は4,950円（税込）です（2026年12月22日確認）。" },
  { q: "充電できないコントローラーは売れますか？", a: "駿河屋の動作不良品の一覧に、純正のDUALSHOCK 4が100円で載っています。動作不良品であることを申し込みのときに伝える必要があります。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS4のコントローラーが充電できないときの対処と修理料金", datePublished: '2026-12-22', dateModified: '2027-01-01', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS4コントローラーの充電" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS4のコントローラーが充電できないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>確認手順、ランプの見分け方、修理料金と買取価格の比較【2026年12月22日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS4のコントローラー（DUALSHOCK 4）が充電できないときは、PS4の再起動、別のUSB端子への差し替え、背面のリセットボタン、別のmicroUSBケーブルの順に試します。改善しない場合の修理料金は4,950円です。通常カラーの買取価格は2,000円前後のため、売るための修理は割高です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2027年1月1日（SIEの年末年始の修理の案内は同日に確認。手順・料金・買取価格は2026年12月22日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>端子・リセット・ケーブルの順に確かめ、直らなければ4,950円の修理か買い替えを選びます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に試すこと：</span>PS4を再起動し、ほかのUSB端子につなぎます。</li>
            <li>・<span className="font-bold" style={strong}>見落としやすい点：</span>PS4の電源がオフの間は充電されません。スタンバイモードでは給電の設定が必要です。</li>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>修理／交換は4,950円（税込）です。</li>
            <li>・<span className="font-bold" style={strong}>買取価格：</span>国内版57件の中央値は2,900円、充電できない純正品は駿河屋で100円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS4のコントローラーが充電できないときの確認手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. PS4を再起動する：</span>公式の案内で最初に挙げられている方法です。</li>
            <li><span className="font-bold" style={strong}>2. 別のUSB端子につなぐ：</span>microUSBケーブルを、PS4本体のほかのUSB端子に差し替えます。</li>
            <li><span className="font-bold" style={strong}>3. コントローラーをリセットする：</span>PS4の電源を切って電源ケーブルを抜き、USBケーブルも外します。背面の小さな穴の中にあるリセットボタンを、つまようじなど先の細いもので5秒以上押します。そのあとUSBケーブルでPS4につなぎ、PSボタンを押します。</li>
            <li><span className="font-bold" style={strong}>4. 別のmicroUSBケーブルで試す：</span>ケーブルを替えて充電できれば、ケーブル側の不具合と考えられます。</li>
            <li><span className="font-bold" style={strong}>5. 改善しなければ修理か買い替えを検討する：</span>SIEは、ここまで試しても改善しない場合は不具合の可能性があるとして、修理の申し込みを案内しています。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/accessories-dualshock-4-charge/', 'PlayStation「スタンバイモード中にDUALSHOCK 4を充電する方法」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/troubleshoot-dualshock-4/', 'PlayStation「DUALSHOCK 4に問題が発生した場合の解決方法」')}（2026年12月22日確認）。</p>
        </section>
        <section className="mb-12" id="state">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />充電できているかを見分ける方法</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>場面</th><th>正常に充電しているときの表示</th><th>確認すること</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"スタンバイモード中"}</td><td className="text-sm">{"ライトバーがオレンジ色でゆっくり点滅し、完了すると消える"}</td><td className="text-sm">{"「USB端子に給電する」の設定"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4の起動中"}</td><td className="text-sm">{"PSボタンを長押しすると出る画面で、バッテリーのアイコンが点滅する"}</td><td className="text-sm">{"バッテリー残量の表示"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4の電源がオフのとき"}</td><td className="text-sm">{"充電されない"}</td><td className="text-sm">{"電源を入れるか、スタンバイモードにする"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/accessories-dualshock-4-charge/', 'PlayStation「スタンバイモード中にDUALSHOCK 4を充電する方法」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-dualshock-4-wireless-troubleshooting/', 'PlayStation「DUALSHOCK 4のサポート」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-ps4-power-indicator-lights/', 'PlayStation「PS5とPS4の電源ランプ」')}（2026年12月22日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>スタンバイモード中に充電できない場合：</span>PS4の「設定」→「省電力設定」→「スタンバイモード中の機能を設定する」→「USB端子に給電する」を、「常に」か「3時間」にします。「3時間」では、スタンバイモードに入って3時間で給電が止まります。</li>
            <li>・<span className="font-bold" style={strong}>充電にかかる時間：</span>残量がない状態から、完了まで約2時間です。</li>
            <li>・<span className="font-bold" style={strong}>長く使っていなかった場合：</span>SIEは、正常な動作を保つために少なくとも1年に1回は充電するよう案内しています。</li>
            <li>・<span className="font-bold" style={strong}>パソコンなどで充電する場合：</span>USB規格に準拠したケーブルを使います。機器によっては充電できない場合があります。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/accessories-dualshock-4-charge/', 'PlayStation「スタンバイモード中にDUALSHOCK 4を充電する方法」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-dualshock-4-wireless-troubleshooting/', 'PlayStation「DUALSHOCK 4のサポート」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/charge-rest-mode/', 'PlayStation「コントローラーや周辺機器を充電する方法」')}（2026年12月22日確認）。</p>
        </section>
        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理料金4,950円と買取価格の比較</h2>
          <p className="text-sm mt-4" style={muted}>
            DUALSHOCK 4の修理／交換の参考料金は4,950円（税込）で、オンラインで申し込む場合もそれ以外の場合も同額です。駿河屋の買取検索で価格が出ている国内版のDUALSHOCK 4は57件あり、中央値は2,900円でした。修理料金以上の価格が付いていたのは、限定デザインや一部のカラーの9件です。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>DUALSHOCK 4（駿河屋の記載）</th><th>動作品の買取価格</th><th>修理料金との差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ジェット・ブラック（CUH-ZCT2J）"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"−2,950円"}</td></tr>
                <tr><td className="font-bold text-sm">{"グレイシャー・ホワイト（2商品）"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"−2,950円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ジェット・ブラック（旧型の表記の商品）"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"−3,150円"}</td></tr>
                <tr><td className="font-bold text-sm">{"スチール・ブラック（CUH-ZCT2J21）"}</td><td className="text-sm">{"4,200円"}</td><td className="text-sm">{"−750円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ローズ・ゴールド"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"＋50円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゴッド・オブ・ウォー リミテッドエディション"}</td><td className="text-sm">{"8,100円"}</td><td className="text-sm">{"＋3,150円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=DUALSHOCK4&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「DUALSHOCK4」')}（該当128件を2026年12月22日に全件確認。海外版・周辺機器を除いて集計）。グレイシャー・ホワイトは2,000円と1,900円の2商品があり、高いほうを載せています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>売るために修理する場合：</span>ジェット・ブラックなどの通常カラーでは、修理料金が買取価格を上回ります。</li>
            <li>・<span className="font-bold" style={strong}>使い続ける場合：</span>限定デザインを残したいときは、修理／交換で同じデザインのものが戻るかどうかを申し込みの前に確認してください。公式の料金表には、この点の記載が見当たりませんでした。</li>
            <li>・<span className="font-bold" style={strong}>充電できないまま売る場合：</span>駿河屋の動作不良品の一覧では、純正のDUALSHOCK 4は100円です。買取検索のジャンク品の価格は「メールにてお見積」です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月22日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            SIEは、2026年12月24日から2027年1月5日までは、オンライン修理の申し込みのキャンセルや変更を受け付けないと案内しています（年内の返却は、2026年12月23日までに修理拠点へ到着した製品で締め切られました）。申し込みが多く、返却まで最大1か月かかる場合があることも告知されています（2027年1月1日確認）。
          </p>
        </section>
        <section className="mb-12" id="battery">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />内蔵バッテリーの扱い</h2>
          <p className="text-sm mt-4" style={muted}>
            SIEは、DUALSHOCK 4（CUH-ZCT1J・CUH-ZCT2J）を廃棄するときに、リチウムイオン電池を自分で取り外す手順を公開しています。背面のネジ4か所を外してカバーを開け、コネクターを外して取り出す内容です。これは廃棄のための手順で、電池を交換して使い続ける方法としては案内されていません。
          </p>
          <p className="text-sm mt-4" style={muted}>
            外した電池は、端子に絶縁テープを貼ってリサイクル協力店に持ち込みます。膨らんでいる電池は回収の方法が異なるため、自治体に確認してください。コントローラーの捨て方は<Link href="/knowledge/controller-disposal/" style={linkStyle}>コントローラーの捨て方</Link>で説明しています。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/recycling-lithium-ion-battery/', 'PlayStation「リチウムイオン電池を内蔵したPlayStation製品を廃棄する方法」')}（2026年12月22日確認）。</p>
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
            <Link href="/knowledge/ps4-controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4コントローラーの買取</p>
              <p className="text-xs" style={muted}>カラー別の買取価格</p>
            </Link>
            <Link href="/knowledge/ps5-controller-not-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5コントローラーの充電</p>
              <p className="text-xs" style={muted}>端子・ケーブル・設定の確認</p>
            </Link>
            <Link href="/knowledge/ps4-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4の電源がつかないとき</p>
              <p className="text-xs" style={muted}>ランプ別の確認と修理できる型番</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
