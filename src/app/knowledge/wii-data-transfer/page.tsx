import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'Wiiのデータ移行のやり方｜SDカードへのコピーとWii Uへの引っ越しの違い、移せないデータとWii・Wii Uの買取価格【2026年12月8日確認】';
const DESCRIPTION =
  'Wiiのデータ移行を、Wii取扱説明書とWii U電子説明書の記載でまとめました。SDカードへのコピーとWii Uへの引っ越しの違い、引っ越しで移せるデータと移せないデータ、サービスの提供状況、ゲオで確認したWii・Wii Uの買取価格を掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['wii データ移行', 'wii セーブデータ 移行', 'wii から wii u 引っ越し', 'wii sdカード コピー', 'wii データ 移す'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/wii-data-transfer/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月8日';
const SRC_WII = 'https://www.nintendo.co.jp/wii/support/pdf/wiimanual_functions.pdf';
const SRC_WIIU = 'https://support.nintendo.com/jp/wiiu/pdf/wiiu_emanual.pdf';
const SRC_SHOP = 'https://support.nintendo.com/jp/information/2018/0809.html';
const GEO_SEARCH = 'https://buy.geo-online.co.jp/search/result/';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// Wii取扱説明書 機能編 P.63「データ管理」と Wii U電子説明書「WiiのデータをWii Uに引っ越す」（2026-12-08 確認）を当サイトが1表にしたもの
const methods = [
  { item: '移行先', sd: '同じWii・別のWii（SDカード経由）', wiiu: 'Wii U本体（Wiiメニュー）' },
  { item: '操作する場所', sd: 'Wiiオプション＞データ管理＞セーブデータ（またはチャンネル）', wiiu: 'Wii Uで「Wii」をはじめ、「Wiiからの引っ越し」を起動' },
  { item: '必要なもの', sd: 'SDメモリーカード', wiiu: 'Wii本体セット・SD／SDHCメモリーカード1枚（空き512MB以上）・ブロードバンドのインターネット環境' },
  { item: 'データの選び方', sd: 'セーブデータやチャンネルを1つずつ「移動」「コピー」「消去」', wiiu: '個別に選べず、まとめて引っ越し（移動）' },
  { item: '元のWiiのデータ', sd: 'コピーなら残る、移動なら消える', wiiu: 'Wiiから消去される。Wii Uから戻すことはできない' },
  { item: '移せないもの', sd: '移動やコピーができないデータ（ソフトによる）', wiiu: 'ゲームキューブ用ソフトのセーブデータ、購入時にWiiに内蔵されていたソフトなど' },
];

const wiiuData = [
  'Wii専用ソフトのセーブデータ',
  'Wiiウェアとそのセーブデータ',
  'バーチャルコンソール対応ソフトとそのセーブデータ',
  'ソフトの追加コンテンツ',
  'Wiiポイント（合計が10,000ポイントを超える場合は引っ越し不可）',
  'Wiiショッピングチャンネルのご利用記録',
  'Mii（Wii UのWiiメニューにある似顔絵チャンネルへ移動）',
];

type P = { name: string; price: string };
// ゲオ 宅配買取「買取価格検索」の最高価格（2026-12-08 3時台）
const bodies: P[] = [
  { name: 'Wii U すぐに遊べるファミリープレミアムセット（シロ・クロ）など', price: '4,000円' },
  { name: 'Wii（シロ・クロ）Wiiリモコンプラス2個・ソフト付き', price: '2,500円' },
  { name: 'Wii（シロ・クロ）Wiiリモコンプラス付き', price: '1,500円' },
  { name: 'Wii（シロ・クロ）', price: '1,000円' },
];

