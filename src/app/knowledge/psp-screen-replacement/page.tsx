import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PSPの液晶交換はできる？故障ではない症状の見分け方と液晶難ありの買取価格【2026年12月】";
const DESCRIPTION = "PSPの液晶の交換は、メーカーの受付が全型番で終了しています。取扱説明書で確認した故障ではない症状、テレビに映せる型番と操作、液晶難ありのPSPの買取価格を型番別に掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["psp 液晶 交換", "psp 液晶 割れ", "psp 画面 映らない", "psp 画面 暗い", "psp 液晶難あり 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/psp-screen-replacement/' },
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
  { q: "PSPの液晶に点灯しない点があります。故障ですか？", a: "取扱説明書では、点灯しない点や常に点灯する点が現れることがあり、故障ではないと説明されています。" },
  { q: "PSPの画面が急に暗くなります。", a: "「省電力設定」の「自動バックライトオフ」が設定されていると、一定時間操作しなかったときに画面のバックライトが消えます。ボタンを押すと戻ります。" },
  { q: "液晶が割れたPSPをテレビに映せますか？", a: "PSP-2000とPSP-3000は、別売りの映像出力ケーブルでテレビにつなぎ、ディスプレイボタンを5秒以上押すと出力が切り替わります。PSP goは専用のケーブルが必要です。" },
  { q: "PSPの液晶だけを公式から買えますか？", a: "買えません。取扱説明書に、部品単品の販売は一切行っていないと書かれています。" },
  { q: "液晶が割れたPSPは売れますか？", a: "駿河屋の「液晶難あり」の保証額は、PSP-1000が200円、PSP-2000が400円、PSP-3000とPSP goが1,000円です（2026年12月25日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PSPの液晶交換と、液晶難ありの本体を売る場合の価格", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "PSPの液晶交換" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PSPの液晶は交換できる？<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>故障ではない症状、テレビへの出力、液晶難ありの買取価格【2026年12月25日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PSPの液晶の交換は、メーカーには依頼できません。SIEのアフターサービスが、2019年9月30日までに全型番で終了しているためです。交換を考える前に、設定による暗転など故障ではない症状かを確かめ、費用と買取価格を比べます。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月25日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>故障ではない症状かを確かめ、交換の費用と買取価格の差を比べます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>メーカーでの交換：</span>全型番で受付を終了しています。部品単品の販売もありません。</li>
            <li>・<span className="font-bold" style={strong}>先に確かめること：</span>バックライトの設定と、ディスプレイボタンでの明るさの切り替えです。</li>
            <li>・<span className="font-bold" style={strong}>画面が割れている場合：</span>PSP-2000・3000・goは、別売りのケーブルでテレビに映せます。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋の「液晶難あり」は、PSP-1000が200円、PSP-3000とPSP goが1,000円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PSPの液晶をメーカーで交換できるか</h2>
          <p className="text-sm mt-4" style={muted}>
            SIEのPSPのアフターサービスは全型番で終了しているため、液晶の交換はメーカーに依頼できません。取扱説明書には、部品単品の販売は一切行っていないとも書かれています。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>アフターサービスの終了日</th><th>液晶画面の大きさ</th><th>バッテリー</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PSP-1000"}</td><td className="text-sm">{"2014年3月31日"}</td><td className="text-sm">{"4.3インチ"}</td><td className="text-sm">{"取り外し式"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-2000"}</td><td className="text-sm">{"2014年3月31日"}</td><td className="text-sm">{"当サイトで確認した資料に記載なし"}</td><td className="text-sm">{"取り外し式"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-3000"}</td><td className="text-sm">{"2019年9月30日"}</td><td className="text-sm">{"4.3インチ"}</td><td className="text-sm">{"取り外し式"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP go"}</td><td className="text-sm">{"2016年7月31日"}</td><td className="text-sm">{"3.8インチ"}</td><td className="text-sm">{"内蔵式"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/ja-jp/support/hardware/repairs-no-longer-available/', 'PlayStation「アフターサービス受付終了製品」')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_1_WEB.pdf', 'PSP-1000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_2_WEB.pdf', 'PSP-3000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-N1000-5.70_WEB.pdf', 'PSP go 取扱説明書')}（2026年12月25日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            修理店に交換を依頼する場合や、部品を探す場合は、型番を先に確かめます。取扱説明書は、分解や改造をしないよう警告しており、当サイトで確認した範囲に、液晶を交換する手順の記載はありません。
          </p>
        </section>
        <section className="mb-12" id="check">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />交換の前に確かめたい、故障ではない症状</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>画面の症状</th><th>取扱説明書の説明</th><th>行うこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ランプはついているのに画面が映らない"}</td><td className="text-sm">{"バックライトがオフになっている場合がある（PSP-1000）"}</td><td className="text-sm">{"本体のボタンのどれかを押す"}</td></tr>
                <tr><td className="font-bold text-sm">{"画面が突然暗くなる"}</td><td className="text-sm">{"「自動バックライトオフ」「自動スリープ」の設定で、一定時間後に画面が消える"}</td><td className="text-sm">{"「省電力設定」を確かめる"}</td></tr>
                <tr><td className="font-bold text-sm">{"画面が暗い・見づらい"}</td><td className="text-sm">{"明るさの設定"}</td><td className="text-sm">{"ディスプレイボタンを押して明るさを切り替える"}</td></tr>
                <tr><td className="font-bold text-sm">{"点灯しない点や、常に点灯する点がある"}</td><td className="text-sm">{"精密度の高い技術で作られていても現れることがある。故障ではない"}</td><td className="text-sm">{"そのまま使える"}</td></tr>
                <tr><td className="font-bold text-sm">{"寒い場所で画面が暗い・尾を引いて見える"}</td><td className="text-sm">{"故障ではない"}</td><td className="text-sm">{"温度が上がると元に戻る"}</td></tr>
                <tr><td className="font-bold text-sm">{"画面の色が変わった"}</td><td className="text-sm">{"背景色が月ごとに切り替わる設定になっている"}</td><td className="text-sm">{"「テーマ設定」を確かめる"}</td></tr>
                <tr><td className="font-bold text-sm">{"同じ画像の跡が残る"}</td><td className="text-sm">{"長時間同じ画像を表示したことによる残像現象（焼き付き）"}</td><td className="text-sm">{"同じ画面を長時間表示したままにしない"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_1_WEB.pdf', 'PSP-1000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_2_WEB.pdf', 'PSP-3000 取扱説明書')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-N1000-5.70_WEB.pdf', 'PSP go 取扱説明書')}（2026年12月25日確認）。3冊の「画面」「画像」の項目と使用上のご注意を、当サイトで表にしました。</p>
          <p className="text-sm mt-4" style={muted}>
            液晶画面はガラスでできているため、無理な力が加わると割れることがあります。割れや、画面の一部が映らない症状は、設定では直りません。
          </p>
        </section>
        <section className="mb-12" id="tv">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />液晶が割れていてもテレビに映せる型番があります</h2>
          <p className="text-sm mt-4" style={muted}>
            PSP-2000とPSP-3000は、別売りの映像出力ケーブルでテレビに映せます。テレビの入力を切り替え、PSPの電源を入れて、本体前面のディスプレイボタンを5秒以上押します。解除するときは、もう一度ディスプレイボタンを押します。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>テレビへの映像出力</th><th>注意点</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PSP-1000"}</td><td className="text-sm">{"取扱説明書とクイックリファレンスに映像出力の記載なし"}</td><td className="text-sm">{"－"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-2000"}</td><td className="text-sm">{"映像出力ケーブルで対応"}</td><td className="text-sm">{"ゲームの映像は、D端子ケーブルかコンポーネントAVケーブルで、プログレッシブ方式に対応したテレビにつないだときだけ出力できる。D1端子では出力できない"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-3000"}</td><td className="text-sm">{"映像出力ケーブルで対応"}</td><td className="text-sm">{"一部のテレビでは出力できない。ゲームなどの画面は周囲に黒い枠が表示される"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP go"}</td><td className="text-sm">{"PSP go用の映像出力ケーブル（別売り）で対応"}</td><td className="text-sm">{"PSP-2000・3000用のケーブルは使えない"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-1000-3.0_2_WEB.pdf', 'PSP-1000 クイックリファレンス')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-2000-3.6_2_WEB.pdf', 'PSP-2000 クイックリファレンス')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-3000-6.2_1_WEB.pdf', 'PSP-3000 クイックリファレンス')}、{ext('https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/psp-docs/JA_PSP-N1000-5.70_WEB.pdf', 'PSP go 取扱説明書')}（2026年12月25日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            本体の画面が映らなくても、テレビに出力できれば、セーブデータの確認や売る前の初期化を進められます。初期化の前に、メモリースティックのデータも確かめます。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />液晶を交換せずに売る場合の価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>型番</th><th>動作品（買取検索）</th><th>液晶難あり</th><th>電源落ち、通電不可</th><th>動作品と液晶難ありの差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PSP-1000（ブラック）"}</td><td className="text-sm">{"9,600円"}</td><td className="text-sm">{"200円"}</td><td className="text-sm">{"100円"}</td><td className="text-sm">{"9,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-2000（ピアノ・ブラック）"}</td><td className="text-sm">{"10,000円"}</td><td className="text-sm">{"400円"}</td><td className="text-sm">{"200円"}</td><td className="text-sm">{"9,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP-3000（ピアノ・ブラック）"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"15,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP go（ピアノ・ブラック）"}</td><td className="text-sm">{"18,000円"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"17,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：駿河屋 公式買取検索（{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP-1000%20%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', 'PSP-1000')}・{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP-2000%20%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', 'PSP-2000')}・{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP-3000%20%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', 'PSP-3000')}・{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP%20go%20%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', 'PSP go')}、本体単体）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月25日確認）。差は当サイトの計算で、送料などは含みません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>液晶難ありの保証額：</span>4つの型番とも、「液晶難あり」の保証額は、区分のない動作不良品と同額です。電源が入らない本体は、その半額です。液晶が割れていても電源が入る場合は、そのことを書き添えます。</li>
            <li>・<span className="font-bold" style={strong}>交換してから売る場合：</span>交換にかかる費用が、表の差より安いかどうかが目安です。ただし、交換した本体が動作品として扱われるかは、駿河屋の一覧に記載がないため、申し込みの前に確認します。</li>
            <li>・<span className="font-bold" style={strong}>ジャンク品の別の掲載価格：</span>駿河屋の買取検索には「[状態：ジャンク品]PSP-1000 本体」が1,300円で載っており、一覧の金額と異なります（{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E5%93%81%20PSP&rankBy=purchase_price(int):descending', '検索結果')}）。どちらが適用されるかは、申し込みの前に確認します。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの書き方：</span>駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月25日確認）。</p>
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
            <Link href="/knowledge/psp-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPの電源が入らないとき</p>
              <p className="text-xs" style={muted}>ランプの色と型番別の手順</p>
            </Link>
            <Link href="/knowledge/psp-buttons-not-working/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPのボタンが反応しないとき</p>
              <p className="text-xs" style={muted}>ホールドとアナログパッドの調整</p>
            </Link>
            <Link href="/hardware/psp/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPの買取価格</p>
              <p className="text-xs" style={muted}>型番・色別の本体価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
