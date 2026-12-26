import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = 'PS5が起動しない・電源が入らないときの対処法｜電源ランプの色別と、データが消える／消えない対処の一覧【PlayStation公式 2026年12月6日確認】';
const DESCRIPTION =
  'PS5が起動しないときの対処法を、PlayStation公式サポートと公式ブログの記載で整理しました。電源ランプの色ごとの意味、セーフモードの起動方法、データが消えない対処と消える対処の区別、修理か売却かを判断するための買取価格も掲載しています。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['ps5 起動しない', 'ps5 電源が入らない', 'ps5 セーフモード', 'ps5 電源ランプ 白 点滅', 'ps5 起動しない 修理'],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/ps5-wont-start/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const CHECKED = '2026年12月6日';
const SRC_LIGHT = 'https://www.playstation.com/ja-jp/support/hardware/ps5-ps4-power-indicator-lights/';
const SRC_SAFE = 'https://www.playstation.com/ja-jp/support/hardware/safe-mode-playstation/';
const SRC_CANNOT = 'https://www.playstation.com/ja-jp/support/hardware/cannot-start-playstation-safe-mode/';
const SRC_REPAIR = 'https://www.playstation.com/ja-jp/support/hardware/repairs/';
const SRC_BLOG = 'https://blog.ja.playstation.com/2021/06/09/20210609-ps5-6/';
const GEO_PS5 = 'https://buy.geo-online.co.jp/search/result/?cate_level1=22&word=CFI-2000&sort=3';

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// PlayStation公式サポート「PS5とPS4の電源ランプ」（2026-12-06 確認）
const lights = [
  { color: '無色（消灯）', meaning: '電源オフ', action: '電源コードの接続を確認し、電源ボタンを押します。入らない場合は次の「電源が入らない」の対処へ' },
  { color: '白色に点灯', meaning: '電源オン（正常に起動）', action: '画面が映らない場合はHDMIケーブルの差し直し・別のケーブル・別の端子やテレビを試します' },
  { color: '青色から白色に変化', meaning: '電源オンに移行中', action: '電源を入れた直後に切れてしまう場合は、PlayStation Repairs（故障診断）で手順を確認します' },
  { color: '白色に点滅／青色に点灯または点滅（白に変わらない）', meaning: '本体のエラー（フリーズ）', action: '電源プラグを抜いて3分待ち、差し込んで電源を入れます。続く場合はセーフモードでシステムソフトウェアを再インストール' },
  { color: 'オレンジ色に点灯', meaning: 'レストモード', action: 'USB接続または事前にペアリングしたコントローラーのPSボタンで電源を入れます' },
];

// 公式サポート・公式ブログに記載の対処を、データが消えるかどうかで当サイトが分類
const fixes = [
  { step: '電源コード・HDMIケーブルの接続を確認／差し直す', data: '消えない' },
  { step: '電源タップを使わず壁のコンセントに直接つなぐ・同梱の電源ケーブルか確認する', data: '消えない' },
  { step: '電源コードを抜いてしばらく置く（フリーズ時は3分、セーフモードが起動しない場合は20分）', data: '消えない' },
  { step: '外付けSSDなどの外部ストレージを外す', data: '消えない' },
  { step: '本体内の埃を除去する（上カバーを外し通風孔から掃除機で吸う）', data: '消えない' },
  { step: 'セーフモード：PS5の再起動', data: '消えない' },
  { step: 'セーフモード：映像出力を変更（解像度・HDCPモード）', data: '消えない' },
  { step: 'セーフモード：本体ストレージを修復', data: '消えない（公式に「データは消去されません」）' },
  { step: 'セーフモード：システムソフトウェアをアップデート', data: '消えない' },
  { step: 'セーフモード：キャッシュの消去とデータベースの再構築', data: '消えない（データベース再構築はゲーム・セーブデータが削除されないと記載）' },
  { step: 'セーフモード：設定を初期化', data: '設定のみ初期化（ゲーム・セーブデータなどは消えない）' },
  { step: 'セーフモード：PS5を初期化', data: '消える（すべてのユーザーデータ）' },
  { step: 'セーフモード：PS5を初期化（システムソフトウェアを再インストール）', data: '消える（最終手段）' },
];

