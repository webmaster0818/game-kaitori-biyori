import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'PCゲームの買取価格｜駿河屋の高額上位300件の機種別内訳と高く売れるソフト【2026年12月12日実測】';
const DESCRIPTION =
  'PCゲームのパッケージの買取価格を、駿河屋の公式買取検索で2026年12月12日に確認しました。高額上位300件のうち234件はPC-8801・PC-9801・MSXなど旧機種のソフトでした。Windows向けで高く売れるソフトもまとめています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['pcゲーム 買取', 'pcゲーム 買取価格', 'pcゲーム ソフト 買取', 'pc98 ソフト 買取', 'windows ゲーム 買取'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/software/pc-game/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const SURVEY_DATE = '2026年12月12日';
const SURUGAYA_LIST =
  'https://www.suruga-ya.jp/kaitori/search_buy?category=6&search_word=%E3%82%B2%E3%83%BC%E3%83%A0&restrict[]=hardsoft=%E3%82%BD%E3%83%95%E3%83%88&rankBy=purchase_price(int):descending';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/kaitori/man/hyou/kaitorihin.html';

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 駿河屋 公式買取検索（カテゴリ=パソコン・スマホ・検索語「ゲーム」・ハード/ソフト=ソフト・価格の高い順・セーフサーチ既定）を2026-12-12 3時台に15ページ（300件）取得。
// 300件目の掲載価格は21,000円。種類（駿河屋の記載）を機種ごとにまとめた件数
const groups = [
  { label: 'PC-8801・PC-8001・PC-6001系', count: 80 },
  { label: 'Windows・Mac', count: 66 },
  { label: 'PC-9801・PC-9821', count: 56 },
  { label: 'MSX・MSX2', count: 37 },
  { label: 'X1・X68000', count: 30 },
  { label: 'FM-7・FM TOWNS', count: 29 },
  { label: 'MZ-2500', count: 2 },
];

const top = [
  { type: 'FM-7 3.5インチソフト', title: 'ドルアーガの塔［FM-7版］［3.5インチFD版］', price: 240000 },
  { type: 'Windows95/Mac CDソフト', title: 'The LAST EXPRESS［日本語版］', price: 200000 },
  { type: 'Windows3.1 CDソフト', title: '中天［日本語版］', price: 180000 },
  { type: 'PC-9801 3.5インチソフト', title: 'ラスティ［3.5インチ版］', price: 132000 },
  { type: 'PC-9801 5インチソフト', title: 'ラスティ', price: 132000 },
  { type: 'MSX カートリッジROMソフト', title: '忘れじのナウシカ・ゲーム', price: 110000 },
  { type: 'PC-8801SRソフト', title: 'ザ・スキーム', price: 93700 },
  { type: 'FMTソフト', title: '飛翔鮫（東亜プラン名作シューティングシリーズ）', price: 92400 },
  { type: 'X1ソフト', title: 'クリィミーマミ', price: 90000 },
  { type: 'X1/turbo 5インチFDソフト', title: 'TOYPOP -トイポップ-', price: 88400 },
];

const windows = [
  { title: 'garage -ガラージュ- 私家版［クラウドファンディング版］', os: 'Windows95/98/MacOS8.0以降', price: 80000 },
  { title: '信長の野望 30周年記念歴代タイトル全集［GAMECITY限定セット］', os: 'WindowsXP/Vista/7/8', price: 66000 },
  { title: 'チンギスハーン 蒼き狼と白き牝鹿 IV with パワーアップキット', os: 'Windows95/98', price: 60000 },
  { title: 'The Tower II タワーキットCD Christmas Story', os: 'Windows95/98/MacOS', price: 55000 },
  { title: 'ヴァンパイア ザ・マスカレード リデンプション［完全日本語版］', os: 'Windows95/98', price: 47000 },
  { title: '銀河英雄伝説 20th pack', os: 'Windows95/98/Me', price: 43000 },
  { title: '偽典・女神転生 東京黙示録', os: 'Windows95/98', price: 40000 },
  { title: 'ロードス島戦記クロニクル', os: 'Windows8.1/10/11', price: 30000 },
  { title: '信長の野望 30周年記念歴代タイトル全集（通常版）', os: 'WindowsXP/Vista/7/8', price: 29000 },
  { title: 'Summer Pockets REFLECTION BLUE［豪華限定版］［ソフマップLIMITED EDITION］', os: 'Windows8.1/10', price: 28000 },
];

