import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "駿河屋のスマ得とは？あんしん持込との違い・対象117店舗・持ち物を公式で確認【2026年12月15日】";
const DESCRIPTION = "駿河屋の店頭買取サービス「スマ得買取」を公式ページで2026年12月15日に確認しました。あんしん持込との違い、対象117店舗の都道府県別の数、買取受付の時間、持ち物と注意点を整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["駿河屋 スマ得", "駿河屋 スマ得買取", "スマ得買取 あんしん持込 違い", "駿河屋 店頭買取 事前登録", "駿河屋 スマ得 店舗"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/review/surugaya-sumatoku/' },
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

// 駿河屋公式 スマ得買取・店舗選択（headless で取得し店舗ブロック117件を集計）・あんしん持込のページを 2026-12-15 2〜3時台に確認

const faqs = [
  { q: "駿河屋のスマ得とは何ですか？", a: "駿河屋の店頭買取で使える事前登録のサービスです。公式サイトで持ち込む店舗を選び、売りたい商品を検索して登録してから店舗に持ち込みます。公式ページでは、買取金額が気になる商品やバーコードの無い商品を事前に登録することで、査定時間を短くできると案内されています。" },
  { q: "スマ得とあんしん持込はどちらが得ですか？", a: "価格の扱いが異なります。スマ得の表示価格は参考価格で、店頭の査定で変わる場合があります。あんしん持込は見積価格のメールが届いてから7日以内に持ち込めば、完品・状態良好の場合にその価格が保障されます。すぐ持ち込みたい場合はスマ得、価格を確定させたい場合はあんしん持込が向いています。" },
  { q: "スマ得はどの店舗で使えますか？", a: "2026年12月15日に公式の店舗選択ページを確認したところ、117店舗（37都道府県）が表示されました。東京都12店舗・愛知県10店舗・千葉県8店舗・大阪府と埼玉県が各7店舗です。店舗ごとに取り扱い品が異なるため、ゲームを扱う店舗かを店舗紹介で確認してください。" },
  { q: "スマ得で平日に持ち込むと10%アップしますか？", a: "あんしん持込のページには平日持ち込みで10%アップするキャンペーンの案内が掲載されていますが、ページから開ける詳細は2025年1月の回のもので、2026年12月15日時点の期間と対象店舗は公式ページで確認できませんでした。持ち込む店舗に適用の有無をお問い合わせください。" },
  { q: "スマ得で必要な持ち物は何ですか？", a: "取引番号（スマホの申込完了画面など）、駿河屋メンバーズカード（初回に登録）、身分証明書です。身分証の住所が現住所と違う場合は、現住所を確認できる書類も必要です。" },
];

