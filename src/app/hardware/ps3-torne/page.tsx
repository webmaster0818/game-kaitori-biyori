import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "PS3のtorne（トルネ）とは？地デジチューナーCECH-ZD1Jの内容品・つなぎ方と2027年の機能終了、買取価格【2026年12月】";
const DESCRIPTION = "PS3のtorne（トルネ）の内容品とつなぎ方を、地上デジタルチューナーCECH-ZD1Jの取扱説明書で確認しました。2027年6月に終わるnasneとの連携と、torne同梱パックの駿河屋の買取価格も載せています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ps3 トルネ", "torne ps3", "cech-zd1j", "トルネ 買取", "torne 同梱パック"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/ps3-torne/' },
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
  { q: "PS3のtorneはまだ使えますか？", a: "SIEは、PS3版torneからSIE製nasneのTV番組の視聴と録画ビデオの再生が2027年6月中に使えなくなると発表しています。地上デジタルチューナー（CECH-ZD1J）で使う場合の終了は、2026年12月28日時点のお知らせには書かれていません。" },
  { q: "torneの修理はできますか？", a: "SIEは、すべてのPS3周辺機器のアフターサービス受付を2022年4月30日に終了しています。" },
  { q: "torneはいくらで売れますか？", a: "2026年12月28日の駿河屋の公式買取検索では、チューナー単体（CECH-ZD1J）は「メールにてお見積」、torne同梱のPS3パックは9,100〜16,000円でした。" },
  { q: "B-CASカードがなくても使えますか？", a: "取扱説明書は、B-CASカードを挿入していないとスクランブルがかかり、視聴や録画ができないと書いています。" },
  { q: "USBハブにつないでもよいですか？", a: "取扱説明書は、チューナーとPS3はUSBケーブルで直接つなぐよう書いています。USBハブを使うと正しく動作しないことがあります。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PS3のtorne（トルネ）の内容品・つなぎ方と買取価格", datePublished: '2026-12-28', dateModified: '2026-12-28', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "ハード別", href: '/' }, { name: "PS3のtorne" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取価格の実測</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS3のtorne（トルネ）<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>内容品・つなぎ方・機能終了の予定と買取価格【2026年12月28日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS3のtorne（トルネ）は、地上デジタルチューナー（CECH-ZD1J）をアンテナとPS3につなぎ、ソフトウェアtorneをPS3にインストールして、地上デジタル放送の視聴と録画をする製品です。2026年12月28日の駿河屋の公式買取検索では、チューナー単体は「メールにてお見積」、torne同梱のPS3パックは9,100〜16,000円でした。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月28日（取扱説明書・公式のお知らせ・買取価格は同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>PS3のtorneは、チューナーとソフトウェアをPS3につないで使う地デジレコーダーです</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>内容品：</span>地上デジタルチューナー、B-CASカード、ソフトウェアtorne、USBケーブル、アンテナケーブル、取扱説明書です。</li>
            <li>・<span className="font-bold" style={strong}>つなぎ方：</span>チューナーはPS3とUSBケーブルで直接つなぎます。USBハブを使うと正しく動作しないことがあると書かれています。</li>
            <li>・<span className="font-bold" style={strong}>2027年6月：</span>SIEは、PS3版torneからSIE製nasneを使う機能（TV番組の視聴・録画ビデオの再生）が2027年6月中に使えなくなると発表しています。</li>
            <li>・<span className="font-bold" style={strong}>買取価格：</span>駿河屋ではCECH-ZD1J単体が「メールにてお見積」、torne同梱のPS3パック5商品が9,100〜16,000円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="what">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />torne（CECH-ZD1J）の内容品と仕様（取扱説明書）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>内容</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"型番"}</td><td className="text-sm">{"CECH-ZD1J（取扱説明書の表記はCECH-ZD1 J）"}</td></tr>
                <tr><td className="font-bold text-sm">{"内容品"}</td><td className="text-sm">{"地上デジタルチューナー、B-CASカード（B-CASカード使用許諾契約約款の裏面に貼付）、ソフトウェアtorne、USBケーブル、アンテナケーブル、取扱説明書（各1）"}</td></tr>
                <tr><td className="font-bold text-sm">{"受信方式"}</td><td className="text-sm">{"地上デジタル放送方式（ISDB-T）。VHF 1〜12ch、UHF 13〜62ch、CATV C13〜C63ch（パススルー方式のみ）"}</td></tr>
                <tr><td className="font-bold text-sm">{"入出力"}</td><td className="text-sm">{"アンテナ入出力：F型コネクタ、USB端子：Hi-speed USB（USB2.0準拠）"}</td></tr>
                <tr><td className="font-bold text-sm">{"電源・消費電力"}</td><td className="text-sm">{"5.0V（USBバスパワー）・最大2.5W"}</td></tr>
                <tr><td className="font-bold text-sm">{"大きさ・質量"}</td><td className="text-sm">{"100×24×112mm（幅×高さ×奥行き、最大突起部含む）・約130g"}</td></tr>
                <tr><td className="font-bold text-sm">{"データ放送"}</td><td className="text-sm">{"torneはデータ放送には対応していない"}</td></tr>
                <tr><td className="font-bold text-sm">{"使える地域"}</td><td className="text-sm">{"日本国内用"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECH-ZD1J_WEB.pdf", "地上デジタルチューナー CECH-ZD1J 取扱説明書")}（PlayStation公式の{ext("https://www.playstation.com/ja-jp/support/hardware/manuals/", "取扱説明書のページ")}で公開・2026年12月28日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>B-CASカード：</span>デジタル放送はB-CASカードを挿入していないとスクランブルがかかり、視聴や録画ができないと書かれています。売るときや譲るときは、B-CASカードがそろっているかを確かめます。</li>
            <li>・<span className="font-bold" style={strong}>ネットワーク機能：</span>PS3をインターネットに接続すると、torneのネットワーク機能が使えると書かれています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECH-ZD1J_WEB.pdf", "地上デジタルチューナー CECH-ZD1J 取扱説明書")}（PlayStation公式の{ext("https://www.playstation.com/ja-jp/support/hardware/manuals/", "取扱説明書のページ")}で公開・2026年12月28日確認）。</p>
        </section>
        <section className="mb-12" id="connect">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />torneのつなぎ方（取扱説明書の手順）</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. B-CASカードをはがす：</span>付属の「B-CASカード使用許諾契約約款」を読み、了解したうえで台紙からはがします。</li>
            <li><span className="font-bold" style={strong}>2. B-CASカードを挿す：</span>チューナー底面の挿入口の奥まで、「B-CAS」の文字が印字された面を外側にして挿入します。</li>
            <li><span className="font-bold" style={strong}>3. アンテナをつなぐ：</span>テレビのVHF/UHF端子につながっているアンテナケーブルを外して、チューナーの地上デジタル入力端子につなぎます。</li>
            <li><span className="font-bold" style={strong}>4. テレビにつなぐ：</span>付属のアンテナケーブルで、チューナーの地上デジタル出力端子とテレビのVHF/UHF端子をつなぎます。</li>
            <li><span className="font-bold" style={strong}>5. PS3につなぐ：</span>付属のUSBケーブルで、チューナーのUSB端子とPS3のUSB端子を直接つなぎます。</li>
            <li><span className="font-bold" style={strong}>6. ソフトウェアを入れる：</span>付属のソフトウェアtorneをPS3にインストールします。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECH-ZD1J_WEB.pdf", "地上デジタルチューナー CECH-ZD1J 取扱説明書")}（PlayStation公式の{ext("https://www.playstation.com/ja-jp/support/hardware/manuals/", "取扱説明書のページ")}で公開・2026年12月28日確認）。接続は必ず各機器の電源を切った状態で行うよう書かれています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>USBハブは使わない：</span>USBハブを使うと、電源が入らなかったり、正しく動作しないことがあると書かれています。</li>
            <li>・<span className="font-bold" style={strong}>録画ランプ：</span>緑の点灯はスタンバイ・番組視聴中、赤の点灯は番組録画中です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECH-ZD1J_WEB.pdf", "地上デジタルチューナー CECH-ZD1J 取扱説明書")}（PlayStation公式の{ext("https://www.playstation.com/ja-jp/support/hardware/manuals/", "取扱説明書のページ")}で公開・2026年12月28日確認）。</p>
        </section>
        <section className="mb-12" id="end">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />torneとPS3のサポート状況（SIEの公式のお知らせ）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>公式の記載</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PS3版torneとSIE製nasne"}</td><td className="text-sm">{"2027年7月末の一部機能終了に先立ち、2027年6月中に、torne（PS3版）からSIE製nasneのTV番組の視聴および録画ビデオの再生が使えなくなる"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS3周辺機器のアフターサービス"}</td><td className="text-sm">{"CECH-4300シリーズ本体とすべてのPS3周辺機器のアフターサービス受付を2022年4月30日に終了"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS3のPlayStation Store"}</td><td className="text-sm">{"2027年7月より、PS3からPlayStation Storeでの新たな購入ができなくなる（購入済みのコンテンツは当面の間ダウンロードできる）"}</td></tr>
                <tr><td className="font-bold text-sm">{"保証期間後の交換・修理"}</td><td className="text-sm">{"CECH-ZD1Jの取扱説明書のアフターサービス規定に「保証期間後の交換／修理は行っておりません」と記載"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.playstation.com/ja-jp/support/important-notice/", "PlayStation公式「重要なお知らせ」")}（「nasne（ナスネ）」の一部環境下での機能の終了のお知らせ〔2026年12月9日更新〕、PS3 CECH-4300シリーズおよび周辺機器のアフターサービス受付終了のお知らせ〔2022年5月2日更新〕、PS3およびPS Vita向けPlayStation Storeに関するお知らせ〔2026年7月2日更新〕・2026年12月28日確認）。出典：{ext("https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps3-docs/JA_CECH-ZD1J_WEB.pdf", "地上デジタルチューナー CECH-ZD1J 取扱説明書")}（PlayStation公式の{ext("https://www.playstation.com/ja-jp/support/hardware/manuals/", "取扱説明書のページ")}で公開・2026年12月28日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>チューナーでの視聴の扱い：</span>SIEの2026年12月9日更新のお知らせは、SIE製nasneの機能についてのもので、地上デジタルチューナー（CECH-ZD1J）をPS3につないで使う場合の終了には触れていません（2026年12月28日確認）。</li>
            <li>・<span className="font-bold" style={strong}>nasneの録画：</span>torneで見られなくなるSIE製nasneの録画ビデオについて、SIEはバッファロー製nasneへのお引越しダビングやPC TV Plus | Liteでの利用を案内しています。詳しくは<Link href="/hardware/nasne/" style={linkStyle}>nasneの買取価格</Link>で説明しています。</li>
          </ul>
        </section>
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />torne関連の買取価格（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品名（駿河屋の記載）</th><th>型番</th><th>発売日（駿河屋の登録）</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"PlayStation3専用 地上デジタルレコーダーキット torne(トルネ)"}</td><td className="text-sm">{"CECH-ZD1J"}</td><td className="text-sm">{"2010年3月18日"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"プレイステーション3(320GB) HDDレコーダー(torne トルネ同梱)パック"}</td><td className="text-sm">{"CEJH-10013"}</td><td className="text-sm">{"2010年11月18日"}</td><td className="text-sm">{"16,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"プレイステーション3(160GB) 地デジレコーダー(torne トルネ同梱)パック"}</td><td className="text-sm">{"CEJH-10011"}</td><td className="text-sm">{"2010年7月29日"}</td><td className="text-sm">{"12,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"プレイステーション3 HDDレコーダーパック 320GB クラシック・ホワイト (torne トルネ同梱)"}</td><td className="text-sm">{"CEJH-10016"}</td><td className="text-sm">{"2011年3月10日"}</td><td className="text-sm">{"10,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"プレイステーション3(250GB) 地デジレコーダー(torne トルネ同梱)パック"}</td><td className="text-sm">{"CEJH-10010"}</td><td className="text-sm">{"2010年3月18日"}</td><td className="text-sm">{"9,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"プレイステーション3(320GB) HDDレコーダー(torne トルネ同梱)パック チャコール・ブラック"}</td><td className="text-sm">{"CEJH-10017"}</td><td className="text-sm">{"2011年6月30日"}</td><td className="text-sm">{"9,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS3・torne用チャージ＆スタンドプラス（他社製）"}</td><td className="text-sm">{"DJ-P3CSP-BK"}</td><td className="text-sm">{"2010年8月1日"}</td><td className="text-sm">{"1,200円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=torne&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「torne」）")}、{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%88%E3%83%AB%E3%83%8D&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「トルネ」）")}（2026年12月28日確認）。「torne」の検索結果23件と「トルネ」の上位60件から、PS3のtorneに関係する商品を載せています。「メールにてお見積」は価格が掲載されていない商品です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>同梱パック：</span>torne同梱のPS3パック5商品の掲載価格は9,100〜16,000円で、320GBのCEJH-10013が最も高い掲載価格でした。</li>
            <li>・<span className="font-bold" style={strong}>チューナー単体：</span>CECH-ZD1J単体は価格が掲載されておらず、「メールにてお見積」でした。</li>
            <li>・<span className="font-bold" style={strong}>セットで売るとき：</span>パックで売るときは、取扱説明書の内容品（B-CASカード・ソフトウェア・ケーブル類）がそろっているかを確かめます。欠品の扱いは買取店ごとに異なります。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>PS3本体の買取価格は<Link href="/hardware/ps3/" style={linkStyle}>PS3の買取価格</Link>、付属品は<Link href="/knowledge/ps3-accessories/" style={linkStyle}>PS3の付属品一覧</Link>、売る前の初期化は<Link href="/knowledge/ps3-reset/" style={linkStyle}>PS3の初期化方法</Link>で説明しています。</p>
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
            <Link href="/hardware/nasne/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>nasneの買取価格</p>
              <p className="text-xs" style={muted}>SIE製とバッファロー製の違い</p>
            </Link>
            <Link href="/hardware/ps3/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の買取価格</p>
              <p className="text-xs" style={muted}>型番別の本体の相場</p>
            </Link>
            <Link href="/knowledge/ps3-reset/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3の初期化方法</p>
              <p className="text-xs" style={muted}>売る前に消えるもの・残るもの</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