const faqs = [
  { q: 'PCゲームはどこで買い取ってもらえますか？', a: '駿河屋は、パソコン・スマホのカテゴリでPCゲームのパッケージの買取価格を公式買取検索に掲載しています。2026年12月12日に「ゲーム」で検索しソフトに絞ると8,436件が該当しました（成年向け商品を除く既定の表示）。PC-8801・PC-9801・MSXなどの旧機種のソフトから、Windows向けのソフトまで掲載されています。' },
  { q: '高く売れるPCゲームはどのようなソフトですか？', a: '同日の駿河屋の掲載価格の上位300件（21,000円以上）のうち、234件はPC-8801・PC-9801・MSX・X1・FM-7などの旧機種のソフトでした。Windows・Mac向けは66件で、限定版・記念セット・パワーアップキット同梱版や、海外ゲームの日本語版が多く見られました。' },
  { q: '一番高く売れるPCゲームは何ですか？', a: '12月12日に確認した中で最も高いのは「ドルアーガの塔［FM-7版］［3.5インチFD版］」の240,000円でした。Windows向けでは「The LAST EXPRESS［日本語版］」の200,000円が最高です。' },
  { q: 'フロッピーディスクのソフトが動かない場合も売れますか？', a: '駿河屋の減額基準リストでは、フロッピータイプのオールドソフトは動作不良の場合は買取不可とされています。また、ディスクタイプのゲーム（パソコンソフト等）は、ディスクに修復不可能なキズがあるものは買取不可、中箱の破れ・傷み・日焼けは減額対象です。' },
  { q: 'ダウンロード版のPCゲームは売れますか？', a: '当サイトで確認した駿河屋の買取検索に掲載されているのは、ディスク・フロッピー・カートリッジなどのパッケージ版です。ダウンロード版のPCゲームの買取価格は、駿河屋の買取検索では確認できませんでした。' },
];

