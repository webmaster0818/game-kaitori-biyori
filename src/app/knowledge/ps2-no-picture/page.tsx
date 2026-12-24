import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS2がテレビに映らないときの対処｜端子別のケーブルと映像出力の設定【2026年12月】";
const DESCRIPTION = "PS2がテレビに映らないときの確認手順を、SCPH-10000・77000・90000の取扱説明書で整理しました。テレビの端子別に必要なケーブル、コンポーネント映像出力の設定、修理の受付終了、買取価格も掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps2 映らない", "ps2 テレビ 映らない", "ps2 コンポーネント 設定", "ps2 d端子 映らない", "ps2 映像 出ない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps2-no-picture/' },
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
  { q: "PS2はHDMI端子でテレビにつなげますか？", a: "確認した取扱説明書の接続方法に、HDMI端子は載っていません。ビデオ、S映像、コンポーネント、D映像、AVマルチの各入力端子につなぐ方法が案内されています。" },
  { q: "PS2をコンポーネント端子につないだら映りません。", a: "付属のAVケーブルでつなぎ直して映像を出し、「システム設定」の「コンポーネント映像出力」を「Y Cb/Pb Cr/Pr」にしてから、専用ケーブルをつなぎます。" },
  { q: "PS2のランプは緑色なのに映りません。", a: "電源は入っています。テレビの入力の切り替え、ケーブルの差し込み、ケーブルの不具合の順に確かめます。" },
  { q: "映らないPS2は修理できますか？", a: "SIEのアフターサービスは、最後のSCPH-90000シリーズも2018年8月31日に終了しています（2026年12月25日確認）。" },
  { q: "映らないPS2は売れますか？", a: "駿河屋の動作不良品の一覧では、SCPH-10000〜55000が150円、薄型のSCPH-70000〜90000が400円です（2026年12月25日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS2がテレビに映らないときの対処", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS2がテレビに映らないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS2がテレビに映らないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>ランプと入力の確認、端子別のケーブル、映像出力の設定【2026年12月25日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS2がテレビに映らないときは、本体前面のランプが緑色になっているか、テレビの入力がPS2をつないだ端子に合っているかを確かめます。コンポーネント端子やD端子で映らない場合は、黄・白・赤のAVケーブルにつなぎ替えて、本体の「コンポーネント映像出力」の設定を見直します。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月25日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>ランプ、テレビの入力、ケーブル、映像出力の設定の順に確かめます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>ランプが赤色：</span>電源が入っていません。電源ボタンを押して緑色にします。</li>
            <li>・<span className="font-bold" style={strong}>コンポーネント・D端子：</span>本体の設定が必要です。「Y Cb/Pb Cr/Pr」を選びます。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>SIEのアフターサービスは、全型番で終了しています。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋の動作不良品の一覧では、SCPH-10000〜55000が150円、薄型が400円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS2がテレビに映らないときの手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 本体のランプの色を見る：</span>前面のランプが赤色の場合は、まだ電源が入っていません。電源ボタンを押して、緑色にします。</li>
            <li><span className="font-bold" style={strong}>2. テレビの入力を切り替える：</span>PS2をつないだ端子に、テレビの入力を合わせます。</li>
            <li><span className="font-bold" style={strong}>3. ケーブルを差し直す：</span>AVケーブルが、本体のAV MULTI OUT端子とテレビの両方に、奥まで差し込まれているかを確かめます。</li>
            <li><span className="font-bold" style={strong}>4. 別のケーブルで試す：</span>使っているケーブルに問題がある場合があります。PS2に対応したケーブルがほかにあれば交換します。</li>
            <li><span className="font-bold" style={strong}>5. テレビに直接つなぐ：</span>ビデオデッキやセレクターを通している場合は外し、本体とテレビを直接つなぎます。</li>
            <li><span className="font-bold" style={strong}>6. 付属のAVケーブルで設定を見直す：</span>コンポーネント映像入力端子やD端子につないでいる場合は、付属のAVケーブル（黄・白・赤）につなぎ替えて映像を出し、「コンポーネント映像出力」の設定を確かめます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-77000CB_WEB.pdf', 'PS2（SCPH-77000）取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_2_WEB.pdf', 'PS2（SCPH-90000）クイックリファレンス')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-10000_WEB.pdf', 'PS2（SCPH-10000）取扱説明書')}（2026年12月25日確認）。3冊の「故障かな？と思ったら」の内容を、当サイトで試す順に並べました。</p>
          <p className="text-sm mt-4" style={muted}>
            SCPH-10000の取扱説明書は、画像が出ない原因として、使えるディスクが入っていないことや、ディスクがずれていることも挙げています。ディスクを抜いた状態でも、本体のメニューが映るかを確かめます。
          </p>
        </section>
        <section className="mb-12" id="cable">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />テレビの端子と必要なケーブル</h2>
          <p className="text-sm mt-4" style={muted}>
            PS2の映像は、本体のAV MULTI OUT端子から出力します。取扱説明書の接続方法に、HDMI端子は載っていません。テレビに次のどの端子があるかを確かめ、合うケーブルを使います。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>テレビの端子</th><th>必要なケーブル</th><th>本体の「コンポーネント映像出力」</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ビデオ入力端子（黄・白・赤）"}</td><td className="text-sm">{"付属のAVケーブル"}</td><td className="text-sm">{"設定は不要"}</td></tr>
                <tr><td className="font-bold text-sm">{"S映像入力端子"}</td><td className="text-sm">{"S端子ケーブル（別売り）"}</td><td className="text-sm">{"設定は不要"}</td></tr>
                <tr><td className="font-bold text-sm">{"コンポーネントビデオ入力端子（Y・CB/PB・CR/PR）"}</td><td className="text-sm">{"PS2専用コンポーネントAVケーブル（別売り・SCPH-10100）"}</td><td className="text-sm">{"「Y Cb/Pb Cr/Pr」"}</td></tr>
                <tr><td className="font-bold text-sm">{"D映像入力端子（D1〜D5）"}</td><td className="text-sm">{"PS2専用D端子ケーブル（別売り・SCPH-10330）"}</td><td className="text-sm">{"「Y Cb/Pb Cr/Pr」"}</td></tr>
                <tr><td className="font-bold text-sm">{"AVマルチ入力端子"}</td><td className="text-sm">{"マルチAVケーブル（ソニー・VMC-AVM250）"}</td><td className="text-sm">{"テレビの対応に合わせて「RGB」または「Y Cb/Pb Cr/Pr」"}</td></tr>
                <tr><td className="font-bold text-sm">{"ビデオ入力端子がない"}</td><td className="text-sm">{"RFUアダプターキット（別売り・SCPH-10070）"}</td><td className="text-sm">{"設定は不要"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-77000CB_WEB.pdf', 'PS2（SCPH-77000）取扱説明書')}（2026年12月25日確認）。SCPH-77000の記載です。「設定は不要」は、設定が必要なケーブルとして挙げられていないものを当サイトで表したもので、ほかの型番では記載が異なる場合があります。</p>
          <p className="text-sm mt-4" style={muted}>
            ハイビジョン入力専用のコンポーネント映像入力端子（Y・PB・PR）には、つなぐことができません。新しいテレビにビデオ入力端子がない場合の変換機器については、取扱説明書に記載がないため、対応を販売元に確認します。
          </p>
        </section>
        <section className="mb-12" id="setting">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />映像が乱れる・途中で映らなくなる場合</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>確かめること</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"コンポーネントやD端子につないだら映らない"}</td><td className="text-sm">{"付属のAVケーブルで映像を出し、「システム設定」＞「コンポーネント映像出力」を接続に合わせる"}</td></tr>
                <tr><td className="font-bold text-sm">{"DVDの「プログレッシブ」を「入」にしたら映らない"}</td><td className="text-sm">{"テレビかケーブルがプログレッシブ（525p）に対応していない。「切」に戻す"}</td></tr>
                <tr><td className="font-bold text-sm">{"DVDビデオだけ正常に映らない"}</td><td className="text-sm">{"AVマルチ端子がRGBだけに対応したテレビでは、マルチAVケーブル以外でつなぐ"}</td></tr>
                <tr><td className="font-bold text-sm">{"DVDビデオの画像が乱れる・明るさが変わる"}</td><td className="text-sm">{"ビデオデッキなどを通さず、テレビに直接つなぐ"}</td></tr>
                <tr><td className="font-bold text-sm">{"映像が上下に揺れる"}</td><td className="text-sm">{"ごく一部のテレビで起こることがある。ほかのテレビにつなぐ"}</td></tr>
                <tr><td className="font-bold text-sm">{"映像が乱れる"}</td><td className="text-sm">{"ディスクの傷・汚れ、結露を確かめる"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-77000CB_WEB.pdf', 'PS2（SCPH-77000）取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_2_WEB.pdf', 'PS2（SCPH-90000）クイックリファレンス')}（2026年12月25日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            プログレッシブの設定で画面が映らなくなった場合、SCPH-77000では、DVDビデオをセットして前面のリセットボタンを押し、すぐにコントローラーのSTARTボタンを押したままにすると、「切」に戻せます。ディスクの読み込みに問題がある場合は、<Link href="/knowledge/ps2-disc-not-reading/" style={linkStyle}>PS2がディスクを読み込まないときの対処</Link>をご確認ください。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の受付と、映らないPS2を売る場合の価格</h2>
          <p className="text-sm mt-4" style={muted}>
            SIEのPS2のアフターサービスは、すべての型番で終了しています。最後のSCPH-90000シリーズは、2018年8月31日に終了しました。ケーブルとテレビを替えても映らない場合は、本体側の不具合が考えられます。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>動作品（買取検索）</th><th>動作不良品の保証額</th><th>差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"SCPH-30000"}</td><td className="text-sm">{"8,800円"}</td><td className="text-sm">{"150円"}</td><td className="text-sm">{"8,650円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-39000（ノーマル色）"}</td><td className="text-sm">{"8,000円"}</td><td className="text-sm">{"150円"}</td><td className="text-sm">{"7,850円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-70000CB（チャコールブラック）"}</td><td className="text-sm">{"12,000円"}</td><td className="text-sm">{"400円"}</td><td className="text-sm">{"11,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-77000CB（チャコールブラック）"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"400円"}</td><td className="text-sm">{"12,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"SCPH-90000CB（チャコール・ブラック）"}</td><td className="text-sm">{"14,000円"}</td><td className="text-sm">{"400円"}</td><td className="text-sm">{"13,600円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%97%E3%83%AC%E3%82%A4%E3%82%B9%E3%83%86%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B32%E6%9C%AC%E4%BD%93%20SCPH&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（本体単体）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}（2026年12月25日確認）。差は当サイトの計算で、送料などは含みません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>売る前に別の端子で確かめる：</span>動作品と動作不良品の差は、表の型番で7,850円〜13,600円です。ケーブルや設定が原因であれば動作品として申し込めるため、黄・白・赤のAVケーブルでも試してから判断します。</li>
            <li>・<span className="font-bold" style={strong}>テレビがない場合：</span>映るかどうかを確かめられないときは、未確認であることを申し込みの際に書き添えます。</li>
            <li>・<span className="font-bold" style={strong}>ケーブルの扱い：</span>付属のAVケーブルがそろっているかも確かめます。付属品の不足は、減額の対象になる場合があります。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの書き方：</span>駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月25日確認）。1〜3番目は当サイトの補足です。</p>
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
            <Link href="/knowledge/ps2-disc-not-reading/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS2がディスクを読み込まないとき</p>
              <p className="text-xs" style={muted}>取扱説明書の手順と使えるディスク</p>
            </Link>
            <Link href="/hardware/ps2/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS2の買取価格</p>
              <p className="text-xs" style={muted}>型番・色別の本体価格</p>
            </Link>
            <Link href="/software/ps2-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS2ソフトの買取価格</p>
              <p className="text-xs" style={muted}>価格の分布と上位のソフト</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
