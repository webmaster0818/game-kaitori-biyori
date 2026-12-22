import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PSPが充電できないときの対処｜型番別の充電条件とランプの見方・買取価格【2026年12月】";
const DESCRIPTION = "PSPが充電できないときの確認手順を、PSP-1000・2000・3000・goの取扱説明書で比べて整理しました。USBで充電できない条件、POWERランプの見方、充電できない本体の買取価格も2026年12月22日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["psp 充電できない", "psp 充電 ランプ つかない", "psp usb 充電", "psp-3000 充電できない", "psp 充電時間"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/psp-not-charging/' },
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
  { q: "PSPはUSBケーブルで充電できますか？", a: "PSP-2000・3000・goの取扱説明書には、USB機器からの充電方法が記載されています。PSP-1000の取扱説明書には記載がなく、充電方法として案内されているのはACアダプターだけです。" },
  { q: "PSPの充電ランプがつきません。", a: "ACアダプターの差し込みと、端子の汚れを確認してください。PSP-1000の取扱説明書には、充電してもPOWERランプがすぐに点灯しないことがあるため、そのまま充電するよう書かれています。" },
  { q: "PSPの充電にはどのくらいかかりますか？", a: "ACアダプターでは、PSP-1000・3000・goのいずれも約2時間20分が目安です。USBでは、PSP-3000が約5時間、PSP goが約4時間です。" },
  { q: "充電できないPSPをメーカーで修理できますか？", a: "できません。SIEによるアフターサービスは、PSP-1000・2000が2014年3月31日、PSP goが2016年7月31日、PSP-3000が2019年9月30日に受付を終了しています。" },
  { q: "充電できないPSPは売れますか？", a: "駿河屋の動作不良品の一覧では、電源が入らない本体はPSP-1000が100円、PSP-2000が200円、PSP-3000とPSP goが500円です（2026年12月22日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PSPが充電できないときの対処と型番別の充電条件", datePublished: '2026-12-22', dateModified: '2026-12-22', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PSPが充電できないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PSPが充電できないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>型番別の充電条件、ランプの見方、売る場合の価格【2026年12月22日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PSPが充電できないときは、USBケーブルではなく、専用のACアダプターで充電します。PSP-3000は残量がない状態ではUSBから充電できず、PSP-1000はワイヤレスLANの使用中に充電できません。充電が始まると、POWERランプがオレンジ色に点灯します。メーカーの修理受付は全機種で終了しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月22日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>ACアダプターに替え、端子の汚れとバッテリーの取り付けを確認します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に試すこと：</span>専用のACアダプターをコンセントにつなぎ、端子の汚れをふきます。</li>
            <li>・<span className="font-bold" style={strong}>USBで充電できない場合：</span>PSP-3000は、残量がない状態ではUSBから充電できません。</li>
            <li>・<span className="font-bold" style={strong}>充電中の表示：</span>POWERランプがオレンジ色に点灯し、完了すると消えます。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>電源が入らない本体は、駿河屋で100〜500円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>料金は公式の参考料金、買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PSPが充電できないときの確認手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. ACアダプターで充電する：</span>USBケーブルで充電している場合は、ACアダプターに替えます。PSP-3000は、バッテリー残量がない状態ではUSB機器から充電できません。</li>
            <li><span className="font-bold" style={strong}>2. 差し込みを確認する：</span>ACアダプターと電源コードを、本体とコンセントにしっかり差し込みます。</li>
            <li><span className="font-bold" style={strong}>3. 接続端子をふく：</span>本体、ACアダプター、USBケーブルの端子の汚れを、乾いた布や綿棒でふきます。</li>
            <li><span className="font-bold" style={strong}>4. 専用のACアダプターか確認する：</span>取扱説明書は、専用のACアダプターを使っているかどうかを確認するよう案内しています。</li>
            <li><span className="font-bold" style={strong}>5. 10〜30℃の場所で充電する：</span>この範囲の外では、効率よく充電できないことがあります。</li>
            <li><span className="font-bold" style={strong}>6. バッテリーパックの取り付けを確認する：</span>PSP-1000〜3000は、バッテリーカバーを外して正しく取り付け直します。PSP goは内蔵式です。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：PlayStation「PSP 取扱説明書」（{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_1_WEB.pdf', 'PSP-1000')}・{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_2_WEB.pdf', 'PSP-3000')}・{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-N1000-5.70_WEB.pdf', 'PSP go')}）（2026年12月22日確認）。3冊の案内を、当サイトで1つの手順にまとめています。</p>
          <p className="text-sm mt-4" style={muted}>
            PSP-1000の取扱説明書には、充電を始めてもPOWERランプがすぐに点灯しないことがあり、そのまま充電するよう書かれています。ランプがつかなくても、すぐに故障と判断せず、しばらくつないだままにして様子を見てください。
          </p>
        </section>
        <section className="mb-12" id="model">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />型番で違う充電の条件</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>ACアダプターでの充電時間</th><th>USBでの充電</th><th>型番ごとの注意</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PSP-1000"}</td><td className="text-sm">{"約2時間20分"}</td><td className="text-sm">{"取扱説明書に記載なし"}</td><td className="text-sm">{"ワイヤレスLAN機能を使っている間は充電できない"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-2000"}</td><td className="text-sm">{"クイックリファレンスに記載なし"}</td><td className="text-sm">{"できる（「USB接続」を選ぶ）"}</td><td className="text-sm">{"USB端子はMini-B（5ピン）"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-3000"}</td><td className="text-sm">{"約2時間20分"}</td><td className="text-sm">{"できる（約5時間）"}</td><td className="text-sm">{"残量がない状態では、USBから充電できない"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP go"}</td><td className="text-sm">{"約2時間20分"}</td><td className="text-sm">{"できる（約4時間）"}</td><td className="text-sm">{"ゲームなどの操作をしながら、USB機器では充電できない"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：PlayStation「PSP 取扱説明書」（{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_1_WEB.pdf', 'PSP-1000')}・{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_2_WEB.pdf', 'PSP-1000 クイックリファレンス')}・{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-2000-3.6_2_WEB.pdf', 'PSP-2000')}・{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_2_WEB.pdf', 'PSP-3000')}・{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-N1000-5.70_WEB.pdf', 'PSP go')}）（2026年12月22日確認）。充電時間は、残量がない状態からの目安です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>PSP-1000をUSBでつないでいる場合：</span>取扱説明書で案内されている充電方法は、ACアダプターだけです。USB端子はデータのコピー用として説明されています。</li>
            <li>・<span className="font-bold" style={strong}>PSP-3000でUSB充電が始まらない場合：</span>電源を入れてから接続します。ゲーム中は自動でUSBモードになりません。「本体設定」の「USB自動接続」が「切」のときは、「設定」＞「USB接続」を選びます。</li>
            <li>・<span className="font-bold" style={strong}>USBハブを使っている場合：</span>PSP-3000の取扱説明書は、ACアダプターが付いたハブを、セルフパワーモードで使うよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：同（{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_1_WEB.pdf', 'PSP-1000')}・{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_2_WEB.pdf', 'PSP-3000')}・{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_1_WEB.pdf', 'PSP-3000 クイックリファレンス')}）（2026年12月22日確認）。</p>
        </section>
        <section className="mb-12" id="lamp">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />POWERランプで充電の状態を確かめる</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>POWERランプ</th><th>状態</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"オレンジ色に点灯"}</td><td className="text-sm">{"充電中"}</td></tr>
                <tr><td className="font-bold text-sm">{"充電をつないだまま消える"}</td><td className="text-sm">{"充電の完了"}</td></tr>
                <tr><td className="font-bold text-sm">{"緑色に点灯"}</td><td className="text-sm">{"電源オン"}</td></tr>
                <tr><td className="font-bold text-sm">{"緑色に点滅"}</td><td className="text-sm">{"バッテリーの残量が少ない"}</td></tr>
                <tr><td className="font-bold text-sm">{"消灯（充電していないとき）"}</td><td className="text-sm">{"電源オフ、またはスリープモード"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：PlayStation「{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_1_WEB.pdf', 'PSP-3000 クイックリファレンス')}」（2026年12月22日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            充電は完了するのにすぐ切れる場合は、バッテリーパックの寿命の可能性があります。取扱説明書は、持続時間が大幅に短くなったときは、新しいものに交換するよう案内しています。膨らんでいる場合は使用をやめてください。捨て方と交換用の型番は<Link href="/knowledge/psp-battery-swelling/" style={linkStyle}>PSPのバッテリーの膨張</Link>で説明しています。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />充電できないPSPを売る場合の価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>動作品</th><th>動作不良</th><th>電源が入らない</th><th>動作品と電源が入らない本体の差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PSP-1000（ブラック）"}</td><td className="text-sm">{"9,600円"}</td><td className="text-sm">{"200円"}</td><td className="text-sm">{"100円"}</td><td className="text-sm">{"9,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-2000（ピアノ・ブラック）"}</td><td className="text-sm">{"10,000円"}</td><td className="text-sm">{"400円"}</td><td className="text-sm">{"200円"}</td><td className="text-sm">{"9,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-3000（ピアノ・ブラック）"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"15,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP go（ピアノ・ブラック）"}</td><td className="text-sm">{"18,000円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"17,500円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（本体単体）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（いずれも2026年12月22日確認）。差は当サイトの計算です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>充電できるかどうかで価格が変わる：</span>電源が入らない本体は、PSP-3000で500円です。動作品との差は15,500円あります。使えるACアダプターやバッテリーがあれば、動作を確かめてから申し込むことをおすすめします。</li>
            <li>・<span className="font-bold" style={strong}>メーカーの修理：</span>SIEによるPSPのアフターサービスは、全機種で受付を終了しています。</li>
            <li>・<span className="font-bold" style={strong}>ACアダプターだけを売る場合：</span>PSP go用の純正品（PSP-N100）は1,300円です。PSP-1000に付属していた純正品（PSP-100）と、PSP-3000用（PSP-380）は「メールにてお見積」の扱いでした（{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP%20AC%E3%82%A2%E3%83%80%E3%83%97%E3%82%BF%E3%83%BC&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「PSP ACアダプター」')}の56件を確認）。</li>
            <li>・<span className="font-bold" style={strong}>送るときの注意：</span>駿河屋は、動作不良品であることをフォームに記入し、商品にも「不良品」と書いたメモを貼るよう案内しています。PSP-1000〜3000のバッテリーは、動作不良品の査定の対象外です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月22日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            色別の買取価格は<Link href="/hardware/psp/" style={linkStyle}>PSPの買取価格</Link>にまとめています。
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
            <Link href="/knowledge/psp-battery-swelling/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPのバッテリーの膨張</p>
              <p className="text-xs" style={muted}>捨て方と交換用の型番</p>
            </Link>
            <Link href="/hardware/psp/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPの買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体価格とソフトの価格</p>
            </Link>
            <Link href="/knowledge/3ds-not-charging/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSが充電できないとき</p>
              <p className="text-xs" style={muted}>ランプの見分け方と交換用バッテリー</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
