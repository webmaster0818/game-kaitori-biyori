import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS4がディスクを読み込まないときの対処｜原因の見分け方と修理7,150円・売却【2026年12月】";
const DESCRIPTION = "PS4がディスクを読み込まないときの対処を、PlayStation公式の手順で整理しました。ディスク側と本体側の見分け方、型番別の手動での取り出し方、修理料金7,150円と買取価格の比較も2026年12月22日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps4 ディスク 読み込まない", "ps4 ディスク 認識しない", "ps4 ディスク 出てこない", "ps4 ディスク 勝手に出る", "ps4 ディスクドライブ 修理"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps4-disc-not-reading/' },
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
  { q: "PS4がディスクを読み込まない原因は何ですか？", a: "ディスクの汚れや傷、対応していない種類のディスク、本体のデータベースの不具合、ディスクドライブの故障が確認の対象です。別のディスクを読み込めるかどうかで、ディスク側か本体側かを見分けられます。" },
  { q: "PS4で音楽CDは再生できますか？", a: "再生できません。PlayStation公式は、データをコピーしたディスクや音楽CDは再生できないと案内しています。" },
  { q: "ディスクが勝手に出てくる場合はどうすればよいですか？", a: "PS4の電源を切って電源ケーブルを外し、電源ボタンを30秒間押し続けます。5分後にケーブルをつなぎ直して電源を入れます。続く場合は、システムソフトウェアの更新と、手動取り出しネジの緩みを確認します。" },
  { q: "ディスクドライブの修理代はいくらですか？", a: "PlayStation公式の参考料金では、オンラインで申し込む場合が7,150円、それ以外の場合が8,250円です（税込・2026年12月22日確認）。対象はCUH-2200シリーズです。" },
  { q: "ディスクを読み込まないPS4は売れますか？", a: "駿河屋は動作不良のPS4も買い取っています。一覧の価格は、CUH-1000番台が6,000円、CUH-2000番台が7,000円、PS4 Proが8,500円です。破損の場合は2,500円です。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS4がディスクを読み込まないときの対処と修理料金", datePublished: '2026-12-22', dateModified: '2027-01-01', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS4がディスクを読み込まないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS4がディスクを読み込まないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>原因の見分け方、手動での取り出し方、修理と売却の比較【2026年12月22日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS4がディスクを読み込まないときは、ディスクを柔らかい布でふき、別のディスクでも試します。ほかのディスクも読み込めない場合は、セーフモードでデータベースを再構築します。直らなければディスクドライブの故障の可能性があり、メーカーの修理料金は7,150円です。修理を受け付けているのはCUH-2200シリーズだけです。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2027年1月1日（SIEの年末年始の修理の案内は同日に確認。手順・料金・買取価格は2026年12月22日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>別のディスクで試し、すべて読めなければデータベースを再構築します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に試すこと：</span>ディスクを中央から端に向かってふき、別のディスクを入れます。</li>
            <li>・<span className="font-bold" style={strong}>データを残したい場合：</span>「データベースを再構築する」ではデータは消えません。初期化は全データが消えます。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>CUH-2200のディスクドライブの修理は、オンラインの申し込みで7,150円です。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋の動作不良品の価格は、型番により6,000〜8,500円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS4がディスクを読み込まないときの確認手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ディスクをふく：</span>清潔で糸くずの出ない柔らかい布で、中央から端に向かってふきます。ベンジンやシンナー、レコードクリーナー、静電気防止剤は使いません。</li>
            <li><span className="font-bold" style={strong}>2. 別のディスクを入れる：</span>ほかのゲーム、Blu-ray Disc、DVDを試します。ほかのディスクを読み込めれば、最初のディスク側の問題と考えられます。</li>
            <li><span className="font-bold" style={strong}>3. 再生できる種類か確認する：</span>音楽CDやデータをコピーしたディスクは、PS4では再生できません。</li>
            <li><span className="font-bold" style={strong}>4. データベースを再構築する：</span>セーフモードの「5. データベースを再構築する」を選びます。ゲームデータやセーブデータは削除されません。</li>
            <li><span className="font-bold" style={strong}>5. PS4を初期化する：</span>改善しない場合は「7. PS4を初期化する（システムソフトウェアを再インストールする）」を選びます。本体のデータがすべて消えるため、先にバックアップが必要です。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-problems-reading-discs/', 'PlayStation「PS4のディスク読み取りのトラブルシューティング」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/safe-mode-playstation/', 'PlayStation「PS5／PS4のセーフモード」')}、PlayStation「PS4 セーフティーガイド」（{ext('https://manuals.playstation.net/document/pdf/CUH-2200A-6.5_2.pdf', 'CUH-2200A')}）（2026年12月22日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            公式の案内では、手順を1つ行うたびにディスクを入れ直して確認します。すべて試しても読み込めない場合は、修理が必要な可能性があります。
          </p>
        </section>
        <section className="mb-12" id="judge">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ディスク側と本体側のどちらに原因があるか</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>考えられる原因</th><th>次に行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"特定の1枚だけ読み込めない"}</td><td className="text-sm">{"そのディスクの汚れ・傷"}</td><td className="text-sm">{"ディスクをふく。直らなければ、販売店やカスタマーサポートに相談する"}</td></tr>
                <tr><td className="font-bold text-sm">{"どのディスクも読み込めない"}</td><td className="text-sm">{"本体のデータベースまたはディスクドライブ"}</td><td className="text-sm">{"データベースの再構築、初期化の順に試す"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームは読めるが、BD・DVDを再生できない"}</td><td className="text-sm">{"初回の認証やHDCPの設定"}</td><td className="text-sm">{"インターネットに接続し、「設定」＞「システム」＞「HDCPを有効にする」を確認する"}</td></tr>
                <tr><td className="font-bold text-sm">{"ディスクが勝手に出てくる"}</td><td className="text-sm">{"電源の状態、手動取り出しネジの緩み"}</td><td className="text-sm">{"電源ケーブルを外し、電源ボタンを30秒押し続けて5分待つ"}</td></tr>
                <tr><td className="font-bold text-sm">{"入れたディスクが出てこない"}</td><td className="text-sm">{"ディスクの詰まり"}</td><td className="text-sm">{"型番に合った方法で、手動で取り出す"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-problems-reading-discs/', 'PlayStation「PS4のディスク読み取りのトラブルシューティング」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（症状から探す）、{ext('https://www.playstation.com/ja-jp/support/error-codes/ps4/ce-35918-6/', 'PlayStation「CE-35918-6の解決方法」')}（2026年12月22日確認）。複数のページの案内を、当サイトで症状別に整理しています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>画面に出るコード：</span>CE-35918-6、CE-32921-7、CE-35290-9、CE-35486-6は、ディスクを読み取れないときのエラーです。CE-30005-8は、HDDまたはディスクドライブへのアクセス中のエラーです。番号別の対処は<Link href="/knowledge/ps4-error-code/" style={linkStyle}>PS4のエラーコード</Link>にまとめています。</li>
            <li>・<span className="font-bold" style={strong}>PS4で再生できないディスク：</span>音楽CD、BD-RE ver.1.0、BD-R／RE XL、ファイナライズしていないDVD、8cmディスク、データをコピーしたディスク、ひび割れ・変形・補修したディスク、紙やシールを貼ったディスクなどです。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/error-codes/ps4/', 'PlayStation「PS4のエラーコード」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（2026年12月22日確認）。</p>
        </section>
        <section className="mb-12" id="eject">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />手動でディスクを取り出す方法（型番別）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>ドライバー</th><th>ネジの場所</th><th>回す方向</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"CUH-1000・1100"}</td><td className="text-sm">{"JIS規格 No.2（3.0〜5.0mm）"}</td><td className="text-sm">{"光沢のあるパネルを外した、本体左端の通風孔の中"}</td><td className="text-sm">{"反時計回り"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-1200"}</td><td className="text-sm">{"JIS規格 No.2（3.0〜5.0mm）"}</td><td className="text-sm">{"上部パネルとHDDを外した奥"}</td><td className="text-sm">{"時計回り"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-2000・2100・2200"}</td><td className="text-sm">{"JIS規格 No.0（1.4〜2.6mm）"}</td><td className="text-sm">{"裏返した底面の、PlayStation Family Markの真上"}</td><td className="text-sm">{"反時計回り"}</td></tr>
                <tr><td className="font-bold text-sm">{"CUH-7000・7100・7200（Pro）"}</td><td className="text-sm">{"JIS規格 No.0（1.4〜2.6mm）"}</td><td className="text-sm">{"裏返した底面の、PlayStation Family Markの真上（キャップの中）"}</td><td className="text-sm">{"反時計回り"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps4-eject-stuck-disc/', 'PlayStation「PS4から手動でディスクを取り出す方法」')}（2026年12月22日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            CUH-1200だけは回す方向が逆です。作業の前に電源を切り、すべてのケーブルを外してください。CUH-7200には、ネジ穴のキャップが付いていない場合があります。
          </p>
        </section>
        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理料金7,150円と買取価格の比較</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>選び方</th><th>金額</th><th>内容</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ディスク読取・駆動ブロックの修理／交換（オンライン）"}</td><td className="text-sm">{"7,150円"}</td><td className="text-sm">{"CUH-2200シリーズのみ受付。オンライン以外は8,250円"}</td></tr>
                <tr><td className="font-bold text-sm">{"動作品として売る場合"}</td><td className="text-sm">{"15,000円"}</td><td className="text-sm">{"駿河屋のCUH-2200AB01（ジェット・ブラック・500GB）"}</td></tr>
                <tr><td className="font-bold text-sm">{"動作不良品として売る場合"}</td><td className="text-sm">{"7,000円"}</td><td className="text-sm">{"駿河屋のCUH-2000番台。シールとHDDの有無では変わらず、破損は2,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"修理してから売る場合の差引"}</td><td className="text-sm">{"＋850円"}</td><td className="text-sm">{"15,000円−7,000円−7,150円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CUH-2200AB01&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（2026年12月22日確認・税込）。差引は当サイトの計算です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>売るために修理する場合：</span>差引は850円で、手間と日数を考えると利点は小さい計算です。オンライン以外で申し込むと8,250円かかり、差引は250円のマイナスになります。</li>
            <li>・<span className="font-bold" style={strong}>使い続ける場合：</span>7,150円で直れば、動作品の買取価格の約半分の費用で使い続けられます。ダウンロード版だけで遊ぶ場合は、修理しない選択肢もあります。</li>
            <li>・<span className="font-bold" style={strong}>CUH-2200以外の型番：</span>メーカーの修理受付は終了しています。駿河屋の動作不良品の価格は、CUH-1000番台が6,000円、CUH-2000番台が7,000円、PS4 Proが8,500円です。</li>
            <li>・<span className="font-bold" style={strong}>ディスクが中に残っている場合：</span>上の表の方法で取り出してから送ります。ディスクは本体とは別の商品のため、入れたままにしないようご注意ください。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月22日確認）。</p>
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
            <Link href="/knowledge/ps4-error-code/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4のエラーコード</p>
              <p className="text-xs" style={muted}>番号別の意味と対処</p>
            </Link>
            <Link href="/knowledge/ps4-noise/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS4がうるさいとき</p>
              <p className="text-xs" style={muted}>ファンの音の原因と手入れ</p>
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
