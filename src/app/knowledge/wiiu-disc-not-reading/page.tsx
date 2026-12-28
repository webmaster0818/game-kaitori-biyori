import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "Wii Uがディスクを読み込まないときの対処｜向き・汚れ・使えないディスクとWii用レンズクリーナー【2026年12月】";
const DESCRIPTION = "Wii Uでディスクのソフトが遊べないときに確かめることを、任天堂の電子説明書と取扱説明書でまとめました。ゲームキューブと海外向けのディスクは使えず、Wii専用レンズクリーナーもWii Uでは使えません。修理の受付状況と買取価格も載せています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["wiiu 読み込まない", "wii u ディスク 読み込まない", "wiiu ディスク 認識しない", "wii u レンズクリーナー", "wiiu ディスク 遊べない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/wiiu-disc-not-reading/' },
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
  { q: "Wii Uでゲームキューブのソフトは遊べますか？", a: "遊べません。電子説明書は、ゲームキューブディスクは使用できないと書いています。ゲームキューブのコントローラなどの周辺機器も接続できません。" },
  { q: "海外版のWii Uソフトは使えますか？", a: "電子説明書は、海外向けのWii UディスクとWiiディスクは使用できないと書いています。日本国内向けのディスクを使います。" },
  { q: "Wii用のレンズクリーナーはWii Uに使えますか？", a: "使えません。電子説明書の「Wii U本体やソフトで使用できないもの」に、Wii専用レンズクリーナー［RVL-030］と専用のクリーニング液・シートが載っています。" },
  { q: "Wii Uは修理に出せますか？", a: "2026年12月28日時点で、Wii U［WUP-001］は任天堂サポートの「修理の受付が終了した商品」に載っています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Wii Uがディスクを読み込まないときの対処", datePublished: '2026-12-28', dateModified: '2026-12-28', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "お役立ち", href: '/' }, { name: "Wii Uがディスクを読み込まない" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Wii Uがディスクを読み込まないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>電子説明書の確認項目・使えないディスクと買取価格【2026年12月28日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            任天堂のWii U電子説明書は、ディスクのソフトで遊べないときは、ディスクの向き、ディスクの汚れ、必要な周辺機器、日本国内向けのディスクかどうかを確かめるよう書いています。ゲームキューブのディスクと海外向けのWii U・Wiiディスクは使えません。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月28日（説明書の記載・修理の受付状況・買取価格は同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>Wii Uがディスクを読み込まないときは、次の4つを確かめます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>1. 向き：</span>レーベル面（印刷面）が上向きか。本体を縦置きしている場合は右向きです。</li>
            <li>・<span className="font-bold" style={strong}>2. 汚れ：</span>レーベル面の反対の面が汚れていれば、柔らかい布でディスクの中心から外の方向へ軽く拭きます。</li>
            <li>・<span className="font-bold" style={strong}>3. 周辺機器：</span>ソフトの説明書を見て、必要な周辺機器をつないでいるかを確かめます。</li>
            <li>・<span className="font-bold" style={strong}>4. ディスクの種類：</span>日本国内向けのWii U・Wiiディスクか。ゲームキューブのディスクや海外向けのディスクは使えません。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>Wii U［WUP-001］は、{ext("https://support.nintendo.com/jp/repair/closed/index.html", "任天堂サポートの「修理の受付が終了した商品」")}に載っています（2026年12月28日確認）。</p>
        </section>

        <section className="mb-12" id="check">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />電子説明書の「ゲームソフトで遊べない」に書かれている確認</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>確かめること</th><th>電子説明書の対処</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ディスクは正しくセットされているか"}</td><td className="text-sm">{"レーベル面（印刷面）が上向き（縦置きの場合は右向き）になっていることを確認する。"}</td></tr>
                <tr><td className="font-bold text-sm">{"ディスクが汚れていないか"}</td><td className="text-sm">{"レーベル面の反対の面が汚れている場合は、柔らかい布でディスクの中心から外の方向へ軽く拭く。"}</td></tr>
                <tr><td className="font-bold text-sm">{"必要な周辺機器が接続されているか"}</td><td className="text-sm">{"ソフトの説明書を見て、必要な周辺機器を接続する。"}</td></tr>
                <tr><td className="font-bold text-sm">{"日本国内向けのディスクか"}</td><td className="text-sm">{"ゲームキューブディスクや海外向けのWii Uディスク・Wiiディスクは使用できない。"}</td></tr>
                <tr><td className="font-bold text-sm">{"ほかのユーザーで遊んでいないか"}</td><td className="text-sm">{"ソフトによってはユーザーごとにセーブデータを管理しているため、ほかのユーザーで始めると自分のセーブデータが表示されない。"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/wiiu/pdf/wiiu_emanual.pdf", "Wii U 電子説明書")}、{ext("https://support.nintendo.com/jp/wiiu/pdf/wiiu-manual.pdf", "Wii U 取扱説明書")}（いずれも任天堂サポートのPDF・2026年12月28日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ディスクの入れかた：</span>ディスクランプが消えていることを確かめてから、ディスクを入れるよう書かれています。ランプが点灯している場合は、ディスクイジェクトボタンを押して入っているディスクを取り出します。</li>
            <li>・<span className="font-bold" style={strong}>ディスクランプ：</span>取扱説明書では、ディスクランプはディスクが入っているときに白色に点灯すると説明されています。</li>
            <li>・<span className="font-bold" style={strong}>Wiiのディスク：</span>Wii専用ソフトはWiiメニューから遊びます。Wiiメニューの操作にはWiiリモコン（またはWiiリモコンプラス）とセンサーバーが必要で、GamePadやWii U PROコントローラーでは操作できないと書かれています。</li>
          </ul>
        </section>
        <section className="mb-12" id="cannot">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Wii Uで使えないもの（電子説明書の一覧）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>製品名称</th><th>モデルナンバー</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Wii専用ACアダプタ"}</td><td className="text-sm">{"RVL-002(JPN)"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii本体専用スタンド"}</td><td className="text-sm">{"RVL-017"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii本体専用スタンド補助プレート"}</td><td className="text-sm">{"RVL-019"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii専用レンズクリーナー"}</td><td className="text-sm">{"RVL-030"}</td></tr>
                <tr><td className="font-bold text-sm">{"レンズクリーナー専用クリーニング液"}</td><td className="text-sm">{"RVL-031"}</td></tr>
                <tr><td className="font-bold text-sm">{"レンズクリーナー専用クリーニングシート"}</td><td className="text-sm">{"RVL-032"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドーWi-Fi USBコネクタ"}</td><td className="text-sm">{"NTR-010"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/wiiu/pdf/wiiu_emanual.pdf", "Wii U 電子説明書")}、{ext("https://support.nintendo.com/jp/wiiu/pdf/wiiu-manual.pdf", "Wii U 取扱説明書")}（いずれも任天堂サポートのPDF・2026年12月28日確認）。一覧の見出しは「Wii U本体やソフトで使用できないもの」です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>Wii用のレンズクリーナーは使わない：</span>読み込まないときに、Wii用のレンズクリーナー［RVL-030］を使わないよう注意します。電子説明書で、Wii U本体で使えないものに挙げられています。</li>
            <li>・<span className="font-bold" style={strong}>読み取りの仕組みの違い：</span>電子説明書の仕様一覧では、レーザー波長がWii U用405nm・Wii用660nm、対物レンズの開口数がWii U用0.85・Wii用0.6と、Wii UとWiiのディスクで別の値が書かれています。</li>
            <li>・<span className="font-bold" style={strong}>ゲームキューブ：</span>ゲームキューブのディスクは使えず、ゲームキューブの周辺機器（コントローラなど）も接続できないと書かれています。</li>
          </ul>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />直らないときと買取価格</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>修理：</span>Wii U［WUP-001］は、任天堂の「修理の受付が終了した商品」に載っています。</li>
            <li>・<span className="font-bold" style={strong}>ダウンロードソフト：</span>電子説明書は、Wii U本体購入後にダウンロードしたソフトはニンテンドーeショップなどから無料で再ダウンロードできるとしつつ、配信を中止・終了したソフトは再ダウンロードできないことがあると書いています。</li>
            <li>・<span className="font-bold" style={strong}>売る前に：</span>ディスクを読み込まない本体を売るときは、申し込む店の動作不良品（ジャンク品）の受付条件を確認します。</li>
          </ul>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（駿河屋の記載）</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"WiiU本体 ポッ拳 POKKEN TOURNAMENT セット"}</td><td className="text-sm">{"16,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"WiiU本体 幻影異聞録♯FE Fortissimo Edition セット"}</td><td className="text-sm">{"13,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"WiiU本体 マリオカート8セット kuro"}</td><td className="text-sm">{"13,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii U本体 すぐに遊べるファミリープレミアムセット(クロ)"}</td><td className="text-sm">{"12,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"WiiU本体 スーパーマリオメーカー スーパーマリオ30周年セット"}</td><td className="text-sm">{"10,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"WiiU本体 スプラトゥーンセット (amiibo アオリ・ホタル付)"}</td><td className="text-sm">{"10,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii U プレミアムセット(32GB) shiro 本体"}</td><td className="text-sm">{"9,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"WiiU プレミアムセット モンスターハンター3G HDver"}</td><td className="text-sm">{"9,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"WiiU本体 マリオカート8セット shiro"}</td><td className="text-sm">{"8,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゼノブレイドクロス セット(WiiU本体同梱)"}</td><td className="text-sm">{"7,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"WiiU本体 すぐに遊べるスポーツプレミアムセット"}</td><td className="text-sm">{"7,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"WiiU本体 スーパーマリオメーカーセット"}</td><td className="text-sm">{"7,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"WiiU本体 PREMIUM SET(kuro)"}</td><td className="text-sm">{"7,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii U本体 すぐに遊べるファミリープレミアムセット(シロ)"}</td><td className="text-sm">{"7,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"WiiU本体 BASIC SET(shiro)"}</td><td className="text-sm">{"6,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=Wii%20U%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending", "駿河屋 公式買取検索（「Wii U本体」）")}（2026年12月28日確認）。該当400件のうち価格の高い順の上位60件から、国内版のWii U本体の同梱セット15商品を載せています（海外版・周辺機器・ソフトは除外）。</p>
          <p className="text-sm mt-4" style={muted}>型番別の本体の相場は<Link href="/hardware/wii-u/" style={linkStyle}>Wii Uの買取価格</Link>、売る前のデータ消去は<Link href="/knowledge/wiiu-reset/" style={linkStyle}>Wii Uの初期化</Link>で説明しています。Wiiの場合は<Link href="/knowledge/wii-disc-not-reading/" style={linkStyle}>Wiiがディスクを読み込まないとき</Link>をご覧ください。</p>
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
            <Link href="/hardware/wii-u/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wii Uの買取価格</p>
              <p className="text-xs" style={muted}>本体の相場</p>
            </Link>
            <Link href="/knowledge/wiiu-charger/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wii Uの充電器</p>
              <p className="text-xs" style={muted}>GamePadと本体のACアダプター</p>
            </Link>
            <Link href="/knowledge/wii-disc-not-reading/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiがディスクを読み込まない</p>
              <p className="text-xs" style={muted}>取扱説明書のエラー表</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