const faqs = [
  { q: 'PS5のセーフモードはどうやって起動しますか？', a: '電源ボタンを3秒間長押しして電源を切り、電源が切れたら再び電源ボタンを長押しします。最初のビープ音の7秒後に鳴る2度目のビープ音で手を離し、USBケーブルでコントローラーを接続してPSボタンを押します（PlayStation公式サポートの手順）。' },
  { q: 'セーフモードも起動しない場合はどうすればよいですか？', a: 'PlayStation公式サポートでは、USBケーブル・HDMIケーブル・電源ケーブルのいずれかに問題がある可能性があるとして、別のケーブルを1本ずつ試すよう案内しています。それでも起動しない場合は、ビープ音が鳴るまで電源ボタンを長押しして電源を切り、電源ケーブルを抜いて20分置いてから接続し直します。解決しない場合はPlayStation Repairs（故障診断）から修理を申し込みます。' },
  { q: '電源が勝手に切れるのは故障ですか？', a: 'PlayStation公式の修理受付ページでは、通気性の悪い場所で使うと本体に熱がこもり、冷却が追いつかないときは電源が切れる構造になっていると説明しています。高温な場所や通風孔をふさいだ状態で使っていないかを確認し、しばらく置いてから電源を入れ直すよう案内しています。' },
  { q: '修理に出すとどれくらいかかりますか？', a: '2026年12月6日時点で、PlayStation公式の修理受付ページには、申し込みが多く返却まで最大1か月かかる場合があるとのお知らせが掲載されていました。修理料金は当サイトの「ゲーム機の修理料金と受付状況」でSIEの公式価格をまとめています。' },
  { q: '起動しないPS5は売れますか？', a: '駿河屋の減額基準では、動作不良品のゲーム機は一部の商品のみ買取可能と記載されています。買取店ごとの扱いは当サイトの「壊れたゲーム機でも売れる？」で解説しています。参考として、正常に動くPS5（CFI-2000）のゲオ宅配買取の最高価格は2026年12月6日時点で66,000円でした。' },
];

