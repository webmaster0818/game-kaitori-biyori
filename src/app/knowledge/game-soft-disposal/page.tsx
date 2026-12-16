import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "ゲームソフトの捨て方は何ごみ？横浜・大阪・名古屋など15自治体の公式分別を比較【2026年12月】";
const DESCRIPTION = "ゲームソフトの捨て方を、横浜市・大阪市・名古屋市など15自治体の公式の分別表で確認しました。燃やすごみが8、小型家電が4、不燃ごみが2、プラスチックが1です。捨てる前に見たい買取価格の目安もまとめています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ゲームソフト 捨て方", "ゲームソフト 何ごみ", "ゲームソフト 処分", "ゲームカセット 捨て方", "ゲームソフト 分別"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/game-soft-disposal/' },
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
  { q: "ゲームソフトは何ごみですか？", a: "自治体によって異なります。2026年12月16日に15自治体の公式の分別表を確認したところ、燃やすごみに当たる区分が8、小型家電が4、不燃ごみが2、プラスチックが1でした。" },
  { q: "カセットとディスクで捨て方は違いますか？", a: "違う自治体があります。堺市はカセットタイプを小型家電の回収対象とし、CD・DVDは生活ごみとしています。岡山市と西川町も、小型家電の対象をカセットタイプに限っています。" },
  { q: "箱や説明書はどうすればよいですか？", a: "仙台市は、紙の箱と説明書を雑誌・雑がみに出すよう案内しています。横浜市は「ゲームソフト(ケース含む)」を燃やすごみとしています。お住まいの自治体の案内に従ってください。" },
  { q: "古いソフトでも売れますか？", a: "価格が付くソフトがあります。駿河屋の公式買取検索では、スーパーファミコンの国内版1,571件のうち1,406件に価格の掲載があり、中央値は3,200円でした（2026年12月16日確認）。付属品の欠品や傷みがあると減額されます。" },
  { q: "ゲーム機本体も同じ区分で捨てられますか？", a: "同じとは限りません。札幌市はソフトが燃やせるごみ、ゲーム機が燃やせないごみです。充電式の電池を内蔵した機器は別の出し方を定めている自治体が多いため、本体は別に確認してください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ゲームソフトの捨て方｜15自治体の公式分別を比較", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "ゲームソフトの捨て方" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲームソフトの捨て方は何ごみ？<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>横浜・大阪・名古屋など15自治体の公式の分別表を比較【2026年12月16日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲームソフトの捨て方は自治体によって異なります。公式の分別表を15自治体で確認したところ、燃やすごみに当たる区分が8、小型家電が4、不燃ごみが2、プラスチックが1でした。カセットとディスクで区分を分けている自治体もあります。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月16日（各自治体の公式分別表を同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>結論：燃やすごみの自治体が多いものの、小型家電・不燃ごみの自治体もあります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>燃やすごみ：</span>横浜市・大阪市・札幌市・仙台市・文京区など8自治体です。</li>
            <li>・<span className="font-bold" style={strong}>小型家電：</span>名古屋市・岡山市・堺市・西川町の4自治体です。3自治体はカセットタイプだけが対象です。</li>
            <li>・<span className="font-bold" style={strong}>不燃ごみ・プラスチック：</span>山口市・防府市は不燃ごみ、広島市は「その他プラ」です。</li>
            <li>・<span className="font-bold" style={strong}>捨てる前に：</span>駿河屋の掲載価格の中央値は、スーパーファミコンで3,200円、DSで1,200円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>分別の区分は変わることがあります。出す前に、お住まいの自治体の最新の案内をご確認ください。</p>
        </section>

        <section className="mb-12" id="table">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲームソフトの分別区分：15自治体の公式記載（2026年12月16日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>自治体</th><th>分別区分</th><th>分別表の品名・条件</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"横浜市"}</td><td className="text-sm">{"燃やすごみ"}</td><td className="text-sm">{"「ゲームソフト(ケース含む)」"}</td></tr>
                <tr><td className="font-bold text-sm">{"大阪市"}</td><td className="text-sm">{"普通ごみ"}</td><td className="text-sm">{"「テレビゲームのソフト」"}</td></tr>
                <tr><td className="font-bold text-sm">{"札幌市"}</td><td className="text-sm">{"燃やせるごみ（有料の指定袋）"}</td><td className="text-sm">{"「ゲームソフト」"}</td></tr>
                <tr><td className="font-bold text-sm">{"仙台市"}</td><td className="text-sm">{"家庭ごみ"}</td><td className="text-sm">{"「ゲームソフト（カセット・ディスク）」。紙の箱・説明書は雑誌・雑がみ"}</td></tr>
                <tr><td className="font-bold text-sm">{"文京区"}</td><td className="text-sm">{"可燃ごみ"}</td><td className="text-sm">{"「ゲームソフト」"}</td></tr>
                <tr><td className="font-bold text-sm">{"青森市（青森地区）"}</td><td className="text-sm">{"燃えるごみ"}</td><td className="text-sm">{"「ゲームソフト」"}</td></tr>
                <tr><td className="font-bold text-sm">{"伊勢市"}</td><td className="text-sm">{"燃えるごみ"}</td><td className="text-sm">{"「ゲームソフト」"}</td></tr>
                <tr><td className="font-bold text-sm">{"河内長野市"}</td><td className="text-sm">{"もえるごみ"}</td><td className="text-sm">{"「ゲームソフト」"}</td></tr>
                <tr><td className="font-bold text-sm">{"名古屋市"}</td><td className="text-sm">{"小型家電（回収ボックス）"}</td><td className="text-sm">{"「ゲームソフト」"}</td></tr>
                <tr><td className="font-bold text-sm">{"岡山市"}</td><td className="text-sm">{"小型家電（協力店舗・市有施設へ持込み）"}</td><td className="text-sm">{"「ゲームソフト」のうちカセットタイプのもの"}</td></tr>
                <tr><td className="font-bold text-sm">{"堺市"}</td><td className="text-sm">{"小型家電（回収ボックス）"}</td><td className="text-sm">{"「ゲームソフト(カセットタイプ)」。CD・DVDは生活ごみ"}</td></tr>
                <tr><td className="font-bold text-sm">{"山形県西川町"}</td><td className="text-sm">{"小型家電"}</td><td className="text-sm">{"「カセット式ゲームソフト」。ディスク型は対象外"}</td></tr>
                <tr><td className="font-bold text-sm">{"山口市"}</td><td className="text-sm">{"不燃ごみ"}</td><td className="text-sm">{"「ゲームソフト」"}</td></tr>
                <tr><td className="font-bold text-sm">{"防府市"}</td><td className="text-sm">{"燃やせないごみ"}</td><td className="text-sm">{"「ゲームソフト」"}</td></tr>
                <tr><td className="font-bold text-sm">{"広島市"}</td><td className="text-sm">{"その他プラ"}</td><td className="text-sm">{"「ゲームソフト」のうちプラスチック製・CD・DVD"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典（各自治体の公式分別表）：{ext('https://cgi.city.yokohama.lg.jp/shigen/bunbetsu/search.html?txt=%83Q%81%5B%83%80', '横浜市')}、{ext('https://www.city.osaka.lg.jp/kankyo/page/0000201907.html', '大阪市')}、{ext('https://www.city.sapporo.jp/documents/18362/20260703111040.pdf', '札幌市')}、{ext('https://www.city.sendai.jp/haiki-shido/kurashi/machi/genryo/gomi/yobi/gojuon-ka.html', '仙台市')}、{ext('https://www.city.bunkyo.lg.jp/documents/956/itiranr810.pdf', '文京区')}、{ext('https://www.city.aomori.aomori.jp/_res/projects/default_project/_page_/001/007/974/aomoribunnbetujitenn-r80401.pdf', '青森市（青森地区）')}、{ext('https://www.city.ise.mie.jp/_res/projects/default_project/_page_/001/001/439/r6-18-24.pdf', '伊勢市')}、{ext('https://www.city.kawachinagano.lg.jp/uploaded/attachment/46661.pdf', '河内長野市')}、{ext('https://www.city.nagoya.jp/kurashi/gomi/1012183/1035233.html', '名古屋市')}、{ext('https://www.city.okayama.jp/kurashi/0000059565.html', '岡山市')}、{ext('https://www.city.sakai.lg.jp/kurashi/gomi/gomi_recy/recycle/kaisyu/df_filename_178870.files/hayamihyo2607.pdf', '堺市')}、{ext('http://www.town.nishikawa.yamagata.jp/uploaded/attachment/3700.pdf', '山形県西川町')}、{ext('https://www.city.yamaguchi.lg.jp/uploaded/attachment/103354.pdf', '山口市')}、{ext('https://www.city.hofu.yamaguchi.jp/uploaded/attachment/139715.pdf', '防府市')}、{ext('https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021277/1003072/1026094/1008420.html', '広島市')}（いずれも2026年12月16日確認）。「ゲームソフト」の品名を載せている自治体を当サイトで選んだもので、全国の割合を示すものではありません。収集日・袋・最新の区分は、お住まいの自治体の案内でご確認ください。</p>
        </section>
        <section className="mb-12" id="pattern">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />15自治体を比べて分かること</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>燃やすごみが8自治体：</span>横浜市・大阪市・札幌市・仙台市・文京区・青森市・伊勢市・河内長野市は、呼び方は違いますが、燃やすごみに当たる区分でした。</li>
            <li>・<span className="font-bold" style={strong}>小型家電が4自治体：</span>名古屋市・岡山市・堺市・西川町は、電気製品と同じ小型家電の区分に載せています。このうち岡山市・堺市・西川町は、対象をカセットタイプに限っています。</li>
            <li>・<span className="font-bold" style={strong}>不燃ごみが2自治体：</span>山口市と防府市は、ゲーム機本体だけでなくソフトも燃えないごみの区分です（山口市はゲーム機を「金属・小型家電」としています）。</li>
            <li>・<span className="font-bold" style={strong}>プラスチックが1自治体：</span>広島市は、プラスチック製のソフトとCD・DVDを「その他プラ」としています。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>
            カセット（カード）とディスクで区分が変わる自治体があるため、分別表を引くときは「ゲームソフト」と「CD・DVD」の両方を確認してください。たとえば名古屋市の分別検索では、ゲームソフトは小型家電、「CDなど（LD・DVD・ブルーレイディスク）・ケースを含む」はプラスチック資源と、別の区分になっています。
          </p>
        </section>
        <section className="mb-12" id="how">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />捨てるときの手順</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>1．品名を調べる：</span>自治体の分別表・分別検索で「ゲームソフト」「CD・DVD」を探します。見つからない場合は、ごみの担当窓口に確認してください。</li>
            <li>・<span className="font-bold" style={strong}>2．紙を分ける：</span>仙台市は、紙の箱と説明書を「雑誌・雑がみ」に出すよう案内しています。横浜市はケースを含めて燃やすごみです。</li>
            <li>・<span className="font-bold" style={strong}>3．回収ボックスの大きさを確認する：</span>小型家電の区分なら、投入口に入るかを確認します。堺市は縦8cm×横30cm、名古屋市は縦15cm×横40cm×奥行25cm以下が対象です。</li>
            <li>・<span className="font-bold" style={strong}>4．ボックスを使えない場合の区分を確認する：</span>名古屋市は、回収ボックスを利用できない場合に限り、コンセントを使わないものは可燃ごみに出すよう案内しています。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.city.sendai.jp/haiki-shido/kurashi/machi/genryo/gomi/yobi/gojuon-ka.html', '仙台市 五十音で引くワケ方事典')}、{ext('https://cgi.city.yokohama.lg.jp/shigen/bunbetsu/search.html?txt=%83Q%81%5B%83%80', '横浜市ごみ分別辞典')}、{ext('https://www.city.sakai.lg.jp/kurashi/gomi/gomi_recy/recycle/kaisyu/df_filename_178870.files/hayamihyo2607.pdf', '堺市 小型家電回収品目早見表')}、{ext('https://www.city.nagoya.jp/kurashi/gomi/1012183/1035058/1012213.html', '名古屋市 小型家電・充電式家電のリサイクル')}（2026年12月16日確認）。</p>
        </section>
        <section className="mb-12" id="value">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />捨てる前に：ソフトの買取価格の目安（駿河屋）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種</th><th>国内版のソフト</th><th>価格の掲載があった件数</th><th>掲載価格の中央値</th><th>確認日（2026年）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ファミコン"}</td><td className="text-sm">{"1,266件"}</td><td className="text-sm">{"1,179件"}</td><td className="text-sm">{"4,300円"}</td><td className="text-sm">{"12月14日"}</td></tr>
                <tr><td className="font-bold text-sm">{"スーパーファミコン"}</td><td className="text-sm">{"1,571件"}</td><td className="text-sm">{"1,406件"}</td><td className="text-sm">{"3,200円"}</td><td className="text-sm">{"12月16日"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドーDS"}</td><td className="text-sm">{"2,280件"}</td><td className="text-sm">{"1,256件"}</td><td className="text-sm">{"1,200円"}</td><td className="text-sm">{"12月16日"}</td></tr>
                <tr><td className="font-bold text-sm">{"Wii"}</td><td className="text-sm">{"611件"}</td><td className="text-sm">{"322件"}</td><td className="text-sm">{"1,100円"}</td><td className="text-sm">{"12月16日"}</td></tr>
                <tr><td className="font-bold text-sm">{"PSP"}</td><td className="text-sm">{"2,740件"}</td><td className="text-sm">{"1,687件"}</td><td className="text-sm">{"1,000円"}</td><td className="text-sm">{"12月16日"}</td></tr>
                <tr><td className="font-bold text-sm">{"PS3"}</td><td className="text-sm">{"1,562件"}</td><td className="text-sm">{"803件"}</td><td className="text-sm">{"1,200円"}</td><td className="text-sm">{"12月16日"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/', '駿河屋 公式買取検索')}を当サイトで機種ごとに集計した結果です。箱・説明書がそろった状態の掲載価格で、欠品や傷みがあると減額されます。残りのソフトは「メールにてお見積」で、価格の掲載がありません。</p>
          <p className="text-sm mt-4" style={muted}>
            6機種とも中央値は1,000円以上でした。値段が付くソフトもあるため、捨てる前に価格を確認することをおすすめします。機種ごとの価格は<Link href="/software/famicom-soft/" style={linkStyle}>ファミコンソフト</Link>、<Link href="/software/super-famicom-soft/" style={linkStyle}>スーパーファミコンソフト</Link>、<Link href="/software/ds-soft/" style={linkStyle}>DSソフト</Link>、<Link href="/software/wii-soft/" style={linkStyle}>Wiiソフト</Link>、<Link href="/software/psp-soft/" style={linkStyle}>PSPソフト</Link>、<Link href="/software/ps3-soft/" style={linkStyle}>PS3ソフト</Link>に掲載しています。なお、駿河屋は正常に動作しないソフトを買取対象外としているため、動かないソフトは自治体の区分に従って処分してください。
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
            <Link href="/knowledge/disposal/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲーム機の処分方法</p>
              <p className="text-xs" style={muted}>小型家電リサイクル・宅配回収・買取</p>
            </Link>
            <Link href="/knowledge/controller-disposal/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>コントローラーの捨て方</p>
              <p className="text-xs" style={muted}>電池内蔵の有無で変わる出し方</p>
            </Link>
            <Link href="/software/retro-price-trend/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>レトロゲームの高騰</p>
              <p className="text-xs" style={muted}>約10年前と比べた81本の価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
