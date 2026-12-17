import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'ゲーム機の出張買取｜6社の対応エリア・費用・点数条件とクーリングオフの対象【2026年12月14日確認】';
const DESCRIPTION =
  'ゲーム機・ゲームソフトの出張買取を、ブックオフ・ハードオフ・ウリエル・ティファナ・ホビーコレクト・ワンダーレックスの公式ページで2026年12月14日に確認し、対応エリア・費用・点数条件・支払い方法を比較しました。ゲームソフトがクーリングオフの対象外になる根拠も消費者庁の資料で解説しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ゲーム機 出張買取', 'ゲーム 出張買取', 'ゲーム 出張買取 おすすめ', 'ゲーム 出張買取 クーリングオフ', 'ゲーム 大量 出張買取'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/home-visit/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月14日';
const SRC_BOOKOFF = 'https://www.bookoff.co.jp/sell/select.html';
const SRC_HARDOFF = 'https://www.hardoff.co.jp/sell/shuccho/';
const SRC_URIEL_GAME = 'https://www.uriel-cuore.co.jp/hobby/game/';
const SRC_URIEL_VISIT = 'https://www.uriel-cuore.co.jp/visit/';
const SRC_TIFANA = 'https://www.tifana.net/visit/';
const SRC_HOBBYCOLLECT = 'https://recycle-net.jp/how-to/';
const SRC_WONDERREX = 'https://www.wonderrex.jp/sell/home/';
const SRC_CAA = 'https://www.no-trouble.caa.go.jp/what/doortodoorpurchases/';
const SRC_CAA34 = 'https://www.no-trouble.caa.go.jp/pdf/20230421la02_10.pdf';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 各社の出張買取ページを 2026-12-14 2時台に curl で取得して確認した内容
const rows = [
  {
    name: 'ブックオフ（店舗出張買取）',
    area: '対象店舗の周辺（公式の「店舗出張買取対象店舗を探す」で確認）',
    cost: '手数料の記載なし（店頭買取は「手数料は一切かかりません」）',
    min: '本・CD・DVD・ゲームなどあわせて50点以上',
    pay: 'その場で現金（店舗に持ち帰り、後日銀行振込の場合あり）',
    game: '対象（ゲームを例示）',
  },
  {
    name: 'ブックオフ（出張買取センター）',
    area: '対象センターのエリア（公式の「出張買取センター対象エリアを探す」で確認）',
    cost: '出張費無料・振込手数料は当社負担',
    min: '各対象センター一覧で確認',
    pay: '提携運送会社のドライバーが預かり、後日電話で金額連絡→銀行振込',
    game: '対象（ゲームを例示）',
  },
  {
    name: 'ハードオフ',
    area: '近くの店舗に電話して相談',
    cost: '記載なし（査定額に納得できない場合はキャンセル可）',
    min: '記載なし',
    pay: 'その場で現金（希望により振込）',
    game: '店舗ブランドにより取扱商品が異なる（出張ページの商品例は楽器・オーディオ・家電）',
  },
  {
    name: '買取専門店ウリエル',
    area: 'ゲームは東京都・神奈川県・千葉県・埼玉県（出張買取全体は関東・中部・近畿などに対応）',
    cost: '出張料・査定料は無料',
    min: '記載なし',
    pay: 'その場で査定・買取',
    game: '対象（ゲーム機・ソフトとも）',
  },
  {
    name: 'ティファナ',
    area: '東京都・埼玉県・神奈川県・千葉県の一部地域（千葉県は全域ご相談地域）',
    cost: '完全無料（キャンセル料などの費用請求なし）',
    min: '記載なし',
    pay: 'その場で査定し、納得すれば現金でお渡し（本人確認書類が必要・梱包は当社）',
    game: '対象（ゲーム買取ページに出張買取を掲載）',
  },
  {
    name: 'ホビーコレクト（リサイクルネット）',
    area: '関東・中部・北陸エリアのみ（宅配買取は全国）',
    cost: '記載なし',
    min: '記載なし',
    pay: '記載なし',
    game: '対象（ゲーム買取ページで「出張・宅配買取」と案内）',
  },
  {
    name: 'ワンダーレックス',
    area: '記載なし（店舗は福島・茨城・千葉・東京・神奈川・埼玉・栃木・群馬・静岡・愛知）',
    cost: '出張費・査定費は完全無料',
    min: '記載なし',
    pay: '記載なし',
    game: '出張ページの品目例にゲームの記載なし（買取品目の一覧には「ゲーム・CD・DVD」あり）',
  },
];

