import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'Wiiの買取価格｜本体2,800円・同梱版3,400〜9,600円（駿河屋）【2026年12月3日実測】ソフト・周辺機器の高額品も';
const DESCRIPTION =
  'Wiiの買取価格を駿河屋の公式買取検索で2026年12月3日に確認しました。「Wii本体」は2,800円、ソフト同梱版・限定カラーは3,400〜9,600円です。買取価格の高いソフト・周辺機器と、減額される条件もまとめています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['wii 買取', 'wii 買取価格', 'wii 本体 買取', 'wii ソフト 買取', 'wii 売る'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/hardware/wii/' },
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

// 駿河屋 公式買取検索「Wii本体」（関連順）の国内版の本体（2026-12-03）
const bodies: Row[] = [
  { name: 'Wii本体', release: '2006/12/02', price: 2800 },
  { name: 'Wii本体［リモコンジャケット同梱版］（白）', release: '2007/10/09', price: 3400 },
  { name: 'Wii本体［リモコンジャケット同梱版］（クロ）', release: '2009/08/01', price: 4700 },
  { name: 'Wii本体（クロ）「Wiiリモコンプラス」同梱', release: '2010/11/11', price: 4000 },
  { name: 'Wii本体（シロ）「Wiiリモコンプラス」同梱', release: '2010/11/11', price: 4400 },
  { name: 'Wii本体 Wiiパーティ同梱版（shiro）', release: '2011/11/01', price: 4000 },
  { name: 'Wii本体 Wiiパーティ同梱版（kuro）', release: '2011/11/01', price: 4200 },
  { name: 'Wii本体 Wiiスポーツリゾート同梱版（シロ）', release: '2011/06/23', price: 4000 },
  { name: 'Wii本体 Wiiスポーツリゾート同梱版（クロ）', release: '2011/06/23', price: 5500 },
];

const specials: Row[] = [
  { name: 'Wii本体 Kuro ドラゴンクエストX Wii本体パック', release: '2012/08/02', price: 9600 },
  { name: 'Wii本体 レッド スーパーマリオ25周年仕様', release: '2010/11/11', price: 8000 },
  { name: 'THE LAST STORY（ラストストーリー）スペシャルパック（Wii本体同梱）', release: '2011/01/27', price: 7700 },
  { name: 'Wii本体 モンスターハンター3 スペシャルパック［クロ］', release: '2009/08/01', price: 6000 },
  { name: 'テイルズ オブ グレイセス スペシャルパック［Wii本体シロ／クラシックコントローラPRO（シロ）同梱］', release: '2009/12/10', price: 5800 },
];

// 「Wiiハード」を価格の高い順に表示した上位のうち、国内向けの周辺機器（同日）
const accessories: Row[] = [
  { name: 'Wii用 9.2インチ液晶モニター［CY-999］', price: 28000 },
  { name: 'Wiiリモコン Wii Sports Resort オリジナルカラー', price: 15000 },
  { name: 'ドラゴンクエスト モンスターバトルロードコントローラ', release: '2010/07/15', price: 12000 },
  { name: 'SDメディアランチャー', release: '2007/07/30', price: 11000 },
];

// 「Wiiソフト」をゲームカテゴリで価格の高い順に表示した上位のうち、国内版のソフト（同日）
const softs: Row[] = [
  { name: '女番社長レナWii', release: '2009/10/22', price: 42400 },
  { name: '信長の野望 革新 パワーアップ＆11パワーアップキット（2本セット）', release: '2008/03/06', price: 12000 },
  { name: '電車でGO!新幹線EX 山陽新幹線編［専用コントローラー同梱パック］', release: '2007/03/01', price: 8500 },
  { name: 'お掃除戦隊くりーんきーぱー［限定版］', release: '2008/04/24', price: 7600 },
  { name: 'ダンスダンスレボリューション ミュージックフィット［マット同梱版］', release: '2010/01/28', price: 7500 },
];

