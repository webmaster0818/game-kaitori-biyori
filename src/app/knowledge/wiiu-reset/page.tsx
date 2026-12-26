import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'Wii Uの初期化方法｜［本体設定］＞［本体の初期化］の場所・できないときの確認・売る前の注意と、Wii U本体の買取価格（駿河屋 2026年12月24日実測）';
const DESCRIPTION =
  'Wii Uの初期化方法を任天堂のWii U電子説明書とお知らせの記載でまとめました。初期化メニューの場所、できないときの確認、売る前の注意（ニンテンドーネットワークID・USB記録メディア・再ダウンロード）と、駿河屋で2026年12月24日に確認した本体15セットの買取価格を掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['wiiu 初期化', 'wii u 初期化 やり方', 'wii u 売る前', 'wii u 本体の初期化', 'wii u 初期化 できない'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/wiiu-reset/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月7日';
const SRC_EMANUAL = 'https://support.nintendo.com/jp/wiiu/pdf/wiiu_emanual.pdf';
const SRC_ONLINE_END = 'https://support.nintendo.com/jp/information/2023/1004.html';
const SRC_BALANCE = 'https://support.nintendo.com/jp/information/2024/0124.html';
const SRC_SUPPORT = 'https://support.nintendo.com/jp/wiiu/index.html';
const GEO_SEARCH = 'https://buy.geo-online.co.jp/search/result/';
const PRICE_DATE = '2026年12月24日';
const SURUGAYA_URL = `https://www.suruga-ya.jp/kaitori/search_buy?category=&search_word=${encodeURIComponent('WiiU本体')}`;

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);
const GEO_URL = `${GEO_SEARCH}?cate_level1=22&word=${encodeURIComponent('Wii U')}&sort=3`;

// 初期化の前に確認すること（Wii U電子説明書・任天堂お客様へのお知らせ／2026-12-07 確認）を当サイトで1表にしたもの
const checks = [
  { item: 'ニンテンドーネットワークID', fact: 'IDを「消去」すると、ニンテンドーeショップの残高なども削除され、ほかの本体でも使用できなくなります。', action: '本体の初期化とIDの消去は別の操作です。IDを今後も使う場合は、IDとパスワード、登録メールアドレスを控えておきます。' },
  { item: 'ダウンロードしたソフト', fact: '本体の初期化を行うとアイコンが表示されなくなりますが、ダウンロードしたソフトはニンテンドーeショップから無料で再ダウンロードできます（配信を中止・終了したソフトは再ダウンロードできないことがあります）。', action: '任天堂は、購入済みソフト・追加コンテンツの再ダウンロードは引き続き利用できるが、将来は終了する予定と案内しています。' },
  { item: 'USB記録メディア', fact: 'Wii U本体で初期化したUSB記録メディアは、ほかのWii U本体に接続してもデータの保存や読み込みができません。', action: 'USB記録メディアにソフトやデータを保存している場合は、本体と一緒に手放すかどうかを先に決めます。' },
  { item: '保護者による使用制限', fact: '使用制限を設定していると、制限した項目以外に本体の初期化なども自動的に制限されます。', action: '初期化できない場合は、使用制限の設定（暗証番号）を確認します。' },
  { item: '新しいWii Uへ移す場合', fact: '［本体設定］＞［ソフトとデータの引っ越し］で、Wii U同士の引っ越しができます。引っ越ししたデータは、引っ越し元の本体から消去されます。', action: '引っ越し先の本体にあったデータ（セーブデータやユーザーを含む）は上書きされるため、引っ越し先の内容を先に確認します。' },
];

// 駿河屋 公式買取検索「WiiU本体」（関連度順・価格の高い順の各1〜2ページ目・2026-12-24 16時台）の国内版の本体セット。海外版・周辺機器・「メールにてお見積」の商品は除外
const suruga: { name: string; model: string; price: number }[] = [
  { name: 'WiiU本体 ポッ拳 POKKEN TOURNAMENT セット', model: 'WUP-S-KAHR', price: 16000 },
  { name: 'WiiU本体 マリオカート8セット kuro', model: 'WUP-S-KAGH', price: 13000 },
  { name: 'WiiU本体 幻影異聞録♯FE Fortissimo Edition セット', model: 'WUP-S-KAHN', price: 13000 },
  { name: 'Wii U本体 すぐに遊べるファミリープレミアムセット(クロ)', model: 'WUP-S-KAFS', price: 12000 },
  { name: 'WiiU本体 スーパーマリオメーカー スーパーマリオ30周年セット', model: 'WUP-S-WAGZ', price: 10000 },
  { name: 'WiiU本体 スプラトゥーンセット (amiibo アオリ・ホタル付)', model: 'WUP-S-WAHT', price: 10000 },
  { name: 'WiiU プレミアムセット モンスターハンター3G HDver', model: 'WUP-S-KAFD', price: 9400 },
  { name: 'Wii U プレミアムセット(32GB) shiro 本体', model: 'WUP-SWAFC', price: 8500 },
  { name: 'WiiU本体 すぐに遊べるスポーツプレミアムセット', model: 'WUP-S-WAFU', price: 8200 },
  { name: 'WiiU本体 マリオカート8セット shiro', model: 'WUP-S-WAGH', price: 8000 },
  { name: 'ゼノブレイドクロス セット(WiiU本体同梱)', model: 'WUP-S-KAGL', price: 7900 },
  { name: 'WiiU本体 スーパーマリオメーカーセット', model: 'WUP-S-WAHA', price: 7600 },
  { name: 'WiiU本体 PREMIUM SET(kuro)', model: '—', price: 7500 },
  { name: 'Wii U本体 すぐに遊べるファミリープレミアムセット(シロ)', model: '—', price: 6800 },
  { name: 'WiiU本体 BASIC SET(shiro)', model: '—', price: 6000 },
];

