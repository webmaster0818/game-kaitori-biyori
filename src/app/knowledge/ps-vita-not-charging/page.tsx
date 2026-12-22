import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS Vitaが充電できないときの対処｜ランプの見方と1000・2000の違い・買取価格【2026年12月】";
const DESCRIPTION = "PS Vitaが充電できないときの確認手順を、PlayStation公式の案内で整理しました。PCH-1000と2000のランプやケーブルの違い、USBで充電できない条件、修理受付の終了、充電できない本体の買取価格も確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps vita 充電できない", "ps vita 充電 ランプ", "pch-1000 充電できない", "pch-2000 充電できない", "vita 電源 オレンジ 点滅"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps-vita-not-charging/' },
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
  { q: "PS Vitaの充電にはどのくらいかかりますか？", a: "付属のACアダプターを使うと、残量がない状態から約2時間40分が目安です。遊びながら充電すると長くなります。" },
  { q: "PS Vitaのランプがオレンジ色に点滅しています。", a: "電源ボタンを5秒押し続けたときに点滅する場合は、バッテリーの残量が少なく、起動できない状態です。約30分充電すると起動できるようになります。" },
  { q: "PS Vitaはパソコンから充電できますか？", a: "できます。ただし、本体の電源を完全に切る必要があります。スタンバイモードでは充電できません。" },
  { q: "PCH-1000のケーブルはPCH-2000に使えますか？", a: "PlayStation公式は、2つのシリーズでUSBケーブルの種類が異なると案内しています。お使いの型番に合うケーブルを使ってください。" },
  { q: "充電できないPS Vitaをメーカーで修理できますか？", a: "できません。PCH-1000・1100・2000シリーズのアフターサービスは、2024年4月25日に終了しています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS Vitaが充電できないときの対処と型番別の違い", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PS Vitaが充電できないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS Vitaが充電できないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>確認の手順、型番別のランプの見方、売る場合の価格【2026年12月23日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS Vitaが充電できないときは、延長コードを外して壁のコンセントにつなぎ、ケーブルの向きと端子の汚れを確認します。残量がない状態では、約30分充電するまで起動できません。メーカーの修理受付は、2024年4月25日に全シリーズで終了しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月23日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>壁のコンセントに直接つなぎ、30分ほど充電してから電源を入れます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に試すこと：</span>延長コードを外し、ケーブルの抜け、向き、端子の汚れを確認します。</li>
            <li>・<span className="font-bold" style={strong}>オレンジ色の点滅：</span>残量が少なく起動できない状態です。約30分充電します。</li>
            <li>・<span className="font-bold" style={strong}>USBで充電する場合：</span>本体の電源を完全に切ってからつなぎます。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>電源が入らない本体は、駿河屋の動作不良品の一覧でPCH-1000が1,400円、PCH-2000が1,800円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS Vitaが充電できないときの確認手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 壁のコンセントに直接つなぐ：</span>延長コードやタップを使っている場合は外します。</li>
            <li><span className="font-bold" style={strong}>2. ケーブルの抜けと汚れを確認する：</span>ACアダプター、電源コード、USBケーブルの接続を確かめます。端子が汚れていると通電しないことがあるため、乾いた柔らかい布や綿棒でふきます。</li>
            <li><span className="font-bold" style={strong}>3. ケーブルの向きを確認する：</span>PCH-1000シリーズは、PlayStationのマークが見える向きで差し込みます。向きが違うと充電できない場合があります。</li>
            <li><span className="font-bold" style={strong}>4. 30分ほど充電してから電源を入れる：</span>電源ボタンを5秒押し続けてランプがオレンジ色に点滅する場合は、残量が少なく起動できない状態です。</li>
            <li><span className="font-bold" style={strong}>5. パソコンなどのUSB端子で試す：</span>PS Vitaの電源を完全に切ってつなぎます。充電できれば、ACアダプターか電源コードの不具合が考えられます。</li>
            <li><span className="font-bold" style={strong}>6. フリーズを確認する：</span>充電器を外した状態でランプが点灯・点滅している場合は、電源ボタンを30秒長押しして強制的に電源を切ります。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/psvita-charge-troubleshooting/', 'PlayStation「PS Vitaが充電できない／終わらない場合の確認事項」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/psvita-power-troubleshooting/', 'PlayStation「PS Vitaの電源が入らない／起動しない問題を解決する方法」')}、{ext('https://manuals.playstation.net/document/pdf/PCH-2000-3.6_2.pdf', 'PCH-2000シリーズの取扱説明書')}（2026年12月23日確認）。順番は当サイトで整理しています。</p>
          <p className="text-sm mt-4" style={muted}>
            電源ボタンを30秒以上押し続けてもセーフモードの画面が出ない場合について、取扱説明書は、バッテリーを使い切っている可能性があると説明しています。すぐに故障と判断せず、付属のACアダプターで充電してから、もう一度確認します。
          </p>
        </section>
        <section className="mb-12" id="model">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PCH-1000とPCH-2000の充電の違い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>PCH-1000シリーズ</th><th>PCH-2000シリーズ</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"充電中の表示"}</td><td className="text-sm">{"PSボタンがオレンジ色に点灯"}</td><td className="text-sm">{"電源ランプがオレンジ色に点灯"}</td></tr>
                <tr><td className="font-bold text-sm">{"充電が完了したとき"}</td><td className="text-sm">{"消灯する"}</td><td className="text-sm">{"消灯する"}</td></tr>
                <tr><td className="font-bold text-sm">{"起動できない状態の表示"}</td><td className="text-sm">{"PSボタンがオレンジ色に点滅"}</td><td className="text-sm">{"電源ランプがオレンジ色に点滅"}</td></tr>
                <tr><td className="font-bold text-sm">{"ACアダプターでの充電時間"}</td><td className="text-sm">{"約2時間40分"}</td><td className="text-sm">{"約2時間40分"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲームの持続時間"}</td><td className="text-sm">{"約3〜5時間"}</td><td className="text-sm">{"約4〜6時間"}</td></tr>
                <tr><td className="font-bold text-sm">{"充電に適した温度"}</td><td className="text-sm">{"10〜30℃"}</td><td className="text-sm">{"10〜30℃"}</td></tr>
                <tr><td className="font-bold text-sm">{"USBケーブル"}</td><td className="text-sm">{"2000シリーズとは種類が異なる"}</td><td className="text-sm">{"1000シリーズとは種類が異なる"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://manuals.playstation.net/document/jp/psvita/basic/charge.html', 'PS Vita ユーザーズガイド「充電する（PCH-1000シリーズ）」')}、{ext('https://manuals.playstation.net/document/jp/psvita/basic/charge2.html', '同「充電する（PCH-2000シリーズ）」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/psvita-power-troubleshooting/', 'PlayStation「PS Vitaの電源が入らない／起動しない問題を解決する方法」')}（2026年12月23日確認）。表示は、スタンバイモードか電源を切った状態で充電したときのものです。充電時間は、残量がない状態からの目安です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>USBで充電できない場合：</span>スタンバイモードでは、USB機器から充電できません。電源ボタンを2秒押し、「電源を切る」を選んで完全に切ります。</li>
            <li>・<span className="font-bold" style={strong}>設定が原因の場合：</span>「設定」＞「システム」＞「USB給電」のチェックを外していると、USBからの充電はできません。</li>
            <li>・<span className="font-bold" style={strong}>充電が終わらない場合：</span>遊びながら充電すると、充電時間は長くなります。電源を切って充電し直します。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://manuals.playstation.net/document/jp/psvita/basic/charge.html', 'PS Vita ユーザーズガイド「充電する（PCH-1000シリーズ）」')}、{ext('https://manuals.playstation.net/document/jp/psvita/basic/charge2.html', '同「充電する（PCH-2000シリーズ）」')}、{ext('https://manuals.playstation.net/document/jp/psvita/settings/usb.html', '同「USB給電」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/psvita-charge-troubleshooting/', 'PlayStation「PS Vitaが充電できない／終わらない場合の確認事項」')}（2026年12月23日確認）。</p>
        </section>
        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />メーカー修理は2024年4月25日に終了</h2>
          <p className="text-sm mt-4" style={muted}>
            SIEは、PCH-1000・1100・2000シリーズのアフターサービスを、2024年4月25日に終了しました。専用の周辺機器も同じ扱いです。充電の確認ページには、改善しない場合にオンライン修理を申し込むよう書かれていますが、受付終了の一覧にPS Vitaの全シリーズが載っているため、現在は修理を申し込めません。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/psvita-charge-troubleshooting/', 'PlayStation「PS Vitaが充電できない／終わらない場合の確認事項」')}（2026年12月23日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            バッテリーは本体に内蔵されています。ユーザーズガイドは、寿命で持続時間が大幅に短くなったときはサポートに問い合わせるよう案内しており、自分で交換する手順は載せていません。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />充電できないPS Vitaを売る場合の価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>動作品（駿河屋）</th><th>動作不良（一覧）</th><th>液晶に難あり（一覧）</th><th>電源が入らない（一覧）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PCH-1000シリーズ"}</td><td className="text-sm">{"12,000円"}</td><td className="text-sm">{"2,500円"}</td><td className="text-sm">{"2,500円"}</td><td className="text-sm">{"1,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PCH-2000シリーズ"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"3,500円"}</td><td className="text-sm">{"2,500円"}</td><td className="text-sm">{"1,800円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PlayStation%20Vita%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「PlayStation Vita本体」')}（PCH-1000 クリスタル・ブラック、PCH-2000 ブラックの本体単体）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月23日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>動作品との差：</span>電源が入らないPCH-2000は1,800円で、動作品（16,000円）との差は14,200円です。別のケーブルやACアダプターで充電できるかを、売る前に確かめることをおすすめします。</li>
            <li>・<span className="font-bold" style={strong}>買取検索の価格は一覧と異なる：</span>駿河屋の買取検索では、「[状態：ジャンク品]」のPCH-2000が6,000円、PCH-1100が5,300円、PCH-1000が「メールにてお見積」です。動作不良品の一覧より高い金額で、どちらが適用されるかは確認できませんでした。申し込みの前に、症状を伝えて確認することをおすすめします。</li>
            <li>・<span className="font-bold" style={strong}>充電だけができない場合：</span>駿河屋の一覧には「充電できない」という区分がありません。残量がなくなると電源が入らないため、「電源落ち、通電不可」と判断される可能性があります。</li>
            <li>・<span className="font-bold" style={strong}>申し込むとき：</span>動作不良品であることをフォームに記入し、商品にも「不良品」と書いたメモを貼ります。</li>
            <li>・<span className="font-bold" style={strong}>データの消去：</span>電源が入るうちに、セーブデータのバックアップと初期化を済ませます。初期化すると、本体メモリーのデータはすべて消えます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E5%93%81%20PlayStation%20Vita%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「ジャンク品 PlayStation Vita本体」')}、{ext('https://www.playstation.com/ja-jp/support/hardware/psvita-power-troubleshooting/', 'PlayStation「PS Vitaの電源が入らない／起動しない問題を解決する方法」')}（2026年12月23日確認）。充電できない場合の扱いは当サイトの見方です。</p>
          <p className="text-sm mt-4" style={muted}>
            カラー別の買取価格は<Link href="/hardware/ps-vita/" style={linkStyle}>PS Vitaの買取価格</Link>にまとめています。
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
            <Link href="/hardware/ps-vita/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS Vitaの買取価格</p>
              <p className="text-xs" style={muted}>カラー別の本体価格とソフトの価格</p>
            </Link>
            <Link href="/software/ps-vita-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS Vitaソフトの買取価格</p>
              <p className="text-xs" style={muted}>限定版と通常版の比較</p>
            </Link>
            <Link href="/knowledge/psp-not-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPが充電できないとき</p>
              <p className="text-xs" style={muted}>型番別の充電条件</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
