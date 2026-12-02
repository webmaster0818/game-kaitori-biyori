import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'Wii Uの買取価格｜ベーシック6,000円・プレミアム7,000〜8,500円・同梱セット最高16,000円（駿河屋）【2026年12月3日実測】';
const DESCRIPTION =
  'Wii Uの買取価格を駿河屋の公式買取検索で2026年12月3日に確認しました。ベーシックセット6,000円、プレミアムセット7,000〜8,500円、ソフト同梱セットは最高16,000円です。高額ソフト・周辺機器と減額条件もまとめています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['wii u 買取', 'wii u 買取価格', 'wiiu 本体 買取', 'wii u ソフト 買取', 'wii u 売る'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/wii-u/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const SURVEY_DATE = '2026年12月3日';
const SURUGAYA_SEARCH = 'https://www.suruga-ya.jp/kaitori/search_buy?category=&search_word=';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/man/hyou/kaitorihin.html';

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const src = (q: string, label: string) => (
  <a href={`${SURUGAYA_SEARCH}${encodeURIComponent(q)}`} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

type Row = { name: string; release?: string; price: number };
function PriceTable({ rows, label }: { rows: Row[]; label: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="comparison-table">
        <thead><tr><th>{label}</th><th>発売日（駿河屋の記載）</th><th>買取価格</th></tr></thead>
        <tbody>
          {rows.map((it) => (
            <tr key={it.name}>
              <td className="font-bold text-sm">{it.name}</td>
              <td className="text-sm">{it.release || '—'}</td>
              <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(it.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 駿河屋 公式買取検索「WiiU本体」（関連順・価格の高い順）の国内版の本体セット（2026-12-03）
const basics: Row[] = [
  { name: 'WiiU本体 BASIC SET（shiro）', release: '2012/12/08', price: 6000 },
  { name: 'WiiU本体 PREMIUM SET（kuro）', release: '2012/12/08', price: 7000 },
  { name: 'Wii U プレミアムセット（32GB）shiro 本体', release: '2013/07/13', price: 8500 },
  { name: 'Wii U本体 すぐに遊べるファミリープレミアムセット（クロ）', release: '2013/10/31', price: 12000 },
  { name: 'Wii U すぐに遊べるファミリープレミアムセット + Wii Fit U（クロ）', release: '2013/12/05', price: 12000 },
  { name: 'Wii U すぐに遊べるファミリープレミアムセット + Wii Fit U（シロ）', release: '2013/12/05', price: 10000 },
  { name: 'WiiU本体 すぐに遊べるスポーツプレミアムセット', release: '2014/03/27', price: 8200 },
];

const bundles: Row[] = [
  { name: 'WiiU本体 ポッ拳 POKKEN TOURNAMENT セット', release: '2016/03/18', price: 16000 },
  { name: 'WiiU PREMIUM SET ドラゴンクエストX同梱', release: '2013/03/30', price: 14000 },
  { name: 'WiiU本体 マリオカート8セット kuro', release: '2014/11/13', price: 13000 },
  { name: 'WiiU本体 幻影異聞録♯FE Fortissimo Edition セット', release: '2015/12/26', price: 13000 },
  { name: 'WiiU本体 スーパーマリオメーカー スーパーマリオ30周年セット', release: '2015/09/10', price: 10000 },
  { name: 'WiiU本体 スプラトゥーンセット（amiibo アオリ・ホタル付）', release: '2016/07/07', price: 10000 },
  { name: 'WiiU プレミアムセット モンスターハンター3G HDver', release: '2012/12/08', price: 9400 },
  { name: 'WiiU本体 マリオカート8セット shiro', release: '2014/11/13', price: 8000 },
  { name: 'ゼノブレイドクロス セット（WiiU本体同梱）', release: '2015/04/29', price: 7900 },
  { name: 'WiiU本体 スーパーマリオメーカーセット', release: '2015/09/10', price: 7400 },
];

// 「Wiiハード」を価格の高い順に表示した上位のうち、Wii U向けの周辺機器（同日）
const accessories: Row[] = [
  { name: '太鼓の達人 専用コントローラーPro.', release: '2014/12/04', price: 25000 },
  { name: '鉄拳タッグトーナメント2 アーケード ファイトスティック トーナメントエディションS', release: '2012/12/20', price: 9900 },
  { name: 'Wii U対応 バスパワーハードディスク500GB（シルバー）', price: 9700 },
];

// 「WiiUソフト」をゲームカテゴリで価格の高い順に表示した上位の国内版ソフト（同日）
const softs: Row[] = [
  { name: 'Devil’s Third（デビルズ サード）', release: '2015/08/04', price: 11000 },
  { name: 'ゼルダ無双 TREASURE BOX', release: '2014/08/14', price: 7000 },
  { name: 'ゼルダの伝説 トワイライトプリンセスHD スペシャルエディション', release: '2016/03/10', price: 6900 },
  { name: 'ゼルダの伝説 トワイライトプリンセスHD［通常版］', release: '2016/03/10', price: 5500 },
  { name: '太鼓の達人 あつめて★ともだち大作戦! 専用コントローラ 太鼓とバチ同梱版', release: '2015/11/26', price: 5000 },
];

const faqs = [
  { q: 'Wii U本体の買取価格はいくらですか？', a: '2026年12月3日に駿河屋の公式買取検索で確認した掲載価格は、「WiiU本体 BASIC SET（shiro）」が6,000円、「WiiU本体 PREMIUM SET（kuro）」が7,000円、「Wii U プレミアムセット（32GB）shiro」が8,500円でした。付属品・状態による減額前の金額です。' },
  { q: '一番高く売れるWii Uの本体セットはどれですか？', a: '同日に確認した国内版の本体セットでは、「WiiU本体 ポッ拳 POKKEN TOURNAMENT セット」の16,000円が最も高く、BASIC SET（6,000円）の約2.7倍でした。次は「WiiU PREMIUM SET ドラゴンクエストX同梱」の14,000円です。' },
  { q: 'Wii Uは白と黒で買取価格が違いますか？', a: '同じセットの色違いでは、マリオカート8セットがkuro 13,000円・shiro 8,000円で5,000円の差がありました。ファミリープレミアムセット + Wii Fit U もクロ12,000円・シロ10,000円で、どちらも黒のほうが高い掲載価格です。' },
  { q: '高く売れるWii Uソフトはありますか？', a: '同日に「WiiUソフト」をゲームカテゴリで価格の高い順に表示したところ、国内版の最高は「Devil’s Third（デビルズ サード）」の11,000円でした。2位以下は「ゼルダ無双 TREASURE BOX」7,000円など、ゼルダ関連の限定版・HD版が続きます。' },
  { q: 'GamePadやACアダプターがないと減額されますか？', a: '駿河屋の減額基準リストでは、箱・説明書・動作に必要な付属品機器が欠品している場合は大幅な減額対象とされています。動作必需品（コントローラー・ケーブル類等）が欠品しているゲーム機は、一部の商品のみ買取可能です。' },
];

export default function WiiUPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'Wii Uの買取価格｜ベーシック6,000円・プレミアム7,000〜8,500円・同梱セット最高16,000円（駿河屋）', datePublished: '2026-12-03', dateModified: '2026-12-03', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: 'Wii U 買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ハード別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Wii Uの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>ベーシック・プレミアム・ソフト同梱セットを駿河屋の公式ページで確認【{SURVEY_DATE}実測】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Wii Uの買取価格は、{SURVEY_DATE}の駿河屋の公式買取検索でベーシックセット6,000円、プレミアムセット7,000〜8,500円でした。ソフト同梱セットは最高16,000円です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{SURVEY_DATE}（価格は同日に駿河屋の公式買取検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：本体セットは6,000〜12,000円、ソフト同梱セットは最高16,000円です</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ベーシック：</span>BASIC SET（shiro）6,000円。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>プレミアム：</span>PREMIUM SET（kuro）7,000円、プレミアムセット（32GB）shiro 8,500円。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ソフト同梱セット：</span>7,400〜16,000円。最高はポッ拳セットです。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>周辺機器：</span>「太鼓の達人 専用コントローラーPro.」は25,000円で、本体セットより高い掲載価格でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ソフト：</span>国内版の最高は11,000円です。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。駿河屋の買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Wii U本体セットの買取価格（駿河屋・{SURVEY_DATE}実測）</h2>
          <PriceTable rows={basics} label="本体セット" />
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：駿河屋 公式買取検索{src('WiiU本体', '「WiiU本体」')}（{SURVEY_DATE}確認）。北米版・EU版など海外版の本体は除いています。
          </p>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>セットの種類で2倍の差：</span>ファミリープレミアムセット（クロ）12,000円は、BASIC SET（6,000円）の2倍でした。購入時のセット名は外箱で確かめられるため、外箱を残している場合は一緒に送ってください。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>黒のほうが高い組み合わせが多い：</span>色違いが掲載されている2組（マリオカート8セット・ファミリープレミアムセット + Wii Fit U）は、どちらも黒のほうが高い掲載価格でした。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12" id="bundle">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ソフト同梱セットの買取価格</h2>
          <PriceTable rows={bundles} label="本体セット" />
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            表の10セットのうち7セットは、ベーシックセットの1.5倍以上（9,000円以上）でした。同梱セットは同梱ソフト・amiiboなどがそろっていることが前提の価格です。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索{src('WiiU本体', '「WiiU本体」')}・{src('Wiiハード', '「Wiiハード」')}（価格の高い順・{SURVEY_DATE}確認）。</p>
        </section>

        <section className="mb-12" id="accessory">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格の高いWii U周辺機器</h2>
          <PriceTable rows={accessories} label="周辺機器" />
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索{src('Wiiハード', '「Wiiハード」')}を価格の高い順に表示した上位からWii U向けの周辺機器を抜粋（{SURVEY_DATE}確認）。</p>
        </section>

        <section className="mb-12" id="soft">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格の高いWii Uソフト</h2>
          <PriceTable rows={softs} label="ソフト" />
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索「WiiUソフト」をゲームカテゴリで価格の高い順に表示し、国内版のソフトを上から5本（{SURVEY_DATE}確認）。</p>
        </section>

        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />査定で減額される条件（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・箱（ケース）・説明書・動作に必要な付属品機器が欠品している場合は、大幅な減額対象です。</li>
            <li>・本体・付属品・パッケージの傷み・汚れ・日焼けは減額対象で、程度によっては買取不可となります。</li>
            <li>・ゲーム機本体は、内蔵電池切れがあると減額対象です。</li>
            <li>・動作不良品や、動作必需品（コントローラー・ケーブル類等）が欠品しているゲーム機は、一部商品のみ買取可能です。</li>
            <li>・古い商品の経年劣化は、減額対象とはなりません。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            売る前のデータの消し方は<Link href="/knowledge/data-delete/" style={linkStyle}>ゲーム機のデータ削除</Link>、動かない本体の扱いは<Link href="/knowledge/broken/" style={linkStyle}>壊れたゲーム機の買取</Link>で解説しています。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：<a href={SURUGAYA_RULES} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>駿河屋 減額基準リスト</a>（{SURVEY_DATE}確認）。</p>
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
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>関連記事</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/hardware/wii/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Wiiの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体・同梱版・周辺機器</p>
            </Link>
            <Link href="/hardware/gamecube/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲームキューブの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体・限定版・ジャンク品</p>
            </Link>
            <Link href="/hardware/switch/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switchの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体・ソフトの買取価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