type P = { name: string; price: string };
// ゲオ 宅配買取「買取価格検索」（word=Wii U・価格が高い順）の最高価格（2026-12-07 2時台）
const bodies: P[] = [
  { name: 'Wii U マリオカート8 セット（クロ／シロ）（同梱版）', price: '4,000円' },
  { name: 'Wii U すぐに遊べるファミリープレミアムセット（クロ／シロ）（同梱版）', price: '4,000円' },
  { name: 'Wii U スプラトゥーン セット', price: '3,500円' },
  { name: 'Wii U プレミアム セット（クロ／shiro）', price: '3,500円' },
];

const faqs = [
  { q: 'Wii Uの初期化はどこから行いますか？', a: 'Wii Uメニューの［本体設定］にある［本体の初期化］から行います。Wii U電子説明書では、本体設定で設定できる項目の一覧に「本体の初期化：本体を初期化する」と記載されています。くわしい手順は画面の案内に従ってください。' },
  { q: '初期化するとニンテンドーネットワークIDも消えますか？', a: '本体の初期化と、ユーザー設定から行うニンテンドーネットワークIDの消去は別の操作です。電子説明書では、IDを消去するとニンテンドーeショップの残高なども削除され、ほかの本体でも使用できなくなると案内しています。IDを今後も使う場合は、IDの消去は行わず、IDとパスワード・メールアドレスを控えておくと安心です。' },
  { q: '初期化したあと、買ったソフトは再ダウンロードできますか？', a: '電子説明書では、本体購入後にダウンロードしたソフトはニンテンドーeショップから無料で再ダウンロードできると記載されています（配信を中止・終了したソフトは除く場合があります）。任天堂は2023年10月4日のお知らせで、購入済みソフトの再ダウンロードは引き続き利用できるが、将来は終了する予定と案内しています。' },
  { q: 'Wii Uのオンラインサービスはまだ使えますか？', a: '任天堂のお知らせによると、Wii Uソフトのオンラインプレイなどのサービスは2024年4月9日午前9時に終了しました。インターネット通信を用いない遊びは引き続き利用できます。' },
  { q: 'Wii Uの初期化ができないときは？', a: '保護者による使用制限を設定していると、本体の初期化なども自動的に制限されます（電子説明書の記載）。使用制限の暗証番号を確認してください。それでも進めない場合は、任天堂サポートへの問い合わせをおすすめします。' },
];

