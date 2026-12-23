import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "3DSのスライドパッドは修理できる？勝手に動くときの補正手順と買取価格【2026年12月】";
const DESCRIPTION = "3DSのスライドパッドが勝手に動く・正しく動かないときの補正手順を、任天堂の取扱説明書3冊で確認しました。操作できないときの起動方法、Cスティックの直し方、修理の受付終了、不具合のある本体の買取価格も掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["3ds スライドパッド 修理", "3ds スライドパッド 勝手に動く", "3ds スライドパッド 補正", "3ds cスティック 勝手に動く"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/3ds-circle-pad/' },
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
  { q: "3DSのスライドパッドが勝手に動きます。", a: "本体設定の「スライドパッド」で補正します。操作できない場合は、電源を切り、L・R・Yボタンを同時に押しながら電源を入れると、補正の画面から始まります。" },
  { q: "New 3DSのCスティックが勝手に動きます。", a: "本体を閉じてスリープモードにしてから開くと、Cスティックが自動的に補正されると、取扱説明書に書かれています。" },
  { q: "3DSのスライドパッドは任天堂で修理できますか？", a: "できません。3DS・2DSの全機種が「修理の受付が終了した商品」に掲載されています（2026年12月24日確認）。" },
  { q: "スライドパッドの部品は買えますか？", a: "任天堂のパーツ販売の3DS・2DSの一覧には、スライドパッドの部品はありません（2026年12月24日確認）。" },
  { q: "スライドパッドが壊れた3DSは売れますか？", a: "駿河屋は動作不良の3DSも買い取っています。動作不良品の一覧の保証額は、3DSが800円、3DS LLが1,400円、New 3DSが2,300円、New 3DS LLが3,000円です（2026年12月24日確認）。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "3DSのスライドパッドの補正手順と修理の受付", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "3DSのスライドパッドの不具合" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            3DSのスライドパッドは修理できる？<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>補正の手順、操作できないときの起動方法、売る場合の価格【2026年12月24日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            任天堂は3DSシリーズの修理の受付を終了しているため、スライドパッドの修理は依頼できません。修理店を探す前に、本体設定の「スライドパッド」で補正します。入力され続けて操作できない場合は、L・R・Yボタンを同時に押しながら電源を入れると、補正の画面から始められます。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月24日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>任天堂の修理は受けられないため、最初に本体の補正機能を試します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>補正：</span>本体設定の「その他の設定」にある「スライドパッド」で行います。</li>
            <li>・<span className="font-bold" style={strong}>操作できないとき：</span>L＋R＋Yを押しながら電源を入れます。</li>
            <li>・<span className="font-bold" style={strong}>Cスティック：</span>本体を閉じて開くと、自動で補正されます。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋の一覧では、動作不良の3DSは800円、New 3DS LLは3,000円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />スライドパッドを補正する手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 本体設定を開く：</span>HOMEメニューから「本体設定」を開き、「その他の設定」を選びます。</li>
            <li><span className="font-bold" style={strong}>2. 「スライドパッド」を選ぶ：</span>画面端の矢印でページを切り替え、「スライドパッド」を選びます。</li>
            <li><span className="font-bold" style={strong}>3. 補正する：</span>画面の案内に従って補正します。正しい方向に操作できない場合や、触れていないのに動く場合に行う項目です。</li>
            <li><span className="font-bold" style={strong}>4. ソフトで確かめる：</span>スライドパッドを使うソフトで、動きが直ったかを確かめます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf', '任天堂「ニンテンドー3DS 取扱説明書」')}（64・78ページ）（2026年12月24日確認）。4は当サイトで加えた確認です。</p>
          <p className="text-sm mt-4" style={muted}>
            スライドパッドが入力され続けて、ボタンやタッチ操作もできない場合は、電源を切り、Lボタン・Rボタン・Yボタンを同時に押しながら電源を入れます。補正の画面から始まるため、本体設定を開けない状態でも補正できます。
          </p>
        </section>
        <section className="mb-12" id="which">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />症状別の対処</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>行うこと</th><th>取扱説明書に記載のある機種</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"スライドパッドが勝手に動く・正しい方向に動かない"}</td><td className="text-sm">{"本体設定の「スライドパッド」で補正"}</td><td className="text-sm">{"3DS・New 3DS・New 2DS LL"}</td></tr>
                <tr><td className="font-bold text-sm">{"入力され続けて操作できない"}</td><td className="text-sm">{"L＋R＋Yを押しながら電源を入れる"}</td><td className="text-sm">{"3DS・New 3DS・New 2DS LL"}</td></tr>
                <tr><td className="font-bold text-sm">{"Cスティックが勝手に動く"}</td><td className="text-sm">{"本体を閉じてスリープモードにし、もう一度開く（自動で補正される）"}</td><td className="text-sm">{"New 3DS・New 2DS LL"}</td></tr>
                <tr><td className="font-bold text-sm">{"Cスティックが反応しない"}</td><td className="text-sm">{"Cスティックに対応したソフトかを確かめる"}</td><td className="text-sm">{"New 3DS・New 2DS LL"}</td></tr>
                <tr><td className="font-bold text-sm">{"タッチ操作の位置がずれる"}</td><td className="text-sm">{"本体設定の「タッチスクリーン」で補正。タッチできない場合はL＋R＋Xを押しながら電源を入れる"}</td><td className="text-sm">{"3DS・New 3DS・New 2DS LL"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf', '任天堂「ニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf', '任天堂「Newニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf', '任天堂「Newニンテンドー2DS LL 取扱説明書」')}（2026年12月24日確認）。3冊の「故障かな？と思ったら」を比べて、当サイトで表にしました。3DS LL・2DS・New 3DS LLの取扱説明書は確認していません。</p>
          <p className="text-sm mt-4" style={muted}>
            Cスティックの誤入力は、電源を入れるときに触れていると起こる可能性があります。電源を入れる間は、Cスティックから指を離します。
          </p>
        </section>
        <section className="mb-12" id="cause">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />補正で直らないときに考えること</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>原因：</span>取扱説明書は、強い力で操作したり、長期間使用したりすると、ごくまれに誤入力が発生する可能性があると説明しています。強い力を加えると故障の原因になるとも注意しています。</li>
            <li>・<span className="font-bold" style={strong}>ソフト側の確認：</span>スライドパッドは、対応したソフトだけで使えます。別の対応ソフトでも同じ症状が出るかを確かめると、本体側の不具合かどうかを判断しやすくなります。</li>
            <li>・<span className="font-bold" style={strong}>部品の販売：</span>任天堂のパーツ販売の3DS・2DSの一覧（12商品）に、スライドパッドの部品はありません。販売されているのは、バッテリーパックやカバー類などです。</li>
            <li>・<span className="font-bold" style={strong}>自分での分解：</span>取扱説明書は、分解や改造をしないよう注意しています。当サイトで確認した取扱説明書で案内されているのは、バッテリーパックやmicroSDカードの出し入れのためにカバーを外す作業までです。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf', '任天堂「ニンテンドー3DS 取扱説明書」')}、{ext('https://onlineshop.nintendo.co.jp/item-list?categoryId=78238', '任天堂パーツ販売「ニンテンドー3DS/2DS」')}（2026年12月24日確認）。ソフト側の確認は当サイトの提案です。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の受付と、売る場合の価格</h2>
          <p className="text-sm mt-4" style={muted}>
            任天堂サポートの「修理の受付が終了した商品」には、3DS・2DSシリーズの全機種が掲載されています。スライドパッドの修理も任天堂には依頼できないため、補正で直らない場合は、修理店に依頼するか、そのまま売るかを選ぶことになります。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>動作品（買取検索）</th><th>動作不良品（電源・液晶の区分なし）</th><th>差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ニンテンドー3DS（コスモブラック）"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"12,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドー3DS LL（ブラック）"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"1,400円"}</td><td className="text-sm">{"14,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー3DS（ブラック）"}</td><td className="text-sm">{"22,000円"}</td><td className="text-sm">{"2,300円"}</td><td className="text-sm">{"19,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー3DS LL（メタリックブラック）"}</td><td className="text-sm">{"25,000円"}</td><td className="text-sm">{"3,000円"}</td><td className="text-sm">{"22,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%8B%E3%83%B3%E3%83%86%E3%83%B3%E3%83%89%E3%83%BC3DS%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（本体単体）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://support.nintendo.com/jp/repair/closed/index.html', '任天堂サポート「修理の受付が終了した商品」')}（2026年12月24日確認）。差は当サイトの計算で、送料などは含みません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>表の「動作不良品」の区分：</span>駿河屋の一覧は、本体のほかに「液晶難あり」「電源落ち、通電不可」の区分を設けています。スライドパッドの不具合がどの区分になるかは書かれていないため、表には区分のない「本体」の保証額を載せました。</li>
            <li>・<span className="font-bold" style={strong}>ジャンク品の別の掲載価格：</span>駿河屋の買取検索には「[状態：ジャンク品]」の商品もあり、New 3DS LL 本体が8,700円、New 3DS 本体が5,900円です（{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E5%93%81%203DS&rankBy=purchase_price(int):descending', '検索結果')}）。どちらが適用されるかは、申し込みの前に確認します。</li>
            <li>・<span className="font-bold" style={strong}>修理してから売る場合：</span>修理店の料金が、表の差より安いかどうかが1つの目安になります。差は動作品として買い取られた場合の金額で、傷などによる減額は含みません。</li>
            <li>・<span className="font-bold" style={strong}>補正で直った場合：</span>補正で正しく動くようになっても、症状がくり返す場合は、申し込みの際にその旨を書き添えます。</li>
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
            <Link href="/knowledge/3ds-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSの電源がつかないとき</p>
              <p className="text-xs" style={muted}>ランプの見方と症状別の手順</p>
            </Link>
            <Link href="/knowledge/3ds-card-not-reading/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSがソフトを読み込まないとき</p>
              <p className="text-xs" style={muted}>端子の掃除と売る場合の扱い</p>
            </Link>
            <Link href="/hardware/3ds/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSの買取価格</p>
              <p className="text-xs" style={muted}>機種別の本体価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
