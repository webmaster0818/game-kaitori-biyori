import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS5のHDMI端子の修理と映らないときの対処｜修理料金と売却の比較【2026年12月】";
const DESCRIPTION = "PS5の映像が出ないときの確認手順と、HDMI端子の修理を申し込む前に知っておきたいことを、PlayStation公式の案内で整理しました。修理料金の一覧の見方と、駿河屋の買取価格との比較も2026年12月24日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps5 hdmi 修理", "ps5 映らない", "ps5 hdmi 映らない", "ps5 hdmi端子 修理 料金", "ps5 画面 映らない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps5-hdmi-repair/' },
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
  { q: "PS5のHDMI端子の修理料金はいくらですか？", a: "PlayStationの修理料金の一覧に、HDMI端子だけの項目はありません。修理の内容は検査で決まり、10,500円以上になる場合はメールかSMSで見積もりの連絡があります。" },
  { q: "PS5の画面が映らないとき、最初に何をすればよいですか？", a: "別のHDMIケーブルとテレビの別の端子を試し、サウンドバーなどを外してテレビに直接つなぎます。改善しない場合は、電源ケーブルを抜いて20分待ってから差し直します。" },
  { q: "PS5に付属しているHDMIケーブルの種類は？", a: "HDMI 2.1ケーブルです。PlayStation公式は、PS5の機能を活かすために付属のケーブルを使うことを勧めており、古いHDMIケーブルも使えるとしています。" },
  { q: "HDMIケーブルが壊れた場合、修理に出す必要はありますか？", a: "ケーブルだけの不具合であれば、本体の修理は不要です。PlayStationは、HDMIケーブルなどは紛失・破損した場合に限って提供していると案内しています。" },
  { q: "映らないPS5は売れますか？", a: "駿河屋の動作不良品の一覧にPS5本体は載っていません（2026年12月24日確認）。申し込みの前に、映像が出ないことを伝えて扱いを確認します。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS5のHDMI端子の修理と映らないときの対処", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS5のHDMI端子の修理" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS5のHDMI端子の修理と映らないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>確認の順番、修理料金の見方、売る場合の価格【2026年12月24日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS5の映像が出ないときは、修理を申し込む前に、HDMIケーブル、テレビの端子、中継機器を順に替えて確かめます。PlayStationの修理料金の一覧にはHDMI端子だけの項目がなく、修理の内容と料金は検査のあとに決まります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月24日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>ケーブルとテレビを替えても映らない場合に、本体の修理を検討します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に確かめること：</span>別のHDMIケーブル、テレビの別の端子、テレビへの直接接続を試します。</li>
            <li>・<span className="font-bold" style={strong}>電源の入れ直し：</span>電源ケーブルを抜いて20分待ってから差し直します。</li>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>HDMI端子だけの料金はありません。10,500円以上になる場合は見積もりの連絡があります。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋の動作品はCFI-2000A01で68,000円です。メイン基板の交換は30,800円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS5の映像が出ないときに確かめる順番</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. HDMIケーブルの接続を確かめる：</span>付属のHDMIケーブルで、PS5とテレビ（モニター）の両方にしっかり差し込みます。テレビの入力がHDMIの正しいチャンネルになっているかも確かめます。</li>
            <li><span className="font-bold" style={strong}>2. 別のケーブル・別の端子で試す：</span>別のHDMIケーブルを使い、テレビに複数のHDMI端子がある場合は別の端子に差し替えます。PS5に付属しているのはHDMI 2.1ケーブルです。</li>
            <li><span className="font-bold" style={strong}>3. テレビに直接つなぐ：</span>サウンドバー、ホームシアター、キャプチャー機器などを間に入れている場合は外し、PS5をテレビのHDMI端子に直接つなぎます。</li>
            <li><span className="font-bold" style={strong}>4. 電源を入れ直す：</span>テレビとPS5の電源を完全に切り、電源ケーブルを抜いて20分待ってから差し直します。</li>
            <li><span className="font-bold" style={strong}>5. 機器を最新にする：</span>テレビのファームウェアを最新にし、高解像度に必要な設定がないかをテレビの取扱説明書で確かめます。外付けSSDを使っている場合は外して確かめます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-picture-sound-issues/', 'PlayStation「PS5の画像 / 音声のトラブルシューティング」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（症状から探す「映像や音声が出ない／映像が乱れる」）（2026年12月24日確認）。2つのページの手順を、当サイトで試す順に並べました。</p>
          <p className="text-sm mt-4" style={muted}>
            音声だけが出ない場合は、PS5の音声出力がHDMI機器に設定されているか、システムソフトウェアが最新かを確かめます。前回のアップデートのあとから音声の問題が出た場合は、最新のバージョンへの更新が案内されています。
          </p>
        </section>
        <section className="mb-12" id="judge">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ケーブル・テレビ・本体のどこに原因があるか</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>確かめた結果</th><th>考えられる場所</th><th>次に行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"別のケーブルにすると映る"}</td><td className="text-sm">{"HDMIケーブル"}</td><td className="text-sm">{"ケーブルを交換する"}</td></tr>
                <tr><td className="font-bold text-sm">{"テレビの別の端子・別のテレビでは映る"}</td><td className="text-sm">{"テレビ側の端子や設定"}</td><td className="text-sm">{"テレビの設定とファームウェアを確かめる"}</td></tr>
                <tr><td className="font-bold text-sm">{"間の機器を外すと映る"}</td><td className="text-sm">{"サウンドバーなどの中継機器"}</td><td className="text-sm">{"中継機器の対応規格と設定を確かめる"}</td></tr>
                <tr><td className="font-bold text-sm">{"別のケーブル・別のテレビでも映らない"}</td><td className="text-sm">{"PS5本体（HDMI端子を含む）"}</td><td className="text-sm">{"PlayStation Repairs（故障診断）で症状を選び、修理を検討する"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/ps5-picture-sound-issues/', 'PlayStation「PS5の画像 / 音声のトラブルシューティング」')}（2026年12月24日確認）。表は公式の手順の結果を当サイトで場所別に整理したものです。</p>
        </section>
        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />HDMI端子の修理を申し込む前に知っておきたいこと</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>料金表にHDMI端子の項目はない：</span>PlayStationの修理料金の一覧には、HDMI端子だけの項目はありません。PS5の項目は、外装部品、電源ブロック、メイン基板、ディスク読取／駆動ブロック、ディスクドライブ、コントローラーの交換です。どの項目に当たるかは、検査の結果で決まります。</li>
            <li>・<span className="font-bold" style={strong}>見積もりの連絡：</span>修理代金が10,500円以上になる場合は、メールかSMSで見積もりの連絡があり、修理するかキャンセルするかを選べます。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの方法：</span>「修理を申し込む」からメールアドレスを登録して申し込み、修理拠点（プレイステーションクリニック）へ着払いで送ります。修理には通常、到着後数日〜7日ほどかかり、年末年始は日数が延びることがあります。</li>
            <li>・<span className="font-bold" style={strong}>ケーブルの扱い：</span>電源コード、HDMIケーブル、USBケーブルは、紛失・破損した場合に限って提供しています。ケーブルが原因の場合は、本体の修理は不要です。</li>
            <li>・<span className="font-bold" style={strong}>追加したSSD：</span>PS5に自分で追加したSSDは、取り外してから送ります。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（2026年12月24日確認）。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>PS5の修理の内容</th><th>オンライン修理</th><th>オンライン修理以外</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"メイン基板の交換（PS5）"}</td><td className="text-sm">{"30,800円"}</td><td className="text-sm">{"33,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"メイン基板の交換（デジタル・エディション）"}</td><td className="text-sm">{"30,250円"}</td><td className="text-sm">{"32,450円"}</td></tr>
                <tr><td className="font-bold text-sm">{"メイン基板の交換（PS5 Pro）"}</td><td className="text-sm">{"58,300円"}</td><td className="text-sm">{"60,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"外装部品の交換"}</td><td className="text-sm">{"11,000円"}</td><td className="text-sm">{"11,550円"}</td></tr>
                <tr><td className="font-bold text-sm">{"電源ブロックの交換"}</td><td className="text-sm">{"13,200円"}</td><td className="text-sm">{"14,300円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（2026年12月24日確認）。税込の参考料金で、実際の修理料金とは異なる場合があります。HDMI端子の不具合がどの項目に当たるかは公式に記載がないため、表は参考として掲載しています。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理と売却を比べる</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>駿河屋の買取価格（動作品）</th><th>メイン基板の交換（オンライン）</th><th>買取価格に対する割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PS5（CFI-2000A01）"}</td><td className="text-sm">{"68,000円"}</td><td className="text-sm">{"30,800円"}</td><td className="text-sm">{"45%"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5 デジタル・エディション（CFI-2000B01）"}</td><td className="text-sm">{"60,000円"}</td><td className="text-sm">{"30,250円"}</td><td className="text-sm">{"50%"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS5 Pro（CFI-7000B01）"}</td><td className="text-sm">{"130,000円"}</td><td className="text-sm">{"58,300円"}</td><td className="text-sm">{"45%"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=CFI-2000A01&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs/', 'PlayStation「オンライン修理受付サービス」')}（2026年12月24日確認）。割合は当サイトの計算で、メイン基板の交換になった場合の参考です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>動作不良品の一覧：</span>駿河屋の「動作不良ゲームハード買取保証」の一覧にPS5本体は載っていません（2026年12月24日確認）。映像が出ない本体を売る場合は、申し込みの前に扱いを確認します。</li>
            <li>・<span className="font-bold" style={strong}>映像が出ないまま売る場合：</span>本体の初期化やPlayStation Networkのサインアウトができません。セーフモードは画面が映ることが前提のため、まずケーブルとテレビを替えて映るかを確かめます。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの書き方：</span>駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月24日確認）。</p>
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
            <Link href="/knowledge/ps5-error-code/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5のエラーコード</p>
              <p className="text-xs" style={muted}>番号別の意味と対処</p>
            </Link>
            <Link href="/knowledge/ps5-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5が起動しないとき</p>
              <p className="text-xs" style={muted}>電源ランプ別の確認</p>
            </Link>
            <Link href="/hardware/ps5/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS5の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