const faqs = [
  {
    q: 'ゲーム機を出張買取してもらえるのはどこですか？',
    a: '2026年12月14日に公式ページで確認したところ、ゲームを出張買取の対象として明記しているのは、ブックオフ（店舗出張買取・出張買取センター）・買取専門店ウリエル（東京・神奈川・千葉・埼玉）・ティファナ（東京・埼玉・神奈川・千葉の一部地域）・ホビーコレクト（関東・中部・北陸）でした。ハードオフは近くの店舗に電話で相談する方式で、取扱商品は店舗ブランドによって異なります。',
  },
  {
    q: '出張買取に点数の条件はありますか？',
    a: 'ブックオフの店舗出張買取は「本・CD・DVD・ゲームなどあわせて50点以上」が条件です。出張買取センターの点数条件は対象センターごとに異なります。ウリエル・ティファナ・ハードオフ・ホビーコレクト・ワンダーレックスの出張買取ページには、点数の条件は記載されていませんでした。',
  },
  {
    q: '出張買取で売ったゲームソフトはクーリングオフできますか？',
    a: '出張買取は特定商取引法の「訪問購入」に当たりますが、消費者庁が公表している施行令第34条の具体例では「コンピューター用ソフト（家庭用コンピュータゲームに用いられるプログラムを記録した物を含む。）」が規制の対象外の物品に挙げられています。このため、ゲームソフトは法律上のクーリングオフの対象外です。ゲーム機本体は同じ資料の具体例に挙がっていないため、売る前に事業者にクーリングオフの扱いを確認してください。',
  },
  {
    q: '出張買取は無料ですか？',
    a: 'ウリエル（出張料・査定料無料）、ティファナ（完全無料・キャンセル料などの請求なし）、ワンダーレックス（出張費・査定費無料）、ブックオフの出張買取センター（出張費無料）は、公式ページに無料と記載されています。ハードオフ・ホビーコレクトの出張買取ページには費用の記載がなかったため、申し込み時にご確認ください。',
  },
  {
    q: '18歳未満でも出張買取を利用できますか？',
    a: 'ブックオフは、18歳未満のお客様は店舗出張買取・出張買取センター・宅配買取では売ることができないと案内しています（店頭買取は保護者の同伴と保護者の本人確認書類が必要）。年齢の条件は事業者ごとに異なるため、詳しくは年齢制限の解説ページをご覧ください。',
  },
];

