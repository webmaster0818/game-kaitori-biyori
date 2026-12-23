import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS4がテレビに映らないときの対処｜HDMIの確認とセーフモードで解像度を変える方法【2026年12月】";
const DESCRIPTION = "PS4がテレビに映らないときの対処を、PlayStation公式サポートで整理しました。HDMIケーブルと接続の確認、20分の電源の入れ直し、セーフモードで解像度を480pにする方法、PS4 ProのHDCP設定、修理と売却の比較も確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps4 映らない", "ps4 テレビ 映らない", "ps4 画面 映らない", "ps4 hdmi 映らない", "ps4 解像度 変更 セーフモード"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps4-no-picture/' },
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
  { q: "PS4の電源は入るのにテレビに映りません。", a: "PlayStation公式サポートは、HDMIケーブルの確認、テレビへの直接接続、電源ケーブルを抜いて20分待つ電源の入れ直し、テレビのファームウェアの確認を案内しています。" },
  { q: "セーフモードで解像度を変えるとデータは消えますか？", a: "「解像度を変更する」は再起動時の解像度を480pにするオプションで、データを消す項目ではありません。「PS4を初期化する」を選ぶとすべてのデータが消えます。" },
  { q: "PS4 Proが4Kテレビに映りません。", a: "テレビがHDCP 2.2に対応していない場合、セーフモードの「HDCPモードを設定する」で「HDCP 1.40のみ」を選びます。解像度は1080pに制限される場合があります。" },
  { q: "映らないPS4は修理できますか？", a: "受付終了の一覧に載っていないのはCUH-2200シリーズだけです（2026年12月23日確認）。HDMI端子だけの参考料金は掲載されていません。" },
  { q: "映らないPS4は売れますか？", a: "駿河屋の動作不良品の保証額は、CUH-2000番台でシールとハードディスクがそろっている場合7,000円、破損している場合2,500円です（2026年12月23日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS4がテレビに映らないときの対処", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS4がテレビに映らないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS4がテレビに映らないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>HDMIの確認、セーフモードの解像度変更、修理と売却【2026年12月23日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS4がテレビに映らないときは、HDMIケーブルの差し込みとテレビの入力を確かめ、サウンドバーなどを外してテレビに直接つなぎます。直らない場合は電源ケーブルを抜いて20分待ち、それでも映らなければセーフモードで解像度を480pに変更します。PS4 Proと4Kテレビの組み合わせでは、HDCPの設定も確かめます。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月23日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>接続を確かめ、電源を入れ直し、セーフモードで解像度を下げます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>接続：</span>HDMIケーブルを差し直し、テレビに直接つなぎます。</li>
            <li>・<span className="font-bold" style={strong}>電源の入れ直し：</span>電源ケーブルを抜いて20分待ちます。</li>
            <li>・<span className="font-bold" style={strong}>セーフモード：</span>「解像度を変更する」で480pにします。データは消えません。</li>
            <li>・<span className="font-bold" style={strong}>PS4 Pro：</span>4Kテレビで映らない場合は「HDCP 1.40のみ」を選びます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="first">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS4がテレビに映らないときの手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. HDMIケーブルを差し直す：</span>同梱のHDMIケーブルが、PS4とテレビの両方にしっかり差し込まれているかを確かめます。テレビに複数のHDMI端子がある場合は別の端子を使い、HDMI用の正しい入力が選ばれているかも確かめます。</li>
            <li><span className="font-bold" style={strong}>2. ケーブルの種類を確かめる：</span>同梱品以外のケーブルを使っている場合は、PS4に対応したハイスピードまたはプレミアムハイスピードのHDMIケーブルかを確かめます。可能であれば別のケーブルを試します。</li>
            <li><span className="font-bold" style={strong}>3. テレビに直接つなぐ：</span>サウンドバー、ホームシアター、ゲームキャプチャー機器などを経由している場合は外し、PS4をテレビのHDMI端子に直接つなぎます。外付けSSDなどの外部ストレージも外して確かめます。</li>
            <li><span className="font-bold" style={strong}>4. 電源を入れ直す：</span>テレビとPS4の電源を完全に切り、電源ケーブルを抜いて20分待ってから接続し直します。</li>
            <li><span className="font-bold" style={strong}>5. テレビのファームウェアを確かめる：</span>テレビやオーディオ機器のファームウェアが最新か、高解像度に必要な設定がないかを、各メーカーの取扱説明書で確かめます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-picture-sound-issues/', 'PlayStation「PS4の画像 / 音声のトラブルシューティング」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（2026年12月23日確認）。修理受付のページでは、テレビのコンセントを抜いて5分以上置く手順も案内されています。</p>
          <p className="text-sm mt-4" style={muted}>
            電源ランプが白く点灯していれば、PS4の電源は入っています。ランプが白く点滅したまま、または青のまま変わらない場合は本体がフリーズしているため、<Link href="/knowledge/ps4-freeze/" style={linkStyle}>PS4がフリーズするとき</Link>の手順をご確認ください。ランプがつかない場合は<Link href="/knowledge/ps4-wont-start/" style={linkStyle}>PS4の電源がつかないとき</Link>をご覧ください。
          </p>
        </section>
        <section className="mb-12" id="safe">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />セーフモードで解像度を変える</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>セーフモードのオプション</th><th>内容</th><th>データへの影響</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"解像度を変更する"}</td><td className="text-sm">{"再起動時に画面の解像度を480pに変更する。画面が表示されない場合に役立つ"}</td><td className="text-sm">{"なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"HDCPモードを設定する（PS4 Proのみ）"}</td><td className="text-sm">{"HDCP 2.2に対応していない4Kテレビで映らない場合に「HDCP 1.40のみ」を選ぶ。解像度が1080pに制限される場合がある"}</td><td className="text-sm">{"なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"初期設定に戻す"}</td><td className="text-sm">{"工場出荷時の設定に戻す"}</td><td className="text-sm">{"ゲーム・セーブデータなどは消えない"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS4を初期化する"}</td><td className="text-sm">{"すべてのユーザーデータを消去する"}</td><td className="text-sm">{"すべて消える"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/safe-mode-playstation/', 'PlayStation「PS5 / PS4のセーフモード」')}（2026年12月23日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>セーフモードの起動方法：</span>電源ボタンを3秒間長押しして電源を切ります。もう一度電源ボタンを長押しし、2度目のビープ音（1度目の約7秒後）で指を離します。USBケーブルでコントローラーをつなぎ、PSボタンを押します。</li>
            <li>・<span className="font-bold" style={strong}>4Kテレビの場合：</span>PS4 Proでは、テレビ・HDMIケーブル・AVアンプなど、つないでいるすべての機器がHDCP 2.2に対応している場合に限り4Kで表示できます。</li>
            <li>・<span className="font-bold" style={strong}>画面が映らないまま操作する場合：</span>セーフモードの画面も映らない場合は、別のテレビで映るかを確かめると、テレビ側の問題かどうかを切り分けられます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/safe-mode-playstation/', 'PlayStation「PS5 / PS4のセーフモード」')}（2026年12月23日確認）。</p>
        </section>
        <section className="mb-12" id="lamp">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />電源ランプの色で分かること</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>電源ランプ</th><th>PS4の状態</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"白色に点灯"}</td><td className="text-sm">{"電源オン"}</td></tr>
                <tr><td className="font-bold text-sm">{"オレンジ色に点灯"}</td><td className="text-sm">{"スタンバイモード"}</td></tr>
                <tr><td className="font-bold text-sm">{"白色に点滅、または青色のまま変わらない"}</td><td className="text-sm">{"本体のフリーズ"}</td></tr>
                <tr><td className="font-bold text-sm">{"赤く点滅"}</td><td className="text-sm">{"本体のオーバーヒート。電源を切って冷まし、風通しのよい場所に移す"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-ps4-power-indicator-lights/', 'PlayStation「PS5とPS4の電源ランプ」')}（2026年12月23日確認）。</p>
        </section>
        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />直らない場合の修理料金と買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>SIEの修理受付</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CUH-1000・1100"}</td><td className="text-sm">{"2020年12月25日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-1200"}</td><td className="text-sm">{"2022年1月31日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2000"}</td><td className="text-sm">{"2022年12月22日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2100"}</td><td className="text-sm">{"2023年10月31日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2200"}</td><td className="text-sm">{"受付終了の一覧に掲載なし"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-7000・7100・7200（Pro）"}</td><td className="text-sm">{"2023年1月31日〜2025年11月30日に終了"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}（2026年12月23日確認）。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>CUH-2200AB01の場合</th><th>金額</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"動作品の買取価格（駿河屋）"}</td><td className="text-sm">{"15,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"動作不良品の保証額（駿河屋・CUH-2xxx シールとHDDあり）"}</td><td className="text-sm">{"7,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"破損している場合の保証額（駿河屋・CUH-2xxx）"}</td><td className="text-sm">{"2,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"メイン基板の交換（オンライン修理）"}</td><td className="text-sm">{"16,500円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-2200AB01&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（本体単体）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（税込）（2026年12月23日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>HDMI端子の修理料金：</span>公式の参考料金に、HDMI端子だけの項目はありません。どの部品の交換になるかは、診断のあとに決まります。</li>
            <li>・<span className="font-bold" style={strong}>売るために修理する場合：</span>動作品と動作不良品の差は8,000円です。仮にメイン基板の交換（16,500円）になると差を上回るため、売ることが目的であれば修理せずに売るほうが手元に残る金額は多くなります。</li>
            <li>・<span className="font-bold" style={strong}>映らない本体を売る場合：</span>初期化ができないため、データが残ったままになります。駿河屋は動作不良品の場合、申し込みのフォームにその旨を書くよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月23日確認）。差は当サイトの計算で、送料などは含みません。</p>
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
            <Link href="/knowledge/ps4-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4の電源がつかないとき</p>
              <p className="text-xs" style={muted}>ランプの状態別の対処</p>
            </Link>
            <Link href="/knowledge/ps4-freeze/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4がフリーズするとき</p>
              <p className="text-xs" style={muted}>強制終了と原因の見分け方</p>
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
