import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS2がディスクを読み込まないときの対処｜取扱説明書の手順と買取価格【2026年12月】";
const DESCRIPTION = "PS2がディスクを読み込まないときの対処を、PlayStation公式の取扱説明書で整理しました。「読み込みに失敗しました。」と出るときの確認、使えるディスク、読み込み速度の設定、修理の受付終了日、壊れた本体の買取価格も掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps2 ディスク 読み込まない", "ps2 読み込みに失敗しました", "ps2 ディスク 認識しない", "ps2 トレイ 開かない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps2-disc-not-reading/' },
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
  { q: "PS2に「読み込みに失敗しました。」と表示されます。", a: "取扱説明書は、レーベル面を上にしてセットしているか、ディスクに傷や汚れがないかを確かめるよう案内しています。" },
  { q: "PS2のレンズは自分で掃除してもよいですか？", a: "取扱説明書は、レンズに触らないよう注意しています。当サイトで確認した取扱説明書に、レンズを掃除する手順の記載はありません。" },
  { q: "PS2のディスクトレイが開きません。", a: "SCPH-10000の取扱説明書は、電源コードの差し込みと、本体背面の主電源スイッチを確かめるよう案内しています。" },
  { q: "ディスクを読み込まないPS2は修理できますか？", a: "SIEのアフターサービスは、最後のSCPH-90000シリーズも2018年8月31日に終了しています（2026年12月24日確認）。" },
  { q: "ディスクを読み込まないPS2は売れますか？", a: "駿河屋の動作不良品の一覧では、SCPH-10000〜55000が150円、薄型のSCPH-70000〜90000が400円です。買取検索には、SCPH-90000のジャンク品が2,700円で載っています（2026年12月24日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS2がディスクを読み込まないときの対処", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS2がディスクを読み込まないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS2がディスクを読み込まないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>取扱説明書の手順、使えるディスク、修理と売却【2026年12月24日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS2がディスクを読み込まないときは、レーベル面を上にしてセットし直し、ディスクの汚れを柔らかい布でふき取ります。寒い場所から移した直後は結露の可能性があるため、数時間置きます。別のディスクでも読み込まない場合は本体側の不具合が考えられますが、メーカーの修理は全型番で終了しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月24日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>ディスクの向き、汚れ、結露の順に確かめ、別のディスクで本体の不具合かを見分けます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に行うこと：</span>レーベル面を上にしてセットし直し、中心から外へ向けてふきます。</li>
            <li>・<span className="font-bold" style={strong}>結露：</span>ディスクを取り出し、電源コードを抜いて数時間置きます。</li>
            <li>・<span className="font-bold" style={strong}>設定：</span>「ディスク読み込み速度」を「標準」にします。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>SIEのアフターサービスは、2018年8月31日までに全型番で終了しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS2がディスクを読み込まないときに確かめる順番</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ディスクの向き：</span>ディスクのレーベル面を上にして、セットし直します。</li>
            <li><span className="font-bold" style={strong}>2. ディスクの汚れと傷：</span>柔らかい布で、中心から外の方向へ軽くふきます。ベンジンやレコードクリーナー、静電気防止剤は使いません。</li>
            <li><span className="font-bold" style={strong}>3. 結露：</span>寒い場所から暖かい場所へ移した直後は、レンズやディスクに露がつくことがあります。ディスクを取り出し、電源コードを抜いて数時間置きます。</li>
            <li><span className="font-bold" style={strong}>4. ディスクの種類：</span>PS2で再生できるディスクかを確かめます。</li>
            <li><span className="font-bold" style={strong}>5. ディスク読み込み速度の設定：</span>本体の設定を「高速」に変えている場合は、「標準」に戻します。</li>
            <li><span className="font-bold" style={strong}>6. 電源の入れ直し：</span>電源を切り、電源コードをコンセントに差し直してから、もう一度電源を入れます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-77000CB_WEB.pdf', 'PS2（SCPH-77000）取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_2_WEB.pdf', 'PS2（SCPH-90000）クイックリファレンス')}（2026年12月24日確認）。2冊の「故障かな？と思ったら」と使用上のご注意の内容を、当サイトで試す順に並べました。</p>
          <p className="text-sm mt-4" style={muted}>
            ほかのディスクでも読み込まない場合は、本体側の不具合が考えられます。取扱説明書は、レンズが汚れると正しく動作しないことがあるとしたうえで、レンズに触らないよう注意しています。
          </p>
        </section>
        <section className="mb-12" id="message">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />「読み込みに失敗しました。」と出るとき</h2>
          <p className="text-sm mt-4" style={muted}>
            SCPH-77000の取扱説明書では、このメッセージが出た場合に確かめることとして、レーベル面を上にしてセットすることと、ディスクの傷や汚れを挙げています。上の手順の1と2にあたります。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>確かめること</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"「読み込みに失敗しました。」と表示される"}</td><td className="text-sm">{"ディスクの向き、傷、汚れ"}</td></tr>
                <tr><td className="font-bold text-sm">{"テレビの映像が乱れる"}</td><td className="text-sm">{"再生できるディスクか、傷・汚れ、結露、寒い場所からの移動、映像端子の設定"}</td></tr>
                <tr><td className="font-bold text-sm">{"DVD-R・DVD-RWが再生できない"}</td><td className="text-sm">{"ファイナライズされているか"}</td></tr>
                <tr><td className="font-bold text-sm">{"初代プレイステーションのソフトが動かない"}</td><td className="text-sm">{"一部のソフトは正常に動作しないことがある"}</td></tr>
                <tr><td className="font-bold text-sm">{"ランプが赤く点滅し、操作できない"}</td><td className="text-sm">{"本体の温度上昇。点滅が止まるまで待つ"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-77000CB_WEB.pdf', 'PS2（SCPH-77000）取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_2_WEB.pdf', 'PS2（SCPH-90000）クイックリファレンス')}（2026年12月24日確認）。</p>
        </section>
        <section className="mb-12" id="format">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS2で使えるディスクと読み込み速度の設定</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ゲーム：</span>PS2規格のDVD-ROM・CD-ROMと、プレイステーション規格のCD-ROMです。</li>
            <li>・<span className="font-bold" style={strong}>映像と音楽：</span>DVDビデオと音楽CDです。DVDビデオは地域番号（リージョンコード）が「2」または「ALL」のものに対応します。</li>
            <li>・<span className="font-bold" style={strong}>対応しないもの：</span>映像方式がNTSC以外のディスクは再生できません。円形以外の形のディスクは、故障の原因になるため使いません。</li>
            <li>・<span className="font-bold" style={strong}>読み込み速度：</span>本体の詳細設定に「ディスク読み込み速度」があり、「標準」と「高速」を選べます。高速の読み込みに対応していないソフトでは「標準」を選びます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_2_WEB.pdf', 'PS2（SCPH-90000）クイックリファレンス')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_1_WEB.pdf', 'PS2（SCPH-90000）取扱説明書')}（2026年12月24日確認）。SCPH-90000の記載です。録画したディスクの対応は型番によって異なるため、お使いの型番の取扱説明書をご確認ください。</p>
        </section>
        <section className="mb-12" id="tray">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ディスクトレイが開かないとき（SCPH-10000など）</h2>
          <p className="text-sm mt-4" style={muted}>
            ディスクトレイ式の型番では、電源コードの差し込みと、本体背面のMAIN POWER（主電源）スイッチを確かめます。SCPH-10000の取扱説明書は、この2つを原因として挙げています。
          </p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>SCPH-70000以降の薄型：</span>ディスクカバーを手で開ける形のため、この手順はあてはまりません。ディスクを出し入れするとき以外はカバーを閉じておき、レンズにほこりが付かないようにします。</li>
            <li>・<span className="font-bold" style={strong}>ディスクが入ったままの本体：</span>売る前に取り出せない場合は、申し込みの際にその旨を書き添えます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-10000_WEB.pdf', 'PS2（SCPH-10000）取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps2-docs/JA_SCPH-90000CB_2_WEB.pdf', 'PS2（SCPH-90000）クイックリファレンス')}（2026年12月24日確認）。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の受付と、読み込まないPS2を売る場合の価格</h2>
          <p className="text-sm mt-4" style={muted}>
            SIEのPS2のアフターサービスは、すべての型番で終了しています。終了日は、SCPH-90000シリーズが2018年8月31日、SCPH-50000MB／NHが2015年3月31日、そのほかの型番が2014年3月31日です。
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
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%97%E3%83%AC%E3%82%A4%E3%82%B9%E3%83%86%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B32%E6%9C%AC%E4%BD%93%20SCPH&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（本体単体）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}（2026年12月24日確認）。差は当サイトの計算で、送料などは含みません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>動作不良品の保証額：</span>SCPH-10000〜55000は150円、薄型のSCPH-70000〜90000は400円です。薄型は色にかかわらず同じ金額です。</li>
            <li>・<span className="font-bold" style={strong}>ジャンク品の別の掲載価格：</span>駿河屋の買取検索には「PS2本体［状態：ジャンク品］（型番SCPH-90000）」が2,700円で載っており、一覧の400円と異なります（{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E5%93%81%20%E3%83%97%E3%83%AC%E3%82%A4%E3%82%B9%E3%83%86%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B32&rankBy=purchase_price(int):descending', '検索結果')}）。どちらが適用されるかは公式の記載から判断できないため、申し込みの前に確認します。ほかの型番のジャンク品は「メールにてお見積」です。</li>
            <li>・<span className="font-bold" style={strong}>ソフトも一緒に売る場合：</span>本体が読み込まなくても、ディスクに問題がなければソフトは別に売れます。価格は<Link href="/software/ps2-soft/" style={linkStyle}>PS2ソフトの買取価格</Link>で集計しています。</li>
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
            <Link href="/hardware/ps2/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS2の買取価格</p>
              <p className="text-xs" style={muted}>型番・色別の本体価格</p>
            </Link>
            <Link href="/knowledge/ps3-disc-not-reading/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3がディスクを読み込まないとき</p>
              <p className="text-xs" style={muted}>PS2ソフトを読める型番</p>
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