export default function SurugayaSumatokuPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "駿河屋のスマ得買取とは？あんしん持込との違い・対象店舗・持ち物", datePublished: '2026-12-15', dateModified: '2026-12-15', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: "レビュー", href: '/' }, { name: "駿河屋のスマ得買取" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取サービスの解説</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            駿河屋のスマ得買取とは<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>あんしん持込との違い・対象117店舗・持ち物【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            駿河屋の「スマ得買取」は、売りたい商品を公式サイトで事前に登録してから店舗に持ち込む買取サービスです。申し込んだ直後から持ち込めるのが特徴で、見積価格の確定を待つ「あんしん持込」とは使い分けが必要です。本ページでは、公式ページの記載と対象店舗の一覧を当サイトで集計した結果をまとめています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（駿河屋公式の「スマ得買取」「スマ得買取 店舗選択」「O2O買取サービスあんしん持込」で同日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：すぐ持ち込むならスマ得、価格を確定させてから売るならあんしん持込</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>スマ得買取：</span>商品を自分で登録し、持ち込む店舗を選んだ直後から持ち込めます。表示される価格は参考価格で、最終的な金額は店頭の査定で決まります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>あんしん持込：</span>申し込みの翌々日以降にお見積価格がメールで届き、メール送信日から7日以内に持ち込めばその価格が保障されます（完品・状態良好の場合）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>対象店舗：</span>{CHECKED}時点で117店舗（37都道府県）。東京都12店舗・愛知県10店舗・千葉県8店舗の順に多く、店舗ごとに取り扱い品が異なります。</li>
          </ul>
        </section>

        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />スマ得買取とあんしん持込の違い</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>項目</th><th>スマ得買取</th><th>あんしん持込（O2O買取サービス）</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">申し込み</td><td className="text-sm">公式の「スマ得専用買取検索画面」で商品を検索し、売却カートに入れる</td><td className="text-sm">公式の検索画面で商品を検索し、コンディションなどを入力して見積を申し込む</td></tr>
                <tr><td className="text-sm font-bold">店舗の指定</td><td className="text-sm">申し込み時に持ち込む店舗を選ぶ（店内ポスターのQRコードからも可）</td><td className="text-sm">記載なし（申込書を持って店舗へ）</td></tr>
                <tr><td className="text-sm font-bold">持ち込める時期</td><td className="text-sm">申し込んだ直後から持ち込める</td><td className="text-sm">見積価格のメールが届いてから（申し込みの翌々日以降に通知）</td></tr>
                <tr><td className="text-sm font-bold">表示される価格</td><td className="text-sm">参考価格（買取額の保証ではない）</td><td className="text-sm">完品・状態良好の場合のお見積価格。メール送信日から7日以内の持ち込みで保障</td></tr>
                <tr><td className="text-sm font-bold">持ち物</td><td className="text-sm">取引番号（スマホの申込完了画面など）・会員証・身分証明書</td><td className="text-sm">取引番号のメモまたはスマホ画面・会員証・身分証明書</td></tr>
                <tr><td className="text-sm font-bold">向いている人</td><td className="text-sm">今日・明日すぐに持ち込みたい人、バーコードの無い商品がある人</td><td className="text-sm">持ち込む前に価格を確定させたい人</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.suruga-ya.jp/kaitori/sumatoku/index.html", "駿河屋「スマ得買取」")}、{ext("https://www.suruga-ya.jp/man/kaitori/shop_ansin.html", "駿河屋「O2O買取サービスあんしん持込」")}（いずれも{CHECKED}確認）。</p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>どちらも駿河屋の店舗へ商品を持ち込んで売る方法で、宅配で送る「あんしん買取」とは別のサービスです。宅配買取の手数料や査定の流れは<Link href="/review/surugaya/" style={linkStyle}>駿河屋のゲーム買取の評判</Link>で解説しています。</p>
        </section>

        <section className="mb-12" id="stores">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />スマ得買取の対象店舗（117店舗・都道府県別）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>都道府県</th><th>対象店舗数</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">東京都</td><td className="text-sm">12店舗</td></tr>
                <tr><td className="text-sm font-bold">愛知県</td><td className="text-sm">10店舗</td></tr>
                <tr><td className="text-sm font-bold">千葉県</td><td className="text-sm">8店舗</td></tr>
                <tr><td className="text-sm font-bold">大阪府・埼玉県</td><td className="text-sm">各7店舗</td></tr>
                <tr><td className="text-sm font-bold">北海道・静岡県</td><td className="text-sm">各6店舗</td></tr>
                <tr><td className="text-sm font-bold">福島県・福岡県</td><td className="text-sm">各5店舗</td></tr>
                <tr><td className="text-sm font-bold">栃木県・兵庫県</td><td className="text-sm">各4店舗</td></tr>
                <tr><td className="text-sm font-bold">その他の26府県</td><td className="text-sm">1〜3店舗（住所から都道府県を判別できなかった3店舗を除く）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>公式の「スマ得買取店舗選択」ページに{CHECKED}時点で表示された店舗を当サイトで数えると117店舗で、うち駿河屋の店名は102店舗、ブックマーケットなど「Supported by 駿河屋」の店舗も含まれていました。都道府県の絞り込みは37都道府県です。店舗ごとに取り扱い品が異なり、たとえば秋葉原ではゲームは「駅前店」「ゲーム館」が扱い、アーケードゲーム基板の持ち込みは秋葉原ゲーム館だけと案内されています。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.suruga-ya.jp/kaitori/smart_buy/store", "駿河屋「スマ得買取 店舗選択」")}（{CHECKED}確認・店舗数と都道府県の集計は当サイト）。</p>
        </section>

        <section className="mb-12" id="hours">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />買取の受付時間に注意が必要な店舗の例</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>店舗</th><th>営業時間</th><th>買取受付の記載</th></tr></thead>
              <tbody>
                <tr><td className="text-sm font-bold">駿河屋 札幌ノルベサ店</td><td className="text-sm">営業11:00〜23:00</td><td className="text-sm">対面買取査定は19:30まで（以降は後日査定）</td></tr>
                <tr><td className="text-sm font-bold">駿河屋 大宮マルイ店</td><td className="text-sm">営業10:30〜20:00</td><td className="text-sm">買取受付と精算は19:30まで</td></tr>
                <tr><td className="text-sm font-bold">駿河屋 本店 駿河屋ビル</td><td className="text-sm">営業10:00〜22:00</td><td className="text-sm">買取受付21:00まで</td></tr>
                <tr><td className="text-sm font-bold">駿河屋 神戸三宮2F買取センター</td><td className="text-sm">—</td><td className="text-sm">18時以降の受付は預かり・翌日以降に査定と精算</td></tr>
                <tr><td className="text-sm font-bold">駿河屋 高槻店</td><td className="text-sm">—</td><td className="text-sm">閉店1時間前の受付は預かり・翌日以降に査定と精算</td></tr>
                <tr><td className="text-sm font-bold">駿河屋 博多マルイ店</td><td className="text-sm">—</td><td className="text-sm">買取受付10:00〜20:30</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>117店舗のうち20店舗は、店舗紹介に買取受付の終了時刻や「受付後は預かり・翌日以降に精算」といった記載がありました。スマ得買取は申し込んだ直後から持ち込めますが、閉店間際に持ち込むと当日に精算できない店舗があるため、出発前に店舗紹介の記載を確認すると確実です。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.suruga-ya.jp/kaitori/smart_buy/store", "駿河屋「スマ得買取 店舗選択」")}の各店舗の紹介文（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="bring">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />持ち込むときの持ち物と注意点</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>取引番号：</span>スマホの申込完了画面（取引番号のバーコード表示）か取引番号のメモを用意します。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>会員証：</span>駿河屋メンバーズカードは初回の買取時に登録が必要です。2回目以降は会員証の提示とサインを求められます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>身分証明書：</span>運転免許証・マイナンバーカード・パスポート（日本国発行・住所記載欄のあるもの）・健康保険資格確認書などです。身分証の住所が現住所と違う場合は、公共料金の領収書など現住所を確認できる書類も必要です。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>商品の並べ方：</span>リストと同じ番号を付箋に書いて商品に貼ると、検品と査定の時間が短くなると案内されています。売却カートに入れていない商品は分けて持ち込みます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>高額の取引：</span>1点10万円以上、または1件30万円を超える取引は銀行振込になる場合があり、振込までに2〜7日程度かかることがあります。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.suruga-ya.jp/kaitori/sumatoku/index.html", "駿河屋「スマ得買取」")}（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="campaign">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />平日持ち込みの10%アップキャンペーンについて</h2>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>あんしん持込のページには、{CHECKED}時点で「駿河屋リアルストアに平日持込で査定額から買取価格全品10%アップする『あんしん持込』『スマ得買取』キャンペーン開催！」という案内が掲載されています。ただし、このページから開ける詳細の告知は2025年1月の回（1月22日〜2月4日の申し込み・平日持ち込み・対象64店舗）で、現在の実施期間と対象店舗は公式ページで確認できませんでした。当サイトでは、持ち込む店舗に適用の有無を問い合わせてから申し込むことをおすすめします。</p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>なお、スマ得買取の店舗選択ページには「駿河屋HP（ネットショップ駿河屋）の通信買取キャンペーンは店舗では適用されません」と記載されています。宅配買取のキャンペーンと店舗のキャンペーンは別のものです。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.suruga-ya.jp/man/kaitori/shop_ansin.html", "駿河屋「O2O買取サービスあんしん持込」")}、{ext("https://www.suruga-ya.jp/blog/?q=node/19210", "駿河屋オフィシャルブログ（2025年1月21日）")}、{ext("https://www.suruga-ya.jp/kaitori/smart_buy/store", "駿河屋「スマ得買取 店舗選択」")}（いずれも{CHECKED}確認）。</p>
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
            <Link href="/review/surugaya/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>駿河屋のゲーム買取の評判</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>宅配買取の手数料と買取価格</p>
            </Link>
            <Link href="/method/shop/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲームの店舗買取ガイド</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>持ち込みで売る方法</p>
            </Link>
            <Link href="/knowledge/age-restriction/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲーム買取の年齢制限</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>18歳未満の売り方</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
