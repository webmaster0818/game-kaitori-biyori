import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = 'Switch 2（スイッチ2）の電源がつかない・起動しないときの対処｜強制終了と充電の手順、1年保証と修理料金・日数【2026年12月】';
const DESCRIPTION =
  'スイッチ2の電源がつかない・画面が真っ暗なときの対処を順番に整理しました。強制終了、15〜30分の充電、ACアダプターの確認と、任天堂の1年保証の条件、修理の日数（到着後10〜14日ほど）と参考価格37,400円、本体の買取価格を掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['switch2 起動しない', 'switch2 電源つかない', 'switch2 電源が入らない', 'switch2 画面 真っ暗', 'switch2 修理 料金'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch2-wont-start/' },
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
const RECHECKED = '2026年12月22日';
const SURUGAYA_JUNK = 'https://www.suruga-ya.jp/feature/kaitori_tokushu/b_hard_junk.html';
const SRC_POLICY = 'https://support.nintendo.com/jp/repair/eula/switch2/repair_policy/index.html';
const SRC_FLOW = 'https://support.nintendo.com/jp/repair/flow/index.html';
const SRC_ONLINE = 'https://support.nintendo.com/jp/repair/online/index.html';
const SRC_US = 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/68483/';
const SRC_REPAIR = 'https://support.nintendo.com/jp/repair/price/switch2/index.html';
const SURUGAYA_SEARCH = 'https://www.suruga-ya.jp/kaitori/search_buy?category=&search_word=';
const SURUGAYA_RULES = 'https://www.suruga-ya.jp/man/hyou/kaitorihin.html';

const yen = (v: number) => `${v.toLocaleString('ja-JP')}円`;
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 任天堂サポート「修理の参考価格 Nintendo Switch 2」本体[BEE-001]（2026-12-22 確認・税込）
const repairs = [
  { symptom: '電源が入らない・画面が止まる・充電ができない・ゲームが読み込めない など', part: 'CPU基板', price: 37400 },
  { symptom: '液晶画面の割れ・映像が正常に出ない・タッチ操作が反応しない など', part: '液晶ユニット', price: 16500 },
  { symptom: 'ゲームカードスロットの破損・USB Type-C端子の不具合・バッテリー交換 など', part: 'CPU基板、液晶ユニット以外の部品', price: 11000 },
  { symptom: 'イヤホンから聞こえない・SDカードが読み込めない・内蔵スピーカーから音が出ない など', part: 'CPU基板、液晶ユニット以外の部品', price: 8250 },
];

// 駿河屋 公式買取検索「Nintendo Switch 2本体」（2026-12-22 12時台）の国内専用モデル
const buys = [
  { name: 'Nintendo Switch 2本体（日本語・国内専用）', price: 37000 },
  { name: '同 マリオカート ワールド セット', price: 38000 },
  { name: '同 Pokemon LEGENDS Z-A Nintendo Switch 2 Edition セット', price: 39000 },
  { name: 'Nintendo Switch 2本体（多言語対応）', price: 60000 },
];

const faqs = [
  { q: '保証期間内なら無料で修理できますか？', a: '任天堂の保証規程では、本体セットは初回設定が行われた日から1年間、正常な使用で発生した故障を無償で修理するとされています。落下・水濡れ・液晶割れや、譲渡された中古品は、1年以内でも有償です（2026年12月22日確認）。' },
  { q: '修理には何日くらいかかりますか？', a: '任天堂サポートでは、修理品が到着してから10〜14日ほどと案内しています。年末年始や夏休みなどの繁忙期は、さらに日数がかかることがあります（2026年12月22日確認）。' },
  { q: 'Switch 2の電源ランプはどこですか？', a: '任天堂（米国）の公式サポートでは、Nintendo Switch 2 本体には電源ランプが無いと案内しています。ドックに置くと映像がテレビに出るため、本体の画面は自動で消えます。画面が消えているだけの場合もあるため、まずドックから外して確認してください。' },
  { q: '強制終了はどうすればよいですか？', a: '同じ公式サポートでは、ACアダプターをコンセントと本体（ドック）の両方から抜いて30秒待ったあと、本体のPOWERボタンを20秒押し続けて離す手順を案内しています。その後ACアダプターをコンセントにつなぎ、本体に直接挿してPOWERボタンを1回押します。' },
  { q: '充電マークが一瞬出て消えます。故障ですか？', a: 'バッテリーがほぼ空の状態でACアダプターを挿すと、画面は消えたままで、画面左上に充電マークが一瞬表示されると案内されています。この場合は、傷みのないSwitch 2のACアダプターで15〜30分以上充電してから電源を入れます。' },
  { q: '初代SwitchのACアダプターで充電できますか？', a: '任天堂（米国）の公式サポートでは、初代SwitchのACアダプター（HAC-002）は本体に直接挿せば充電できますが、Switch 2のドックにつないだ充電やTVモードには使えないと案内しています。純正以外を使う場合は出力54W以上のものとされていますが、任天堂の検証を受けていないため相性の問題が起こり得ます。' },
  { q: '修理と売却はどちらが得ですか？', a: '任天堂の修理参考価格では、「電源が入らない」などのCPU基板の交換は税込37,400円でした。2026年12月22日に駿河屋の公式買取検索で確認した国内専用モデルの本体は37,000円（動く本体の掲載価格）で、修理料金とほぼ同じ金額です。駿河屋の動作不良品の買取リストにSwitch 2の記載はないため（2026年12月22日確認）、修理して使い続けるか、修理後に売るかは修理の見積もりを確認してから判断してください。' },
];