export default function PcGamePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'PCゲームの買取価格｜駿河屋の高額上位300件の機種別内訳', datePublished: '2026-12-12', dateModified: '2026-12-12', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: 'PCゲーム 買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>ソフト別買取ガイド</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PCゲームの買取価格<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>駿河屋の高額上位300件を機種別に集計【{SURVEY_DATE}実測】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PCゲームのパッケージは、{SURVEY_DATE}の駿河屋の公式買取検索で、掲載価格の上位300件（21,000円以上）のうち234件がPC-8801・PC-9801・MSXなど旧機種のソフトでした。最高はFM-7版「ドルアーガの塔」の240,000円です。Windows向けでは、限定版や記念セットが上位に入っています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{SURVEY_DATE}（価格は同日に駿河屋の公式買取検索で確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：高額になりやすいのは旧機種のソフトと、Windows向けの限定版です</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>掲載件数：</span>駿河屋で「ゲーム」と検索しソフトに絞ると8,436件（成年向け商品を除く既定の表示）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>上位300件の内訳：</span>旧機種（PC-8801・PC-9801・MSX・X1・FM-7など）が234件、Windows・Macが66件。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>最高額：</span>旧機種はFM-7版「ドルアーガの塔」240,000円、Windows向けは「The LAST EXPRESS［日本語版］」200,000円。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>フロッピーのソフト：</span>動作不良の場合は買取不可と駿河屋の基準に記載があります。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>掲載価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。買取価格は随時変わるため、売却の直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="groups">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />高額上位300件の機種別の内訳（駿河屋・{SURVEY_DATE}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>機種（駿河屋の種類の記載をまとめたもの）</th><th>件数</th><th>300件に占める割合</th></tr></thead>
              <tbody>
                {groups.map((g) => (
                  <tr key={g.label}>
                    <td className="font-bold text-sm">{g.label}</td>
                    <td className="text-sm">{g.count}件</td>
                    <td className="text-sm">{Math.round((g.count / 300) * 1000) / 10}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索（パソコン・スマホ・「ゲーム」・ソフト・価格の高い順）')}（{SURVEY_DATE}に上位15ページ・300件を取得）。300件目の掲載価格は21,000円です。検索語「ゲーム」で表示された商品のため、雑誌の付録CD・ゲーム制作ツールなどゲーム以外の商品も一部含みます。
          </p>
        </section>

        <section className="mb-12" id="top">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取価格が高いPCゲーム（駿河屋の上位10件）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>順位</th><th>ソフト名（駿河屋の記載）</th><th>種類</th><th>買取価格</th></tr></thead>
              <tbody>
                {top.map((t, i) => (
                  <tr key={t.title + t.type}>
                    <td className="text-sm">{i + 1}</td>
                    <td className="font-bold text-sm">{t.title}</td>
                    <td className="text-sm">{t.type}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(t.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索')}（{SURVEY_DATE}確認）。雑誌の付録CD（200,000円）は除いています。同じタイトルでも、ディスクの種類（3.5インチ・5インチ）や機種によって別の商品として扱われます。</p>
        </section>

        <section className="mb-12" id="windows">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Windows向けで買取価格が高いソフト</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>ソフト名（駿河屋の記載）</th><th>対応OS</th><th>買取価格</th></tr></thead>
              <tbody>
                {windows.map((w) => (
                  <tr key={w.title}>
                    <td className="font-bold text-sm">{w.title}</td>
                    <td className="text-sm">{w.os}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(w.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            上位の「The LAST EXPRESS」「中天」（上の表）を除くと、Windows向けで高いのは限定セット・パワーアップキット同梱版・記念パックが中心でした。「信長の野望 30周年記念歴代タイトル全集」は、GAMECITY限定セット（66,000円）と通常版（29,000円）で37,000円の差があります。Windows 8.1以降に対応したソフトも、「ロードス島戦記クロニクル」（30,000円）などが上位300件に入っていました。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_LIST, '駿河屋 公式買取検索')}（{SURVEY_DATE}確認）。</p>
        </section>

        <section className="mb-12" id="rules">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />査定で減額・買取不可になる条件（駿河屋の公式記載）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・箱（ケース）・説明書（解説書）など必須付属品が欠品している場合は、大幅な減額対象です。</li>
            <li>・ディスクタイプのゲーム（パソコンソフト等）は、中箱の破れ・傷み・日焼け・染み・潰れが減額対象、ディスクに修復不可能なキズがあるものは買取不可です。</li>
            <li>・フロッピータイプのオールドソフトは、動作不良の場合は買取不可です。</li>
            <li>・古い商品の経年劣化は、減額対象とはなりません。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            家庭用ゲーム機の旧世代ソフトは<Link href="/software/retro-soft/" style={linkStyle}>レトロゲームソフトの買取</Link>、高額になりやすいソフトの傾向は<Link href="/software/high-value/" style={linkStyle}>高価買取のゲームソフト</Link>で解説しています。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_RULES, '駿河屋 減額基準リスト')}（{SURVEY_DATE}確認）。</p>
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
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>駿河屋で売るときの送料・通信買取手数料・入金までの日数と、口コミの傾向は<Link href="/review/surugaya/" style={linkStyle}>駿河屋のゲーム買取の評判と手数料</Link>で、公式の記載をもとにまとめています。</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/software/retro-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>レトロゲームソフトの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>プレミアソフトを高く売るコツ</p>
            </Link>
            <Link href="/software/ps2-soft/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS2ソフトの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>駿河屋6,284件の価格分布</p>
            </Link>
            <Link href="/hardware/steam-deck/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Steam Deckの買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>携帯型ゲーミングPC</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
