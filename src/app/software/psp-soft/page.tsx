import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "PSPソフトの買取価格｜駿河屋2,740件の価格分布と高く売れるソフト【2026年12月】";
const DESCRIPTION = "PSPソフトの買取価格を駿河屋の公式買取検索で国内版2,740件確認し、価格帯ごとの件数、上位10本、モンハンやFF零式の限定版・通常版・廉価版の価格、ゲオでの扱いをまとめました（2026年12月16日確認）。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["psp ソフト 買取", "psp ソフト 買取価格", "psp ソフト 高く売れる", "psp ソフト プレミア", "psp ソフト 売る"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/psp-soft/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const muted = { color: 'var(--color-text-light)' } as const;
const strong = { color: 'var(--color-deep-blue)' } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html';

const faqs = [
  { q: "PSPソフトの買取価格はいくらですか？", a: "2026年12月16日に駿河屋の公式買取検索で確認した国内版のPSPソフト2,740件のうち、価格が掲載されていた1,687件の中央値は1,000円でした。1,001〜3,000円が609件で最も多く、1,000円以下は894件です。" },
  { q: "一番高く売れるPSPソフトは何ですか？", a: "同日に確認した国内版の市販品では「るぷぷキューブ ルプ★さらだ ぽ～たぶる・・・またたび」の33,000円が最も高く、「それゆけ!ぶるにゃんマンPortable」の限定版32,000円、「Phase-D コンプリートBOX」24,000円が続きました。" },
  { q: "モンスターハンターポータブルはいくらで売れますか？", a: "12月16日時点では、ポータブル 2nd G・3rdの通常版は駿河屋の買取検索で「メールにてお見積」と表示され、価格は掲載されていませんでした。3rdのe-カプコン限定商品は、PREMIUM EDITIONが9,000円、LIMITED EDITIONが1,600円です。" },
  { q: "ダウンロード版のPSPソフトは売れますか？", a: "ダウンロード版はパッケージがないため、このページの買取価格の対象ではありません。当サイトで集計したのは、駿河屋の買取検索に「PSPソフト」として登録されている商品です。" },
  { q: "箱や説明書がないと減額されますか？", a: "駿河屋の減額基準リストでは、箱（ケース）・説明書など必須付属品の欠品は大幅な減額対象とされています。限定版は、同梱特典品がない場合も減額対象です。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "PSPソフトの買取価格｜駿河屋の価格分布と高く売れるソフト", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: "PSPソフト 買取価格" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PSPソフトの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の国内版2,740件を価格帯別に集計し、限定版・通常版・廉価版の価格を確認【2026年12月16日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PSPソフトの買取価格は、2026年12月16日の駿河屋の公式買取検索で、価格が掲載されていた国内版1,687件の中央値が1,000円でした。10,000円を超えるソフトは23件です。モンスターハンターなどの人気作は、通常版に価格の掲載がなく、限定版に価格が付いている例が見られました。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月16日（価格は同日に駿河屋・ゲオの公式買取価格検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>結論：中央値は1,000円、人気作は限定版かどうかで掲載が分かれます</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の分布：</span>国内版2,740件のうち、価格の掲載は1,687件（中央値1,000円・最低300円）、「メールにてお見積」は1,053件でした。</li>
            <li>・<span className="font-bold" style={strong}>高く売れるソフト：</span>10,001円以上は23件で、最高は「るぷぷキューブ ルプ★さらだ ぽ～たぶる・・・またたび」の33,000円です。</li>
            <li>・<span className="font-bold" style={strong}>人気作：</span>モンスターハンターポータブル 3rdは、PREMIUM EDITIONが9,000円で、通常版とBest版は価格の掲載がありませんでした。</li>
            <li>・<span className="font-bold" style={strong}>ゲオ：</span>レトロゲーム買取の対象機種にPSPがありますが、買取価格検索ではPSPソフトの価格を確認できませんでした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="distribution">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PSPソフトの買取価格の分布（駿河屋・2026年12月16日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>掲載価格の帯</th><th>件数</th><th>価格を掲載している1,687件に占める割合</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"300〜500円"}</td><td className="text-sm">{"425件"}</td><td className="text-sm">{"25.2%"}</td></tr>
                <tr><td className="font-bold text-sm">{"501〜1,000円"}</td><td className="text-sm">{"469件"}</td><td className="text-sm">{"27.8%"}</td></tr>
                <tr><td className="font-bold text-sm">{"1,001〜3,000円"}</td><td className="text-sm">{"609件"}</td><td className="text-sm">{"36.1%"}</td></tr>
                <tr><td className="font-bold text-sm">{"3,001〜10,000円"}</td><td className="text-sm">{"161件"}</td><td className="text-sm">{"9.5%"}</td></tr>
                <tr><td className="font-bold text-sm">{"10,001円以上"}</td><td className="text-sm">{"23件"}</td><td className="text-sm">{"1.4%"}</td></tr>
                <tr><td className="font-bold text-sm">{"メールにてお見積（価格の掲載なし）"}</td><td className="text-sm">{"1,053件"}</td><td className="text-sm">{"－"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索（ゲーム・ソフト・価格の高い順）')}（2026年12月16日に全ページを取得）。商品の種類が「PSPソフト」の3,655件から、北米版・アジア版などの海外版915件を除いた2,740件を集計しています。成年向け商品は検索の初期設定で除かれています。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>価格の掲載率：</span>2,740件のうち価格が掲載されていたのは61.6%でした。</li>
            <li>・<span className="font-bold" style={strong}>発売年による差は小さめ：</span>発売年別の中央値は、2010〜2014年の各年がいずれも1,000円、2006年発売（155件）が1,300円でした。</li>
            <li>・<span className="font-bold" style={strong}>「価格上昇中」の表示：</span>集計した国内版のうち106件に、駿河屋の検索結果で「価格上昇中」の表示がありました。</li>
          </ul>
        </section>
        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格が高いPSPソフト（駿河屋の上位10件）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>ソフト名（駿河屋の記載）</th><th>発売日</th><th>買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"1"}</td><td className="text-sm">{"るぷぷキューブ ルプ★さらだ ぽ～たぶる・・・またたび"}</td><td className="text-sm">{"2010/01/28"}</td><td className="text-sm">{"33,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2"}</td><td className="text-sm">{"それゆけ!ぶるにゃんマンPortable ～とりもどせ!あいとせいぎときぼうのつにゃ缶～[限定版]"}</td><td className="text-sm">{"2012/08/02"}</td><td className="text-sm">{"32,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"3"}</td><td className="text-sm">{"Phase-D コンプリートBOX"}</td><td className="text-sm">{"2013/03/28"}</td><td className="text-sm">{"24,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"4"}</td><td className="text-sm">{"それゆけ!ぶるにゃんマンPortable～とりもどせ! あいとせいぎときぼうのつにゃ缶～[通常版]"}</td><td className="text-sm">{"2012/08/02"}</td><td className="text-sm">{"22,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"5"}</td><td className="text-sm">{"コロコロ ころん"}</td><td className="text-sm">{"2006/06/22"}</td><td className="text-sm">{"21,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"6"}</td><td className="text-sm">{"闇からのいざない TENEBRAE I[限定版]"}</td><td className="text-sm">{"2012/08/30"}</td><td className="text-sm">{"19,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"7"}</td><td className="text-sm">{"ときめきメモリアル4 コンプリートセット ブルーレイ版[コナミスタイル限定]"}</td><td className="text-sm">{"2009/12/03"}</td><td className="text-sm">{"19,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"8"}</td><td className="text-sm">{"たんていぶ コンプリートBOX"}</td><td className="text-sm">{"2013/03/28"}</td><td className="text-sm">{"17,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"9"}</td><td className="text-sm">{"それゆけ! ぶるにゃんマン Portable～とりもどせ! あいとせいぎときぼうのつにゃ缶～[Best版]"}</td><td className="text-sm">{"2013/06/06"}</td><td className="text-sm">{"16,000円"}</td></tr>
                <tr><td className="font-bold text-sm">{"10"}</td><td className="text-sm">{"銀河お嬢様伝説コレクション [PC Engine Best Collection]"}</td><td className="text-sm">{"2008/07/31"}</td><td className="text-sm">{"13,000円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月16日確認）。発売日の記載がある国内版の市販品を対象とし、体験版・懸賞品・非売品は除いています。10位の13,000円には、同額の商品がほかにもあります。</p>
        </section>
        <section className="mb-12" id="editions">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />人気タイトルの限定版・通常版・廉価版の価格</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル</th><th>限定版など</th><th>通常版</th><th>Best版（廉価版）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ファイナルファンタジー零式"}</td><td className="text-sm">{"コレクターズパック：6,800円"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"モンスターハンターポータブル 3rd"}</td><td className="text-sm">{"PREMIUM EDITION（e-カプコン限定）：9,000円"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"ダンガンロンパ 希望の学園と絶望の高校生"}</td><td className="text-sm">{"超高校級の限定BOX：3,300円"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"タクティクスオウガ 運命の輪"}</td><td className="text-sm">{"コレクターズパック（e-STORE専売）：2,700円"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"俺の屍を越えてゆけ"}</td><td className="text-sm">{"限定版：1,100円"}</td><td className="text-sm">{"メールにてお見積"}</td><td className="text-sm">{"800円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={muted}>
            上の5作品は、いずれも通常版に価格の掲載がありませんでした。一方、ペルソナ2 罰（7,000円）とペルソナ2 罪（3,200円）のように、限定版の表記がないソフトに価格が付いている例もあります。ペルソナ3 ポータブルは500円、同Best版は600円でした。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext("https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=PSP&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending", '駿河屋 公式買取検索')}（2026年12月16日確認）。</p>
        </section>
        <section className="mb-12" id="geo">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ゲオの宅配買取でのPSPソフトの扱い</h2>
          <p className="text-sm mt-4" style={muted}>
            ゲオの宅配買取は、{ext('https://buy.geo-online.co.jp/retrogamesoft/', 'レトロゲーム買取ページ')}で対象機種に「PlayStation Portable」を挙げています。ただし、2026年12月16日に買取価格検索で「PSP」「モンスターハンターポータブル」「ファイナルファンタジー零式」「ダンガンロンパ」「ペルソナ3」などを検索したところ、PSPソフトの価格は見つからず、表示されたのはPSP本体のほか、PS Vita・PS3・PS4版のソフトなどでした。金額を事前に確かめたい場合は、価格を掲載している駿河屋の買取検索が目安になります。
          </p>
        </section>
        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />査定で減額される条件（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・箱（ケース）・説明書など必須付属品が欠品している場合は、大幅な減額対象です。</li>
            <li>・同梱特典品のないものは減額対象です（限定版・同梱版で特に注意が必要です）。</li>
            <li>・説明書を取り出す際につくケース爪の跡など、通常の使用で自然につく傷みは減額対象外です（高額商品は少しの傷みでも減額される場合があります）。</li>
            <li>・古い商品の経年劣化は、減額対象とはなりません。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext(SURUGAYA_RULES, '駿河屋 減額基準リスト')}（2026年12月16日確認）。</p>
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
            <Link href="/hardware/psp/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PSPの買取価格</p>
              <p className="text-xs" style={muted}>本体の買取価格</p>
            </Link>
            <Link href="/software/ps3-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>PS3ソフトの買取価格</p>
              <p className="text-xs" style={muted}>駿河屋とゲオの比較</p>
            </Link>
            <Link href="/software/retro-price-trend/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>レトロゲームの高騰</p>
              <p className="text-xs" style={muted}>約10年前と今の価格を比較</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
