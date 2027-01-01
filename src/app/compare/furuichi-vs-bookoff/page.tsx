import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "古本市場とブックオフの買取比較｜Switchソフト20本の価格差と店頭・宅配の条件【2026年12月】";
const DESCRIPTION = "古本市場とブックオフのゲーム買取を比較しました。同じJANコードのSwitchソフト20本の店頭価格では、古本市場が18本で上回りました。高校生の条件、箱なしソフト、宅配の送料の違いも両社の公式で2026年12月15日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["古本市場 ブックオフ 買取 比較", "古本市場 ブックオフ どっち", "古本市場 ブックオフ 違い", "ふるいち ブックオフ ゲーム 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/compare/furuichi-vs-bookoff/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月15日';
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// ブックオフ selllist/game（最終更新 2026-12-10）と古本市場 sell_game 検索（2026-12-13 時点表示・Switch ソフト 2,081件を全件取得）を JAN で照合。2026-12-15 20時台に取得

const faqs = [
  { q: "古本市場とブックオフはどちらが高く売れますか？", a: "2026年12月15日に両社の公式の掲載価格を比べたところ、同じJANコードのSwitchソフト20本のうち18本で古本市場が高い結果でした。ただし、古本市場の価格は買取上限金額です。商品の状態や在庫で変わるため、売る前に両社の価格を確認することをおすすめします。" },
  { q: "差額が最も大きかったソフトは何ですか？", a: "「スーパーマリオギャラクシー ＋ スーパーマリオギャラクシー 2」で、ブックオフが1,500円、古本市場が3,300円でした。差額は1,800円です。" },
  { q: "Switch 2のソフトや本体も比較していますか？", a: "比較していません。古本市場の買取価格検索でSwitch 2の該当商品が見つからなかったためです。ブックオフの店舗ではSwitch 2本体（BEE-S-KB6CA）が36,000円と掲載されていました（2026年12月10日更新分）。" },
  { q: "箱のないゲームソフトはどちらで売れますか？", a: "カートリッジのソフトは、ブックオフが箱や説明書なしでも売れると案内しています。古本市場は、カセット以外のソフトで説明書・ジャケット・ケースに不備があるものを買い取れないとしています。どちらも店舗によって扱いが異なる場合があります。" },
  { q: "ブックオフの20％還元を含めても古本市場の方が高いですか？", a: "1本ずつ計算すると、20タイトルのうち14タイトルは、クーポン分を加えても古本市場の掲載価格の方が高い結果でした。クーポンは次の買い物で使う割引券で、現金では受け取れません。上限は1,500円分で、期間は2026年12月12日〜12月30日でした（2027年1月1日確認・すでに終了しています）。" },
  { q: "少ない本数を宅配で売るならどちらですか？", a: "査定額の合計が3,000円に届かない見込みなら、1,000円の差し引きがないブックオフが向いています。ブックオフの宅配買取は、ゲーム・DVD・CDのいずれかが3点以上、または買取価格1,000円以上のソフト1点から申し込めます。" },
];