export default function Ps5WontStartPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'PS5が起動しない・電源が入らないときの対処法', datePublished: '2026-12-06', dateModified: '2026-12-06', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: 'PS5が起動しないとき' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            PS5が起動しない・電源が入らないときの対処法<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>電源ランプの色別と、データが消える／消えない対処の一覧【{CHECKED}確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            PS5が起動しないときは、まず電源ランプの色を見て状態を切り分け、ケーブルの差し直し・電源コードを抜いて置く・セーフモードでの修復の順に試します。PlayStation公式が案内する対処のうち、データが消えるのは「PS5を初期化」の2つだけです。本ページでは公式の記載を、ランプの色別とデータが消えるかどうかで整理しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（PlayStation公式サポート・公式ブログ・修理受付ページを同日に確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：ランプの色を確認し、データが消えない対処から順に試します</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>白く点滅・青のまま：</span>本体のフリーズです。電源プラグを抜いて3分待ってから入れ直します。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>白く点灯なのに映らない：</span>本体は起動しています。HDMIケーブル・テレビ側を確認します。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>改善しない：</span>セーフモードで「本体ストレージを修復」「データベースを再構築」など、データが消えない項目から試します。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>セーフモードも起動しない：</span>ケーブルを1本ずつ交換し、電源ケーブルを抜いて20分置きます。それでも駄目なら修理の申し込みです。</li>
          </ul>
        </section>

        <section className="mb-12" id="lights">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />電源ランプの色で状態を切り分ける</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>電源ランプ</th><th>意味</th><th>対処</th></tr></thead>
              <tbody>
                {lights.map((r) => (
                  <tr key={r.color}>
                    <td className="font-bold text-sm">{r.color}</td>
                    <td className="text-sm">{r.meaning}</td>
                    <td className="text-sm">{r.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_LIGHT, 'PlayStation公式サポート「PS5とPS4の電源ランプ」')}・{ext(SRC_BLOG, 'PlayStation公式ブログ「PS5で困ったときに試しておきたい対処法」（2025年12月17日現在の情報）')}（{CHECKED}確認）。
          </p>
        </section>

        <section className="mb-12" id="fixes">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />公式の対処法と、データが消えるかどうか</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>対処</th><th>ゲーム・セーブデータ</th></tr></thead>
              <tbody>
                {fixes.map((r) => (
                  <tr key={r.step}>
                    <td className="text-sm">{r.step}</td>
                    <td className="font-bold text-sm" style={{ color: r.data.startsWith('消える') ? '#DC2626' : 'var(--color-deep-blue)' }}>{r.data}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>
            出典：{ext(SRC_SAFE, 'PlayStation公式サポート「PS5／PS4のセーフモード」')}・{ext(SRC_REPAIR, 'オンライン修理受付サービス（症状から探す「電源が入らない／勝手に切れる」）')}・{ext(SRC_CANNOT, 'セーフモードのトラブルシューティング')}（{CHECKED}確認）。対処は各ページに分かれて掲載されており、本表は当サイトがデータの扱いで分類して1表にしたものです。データが消える項目を選ぶ前に、USBドライブやクラウドストレージにバックアップしてください。
          </p>
          <div className="glass-card p-6 mt-6">
            <h3 className="font-bold mb-3" style={{ color: 'var(--color-deep-blue)' }}>セーフモードの起動方法</h3>
            <ol className="space-y-2 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
              <li>電源ボタンを3秒間長押しして本体の電源を切ります（電源ランプがしばらく点滅してから消えます）。</li>
              <li>電源が切れたら、電源ボタンを再び長押しします。最初のビープ音の7秒後に鳴る2度目のビープ音で手を離します。</li>
              <li>USBケーブルでコントローラーを接続し、コントローラーのPSボタンを押します。</li>
            </ol>
          </div>
        </section>

        <section className="mb-12" id="repair-or-sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />直らないときは修理か売却か</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>修理：</span>PlayStation公式の修理受付ページには、{CHECKED}時点で「返却までに最大1ヶ月かかる場合がある」とのお知らせが出ていました。料金は<Link href="/knowledge/repair/" style={linkStyle}>ゲーム機の修理料金と受付状況</Link>にまとめています。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>売却：</span>駿河屋の減額基準では、動作不良品のゲーム機は一部の商品のみ買取可能とされています（{ext('https://www.suruga-ya.jp/man/hyou/kaitorihin.html', '駿河屋 減額基準リスト')}）。買取店ごとの扱いは<Link href="/knowledge/broken/" style={linkStyle}>壊れたゲーム機でも売れる？</Link>をご覧ください。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>判断の目安：</span>正常に動くPS5（CFI-2000）のゲオ宅配買取の最高価格は66,000円、デジタル・エディション（CFI-2000）は59,000円でした（{ext(GEO_PS5, 'ゲオ 買取価格検索')}・{CHECKED}確認）。直れば売れる金額の目安として、修理料金と比べる材料になります。</li>
          </ul>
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
            <Link href="/knowledge/repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>ゲーム機の修理料金</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>任天堂・SIEの公式価格</p>
            </Link>
            <Link href="/knowledge/broken/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>壊れたゲーム機の買取</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>ジャンク品の扱い</p>
            </Link>
            <Link href="/knowledge/ps5-lifespan/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>PS5の寿命</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>買い替え・売り時の目安</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
