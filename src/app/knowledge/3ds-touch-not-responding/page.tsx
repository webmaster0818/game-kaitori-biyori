import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "3DSのボタン・タッチパネルが反応しないときの対処｜補正の手順と買取価格【2026年12月】";
const DESCRIPTION = "3DSのボタンやタッチパネルが反応しないときの対処を、任天堂の取扱説明書3冊で確認しました。L・R・XとL・R・Yの起動の違い、保護シートの影響、修理の受付終了、反応しない本体の買取価格も掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["3ds ボタン 反応しない", "3ds タッチパネル 反応しない", "3ds タッチスクリーン 補正", "3ds 下画面 反応しない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/3ds-touch-not-responding/' },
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
  { q: "3DSのタッチパネルが反応しません。", a: "保護シートを外して確かめ、直らなければ、電源を切り、L・R・Xボタンを同時に押しながら電源を入れて、タッチスクリーンを補正します。" },
  { q: "3DSのボタンが急に効かなくなりました。", a: "スライドパッドが入力され続けていると、ボタンやタッチパネルの操作ができなくなることがあります。電源を切り、L・R・Yボタンを同時に押しながら電源を入れて補正します。" },
  { q: "3DSの上画面はタッチできますか？", a: "できません。取扱説明書に、上画面はタッチスクリーンではないと書かれています。" },
  { q: "3DSのボタンは任天堂で修理できますか？", a: "できません。3DS・2DSの全機種が「修理の受付が終了した商品」に掲載されています（2026年12月25日確認）。" },
  { q: "ボタンやタッチパネルが壊れた3DSは売れますか？", a: "駿河屋の動作不良品の一覧では、3DSが800円、3DS LLが1,400円、New 3DS LLが3,000円です（2026年12月25日確認）。不具合の内容によって区分が変わる可能性があります。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "3DSのボタン・タッチパネルが反応しないときの対処", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "3DSのボタン・タッチパネルの不具合" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            3DSのボタン・タッチパネルが反応しないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>補正の手順、保護シートの確認、売る場合の価格【2026年12月25日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            3DSのボタンやタッチパネルが反応しないときは、電源を入れ直し、下画面の保護シートを外して確かめます。直らない場合は、タッチの不具合ならL・R・Xボタン、ボタンもタッチも効かないならL・R・Yボタンを同時に押しながら電源を入れると、補正の画面から始められます。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月25日（手順・料金・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>電源の入れ直しと保護シートを確かめてから、症状に合う補正を行います</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>タッチが効かないとき：</span>L＋R＋Xを押しながら電源を入れ、タッチスクリーンを補正します。</li>
            <li>・<span className="font-bold" style={strong}>ボタンもタッチも効かないとき：</span>L＋R＋Yを押しながら電源を入れ、スライドパッドを補正します。</li>
            <li>・<span className="font-bold" style={strong}>修理：</span>任天堂の修理の受付は、3DS・2DSの全機種で終了しています。</li>
            <li>・<span className="font-bold" style={strong}>売る場合：</span>駿河屋の一覧では、動作不良の3DSは800円、New 3DS LLは3,000円です。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ボタンやタッチパネルが反応しないときの手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 電源を入れ直す：</span>画面が真っ暗なまま操作できない場合や、本体が固まった場合は、電源ランプが消えるまで電源ボタンを押し続け、もう一度電源を入れます。</li>
            <li><span className="font-bold" style={strong}>2. 保護シートを外す：</span>市販の保護シートがずれていたり、空気やゴミが入っていたりすると、タッチし続けた状態になることがあります。外して直れば、本体の故障ではありません。</li>
            <li><span className="font-bold" style={strong}>3. スライドパッドを補正する：</span>スライドパッドの誤入力が続くと、ボタンやタッチパネルも操作できなくなることがあります。電源を切り、L・R・Yボタンを同時に押しながら電源を入れると、補正の画面から始まります。</li>
            <li><span className="font-bold" style={strong}>4. タッチスクリーンを補正する：</span>タッチの位置がずれる場合は、本体設定の「タッチスクリーン」で補正します。うまくタッチできない場合は、電源を切り、L・R・Xボタンを同時に押しながら電源を入れます。</li>
            <li><span className="font-bold" style={strong}>5. 別のソフトで確かめる：</span>特定のソフトだけで反応しない場合は、そのソフトの操作方法を確かめます。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf', '任天堂「ニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf', '任天堂「Newニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf', '任天堂「Newニンテンドー2DS LL 取扱説明書」')}（2026年12月25日確認）。3冊の「故障かな？と思ったら」に書かれた手順を、当サイトで試す順に並べました。5は当サイトで加えた確認です。</p>
        </section>
        <section className="mb-12" id="key">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />症状と、電源を入れるときに押すボタン</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>補正の対象</th><th>電源を入れるときに押すボタン</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ボタンもタッチも反応せず、勝手に操作される"}</td><td className="text-sm">{"スライドパッド"}</td><td className="text-sm">{"L＋R＋Y"}</td></tr>
                <tr><td className="font-bold text-sm">{"下画面をタッチしても反応しない・位置がずれる"}</td><td className="text-sm">{"タッチスクリーン"}</td><td className="text-sm">{"L＋R＋X"}</td></tr>
                <tr><td className="font-bold text-sm">{"画面が真っ暗、または固まっている"}</td><td className="text-sm">{"補正ではなく電源の入れ直し"}</td><td className="text-sm">{"電源ランプが消えるまで電源ボタンを押し続ける"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf', '任天堂「ニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf', '任天堂「Newニンテンドー3DS 取扱説明書」')}、{ext('https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf', '任天堂「Newニンテンドー2DS LL 取扱説明書」')}（2026年12月25日確認）。ボタンの組み合わせは3冊とも共通です。3DS LL・2DS・New 3DS LLの取扱説明書は確認していません。</p>
          <p className="text-sm mt-4" style={muted}>
            YボタンとXボタンの違いだけで補正の画面が変わるため、押し間違えに注意します。スライドパッドの補正の詳しい手順とCスティックの直し方は、<Link href="/knowledge/3ds-circle-pad/" style={linkStyle}>3DSのスライドパッドの補正</Link>で説明しています。
          </p>
        </section>
        <section className="mb-12" id="care">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />タッチパネルとボタンの扱い</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>タッチできるのは下画面だけです：</span>上画面はタッチスクリーンではありません。タッチペンなどでこすらないよう、取扱説明書で注意されています。</li>
            <li>・<span className="font-bold" style={strong}>汚れをふき取る：</span>砂ぼこりや食べかすが付いたまま使うと、傷が付く可能性があります。柔らかい布できれいにふき取ります。</li>
            <li>・<span className="font-bold" style={strong}>使うタッチペン：</span>付属のタッチペンか、ゲーム中に指定されたもので操作します。ボールペンや金属などの硬いもの、爪を立てた操作は避けます。傷付いたり変形したりしたタッチペンは使いません。</li>
            <li>・<span className="font-bold" style={strong}>ボタンの押し方：</span>HOME・START・SELECTボタンを、硬いものやとがったもので押さないよう書かれています。破損や故障の原因になるためです。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf', '任天堂「ニンテンドー3DS 取扱説明書」')}（2026年12月25日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            特定のボタンだけが反応しない場合の直し方は、確認した3冊の取扱説明書には書かれていません。上の手順で変わらなければ、ボタンの部品や接点の不具合が考えられます。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の受付と、反応しない3DSを売る場合の価格</h2>
          <p className="text-sm mt-4" style={muted}>
            任天堂サポートの「修理の受付が終了した商品」には、3DS・2DSシリーズの全機種が掲載されています。任天堂のパーツ販売の3DS・2DSの一覧（12商品）にも、ボタンやタッチパネルの部品はありません。補正で直らない場合は、修理店に依頼するか、そのまま売るかを選びます。
          </p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>動作品（買取検索）</th><th>動作不良品</th><th>液晶難あり（片面）</th><th>動作品と動作不良品の差</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ニンテンドー3DS（コスモブラック）"}</td><td className="text-sm">{"13,000円"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"500円"}</td><td className="text-sm">{"12,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドー3DS LL（ブラック）"}</td><td className="text-sm">{"16,000円"}</td><td className="text-sm">{"1,400円"}</td><td className="text-sm">{"800円"}</td><td className="text-sm">{"14,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー3DS LL（メタリックブラック）"}</td><td className="text-sm">{"25,000円"}</td><td className="text-sm">{"3,000円"}</td><td className="text-sm">{"1,800円"}</td><td className="text-sm">{"22,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=%E3%83%8B%E3%83%B3%E3%83%86%E3%83%B3%E3%83%89%E3%83%BC3DS%E6%9C%AC%E4%BD%93&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索')}（本体単体）、{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}、{ext('https://support.nintendo.com/jp/repair/syuryou.html', '任天堂サポート「修理の受付が終了した商品」')}、{ext('https://onlineshop.nintendo.co.jp/item-list?categoryId=78238', '任天堂パーツ販売「ニンテンドー3DS/2DS」')}（2026年12月25日確認）。差は当サイトの計算で、送料などは含みません。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>どの区分になるか：</span>駿河屋の一覧の区分は「本体」「液晶難あり」「電源落ち、通電不可」です。ボタンやタッチの不具合がどの区分になるかは書かれていません。画面の表示に問題がなくても、タッチが効かないことを申し込みの際に具体的に書きます。</li>
            <li>・<span className="font-bold" style={strong}>修理してから売る場合：</span>修理店の料金が、表の差より安いかどうかが1つの目安になります。</li>
            <li>・<span className="font-bold" style={strong}>データを消せない場合：</span>下画面を操作できないと、本体の初期化を進められないことがあります。先に補正を試し、操作できるうちに<Link href="/knowledge/data-delete/" style={linkStyle}>データの消去</Link>を済ませます。</li>
            <li>・<span className="font-bold" style={strong}>申し込みの書き方：</span>駿河屋は、動作不良品であることを申し込みのフォームに書き、商品にも「不良品」と書いたメモを貼るなどして明記するよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/kaitori_tokushu/b_hard_junk.html', '駿河屋「動作不良ゲームハード買取保証」')}（2026年12月25日確認）。データの消去に関する説明は当サイトの補足です。</p>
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
            <Link href="/knowledge/3ds-circle-pad/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSのスライドパッドの不具合</p>
              <p className="text-xs" style={muted}>補正の手順とCスティック</p>
            </Link>
            <Link href="/knowledge/3ds-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSの電源がつかないとき</p>
              <p className="text-xs" style={muted}>ランプの見方と症状別の手順</p>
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