export default function FuruichiVsBookoffPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "古本市場とブックオフの買取比較｜Switchソフト20本の価格差と条件の違い", datePublished: '2026-12-15', dateModified: '2027-01-01', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "比較", href: '/' }, { name: "古本市場 vs ブックオフ" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>比較</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            古本市場とブックオフの買取比較<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>Switchソフト20本の価格差と、店頭・宅配の条件の違い【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            同じJANコードのSwitchソフト20本で公式の掲載価格を比べると、18本で古本市場がブックオフを上回りました。差額は300〜1,800円です。一方、店舗数はブックオフが多く、少額の宅配買取ではブックオフの条件が有利です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（両社の買取価格ページ・買取条件のページで同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：Switchの人気ソフトは古本市場、少額の宅配や店舗の近さならブックオフが候補です</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>価格：</span>20本の合計は古本市場53,100円、ブックオフ40,700円です。ブックオフが高かったのは「桃太郎電鉄～昭和 平成 令和も定番！～」と「リズム天国 ミラクルスターズ」の2本でした。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>キャンペーン：</span>ブックオフの買取額のほぼ20％分のクーポン（上限1,500円分）は12月30日で終了しました（2027年1月1日確認）。古本市場は3本以上のまとめ売りで700〜6,000円の上乗せがあります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>高校生：</span>17歳以下の高校生が保護者の同伴なしで売れるのは古本市場（同意書と電話確認が必要）、18歳の高校生が1人で売れるのはブックオフです。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>宅配：</span>古本市場は査定額3,000円未満で1,000円の差し引きがあります。ブックオフは送料無料です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>店舗：</span>ブックオフは国内721店舗、古本市場は30都道府県の183店舗です。</li>
          </ul>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Switchソフト20タイトルの店頭買取価格の比較</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>タイトル</th><th>ブックオフ</th><th>古本市場</th><th>差額</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">スーパーマリオギャラクシー ＋ スーパーマリオギャラクシー 2</td><td className="text-sm">1,500円</td><td className="text-sm">3,300円</td><td className="text-sm">古本市場が1,800円高い</td></tr>
                <tr><td className="text-sm font-bold">スーパーマリオ 3Dコレクション</td><td className="text-sm">1,500円</td><td className="text-sm">2,800円</td><td className="text-sm">古本市場が1,300円高い</td></tr>
                <tr><td className="text-sm font-bold">あつまれ どうぶつの森</td><td className="text-sm">1,500円</td><td className="text-sm">2,600円</td><td className="text-sm">古本市場が1,100円高い</td></tr>
                <tr><td className="text-sm font-bold">大乱闘スマッシュブラザーズ SPECIAL</td><td className="text-sm">2,700円</td><td className="text-sm">3,800円</td><td className="text-sm">古本市場が1,100円高い</td></tr>
                <tr><td className="text-sm font-bold">トモダチコレクション わくわく生活</td><td className="text-sm">2,700円</td><td className="text-sm">3,600円</td><td className="text-sm">古本市場が900円高い</td></tr>
                <tr><td className="text-sm font-bold">ゼルダの伝説 ティアーズ オブ ザ キングダム</td><td className="text-sm">2,000円</td><td className="text-sm">2,800円</td><td className="text-sm">古本市場が800円高い</td></tr>
                <tr><td className="text-sm font-bold">ポケットモンスター スカーレット</td><td className="text-sm">1,500円</td><td className="text-sm">2,300円</td><td className="text-sm">古本市場が800円高い</td></tr>
                <tr><td className="text-sm font-bold">ポケットモンスター バイオレット</td><td className="text-sm">1,200円</td><td className="text-sm">2,000円</td><td className="text-sm">古本市場が800円高い</td></tr>
                <tr><td className="text-sm font-bold">桃太郎電鉄2 ～あなたの町も きっとある～ 東日本編＋西日本編</td><td className="text-sm">2,300円</td><td className="text-sm">3,000円</td><td className="text-sm">古本市場が700円高い</td></tr>
                <tr><td className="text-sm font-bold">スーパーマリオパーティ ジャンボリー</td><td className="text-sm">2,700円</td><td className="text-sm">3,300円</td><td className="text-sm">古本市場が600円高い</td></tr>
                <tr><td className="text-sm font-bold">世界のアソビ大全51</td><td className="text-sm">1,800円</td><td className="text-sm">2,300円</td><td className="text-sm">古本市場が500円高い</td></tr>
                <tr><td className="text-sm font-bold">New スーパーマリオブラザーズ U デラックス</td><td className="text-sm">1,600円</td><td className="text-sm">2,100円</td><td className="text-sm">古本市場が500円高い</td></tr>
                <tr><td className="text-sm font-bold">スーパーマリオブラザーズ ワンダー</td><td className="text-sm">1,700円</td><td className="text-sm">2,100円</td><td className="text-sm">古本市場が400円高い</td></tr>
                <tr><td className="text-sm font-bold">スプラトゥーン3</td><td className="text-sm">2,700円</td><td className="text-sm">3,100円</td><td className="text-sm">古本市場が400円高い</td></tr>
                <tr><td className="text-sm font-bold">ポケモンレジェンズ Z-A</td><td className="text-sm">1,200円</td><td className="text-sm">1,600円</td><td className="text-sm">古本市場が400円高い</td></tr>
                <tr><td className="text-sm font-bold">スーパーマリオ 3Dワールド ＋ フューリーワールド</td><td className="text-sm">1,500円</td><td className="text-sm">1,800円</td><td className="text-sm">古本市場が300円高い</td></tr>
                <tr><td className="text-sm font-bold">ピクミン4</td><td className="text-sm">2,000円</td><td className="text-sm">2,300円</td><td className="text-sm">古本市場が300円高い</td></tr>
                <tr><td className="text-sm font-bold">ポケモンレジェンズ アルセウス</td><td className="text-sm">1,500円</td><td className="text-sm">1,800円</td><td className="text-sm">古本市場が300円高い</td></tr>
                <tr><td className="text-sm font-bold">桃太郎電鉄～昭和 平成 令和も定番！～</td><td className="text-sm">2,800円</td><td className="text-sm">2,500円</td><td className="text-sm">ブックオフが300円高い</td></tr>
                <tr><td className="text-sm font-bold">リズム天国 ミラクルスターズ</td><td className="text-sm">4,300円</td><td className="text-sm">4,000円</td><td className="text-sm">ブックオフが300円高い</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>ブックオフの「ゲームの高価買取情報」に掲載されているSwitchソフトのうち、古本市場の買取価格検索にも同じJANコード（バーコードの番号）の商品があった20タイトルです。古本市場が高かったのは18タイトル、ブックオフが高かったのは2タイトルでした。20本の合計は、ブックオフが40,700円、古本市場が53,100円で、12,400円の差があります。</p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>ブックオフの価格は店舗での価格で、2026年12月10日更新の掲載分です。古本市場の価格は12月13日時点の「買取上限金額」で、付属品の欠品や傷があると減額されます。両社とも店舗や在庫によって価格が変わる場合があると案内しているため、実際の査定額を保証するものではありません。Switch 2のソフトと本体は、古本市場の買取価格検索で該当する商品が見つからず、比較していません。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.bookoff.co.jp/selllist/game/", "ブックオフ「ゲームの高価買取情報」")}、{ext("https://www.furu1.net/kaitori/sell_game.html", "古本市場「ゲーム 高価買取情報」")}（いずれも{CHECKED}確認・同一JANコードの照合と差額の計算は当サイト）。</p>
        </section>

        <section className="mb-12" id="campaign">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />実施中の買取キャンペーンの違い（12月15日時点）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>ブックオフ「大買取祭」</th><th>古本市場「まとめ売りキャンペーン」</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">内容</td><td className="text-sm">買取金額50円ごとに10円分のレシートクーポン（上限1,500円分）。宅配買取はポイントで付与</td><td className="text-sm">本数に応じて買取額に上乗せ。3本以上700円、6本以上1,700円、10本以上3,500円、15本以上6,000円</td></tr>
                <tr><td className="text-sm font-bold">期間</td><td className="text-sm">2026年12月12日〜12月30日</td><td className="text-sm">終了日の記載なし（予告なく変更の場合あり）</td></tr>
                <tr><td className="text-sm font-bold">対象</td><td className="text-sm">全商品（値段のついたもの）。一部対象外の店舗あり、出張買取は対象外</td><td className="text-sm">Switch 2・Switch・PS5・PS4のソフトで店頭査定金額51円以上のもの。宅配買取と一部店舗は対象外</td></tr>
                <tr><td className="text-sm font-bold">受け取り方</td><td className="text-sm">次の買い物で使うクーポン</td><td className="text-sm">現金の買取額に上乗せ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>ブックオフのクーポン分を加えて比べても、20タイトルのうち14タイトルは古本市場の掲載価格の方が高い結果でした。ブックオフが上回るのは4タイトル、同額は2タイトルです（1本だけ売った場合の計算）。クーポンは1日1回・1,500円分が上限のため、買取額が7,500円を超えると還元の割合は下がります。</p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>古本市場の本数別の上乗せは<Link href="/review/furuichi-campaign/" style={linkStyle}>古本市場の買取キャンペーン</Link>で、ゲオのキャンペーンとあわせて解説しています。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.bookoff.co.jp/cp/daikaitori202612/", "ブックオフ「大買取祭！買取金額のほぼ20％還元」")}、{ext("https://www.furu1.net/kaitori/sell_game/game-campaign", "古本市場「まとめ売りキャンペーン」")}（いずれも{CHECKED}確認・還元後の比較は当サイトの計算）。</p>
        </section>

        <section className="mb-12" id="store">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />店頭買取の条件の違い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>ブックオフ</th><th>古本市場</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">予約</td><td className="text-sm">不要（営業時間中に1点から）</td><td className="text-sm">不要（大量の持ち込みも可）</td></tr>
                <tr><td className="text-sm font-bold">支払い</td><td className="text-sm">現金またはブックオフポイント</td><td className="text-sm">その場で現金払い</td></tr>
                <tr><td className="text-sm font-bold">高校生（18歳未満）</td><td className="text-sm">保護者の同伴と保護者の本人確認書類が必要</td><td className="text-sm">買取同意書・本人確認書類・保護者への電話確認があれば、同伴なしで可</td></tr>
                <tr><td className="text-sm font-bold">高校生（18歳以上）</td><td className="text-sm">保護者の同伴は不要（条例などで異なる場合あり）</td><td className="text-sm">18歳未満と同じ扱い（同意書と電話確認が必要）</td></tr>
                <tr><td className="text-sm font-bold">中学生以下</td><td className="text-sm">保護者の同伴が必要</td><td className="text-sm">保護者の同伴が必要</td></tr>
                <tr><td className="text-sm font-bold">箱・説明書のないソフト</td><td className="text-sm">ディスクは不可、カートリッジは可（店舗により異なる場合あり）</td><td className="text-sm">カセット以外は説明書・ジャケット・ケースの不備があると不可</td></tr>
                <tr><td className="text-sm font-bold">動かない本体</td><td className="text-sm">起動・動作の確認ができない場合は不可</td><td className="text-sm">動作不良を起こすもの、付属品のない本体は不可</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>高校生が売る場合の条件は、両社で大きく違います。17歳以下の高校生で保護者が同行できないときは古本市場、18歳の高校生が1人で売るときはブックオフが条件に合います。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ブックオフ {ext("https://www.bookoff.co.jp/sell/", "「売りたい」")}・{ext("https://www.bookoff.co.jp/sell/select.html", "「選べる4つの買取方法」")}・よくあるご質問（{ext("https://www.bookoff.co.jp/qa/faq/detail/216619.html", "箱や説明書")}・{ext("https://www.bookoff.co.jp/qa/faq/detail/216620.html", "動作確認")}）、古本市場 {ext("https://www.furu1.net/kaitori/", "「売りたい・買取情報」")}・{ext("https://www.furu1.net/kaitori/sell.html", "「買取システムのご案内」")}（いずれも{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="mail">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />宅配買取の条件の違い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>ブックオフ</th><th>古本市場（ふるいち宅配買取）</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">申込点数</td><td className="text-sm">ゲーム・DVD・CDのいずれかが3点以上、または買取価格1,000円以上のソフト1点</td><td className="text-sm">1点から</td></tr>
                <tr><td className="text-sm font-bold">送料</td><td className="text-sm">無料</td><td className="text-sm">査定額3,000円以上で無料。3,000円未満は査定額から1,000円を差し引き</td></tr>
                <tr><td className="text-sm font-bold">段ボール</td><td className="text-sm">自分で用意（1箱200円で購入も可）</td><td className="text-sm">無料で用意（集荷時に受け取り）。自分で用意した箱も可</td></tr>
                <tr><td className="text-sm font-bold">入金</td><td className="text-sm">集荷から1週間ほど</td><td className="text-sm">査定額の了承から3営業日以内</td></tr>
                <tr><td className="text-sm font-bold">返送料（売らない場合）</td><td className="text-sm">利用者の負担</td><td className="text-sm">利用者の負担</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>査定額が3,000円に届かない場合、古本市場の宅配買取は1,000円が差し引かれます。安いソフトを数本だけ売るなら、送料のかからないブックオフの宅配買取か、両社の店頭買取が向いています。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：ブックオフの宅配買取は<Link href="/compare/bookoff-vs-netoff/" style={linkStyle}>ブックオフとネットオフの違い</Link>で12月11日に公式規約を確認した内容と{ext("https://www.bookoff.co.jp/sell/select.html", "「選べる4つの買取方法」")}、古本市場は{ext("https://www.furu1.net/kaitori/post", "「宅配買取のご案内」")}・{ext("https://www.furu1.net/kaitori/post/post_info", "「宅配買取の詳細」")}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="shops">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />店舗数と持ち込みやすさ</h2>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>ブックオフは国内721店舗（2026年10月末時点）、古本市場は店舗一覧に183店舗が掲載されています。古本市場のうちゲームの買取に対応しているのは179店舗で、大阪府・埼玉県・兵庫県に集中しており、店舗があるのは30都道府県です。近くに古本市場がない地域では、ブックオフの店頭か、古本市場の宅配買取が選択肢になります。</p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>古本市場の閉店時刻と年末年始の営業時間は<Link href="/review/furuichi-kaitori-time/" style={linkStyle}>古本市場の買取時間</Link>、ブックオフの店舗数と買取方法は<Link href="/review/bookoff/" style={linkStyle}>ブックオフのゲーム買取の評判</Link>で確認できます。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.furu1.net/shop.html", "古本市場「店舗一覧」")}（{CHECKED}確認・集計は当サイト）。</p>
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
            <Link href="/review/furuichi/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>古本市場のゲーム買取の評判</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>店頭と宅配買取の条件</p>
            </Link>
            <Link href="/review/bookoff/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ブックオフのゲーム買取の評判</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>店頭と宅配の条件・口コミ</p>
            </Link>
            <Link href="/compare/bookoff-vs-hardoff/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ブックオフとハードオフの違い</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>ゲーム機の買取条件</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
