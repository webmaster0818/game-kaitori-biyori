import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS4のコントローラーが反応しないときの対処｜ペアリングとリセットの手順【2026年12月】";
const DESCRIPTION = "PS4のコントローラー（DUALSHOCK 4）が反応しない・つながらないときの対処を、PlayStation公式の案内で整理しました。ペアリングとリセットの手順、有線で通信できる型番、修理料金4,950円と買取価格の比較も掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps4 コントローラー 反応しない", "ps4 コントローラー 接続できない", "ps4 コントローラー ペアリング", "dualshock4 リセット", "ps4 コントローラー 有線"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps4-controller-not-responding/' },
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
  { q: "PS4のコントローラーをペアリングするにはどうしますか？", a: "PS4の電源が入っている状態で、PS4とコントローラーをUSBケーブルでつなぎ、PSボタンを押します。2台以上使う場合は、1台ずつ行います。" },
  { q: "PS4のコントローラーのリセットボタンはどこですか？", a: "背面のL2ボタン付近にある、小さな穴の中です。PS4の電源を切ってケーブルを外し、つまようじなど先の細いもので5秒以上押します。" },
  { q: "PS4のコントローラーは有線で使えますか？", a: "CUH-ZCT2シリーズは、「設定」＞「周辺機器」＞「コントローラー」の「通信方法」で、USBケーブルでの通信に切り替えられます。" },
  { q: "PS4のコントローラーのスティックが勝手に動きます。", a: "公式は、ゲーム側にアナログスティックの設定がある場合は変更を試すことと、コントローラーをリセットすることを案内しています。" },
  { q: "反応しないコントローラーは売れますか？", a: "駿河屋の動作不良品の一覧に、純正のDUALSHOCK 4が100円で載っています（2026年12月25日確認）。動作不良品であることを申し込みの際に伝えます。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS4のコントローラーが反応しないときの対処", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS4コントローラーが反応しないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS4のコントローラーが反応しないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>ペアリング、リセット、有線接続、修理料金と買取価格【2026年12月25日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS4のコントローラー（DUALSHOCK 4）が反応しないときは、PS4の電源を入れた状態でUSBケーブルをつなぎ、PSボタンを押してペアリングし直します。改善しない場合は、背面の小さな穴の中にあるリセットボタンを5秒以上押してから、もう一度ペアリングします。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月25日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>USBケーブルでのペアリング、リセットの順に試し、直らなければ修理か買い替えを選びます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に試すこと：</span>PS4の電源を入れてUSBケーブルでつなぎ、PSボタンを押します。</li>
            <li>・<span className="font-bold" style={strong}>リセット：</span>PS4の電源を切ってから、背面のリセットボタンを5秒以上押します。</li>
            <li>・<span className="font-bold" style={strong}>無線が不安定なとき：</span>CUH-ZCT2シリーズは、USBケーブルでの通信に切り替えられます。</li>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>修理／交換は4,950円です。動作しない純正品は、駿河屋で100円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS4のコントローラーが反応しないときの手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. PS4の電源ランプを見る：</span>PS4の電源が入っているかを確かめます。ランプが白色に点滅し続ける場合や、青色のまま変わらない場合は、コントローラーではなく本体のフリーズです。</li>
            <li><span className="font-bold" style={strong}>2. USBケーブルでPS4につなぎ、PSボタンを押す：</span>PS4の電源が入った状態でつなぐと、ペアリングと充電の両方ができます。ペアリングは、はじめて使うときと、ほかのPS4で使った後に必要です。</li>
            <li><span className="font-bold" style={strong}>3. コントローラーをリセットする：</span>PS4の電源を切って電源ケーブルを抜き、USBケーブルも外します。背面のL2ボタン付近にある小さな穴の中のリセットボタンを、つまようじなど先の細いもので5秒以上押します。</li>
            <li><span className="font-bold" style={strong}>4. もう一度ペアリングする：</span>USBケーブルでPS4につなぎ、PSボタンを押します。ペアリングできると、ライトバーが青色になります。</li>
            <li><span className="font-bold" style={strong}>5. 別のケーブルとUSB端子で試す：</span>ケーブルをつないでも変化がない場合は、ほかのmicroUSBケーブルと、PS4のほかのUSB端子で試します。</li>
            <li><span className="font-bold" style={strong}>6. 直らなければ修理か買い替えを選ぶ：</span>リセットしても問題が続く場合、公式は故障診断（PlayStation Repairs）を案内しています。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/troubleshoot-dualshock-4/', 'PlayStation「DUALSHOCK 4に問題が発生した場合の解決方法」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-dualshock-4-wireless-troubleshooting/', 'PlayStation「DUALSHOCK 4のサポート」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/accessories-dualshock-4-charge/', 'PlayStation「スタンバイモード中にDUALSHOCK 4を充電する方法」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-ps4-power-indicator-lights/', 'PlayStation「PS5とPS4の電源ランプ」')}、{ext('https://manuals.playstation.net/document/jp/ps4/basic/usecontroller.html', 'PS4ユーザーズガイド「ワイヤレスコントローラーを使う」')}（2026年12月25日確認）。公式の別々のページにある手順を、当サイトで試す順に並べました。</p>
          <p className="text-sm mt-4" style={muted}>
            リセットボタンを押す時間は、公式の解決方法のページでは5秒以上、修理受付のページでは3秒から5秒間と書かれています。5秒を目安に押すと、どちらの案内にも沿います。
          </p>
        </section>
        <section className="mb-12" id="symptom">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />症状別に確かめること</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>考えられること</th><th>行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PSボタンを押してもライトバーがつかない"}</td><td className="text-sm">{"バッテリーの残量不足"}</td><td className="text-sm">{"USBケーブルでつないで充電する。残量がない状態から完了まで約2時間かかる"}</td></tr>
                <tr><td className="font-bold text-sm">{"ライトバーが点滅したまま、つながらない"}</td><td className="text-sm">{"ペアリングできていない"}</td><td className="text-sm">{"USBケーブルでPS4につなぎ、PSボタンを押す。続く場合はリセットする"}</td></tr>
                <tr><td className="font-bold text-sm">{"ほかのPS4やPS5で使った後に反応しない"}</td><td className="text-sm">{"ペアリング先が変わっている"}</td><td className="text-sm">{"使いたい本体にUSBケーブルでつなぎ、ペアリングし直す"}</td></tr>
                <tr><td className="font-bold text-sm">{"しばらく操作しないと電源が切れる"}</td><td className="text-sm">{"自動で電源を切る設定"}</td><td className="text-sm">{"「設定」＞「省電力設定」＞「コントローラーの電源を切るまでの時間を設定する」を確かめる"}</td></tr>
                <tr><td className="font-bold text-sm">{"アナログスティックが勝手に動く・反応が悪い"}</td><td className="text-sm">{"ゲーム側の設定、またはコントローラーの不具合"}</td><td className="text-sm">{"ゲームのスティックの設定を変える。改善しなければリセットする"}</td></tr>
                <tr><td className="font-bold text-sm">{"振動しない"}</td><td className="text-sm">{"振動機能がオフ"}</td><td className="text-sm">{"「設定」＞「周辺機器」＞「コントローラー」で「振動を有効にする」にチェックを付ける"}</td></tr>
                <tr><td className="font-bold text-sm">{"5台目がつながらない"}</td><td className="text-sm">{"接続できる台数の上限"}</td><td className="text-sm">{"1台のPS4で同時に使えるのは4台まで。使わないコントローラーを切る"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-dualshock-4-wireless-troubleshooting/', 'PlayStation「DUALSHOCK 4のサポート」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}、{ext('https://manuals.playstation.net/document/jp/ps4/basic/usecontroller.html', 'PS4ユーザーズガイド「ワイヤレスコントローラーを使う」')}、{ext('https://manuals.playstation.net/document/jp/ps4/settings/controller.html', 'PS4ユーザーズガイド「コントローラー」')}、{ext('https://manuals.playstation.net/document/jp/ps4/settings/controlleroff.html', 'PS4ユーザーズガイド「コントローラーの電源を切るまでの時間を設定する」')}（2026年12月25日確認）。「考えられること」は、公式の案内をもとに当サイトで整理しました。</p>
          <p className="text-sm mt-4" style={muted}>
            充電そのものができない場合は、<Link href="/knowledge/ps4-controller-not-charging/" style={linkStyle}>PS4のコントローラーが充電できないときの対処</Link>でランプの見分け方を説明しています。本体が固まっている場合は<Link href="/knowledge/ps4-freeze/" style={linkStyle}>PS4がフリーズするときの対処</Link>をご確認ください。
          </p>
        </section>
        <section className="mb-12" id="usb">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />無線が途切れるときは、有線の通信に切り替えられる型番があります</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>USBケーブルでの通信</th><th>見分け方（公式ガイドの記載）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CUH-ZCT2シリーズ"}</td><td className="text-sm">{"できる（「通信方法」の設定で切り替える）"}</td><td className="text-sm">{"下のCUH-ZCT1シリーズに当てはまらないもの"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-ZCT1シリーズ"}</td><td className="text-sm">{"「通信方法」の設定の対象として記載されていない"}</td><td className="text-sm">{"タッチパッド部分のライトバーが光らない"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://manuals.playstation.net/document/jp/ps4/settings/controller.html', 'PS4ユーザーズガイド「コントローラー」')}、{ext('https://manuals.playstation.net/document/jp/ps4/basic/pn_controller.html', 'PS4ユーザーズガイド「ワイヤレスコントローラー（DUALSHOCK 4）」')}（2026年12月25日確認）。CUH-ZCT2シリーズの見分け方は、公式の記載をもとに当サイトで補いました。</p>
          <p className="text-sm mt-4" style={muted}>
            設定は「設定」＞「周辺機器」＞「コントローラー」の「通信方法」にあります。この項目は、CUH-ZCT2シリーズを接続したことがあるPS4にだけ表示されます。ケーブルをつないだ状態では反応し、無線では反応しない場合に、ボタンの故障ではないことを確かめる方法としても使えます。
          </p>
        </section>
        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理料金4,950円と買取価格の比較</h2>
          <p className="text-sm mt-4" style={muted}>
            DUALSHOCK 4の修理／交換の参考料金は4,950円（税込）です。オンラインで申し込む場合も、それ以外の場合も同額です。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>コントローラー（国内版）</th><th>動作品の買取価格（駿河屋）</th><th>修理料金との差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ジェット・ブラック（CUH-ZCT1J）"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"−3,150円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ジェット・ブラック（CUH-ZCT2J）"}</td><td className="text-sm">{"2,000円"}</td><td className="text-sm">{"−2,950円"}</td></tr>
                <tr><td className="font-bold text-sm">{"グレイシャー・ホワイト（CUH-ZCT2J13）"}</td><td className="text-sm">{"1,900円"}</td><td className="text-sm">{"−3,050円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ローズ・ゴールド（CUH-ZCT2J27）"}</td><td className="text-sm">{"5,000円"}</td><td className="text-sm">{"+50円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Marvel’s Spider-Man Limited Edition"}</td><td className="text-sm">{"9,900円"}</td><td className="text-sm">{"+4,950円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=DUALSHOCK4&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「DUALSHOCK4」')}（2026年12月25日確認）。差は買取価格から修理料金を引いた当サイトの計算で、送料などは含みません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>通常カラー：</span>表の通常カラーは、いずれも修理料金が買取価格を上回ります。売ることが目的であれば、修理に出さずに売るほうが負担を抑えられます。</li>
            <li>・<span className="font-bold" style={strong}>限定デザイン：</span>一部の限定デザインは、動作品の買取価格が修理料金を上回ります。売る前に、デザイン名で検索して価格を確かめます。</li>
            <li>・<span className="font-bold" style={strong}>反応しないまま売る場合：</span>駿河屋の動作不良品の一覧では、純正のDUALSHOCK 4は100円です。</li>
            <li>・<span className="font-bold" style={strong}>PS4本体と一緒に売る場合：</span>本体は動作し、コントローラーだけが反応しない場合は、コントローラーが動作不良であることを申し込みの際に書き添えます。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの書き方：</span>駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月25日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            カラー別の買取価格は<Link href="/knowledge/ps4-controller/" style={linkStyle}>PS4コントローラーの買取価格</Link>に掲載しています。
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
            <Link href="/knowledge/ps4-controller-not-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4コントローラーの充電</p>
              <p className="text-xs" style={muted}>端子・ケーブル・設定の確認</p>
            </Link>
            <Link href="/knowledge/ps4-controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4コントローラーの買取</p>
              <p className="text-xs" style={muted}>カラー別の買取価格</p>
            </Link>
            <Link href="/knowledge/ps4-freeze/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4がフリーズするとき</p>
              <p className="text-xs" style={muted}>本体側の対処と修理</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