const faqs = [
  { q: 'Wiiのセーブデータを別のWiiに移せますか？', a: 'Wii取扱説明書（機能編）では、Wiiオプションのデータ管理から、セーブデータをSDメモリーカードに移動またはコピーできると記載されています。SDカードに保存したデータは、データ管理画面からWii本体保存メモリに戻すことができます。ソフトによっては移動やコピーができないものがあります。' },
  { q: 'WiiからWii Uへの引っ越しは今もできますか？', a: '任天堂のお知らせ（2018年8月9日・2019年8月30日更新）では、Wiiショッピングチャンネルの購入は終了したものの、『Wii Uへの引っ越し』『Wiiからの引っ越し』は引き続き利用でき、将来は終了予定と記載されています。当サイトが2026年12月8日に確認した時点で、すべてのサービスの終了日は「未定」の表示でした。' },
  { q: 'Wii Uに引っ越ししたデータをWiiに戻せますか？', a: '戻せません。Wii U電子説明書には、Wii U本体からWii本体への引っ越しはできず、一度引っ越ししたデータはWii本体に戻せないと記載されています。' },
  { q: 'ゲームキューブのセーブデータはWii Uに移せますか？', a: 'Wii U電子説明書では、ゲームキューブ用ソフトのセーブデータは引っ越しできないデータとして挙げられています。Wiiでは、ゲームキューブ用ソフトのセーブデータはニンテンドー ゲームキューブ メモリーカードに保存されます。' },
  { q: 'データを移したあと、Wiiを売るには何をすればよいですか？', a: 'SDカードにコピーした場合は、元のWiiにデータが残っています。売る前に本体の初期化を行ってください。手順と消えるデータはWiiの初期化のページで解説しています。' },
];

