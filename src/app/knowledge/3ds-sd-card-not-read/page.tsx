import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "3DSがSDカードを認識しないときの対処｜対応容量は32GBまで・機種別のスロットの位置【2026年12月】";
const DESCRIPTION = "3DSでSDカードの反応がないときに確かめることを、任天堂の取扱説明書3冊で機種ごとにまとめました。対応しているのは32GBまでのSDHC（New系はmicroSDHC）です。売る前のSDカードの扱いも説明しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["3ds sdカード 認識しない", "3ds sdカード 読み込まない", "3ds sdカード 容量", "new3ds microsd 認識しない", "3ds sdカード 反応しない"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/3ds-sd-card-not-read/' },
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
  { q: "3DSで64GBのSDカードは使えますか？", a: "任天堂の取扱説明書に書かれている対応範囲は、2GBまでのSD（microSD）メモリーカードと、4GB以上32GBまでのSDHC（microSDHC）メモリーカードです。64GBのカード（SDXC）はこの範囲に入りません。" },
  { q: "New 3DSのmicroSDカードはどこにありますか？", a: "本体裏のバッテリーカバーの内側です。ねじ2か所をプラスドライバーでゆるめてカバーを外します。電源をOFFにし、ACアダプターを抜いてから行うよう取扱説明書に書かれています。" },
  { q: "SDカードを入れ直しても認識しません。", a: "3DSの取扱説明書は、パソコンやデジタルカメラなどでカードのファイルが正しく見られるか確かめるよう書いています。New系は端子部の汚れを乾いた綿棒などで掃除するよう書かれています。" },
  { q: "大きい容量のカードに替えるとソフトは消えますか？", a: "パソコンで「Nintendo 3DS」フォルダをフォルダごと新しいカードにコピーすれば、ダウンロードソフトやセーブデータを移せると取扱説明書に書かれています。写真データはこのフォルダに含まれません。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "3DSがSDカードを認識しないときの対処", datePublished: '2026-12-28', dateModified: '2026-12-28', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "お役立ち", href: '/' }, { name: "3DSがSDカードを認識しない" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            3DSがSDカードを認識しないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>対応容量・機種別のスロットと入れ直しの手順【2026年12月28日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            任天堂の取扱説明書は、SDカード（New系はmicroSDカード）の反応がないときは、まず正しく差し込まれているかを確かめて入れ直すよう書いています。3DSシリーズが対応しているのは、2GBまでのSD（microSD）メモリーカードと、4GB以上32GBまでのSDHC（microSDHC）メモリーカードです。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月28日（取扱説明書の記載を同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>3DSがSDカードを認識しないときは、次の順に確かめます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>1. 入れ直す：</span>電源をOFFにしてから、カードを抜いて差し直します。電源がONのまま抜き差しすると、本体やカードの故障、データが消える原因になると書かれています。</li>
            <li>・<span className="font-bold" style={strong}>2. 端子の汚れ：</span>New 3DS・New 3DS LL・New 2DS LLの取扱説明書は、microSDカードの端子部が汚れていれば乾いた綿棒などで、強い力を加えずに掃除するよう書いています。</li>
            <li>・<span className="font-bold" style={strong}>3. 容量と種類：</span>対応は2GBまでのSD（microSD）と、4GB以上32GBまでのSDHC（microSDHC）です。64GB以上のカードは、この対応範囲に入りません。</li>
            <li>・<span className="font-bold" style={strong}>4. カード側の故障：</span>3DSの取扱説明書は、パソコンやデジタルカメラなどでカードのファイルが正しく見られるか確かめるよう書いています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>3DS LL・2DSの取扱説明書は今回確認していないため、表には載せていません。{ext("https://support.nintendo.com/jp/repair/closed/index.html", "任天堂サポートの「修理の受付が終了した商品」")}には、3DSシリーズの全6機種（3DS・3DS LL・2DS・New 3DS・New 3DS LL・New 2DS LL）が載っています（2026年12月28日確認）。</p>
        </section>

        <section className="mb-12" id="model">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />機種ごとのSDカードの種類とスロットの位置</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>使うカード</th><th>対応容量</th><th>スロットの位置と入れ替え方</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ニンテンドー3DS"}</td><td className="text-sm">{"SDカード（miniSD・microSDはSDカードアダプタが必要）"}</td><td className="text-sm">{"2GBまでのSD／4GB以上32GBまでのSDHC"}</td><td className="text-sm">{"本体のSDカードスロット。SDカードスロットカバーを開けて抜き差しします。"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー3DS"}</td><td className="text-sm">{"microSDカード"}</td><td className="text-sm">{"2GBまでのmicroSD／4GB以上32GBまでのmicroSDHC"}</td><td className="text-sm">{"バッテリーカバーの内側。ねじ2か所をプラスドライバーでゆるめ、カバーを外して入れ替えます。"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー3DS LL"}</td><td className="text-sm">{"microSDカード"}</td><td className="text-sm">{"2GBまでのmicroSD／4GB以上32GBまでのmicroSDHC"}</td><td className="text-sm">{"バッテリーカバーの内側。ねじをゆるめたあと、カバーを少し上げて本体下側にスライドさせて外します。"}</td></tr>
                <tr><td className="font-bold text-sm">{"Newニンテンドー2DS LL"}</td><td className="text-sm">{"microSDカード"}</td><td className="text-sm">{"2GBまでのmicroSD／4GB以上32GBまでのmicroSDHC"}</td><td className="text-sm">{"カードスロットカバーの内側。一度押し込んで、出てきたカードを取り出します（押し込まずに引き抜くとスロットの故障の原因になると記載）。"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf", "ニンテンドー3DS 取扱説明書")}、{ext("https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf", "Newニンテンドー3DS・Newニンテンドー3DS LL 取扱説明書")}、{ext("https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf", "Newニンテンドー2DS LL 取扱説明書")}（いずれも任天堂サポートのPDF・2026年12月28日確認）。ねじは4〜5回転させればバッテリーカバーが外せる構造で、ねじはカバーから外れないと書かれています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>miniSD・microSDを3DSで使う場合：</span>3DS（New以外）はSDカードアダプタが必要です。アダプタを本体に入れたまま、中のカードだけを抜き差ししないよう書かれています。必ずアダプタごと抜き差しします。</li>
            <li>・<span className="font-bold" style={strong}>New系の入れ替え：</span>New 3DS・New 3DS LLは、電源をOFFにしてACアダプターを抜いてからカバーを外すよう書かれています。カバーと本体の間に爪を差し込まず、タッチペンの取っ手を使って外します。</li>
          </ul>
        </section>
        <section className="mb-12" id="check">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />取扱説明書の「困ったときは」に書かれている確認</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>書かれている状況</th><th>確かめること</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"3DS"}</td><td className="text-sm">{"SDカードの反応がない"}</td><td className="text-sm">{"SDカードが正しく差し込まれているか（入れ直す）／SDカードが壊れていないか（パソコンやデジタルカメラでファイルが正しく見られるか）"}</td></tr>
                <tr><td className="font-bold text-sm">{"New 3DS・New 3DS LL"}</td><td className="text-sm">{"microSDカードの反応がない"}</td><td className="text-sm">{"正しく差し込まれているか（電源をOFFにして入れ直す）／端子部が汚れていないか（乾いた綿棒などで掃除・強い力を加えない）"}</td></tr>
                <tr><td className="font-bold text-sm">{"New 2DS LL"}</td><td className="text-sm">{"microSDカードの反応がない"}</td><td className="text-sm">{"New 3DSと同じ2項目（電源をOFFにして入れ直す・端子部の掃除）"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf", "ニンテンドー3DS 取扱説明書")}、{ext("https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf", "Newニンテンドー3DS・Newニンテンドー3DS LL 取扱説明書")}、{ext("https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf", "Newニンテンドー2DS LL 取扱説明書")}（いずれも任天堂サポートのPDF・2026年12月28日確認）。</p>
          <p className="text-sm mt-4" style={muted}>3DSの取扱説明書は、SDカードに保存した写真が見られないときについても書いています。3DSカメラで表示できるのは3DS本体で撮影した写真で、デジタルカメラや携帯電話で撮影した写真は表示できない場合があります。この場合はカードの故障ではありません。</p>
          <p className="text-sm mt-4" style={muted}>ゲームカード（3DSカード・DSカード）が読み込まれない場合は、<Link href="/knowledge/3ds-card-not-reading/" style={linkStyle}>3DSのソフトが読み込まないときの対処</Link>で説明しています。</p>
        </section>
        <section className="mb-12" id="copy">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />容量が足りないときは大きいカードにコピーする</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. パソコンで「Nintendo 3DS」フォルダをコピー：</span>パソコンのSDカードスロットや市販のカードリーダー/ライターを使い、カード内の「Nintendo 3DS」フォルダをフォルダごと、新しいカードの一番上の階層にコピーします。</li>
            <li><span className="font-bold" style={strong}>2. 写真は別：</span>「Nintendo 3DS」フォルダにダウンロードソフトやそのセーブデータなどが入っています。写真データは含まれていないと書かれています。</li>
            <li><span className="font-bold" style={strong}>3. コピー先のカードを使う：</span>コピー先で遊んでセーブすると、前のカードの同じソフトは使えなくなる場合があります。コピー元は使わず、コピー先のカードを使うよう書かれています。</li>
          </ol>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>フォルダの中は変えない：</span>「Nintendo 3DS」フォルダ内のデータの改変・移動・消去・ファイル名の変更をしないよう書かれています。</li>
            <li>・<span className="font-bold" style={strong}>複数のカードを1枚にまとめられない：</span>カードを入れ替えて別々に保存したダウンロードソフトは、あとで1枚のカードに保存し直すことはできません。</li>
            <li>・<span className="font-bold" style={strong}>New系の本体の引っ越し：</span>New 3DS・New 2DS LLの取扱説明書は、引っ越し先のmicroSDカードの空き容量が足りない場合は引っ越しできないとしています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf", "ニンテンドー3DS 取扱説明書")}、{ext("https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf", "Newニンテンドー3DS・Newニンテンドー3DS LL 取扱説明書")}、{ext("https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf", "Newニンテンドー2DS LL 取扱説明書")}（いずれも任天堂サポートのPDF・2026年12月28日確認）。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />3DSを売るときのSDカードの扱い</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>付属品かどうか：</span>3DS・New 3DS・New 3DS LL・New 2DS LLは、購入時にカードが本体に入っています（容量はパッケージに記載）。買取店によって付属品として扱うかが違うため、申し込む店の付属品の条件を確認します。</li>
            <li>・<span className="font-bold" style={strong}>データ：</span>3DSの取扱説明書は、本体を手放すときは本体の初期化を行い、SDカード内の写真や音声データもパソコンなどで消去するよう書いています。</li>
            <li>・<span className="font-bold" style={strong}>認識しないまま売る前に：</span>別の32GB以下のカードを入れて認識するかを試すと、カードの故障か本体のスロットの不具合かを切り分けられます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://support.nintendo.com/jp/3ds/pdf/3dsmanual_20131210.pdf", "ニンテンドー3DS 取扱説明書")}、{ext("https://support.nintendo.com/jp/3ds/pdf/new3ds_manual.pdf", "Newニンテンドー3DS・Newニンテンドー3DS LL 取扱説明書")}、{ext("https://support.nintendo.com/jp/3ds/pdf/new2ds_manual.pdf", "Newニンテンドー2DS LL 取扱説明書")}（いずれも任天堂サポートのPDF・2026年12月28日確認）。</p>
          <p className="text-sm mt-4" style={muted}>売る前のデータの消し方は<Link href="/knowledge/data-delete/" style={linkStyle}>ゲーム機を売る前のデータ消去</Link>、3DS本体の買取価格は<Link href="/hardware/3ds/" style={linkStyle}>3DSの買取価格</Link>で説明しています。Switchの場合は<Link href="/knowledge/switch-sd-card-not-read/" style={linkStyle}>SwitchがSDカードを読み込まないとき</Link>をご覧ください。</p>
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
            <Link href="/knowledge/3ds-card-not-reading/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSのソフトが読み込まない</p>
              <p className="text-xs" style={muted}>ゲームカードの端子の掃除</p>
            </Link>
            <Link href="/knowledge/3ds-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSの電源がつかない</p>
              <p className="text-xs" style={muted}>取扱説明書の確認手順</p>
            </Link>
            <Link href="/hardware/3ds/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>3DSの買取価格</p>
              <p className="text-xs" style={muted}>機種別の本体の相場</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
