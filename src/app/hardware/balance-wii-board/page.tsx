import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "バランスWiiボード（RVL-021）の使い方｜電池・体重制限136kg・反応しないときの対処と買取価格【2026年12月】";
const DESCRIPTION = "バランスWiiボード（RVL-021）の電池、体重の上限、本体への登録、計測の精度を任天堂の取扱説明書で確認しました。反応しないときの確認手順、Wii Uでの対応、Wii Fit Plusとのセットの買取価格も載せています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["バランスwiiボード", "バランスwiiボード 電池", "バランスwiiボード 体重制限", "バランスwiiボード 反応しない", "バランスwiiボード 買取", "rvl-021"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/balance-wii-board/' },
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
  { q: "バランスWiiボードの電池は何ですか？", a: "単3形アルカリ乾電池4本です。充電式電池は使わないよう取扱説明書に書かれています。電池持続時間は約60時間（目安）です。" },
  { q: "バランスWiiボードの体重制限は何kgですか？", a: "136kgです。取扱説明書では、体重が136kg以下の方を対象としています。" },
  { q: "バランスWiiボードだけで体重を測れますか？", a: "測れません。体重計測の機能があるソフトを使い、WiiまたはWii Uの本体とつないで、テレビ画面に表示します。" },
  { q: "バランスWiiボードが反応しません。", a: "乾電池の向きと残量、電源ランプ、ソフトの対応を確かめます。電源ランプが消灯または点滅している場合は、使う本体に登録します。改善しない場合は、本体のACアダプターを抜いて約2分待ってからつなぎ直します。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "バランスWiiボードの使い方と反応しないときの対処", datePublished: '2026-12-29', dateModified: '2026-12-29', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "ハード別", href: '/' }, { name: "バランスWiiボード" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>周辺機器</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            バランスWiiボード［RVL-021］<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>電池・体重の上限・本体への登録・反応しないときの対処と買取価格【2026年12月29日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            バランスWiiボード［RVL-021］は、WiiとWii Uで使う、体重やバランスを測る周辺機器です。電源は単3形アルカリ乾電池4本で、対象は体重136kg以下の方です。使うには本体への登録が必要で、電源ランプが消灯または点滅しているときは、取扱説明書は本体に登録するよう書いています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月29日（仕様と手順は同日に取扱説明書で確認。買取価格の確認日は本文に記載）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>単3形アルカリ乾電池4本で動き、本体への登録が必要です</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>電池：</span>単3形アルカリ乾電池4本です。充電式電池は使わないよう書かれています。電池持続時間は約60時間です。</li>
            <li>・<span className="font-bold" style={strong}>体重の上限：</span>136kgまでです。</li>
            <li>・<span className="font-bold" style={strong}>登録：</span>本体1台に登録できるのは1台だけです。別の本体で使うと、もとの本体では登録し直しが必要です。</li>
            <li>・<span className="font-bold" style={strong}>対応する本体：</span>WiiとWii Uです。対応アイコンのあるソフトで使えます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>健康状態によって使用前に医師への相談が必要な場合があります。使う前に取扱説明書の「健康上のご注意」をご確認ください。</p>
        </section>

        <section className="mb-12" id="spec">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />バランスWiiボードの仕様</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>取扱説明書の記載</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"型名"}</td><td className="text-sm">{"RVL-021"}</td></tr>
                <tr><td className="font-bold text-sm">{"使用電源"}</td><td className="text-sm">{"単3形アルカリ乾電池（LR6）4本"}</td></tr>
                <tr><td className="font-bold text-sm">{"電池持続時間"}</td><td className="text-sm">{"約60時間（目安）"}</td></tr>
                <tr><td className="font-bold text-sm">{"最大計量"}</td><td className="text-sm">{"136kg"}</td></tr>
                <tr><td className="font-bold text-sm">{"体重の表示"}</td><td className="text-sm">{"0〜100kgは500g単位、100〜136kgは1kg単位"}</td></tr>
                <tr><td className="font-bold text-sm">{"計測精度"}</td><td className="text-sm">{"0〜68kgは±800g、68〜100kgは±1.2kg、100〜136kgは±2.0kg"}</td></tr>
                <tr><td className="font-bold text-sm">{"外形寸法"}</td><td className="text-sm">{"横511mm×縦316mm×厚さ53.2mm"}</td></tr>
                <tr><td className="font-bold text-sm">{"質量"}</td><td className="text-sm">{"約3.6kg（乾電池含まず）"}</td></tr>
                <tr><td className="font-bold text-sm">{"通信"}</td><td className="text-sm">{"2.4GHz帯・Bluetooth Ver.1.2"}</td></tr>
                <tr><td className="font-bold text-sm">{"セット内容（単品）"}</td><td className="text-sm">{"本体1台・動作確認用の乾電池4本・取扱説明書・保証書・修理依頼書"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/MAA-RVL-A-BC-JPN.pdf", "任天堂「バランスWiiボード 取扱説明書」（PDF）")}（2026年12月29日確認）。</p>
          <p className="text-sm mt-4" style={muted}>体重は、体重計測の機能があるソフトを使ってテレビ画面に表示します。バランスWiiボードだけでは体重計として使えません。</p>
        </section>
        <section className="mb-12" id="register">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />電池の入れ方と本体への登録</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 電池を入れる：</span>底面の電池カバーを外し、単3形アルカリ乾電池4本をマイナス側から入れます。カバーはカチッと音がするまで取り付けます。</li>
            <li><span className="font-bold" style={strong}>2. 本体に登録する：</span>底面の電池カバーの中にあるシンクロボタン（SYNC）を使って登録します。画面の手順はソフトの説明書に書かれています。</li>
            <li><span className="font-bold" style={strong}>3. 床に置く：</span>フローリングなど、室内の平らな床に置きます。周りの家財やテレビとは1m以上離します。</li>
          </ol>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>登録できる数：</span>本体には1台だけ登録できます。バランスWiiボードを登録できる本体も1台だけで、別の本体に登録すると設定が上書きされます。</li>
            <li>・<span className="font-bold" style={strong}>4人プレイのとき：</span>バランスWiiボードは4Pに接続されます。4Pにほかのコントローラーがつながっている場合は、その接続が解除されます。</li>
            <li>・<span className="font-bold" style={strong}>Wii U：</span>Wii Uの電子説明書でも、対応しているWiiの周辺機器に載っています（{ext("https://support.nintendo.com/jp/wiiu/pdf/wiiu_emanual.pdf", "Wii U 電子説明書")}）。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/MAA-RVL-A-BC-JPN.pdf", "任天堂「バランスWiiボード 取扱説明書」（PDF）")}（2026年12月29日確認）。</p>
        </section>
        <section className="mb-12" id="trouble">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />反応しない・安定しないときの確認</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>確かめること</th><th>取扱説明書の対処</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"反応しない"}</td><td className="text-sm">{"乾電池の向き"}</td><td className="text-sm">{"4本を正しく入れ直す"}</td></tr>
                <tr><td className="font-bold text-sm">{"反応しない"}</td><td className="text-sm">{"電池残量"}</td><td className="text-sm">{"HOMEボタンメニューで確認し、少なければ4本とも新しい電池に交換する"}</td></tr>
                <tr><td className="font-bold text-sm">{"反応しない"}</td><td className="text-sm">{"電源ランプが消灯または点滅していないか"}</td><td className="text-sm">{"使う本体に登録する"}</td></tr>
                <tr><td className="font-bold text-sm">{"反応しない"}</td><td className="text-sm">{"電源ボタン"}</td><td className="text-sm">{"電源をONにする"}</td></tr>
                <tr><td className="font-bold text-sm">{"反応しない"}</td><td className="text-sm">{"ソフトの対応"}</td><td className="text-sm">{"対応アイコンのないソフトでは使えない"}</td></tr>
                <tr><td className="font-bold text-sm">{"操作が安定しない"}</td><td className="text-sm">{"置き場所"}</td><td className="text-sm">{"フローリングなど、室内の平らな床に置く"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/MAA-RVL-A-BC-JPN.pdf", "任天堂「バランスWiiボード 取扱説明書」（PDF）")}（2026年12月29日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>それでも反応しないとき：</span>本体の電源を切って電源ランプが赤になったことを確認し、ACアダプターをコンセントから抜いて約2分待ってから、つなぎ直して電源を入れます。</li>
            <li>・<span className="font-bold" style={strong}>電源が切れるとき：</span>何も操作しない状態が一定時間以上続くと、自動的に電源が切れます。故障ではありません。</li>
            <li>・<span className="font-bold" style={strong}>動作チェック：</span>対応ソフトのプレイ中に、正常に動いているかを確認できると書かれています。方法はソフトの説明書に載っています。</li>
          </ul>
        </section>
        <section className="mb-12" id="care">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />使うとき・しまうときの注意</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>乗り方：</span>素足で乗ります。上でジャンプしたり、2人以上で同時に乗ったりしないよう書かれています。</li>
            <li>・<span className="font-bold" style={strong}>避ける場所：</span>滑りやすい床や、クッション、毛足の長いじゅうたんの上には置きません。底面のバランスセンサー以外が床に触れると、正常に動かないことがあります。</li>
            <li>・<span className="font-bold" style={strong}>保管：</span>乾電池は、長く使わないときは取り出します。壁に立てかけたり、上に物を置いたりしないよう書かれています。</li>
            <li>・<span className="font-bold" style={strong}>掃除：</span>汚れがひどいときは、水でうすめた中性洗剤に布をひたして固く絞って拭き、洗剤を拭き取ってから乾いた布で仕上げます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/MAA-RVL-A-BC-JPN.pdf", "任天堂「バランスWiiボード 取扱説明書」（PDF）")}（2026年12月29日確認）。</p>
        </section>
        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />バランスWiiボードの買取価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>商品（駿河屋の記載）</th><th>買取価格（2026年12月16日確認）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"Wii Fit Plus（バランスWiiボードセット）"}</td><td className="text-sm">{"1,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii Fit Plus（ソフト単品）"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>当サイトが2026年12月16日に駿河屋の公式買取検索で確認した価格で、状態による減額前の金額です。現在の価格とは異なる場合があります。バランスWiiボード単品の価格は、この日の確認に含めていません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ソフトとそろえて出す：</span>ソフト単品には価格の掲載がなく、ボードとのセットには1,500円が付いていました。両方をお持ちの場合は、セットで申し込めるかを先にご確認ください。</li>
            <li>・<span className="font-bold" style={strong}>送料：</span>本体だけで約3.6kgあり、幅も50cmを超えます。宅配買取では、大型の周辺機器を受け付けているか、送料がかかるかを申し込み前に確かめることをおすすめします。</li>
            <li>・<span className="font-bold" style={strong}>捨てる場合：</span>取扱説明書には、廃棄は各自治体の指示に従うよう書かれています。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>ほかの同梱版の価格は<Link href="/software/wii-soft/" style={linkStyle}>Wiiソフトの買取価格</Link>、本体の価格は<Link href="/hardware/wii/" style={linkStyle}>Wiiの買取価格</Link>で説明しています。</p>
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
            <Link href="/hardware/wii-nunchuk/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiのヌンチャク</p>
              <p className="text-xs" style={muted}>接続方法と使えないときの対処</p>
            </Link>
            <Link href="/software/wii-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiソフトの買取価格</p>
              <p className="text-xs" style={muted}>周辺機器つきソフトの差</p>
            </Link>
            <Link href="/hardware/wii/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiの買取価格</p>
              <p className="text-xs" style={muted}>本体・同梱版の相場</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