export default function HomeVisitPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'ゲーム機の出張買取｜6社の対応エリア・費用・点数条件とクーリングオフの対象', datePublished: '2026-12-14', dateModified: '2026-12-14', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載内容を確認日つきで比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'ゲーム機の出張買取' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲーム機の出張買取<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>6社の対応エリア・費用・点数条件とクーリングオフの対象【{CHECKED}確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲームを出張買取の対象として公式に明記しているのは、ブックオフ・ウリエル・ティファナ・ホビーコレクトでした。対応エリアは関東が中心で、ブックオフの店舗出張買取は50点以上が条件です。ゲームソフトは法律上のクーリングオフの対象外となるため、その場で金額に納得してから売ることが大切です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（各社の出張買取ページと消費者庁の資料を同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：ゲームの出張買取は関東中心、点数と費用の条件を事前に確認します</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>全国で探す場合：</span>ブックオフは対象店舗・対象センターのエリア内で、ゲームを含む出張買取に対応しています（店舗出張買取は50点以上）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>首都圏の場合：</span>ウリエル（ゲームは1都3県）とティファナ（東京・埼玉・神奈川・千葉の一部地域）が、出張費無料と明記しています。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>中部・北陸の場合：</span>ホビーコレクトは出張買取の対象を関東・中部・北陸エリアとしています。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>クーリングオフ：</span>ゲームソフトは特定商取引法の訪問購入の規制対象外の物品です。ゲーム機本体の扱いは事業者に確認が必要です。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>点数が少ない場合や価格を先に確認したい場合は、宅配買取や店頭買取のほうが向いていることがあります。</p>
        </section>

        <section className="mb-12" id="compare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />出張買取の条件比較（各社公式・{CHECKED}確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>業者</th><th>対応エリア</th><th>費用</th><th>点数の条件</th><th>支払い</th><th>ゲームの扱い</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name}>
                    <td className="font-bold text-sm">{r.name}</td>
                    <td className="text-xs">{r.area}</td>
                    <td className="text-xs">{r.cost}</td>
                    <td className="text-xs">{r.min}</td>
                    <td className="text-xs">{r.pay}</td>
                    <td className="text-xs">{r.game}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_BOOKOFF, 'ブックオフ 選べる4つの買取方法')}、{ext(SRC_HARDOFF, 'ハードオフ 出張買取')}、{ext(SRC_URIEL_GAME, 'ウリエル ゲーム買取')}・{ext(SRC_URIEL_VISIT, 'ウリエル 出張買取')}、{ext(SRC_TIFANA, 'ティファナ 出張買取')}、{ext(SRC_HOBBYCOLLECT, 'ホビーコレクト 買取方法')}、{ext(SRC_WONDERREX, 'ワンダーレックス 出張買取')}（いずれも{CHECKED}確認）。「記載なし」は各社の出張買取ページに記載が見当たらなかった項目です。
          </p>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>比較から分かること</h3>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>点数の条件を公開しているのはブックオフだけ：</span>店舗出張買取は50点以上と明記されています。他の5社の出張買取ページに点数の条件は見当たりませんでした。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>ゲームの対応エリアは総合エリアより狭い場合がある：</span>ウリエルは出張買取全体では関東から九州まで対応していますが、ゲームの買取は東京・神奈川・千葉・埼玉に限られます。</li>
              <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>支払い方法は2種類：</span>その場で現金を受け取る方式（ブックオフ店舗出張・ハードオフなど）と、品物を預けて後日振込になる方式（ブックオフ出張買取センター）があります。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12" id="cooling-off">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />出張買取とクーリングオフ（消費者庁の資料）</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・事業者が自宅などを訪ねて物品を買い取る取引は、特定商取引法の「訪問購入」に当たります。事業者には書面の交付や、クーリングオフ期間内の物品の引渡しの拒絶に関する告知などが義務付けられています。</li>
            <li>・ただし、施行令第34条に列挙された物品は規制の対象外です。消費者庁が公表している具体例には、「コンピューター用ソフト（家庭用コンピュータゲームに用いられるプログラムを記録した物を含む。）」やCD・DVD・ブルーレイディスク、書籍が挙がっています。</li>
            <li>・同じ具体例の「家庭用電気機械器具（携行が容易なものを除く。）」には、テレビ・DVDプレーヤー・ブルーレイディスクを内蔵したビデオプレイヤーなどが挙がっていますが、ゲーム機は挙がっていません。ゲーム機本体を出張買取で売る場合は、クーリングオフの扱いを申し込み時に事業者へ確認してください。</li>
            <li>・ティファナは、出張買取は「クーリングオフ制度の対象になる場合がございます」としたうえで、引越しに伴う利用・1年以内の利用歴・CD/DVD・家具・家電・見積もり済みの品物・法人取引などは対象外と案内しています。ウリエルも公式サイトにクーリングオフの専用ページを設け、転居の際の訪問購入などの適用除外の例を掲載しています。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_CAA, '消費者庁 特定商取引法ガイド「訪問購入」')}、{ext(SRC_CAA34, '消費者庁「特定商取引に関する法律施行令第34条で規定する物品の具体例」（PDF）')}、{ext(SRC_TIFANA, 'ティファナ 出張買取のよくある質問')}、{ext('https://www.uriel-cuore.co.jp/coolingoff/', 'ウリエル クーリングオフ')}（いずれも{CHECKED}確認）。個別の取引が対象になるかどうかは、消費生活センターなどでご確認ください。
          </p>
        </section>

        <section className="mb-12" id="prepare">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />出張買取を申し込む前に準備すること</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本人確認書類：</span>ブックオフ・ティファナとも、本人確認書類の提示を求めています。ブックオフは運転免許証・パスポートなど住所変更の届出が済んだもの（コピー不可）としています。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>点数と品目：</span>電話で品物の種類と量を伝えて予約する方式が多いため（ハードオフなど）、機種名とソフトの本数を数えておくと話が早く進みます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>本体のデータ：</span>ゲーム機本体はアカウントやセーブデータを消してから渡します。手順は<Link href="/knowledge/data-delete/" style={linkStyle}>ゲーム機のデータ消去</Link>で機種別に解説しています。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>相場の確認：</span>出張査定の金額を判断できるように、<Link href="/software/high-value/" style={linkStyle}>ゲームソフトの買取価格ランキング</Link>や機種別の買取価格で、各社の公式価格を先に確認しておきます。</li>
          </ul>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            大量のゲームをまとめて売る方法は<Link href="/knowledge/bulk/" style={linkStyle}>ゲームの大量売却</Link>、店舗に持ち込む方法は<Link href="/method/shop/" style={linkStyle}>ゲームの店舗買取ガイド</Link>、宅配で送る方法は<Link href="/method/online/" style={linkStyle}>ゲーム宅配買取の比較</Link>でまとめています。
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
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>関連記事</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/review/uriel/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>買取ウリエルの評判</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>出張買取の費用とエリア</p>
            </Link>
            <Link href="/knowledge/bulk/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲームの大量売却</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>まとめて売る方法</p>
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