const faqs = [
  { q: 'Wii本体の買取価格はいくらですか？', a: '2026年12月3日に駿河屋の公式買取検索で確認した掲載価格は、「Wii本体」（2006年発売）が2,800円でした。リモコンジャケット同梱版やソフト同梱版は3,400〜5,500円です。付属品・状態による減額前の金額です。' },
  { q: '一番高く売れるWii本体はどれですか？', a: '同日に確認した国内版の本体では、「Wii本体 Kuro ドラゴンクエストX Wii本体パック」の9,600円が最も高く、「Wii本体」（2,800円）の約3.4倍でした。次は「Wii本体 レッド スーパーマリオ25周年仕様」の8,000円です。' },
  { q: 'Wiiは白と黒で買取価格が違いますか？', a: '同じセット内容で色違いが掲載されている4組のうち、3組は黒（クロ・kuro）のほうが高い掲載価格でした。差が最も大きかったのはWiiスポーツリゾート同梱版で、クロ5,500円・シロ4,000円です。「Wiiリモコンプラス」同梱版だけはシロ（4,400円）がクロ（4,000円）より高い価格でした。' },
  { q: '高く売れるWiiソフトはありますか？', a: '同日に「Wiiソフト」をゲームカテゴリで価格の高い順に表示したところ、国内版の最高は「女番社長レナWii」の42,400円でした。2位以下は12,000円以下で、専用コントローラーやマットの同梱版が上位に入っています。ソフトは書名で個別に買取検索を確認してください。' },
  { q: '本体の付属品がそろっていないと減額されますか？', a: '駿河屋の減額基準リストでは、箱・説明書・動作に必要な付属品機器が欠品している場合は大幅な減額対象とされています。動作不良品や、コントローラー・ケーブル類が欠品しているゲーム機は、一部の商品のみ買取可能です。' },
];

export default function WiiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'Wiiの買取価格｜本体2,800円・同梱版3,400〜9,600円（駿河屋）', datePublished: '2026-12-03', dateModified: '2026-12-03', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ハード別', href: '/' }, { name: 'Wii 買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ハード別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Wiiの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>本体・同梱版・ソフト・周辺機器を駿河屋の公式ページで確認【{SURVEY_DATE}実測】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Wiiの買取価格は、{SURVEY_DATE}の駿河屋の公式買取検索で「Wii本体」2,800円でした。ソフト同梱版・限定カラーは3,400〜9,600円で、本体だけよりも高く掲載されています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{SURVEY_DATE}（価格は同日に駿河屋の公式買取検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：本体は2,800円、同梱版・限定版は最高9,600円です</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本体：</span>「Wii本体」2,800円。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>同梱版：</span>リモコンジャケット・Wiiリモコンプラス・Wiiパーティ・Wiiスポーツリゾートの同梱版は3,400〜5,500円。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>限定版：</span>最高は「ドラゴンクエストX Wii本体パック」の9,600円。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>周辺機器：</span>「Wii用 9.2インチ液晶モニター」28,000円など、本体より高い掲載価格のものがあります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ソフト：</span>国内版の最高は42,400円。2位以下は12,000円以下です。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。駿河屋の買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Wii本体の買取価格（駿河屋・{SURVEY_DATE}実測）</h2>
          <PriceTable rows={bodies} label="本体" />
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：駿河屋 公式買取検索{src('Wii本体', '「Wii本体」')}（{SURVEY_DATE}確認）。北米版・韓国版など海外版の本体は除いています。
          </p>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>実測から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>同梱版は本体だけより高い：</span>表の同梱版8商品はすべて「Wii本体」（2,800円）より高く、3,400〜5,500円でした。購入時の同梱品や外箱が残っていれば、型番どおりの商品として申し込めます。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>色で最大1,500円の差：</span>同じセット内容の色違い4組のうち3組は黒のほうが高く、差が最も大きいWiiスポーツリゾート同梱版はクロ5,500円・シロ4,000円でした。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12" id="special">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />限定版・ソフト同梱パックの買取価格</h2>
          <PriceTable rows={specials} label="本体パック" />
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            最も高い「ドラゴンクエストX Wii本体パック」（9,600円）は「Wii本体」の約3.4倍でした。限定版は同梱ソフト・付属品がそろっていることが前提の価格です。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索{src('Wii本体', '「Wii本体」')}（{SURVEY_DATE}確認）。</p>
        </section>

        <section className="mb-12" id="accessory">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格の高いWii周辺機器</h2>
          <PriceTable rows={accessories} label="周辺機器" />
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            表の4商品は、いずれも「Wii本体」（2,800円）の3.9倍以上の掲載価格でした。本体と一緒に周辺機器を手放す場合は、まとめて一つの本体セットにせず、商品ごとに買取検索で確認すると取りこぼしを防げます。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索{src('Wiiハード', '「Wiiハード」')}を価格の高い順に表示した上位から国内向けの周辺機器を抜粋（{SURVEY_DATE}確認）。</p>
        </section>

        <section className="mb-12" id="soft">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格の高いWiiソフト</h2>
          <PriceTable rows={softs} label="ソフト" />
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：駿河屋 公式買取検索「Wiiソフト」をゲームカテゴリで価格の高い順に表示し、国内版のソフトを上から5本（{SURVEY_DATE}確認）。海外版・本体同梱パックは除いています。</p>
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
            <Link href="/hardware/wii-u/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Wii Uの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>ベーシック・プレミアム・同梱セット</p>
            </Link>
            <Link href="/hardware/gamecube/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲームキューブの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体・限定版・ジャンク品</p>
            </Link>
            <Link href="/hardware/retro/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>レトロゲームの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>旧世代の本体・ソフト</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