export default function WiiuResetPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'Wii Uの初期化方法｜初期化メニューの場所と売る前に確認すること', datePublished: '2026-12-07', dateModified: '2026-12-24', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'Wii Uの初期化' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Wii Uの初期化方法<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>初期化メニューの場所と、売る前に確認すること【{CHECKED}確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Wii Uの初期化は、Wii Uメニューの［本体設定］＞［本体の初期化］から行います。初期化の前に、ニンテンドーネットワークID・USB記録メディア・ダウンロードしたソフトの扱いを確認しておくと、売ったあとに困ることを防げます。本ページでは任天堂の電子説明書とお知らせの記載を1表に整理し、駿河屋で{PRICE_DATE}に確認したWii U本体の買取価格も掲載しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{PRICE_DATE}（買取価格は同日に駿河屋の公式買取検索で確認。手順は{CHECKED}に任天堂のWii U電子説明書・お客様へのお知らせで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：［本体設定］＞［本体の初期化］で初期化します</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>場所：</span>Wii Uメニューの［本体設定］にある［本体の初期化］。本体設定はすべてのユーザーに共通です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>IDの消去とは別：</span>ニンテンドーネットワークIDを「消去」するとeショップの残高なども削除されます。IDを残したい場合は消去しません。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>再ダウンロード：</span>購入済みソフトの再ダウンロードは、2023年10月のお知らせ時点で引き続き利用可能（将来終了予定）とされています。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>買取価格：</span>駿河屋では国内版の本体セット15商品が6,000〜16,000円でした（{PRICE_DATE}）。同じセットでも色（クロ／シロ）で最大5,200円の差があります。</li>
          </ul>
        </section>

        <section className="mb-12" id="checks">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />初期化の前に確認すること</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>公式の記載</th><th>売る前にすること</th></tr></thead>
              <tbody>
                {checks.map((c) => (
                  <tr key={c.item}>
                    <td className="font-bold text-sm">{c.item}</td>
                    <td className="text-sm">{c.fact}</td>
                    <td className="text-sm">{c.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_EMANUAL, '任天堂「Wii U電子説明書」（PDF）')}・{ext(SRC_ONLINE_END, '任天堂「ニンテンドー3DSソフトおよびWii Uソフトのオンラインプレイサービスに関する終了時期のお知らせ」')}（いずれも{CHECKED}確認）。電子説明書は項目ごとに分かれて記載されており、本表は当サイトが売る前の確認項目として1表にまとめたものです。
          </p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前の手順</h2>
          <ol className="space-y-3 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ニンテンドーネットワークIDを控える：</span>IDはユーザー設定画面で確認できます。パスワードと登録メールアドレスも控えておきます。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>データを残したい場合は引っ越しを検討する：</span>新しいWii Uがある場合は［本体設定］＞［ソフトとデータの引っ越し］で移せます。引っ越しにはSD/SDHCメモリーカード1枚とインターネット環境が必要です。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>USB記録メディアを外す：</span>USB記録メディアはその本体でしか使えないため、本体と一緒に手放すか、外して手元に残すかを決めます。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本体を初期化する：</span>Wii Uメニューの［本体設定］＞［本体の初期化］を選び、画面の案内に従って操作します。</li>
          </ol>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            初期化で消える具体的なデータの一覧は、当サイトが確認した電子説明書には記載がありませんでした。画面に表示される説明を確認してから進めてください。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_EMANUAL, '任天堂「Wii U電子説明書」（PDF）')}・{ext(SRC_SUPPORT, '任天堂「Wii U サポート情報」')}（{CHECKED}確認）。なお、Wii Uの未使用残高をニンテンドーアカウントにまとめるサービスは2024年3月12日に終了しています（{ext(SRC_BALANCE, '任天堂のお知らせ')}）。
          </p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />参考：Wii U本体の買取価格（駿河屋・{PRICE_DATE}実測）</h2>
          <div className="overflow-x-auto mb-4">
            <table className="comparison-table">
              <thead><tr><th>本体セット（駿河屋の記載）</th><th>型番</th><th>買取価格</th></tr></thead>
              <tbody>
                {suruga.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="text-sm">{r.model}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{r.price.toLocaleString('ja-JP')}円</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="space-y-2 text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>色で価格が違う：</span>マリオカート8セットはkuro 13,000円・shiro 8,000円、ファミリープレミアムセットはクロ 12,000円・シロ 6,800円でした。本体の色を確認してから価格を調べてください。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>セットの最高値：</span>ポッ拳 POKKEN TOURNAMENT セットの16,000円で、ソフトの付かないBASIC SET（shiro・6,000円）の約2.7倍でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>GamePad単体：</span>WiiU GamePadはkuro 1,900円・shiro 2,000円でした。GamePadが欠けた本体は減額の対象になります。</li>
          </ul>
          <p className="text-xs mb-6" style={{ color: 'var(--color-text-light)' }}>出典：{ext(SURUGAYA_URL, '駿河屋 公式買取検索「WiiU本体」')}（{PRICE_DATE}確認・買取価格の高い順の検索結果で、国内版の本体セットの最安6,000円まで確認）。国内版の本体セットのみを価格の高い順に掲載し、海外版・周辺機器・「メールにてお見積」の商品は除いています。表示は付属品がそろった状態の掲載価格で、査定額を保証するものではありません。</p>
          <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>参考：ゲオの宅配買取（{CHECKED}確認）</h3>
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
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext(GEO_URL, 'ゲオ 宅配買取「買取価格検索」')}（{CHECKED}確認・ゲーム機本体の検索結果）。同梱版（ソフト付き）は4,000円、ソフトの付属が無いセットは3,500円の表示が中心でした。表示は状態の良い品の最高価格で、査定額を保証するものではありません。ゲオの宅配買取は2026年12月21日11時40分から受付を停止しており（再開時期は未定・12月23日に当サイトで公式の案内を確認）、{CHECKED}の値を参考として残しています。{PRICE_DATE}の駿河屋の掲載価格は、マリオカート8セット・ファミリープレミアムセットでこのゲオの値の約1.7〜3.3倍でした。他社との比較は<Link href="/hardware/wii-u/" style={linkStyle}>Wii Uの買取価格</Link>をご覧ください。</p>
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
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>各社の公式価格を比較</p>
            </Link>
            <Link href="/knowledge/wii-reset/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Wiiの初期化</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>消えるデータと手順</p>
            </Link>
            <Link href="/knowledge/data-delete/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>データ削除・初期化</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>Switch・PS5・PS4などの手順</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