export default function WiiDataTransferPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'Wiiのデータ移行のやり方｜SDカードへのコピーとWii Uへの引っ越しの違い', datePublished: '2026-12-08', dateModified: '2026-12-08', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'Wiiのデータ移行' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Wiiのデータ移行のやり方<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>SDカードへのコピーとWii Uへの引っ越しの違い【{CHECKED}確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Wiiのデータを移す方法は、Wiiオプションの「データ管理」でSDメモリーカードに移動・コピーする方法と、Wii Uの「Wiiからの引っ越し」でまとめて移す方法の2つです。Wii Uへの引っ越しは元のWiiからデータが消え、Wiiに戻せません。本ページでは、Wii取扱説明書とWii U電子説明書の記載を1表にまとめ、Wii・Wii Uの買取価格も掲載しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（手順はWii取扱説明書・Wii U電子説明書・任天堂のお知らせ、買取価格はゲオの宅配買取「買取価格検索」で同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：Wii同士はSDカード、Wii Uへは「Wiiからの引っ越し」を使います</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>Wii同士・手元に残す：</span>Wiiオプション＞データ管理で、セーブデータをSDカードに移動またはコピー。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>Wii Uへ移す：</span>SD／SDHCカード（空き512MB以上）とインターネット環境を用意し、Wii Uの「Wiiからの引っ越し」でまとめて移動。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>注意：</span>Wii Uへの引っ越しはデータを個別に選べず、ゲームキューブ用ソフトのセーブデータは移せません。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>提供状況：</span>任天堂のお知らせでは引っ越しは引き続き利用可能・将来は終了予定（{CHECKED}確認時点で終了日は未定）。</li>
          </ul>
        </section>

        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />SDカードへのコピーとWii Uへの引っ越しの違い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>SDカードへ移動・コピー</th><th>Wii Uへの引っ越し</th></tr></thead>
              <tbody>
                {methods.map((m) => (
                  <tr key={m.item}>
                    <td className="font-bold text-sm">{m.item}</td>
                    <td className="text-sm">{m.sd}</td>
                    <td className="text-sm">{m.wiiu}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_WII, '任天堂「Wii取扱説明書 機能編」（PDF）P.63 データ管理')}・{ext(SRC_WIIU, '任天堂「Wii U 電子説明書」（PDF）「WiiのデータをWii Uに引っ越す」')}（いずれも{CHECKED}確認）。2つの説明書の記載を当サイトが項目をそろえて1表にしたものです。
          </p>
        </section>

        <section className="mb-12" id="sd">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />SDカードに移動・コピーする（Wii取扱説明書の記載）</h2>
          <ol className="space-y-2 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li>WiiのSDカードスロットにSDメモリーカードを差し込む。</li>
            <li>Wiiオプションから「データ管理」を開き、「セーブデータ」を選ぶ（追加したチャンネルは「チャンネル」）。</li>
            <li>保存場所で「Wii本体」を選び、データをポイントして「移動」「コピー」「消去」のいずれかを選ぶ。</li>
            <li>別のWiiに移す場合は、そのWiiのデータ管理で保存場所を「SDカード」にして、Wii本体保存メモリに戻す。</li>
          </ol>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>移動・コピーできない場合（説明書の記載）</h3>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・SDカードスロットにSDメモリーカードが差し込まれていない</li>
              <li>・SDメモリーカードまたはWii本体保存メモリの空き容量が足りない</li>
              <li>・移動やコピーができないデータを選んだ</li>
              <li>・SDメモリーカードの書き込み禁止スイッチが入っている</li>
            </ul>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_WII, '任天堂「Wii取扱説明書 機能編」（PDF）P.63〜64')}（{CHECKED}確認）。手順4は、説明書の「SDメモリーカードに移動またはコピーしたデータをWii本体保存メモリに戻すことができる」という記載をもとに当サイトが補足したものです。
          </p>
        </section>

        <section className="mb-12" id="wiiu">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Wii Uに引っ越せるデータ（Wii U電子説明書の記載）</h2>
          <div className="glass-card p-6">
            <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
              {wiiuData.map((d) => (<li key={d}>・{d}</li>))}
            </ul>
          </div>
          <ul className="space-y-2 text-sm mt-6" style={{ color: 'var(--color-text-light)' }}>
            <li>・セーブデータをSDカードに移動している場合は、Wii本体に戻してから引っ越しする。</li>
            <li>・Wii U本体のWiiメニューはWiiConnect24に対応していないため、ソフトの中でWiiConnect24を使った機能は使えなくなる。</li>
            <li>・ソフトが対応している周辺機器によっては、Wii U本体で使えないものがある。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_WIIU, '任天堂「Wii U 電子説明書」（PDF）')}・{ext(SRC_SHOP, '任天堂「「Wiiショッピングチャンネル」サービス終了に伴う払い戻しについて」')}（2018年8月9日・2019年8月30日更新、いずれも{CHECKED}確認）。引っ越しはWiiリモコンを使ってWii UとWiiを交互に操作して行うと記載されています。
          </p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />参考：Wii・Wii U本体の買取価格（ゲオ・{CHECKED}実測）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体</th><th>最高価格</th></tr></thead>
              <tbody>
                {bodies.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ゲオ 宅配買取「買取価格検索」{ext(`${GEO_SEARCH}?word=${encodeURIComponent('Wii U')}&sort=3`, '「Wii U」')}・{ext(`${GEO_SEARCH}?word=${encodeURIComponent('Wii[ウィー]')}&sort=3`, '「Wii[ウィー]」')}の検索結果から抜粋（{CHECKED}確認）。表示は状態の良い品の最高価格で、査定額を保証するものではありません。付属品の有無による違いは<Link href="/knowledge/wii-accessories/" style={linkStyle}>Wiiの付属品一覧</Link>、他社との比較は<Link href="/hardware/wii/" style={linkStyle}>Wiiの買取価格</Link>・<Link href="/hardware/wii-u/" style={linkStyle}>Wii Uの買取価格</Link>をご覧ください。</p>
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
            <Link href="/knowledge/wii-reset/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Wiiの初期化</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>売る前に消えるデータ</p>
            </Link>
            <Link href="/knowledge/wiiu-reset/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Wii Uの初期化</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>初期化の手順と注意点</p>
            </Link>
            <Link href="/knowledge/wii-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Wiiの付属品</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>セット内容と買取価格</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