export default function Switch2WontStartPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'Switch 2の電源がつかない・起動しないときの対処', datePublished: '2026-12-07', dateModified: '2026-12-22', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'Switch 2が起動しないとき' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Switch 2の電源がつかない・起動しないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>強制終了と充電の手順、1年保証の条件、修理の料金と日数</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Switch 2の電源が入らないときは、ACアダプターを抜いて30秒待ち、POWERボタンを20秒押して強制終了してから、本体に直接充電して電源を入れ直します。直らない場合は修理の対象です。初回設定から1年以内の自然故障は無償で、保証が切れている場合の参考価格はCPU基板の交換で税込37,400円です。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{RECHECKED}（保証・修理・買取価格は{RECHECKED}、起動の手順は{CHECKED}に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：強制終了→15〜30分の充電→ACアダプターの確認の順に試します</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>まず：</span>本体をドックから外します。Switch 2には電源ランプが無く、ドックに置くと本体の画面は自動で消えます。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>強制終了：</span>ACアダプターを抜いて30秒待ち、POWERボタンを20秒押して離します。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>充電：</span>充電マークが一瞬出る場合はバッテリー切れです。15〜30分以上充電します。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>直らない：</span>初回設定から1年以内なら保証の対象です。保証が切れている場合の修理の参考価格はCPU基板の交換で37,400円。駿河屋の国内専用モデルの買取価格（動く本体）は37,000円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            対処の手順は任天堂（米国）の公式サポート{ext(SRC_US, '「Nintendo Switch 2 System Has No Power, a Blank Screen, or Won\'t Wake Up From Sleep Mode」')}（英語）を当サイトで日本語にまとめたものです。日本の任天堂サポートのよくある質問は、当サイトの環境から{CHECKED}に表示できなかったため、米国版で確認しています。
          </p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />電源が入らないときの手順（任天堂公式サポートの記載）</h2>
          <ol className="space-y-3 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
            <li>本体をドックから外します。</li>
            <li>ACアダプターをコンセントとドック・本体の両方から抜き、30秒そのままにしてACアダプターをリセットします。</li>
            <li>本体のPOWERボタンを20秒押し続けてから離します（強制終了）。</li>
            <li>ACアダプターをコンセントにつなぎ、本体に直接挿します。確認のときは電源タップではなく壁のコンセントに直接つなぐことが推奨されています。</li>
            <li>POWERボタンを1回押します。</li>
          </ol>
          <h3 className="font-bold mt-6 mb-3" style={{ color: 'var(--color-deep-blue)' }}>それでも起動しない場合：充電マークが出るかで分けます</h3>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>画面の状態</th><th>公式サポートの案内</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">真っ暗な画面に充電マークが出る</td><td className="text-sm">傷みのないSwitch 2のACアダプターで15〜30分以上充電。ACアダプターの型番（MOD. NGN-01）と、コードの裂け・接続部のゆるみ・折れなどの傷みを確認。起動したら本体を最新の状態に更新する。</td></tr>
                <tr><td className="font-bold text-sm">充電マークも出ない</td><td className="text-sm">本体の上面と底面にあるもう一方のUSB-C端子で試す。ACアダプターをProコントローラーやドックなど別の任天堂製品につなぎ、充電できるか確認。端子の金属の曲がりなども確認する。</td></tr>
                <tr><td className="font-bold text-sm">上記で直らない</td><td className="text-sm">修理の対象。点検のため、ACアダプターも一緒に送る。</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：任天堂（米国）公式サポート{ext(SRC_US, '（英語）')}（{CHECKED}確認・当サイトで要約）。</p>
        </section>

        <section className="mb-12" id="warranty">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />1年以内なら無償修理の対象か（任天堂の保証規程）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>確認すること</th><th>任天堂の規程の記載</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">本体セットの保証期間</td><td className="text-sm" style={{ whiteSpace: 'normal', minWidth: '13rem' }}>本体の初回設定が初めて行われた日から1年間（任天堂が初回設定日を確認できない場合は購入日から1年間）</td></tr>
                <tr><td className="font-bold text-sm">いつまでに送るか</td><td className="text-sm" style={{ whiteSpace: 'normal', minWidth: '13rem' }}>保証期間中に、修理品が任天堂サービスセンターに到着する必要がある</td></tr>
                <tr><td className="font-bold text-sm">レシートは必要か</td><td className="text-sm" style={{ whiteSpace: 'normal', minWidth: '13rem' }}>本体セットは原則不要。故障の影響などで初回設定日を確認できないときは、提出を求められる場合がある</td></tr>
                <tr><td className="font-bold text-sm">1年以内でも有償になる例</td><td className="text-sm" style={{ whiteSpace: 'normal', minWidth: '13rem' }}>落下・水濡れ・液晶割れ、任天堂製品やライセンス品以外の使用による故障、譲渡された中古品 など</td></tr>
                <tr><td className="font-bold text-sm">修理を断られる例</td><td className="text-sm" style={{ whiteSpace: 'normal', minWidth: '13rem' }}>任天堂以外による分解・改造・修理の跡がある、シリアルナンバーのラベルをはがした跡がある など</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：任天堂{ext(SRC_POLICY, '「修理サービス規程／保証規程：Nintendo Switch 2」')}（{RECHECKED}確認・当サイトで要約）。販売店の延長保証を使う場合は、任天堂へ送る前に販売店へ連絡するよう案内されています。</p>

          <h3 className="font-bold mt-6 mb-3" style={{ color: 'var(--color-deep-blue)' }}>修理にかかる日数と申し込み方</h3>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>日数：</span>修理品の到着後10〜14日ほど。年末年始や夏休みは、さらに日数がかかることがあります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>オンライン申し込み：</span>修理代金が5％割引になります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>送料：</span>保証期間が終わったあとに送る送料は自己負担です。返送の送料は任天堂が負担します。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>持ち込み：</span>任天堂への持ち込みによる修理受付は行われていません。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>データ：</span>修理の内容によっては、本体やmicroSD Expressカードのデータが消える可能性があります。保護シートやカバーは外して送ります。</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：任天堂サポート{ext(SRC_FLOW, '「修理の流れ」')}・{ext(SRC_ONLINE, '「オンライン修理受付」')}（{RECHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="repair">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理の参考価格（任天堂・税込）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>修理・交換箇所</th><th>価格（税込）</th></tr></thead>
              <tbody>
                {repairs.map((r) => (
                  <tr key={r.symptom}>
                    <td className="text-sm">{r.symptom}</td>
                    <td className="text-sm">{r.part}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(r.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：任天堂サポート{ext(SRC_REPAIR, '「修理の参考価格 Nintendo Switch 2」')}本体［BEE-001］（{RECHECKED}確認）。実際の料金は点検後に決まります。</p>
        </section>

        <section className="mb-12" id="price">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />修理料金と買取価格の比較（当サイト調べ）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>本体（駿河屋の記載）</th><th>買取価格</th></tr></thead>
              <tbody>
                {buys.map((b) => (
                  <tr key={b.name}>
                    <td className="font-bold text-sm">{b.name}</td>
                    <td className="font-bold text-sm" style={{ color: 'var(--color-electric-green)' }}>{yen(b.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            「電源が入らない」のCPU基板の交換（37,400円）は、国内専用モデルの本体の買取価格（37,000円）とほぼ同じ金額でした。表の価格は動作する本体の掲載価格で、駿河屋の動作不良品の買取リストには、Switch本体（電源落ち・通電不可は3,000円）とSwitch Lite（3,000円）の記載がありますが、Switch 2の記載はありませんでした（{RECHECKED}確認）。電源が入らないSwitch 2をそのまま売れるかは、申し込む前に買取店に確認してください。
          </p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：駿河屋 公式買取検索{ext(`${SURUGAYA_SEARCH}${encodeURIComponent('Nintendo Switch 2本体')}`, '「Nintendo Switch 2本体」')}（{RECHECKED}確認）・{ext(SURUGAYA_JUNK, '駿河屋 動作不良品買取リスト')}・{ext(SURUGAYA_RULES, '駿河屋 減額基準リスト')}。
          </p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>
            動かない本体の売り方は<Link href="/knowledge/broken/" style={linkStyle}>壊れたゲーム機の買取</Link>、本体の買取価格の詳細は<Link href="/hardware/switch2/" style={linkStyle}>Switch 2の買取価格</Link>で解説しています。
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
            <Link href="/hardware/switch2/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>Switch 2の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>本体・セット別</p>
            </Link>
            <Link href="/knowledge/broken/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>壊れたゲーム機の買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>動かない本体の扱い</p>
            </Link>
            <Link href="/knowledge/repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲーム機の修理</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>メーカー修理と料金</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
