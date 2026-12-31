import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox'

export const metadata: Metadata = {
  title: 'ゲームを売る前にやること10項目｜PS4・PS5・Switchの初期化とデータ消去の手順【2026年12月】',
  description:
    'ゲーム機を売る前に行う準備を10項目のチェックリストにまとめています。PS4・PS5はPlayStation公式サポートの手順（2026年12月30日確認）に沿って、シリアル番号の記録・バックアップ・トロフィーの同期・初期化の順に説明します。',
  keywords: ['ゲーム 売る前にやること', 'PS4 売る前にやること', 'PS4 初期化 売る', '初期化', 'データ消去', 'Switch 初期化', 'PS5 初期化'],
  openGraph: {
    images: ['/og.png'],
    title: 'ゲームを売る前にやること10項目｜PS4・PS5・Switchの初期化とデータ消去の手順【2026年12月】',
    description: 'ゲーム機を売る前に行うべき準備を、10項目のチェックリストで解説します。',
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const checklist = [
  { title: 'セーブデータのバックアップ', description: 'クラウドセーブやUSBストレージにセーブデータをバックアップしてください。初期化後は復元できません。' },
  { title: 'アカウントの連携解除', description: 'ニンテンドーアカウントやPSNアカウントの連携を解除します。解除しないと次のオーナーがアカウントを作れません。' },
  { title: 'ディスク・カートリッジの取り出し', description: '本体内にディスクやカートリッジが入っていないか確認します。入れたまま売ってしまうトラブルが多く発生しています。' },
  { title: '本体の初期化（工場出荷状態に戻す）', description: '本体設定から初期化を実行し、すべてのデータを消去します。個人情報の流出を防ぐため、必ず実施してください。' },
  { title: 'microSD/USBストレージの取り外し', description: 'microSDカードやUSBメモリを本体から取り外します。中にデータが残っている場合は、フォーマットも忘れずに行ってください。' },
  { title: '本体の清掃', description: '本体表面のホコリや指紋を拭き取ります。綿棒やエアダスターで端子やファン周りも清掃すると、査定額が上がることがあります。' },
  { title: '付属品の確認・同梱', description: 'コントローラー、ケーブル、ACアダプター、HDMIケーブルなどの付属品をそろえます。付属品の有無で買取価格が大きく変わります。' },
  { title: '箱・説明書の確認', description: '購入時の箱や説明書があれば同梱してください。箱・説明書がそろっているとプラス査定になる買取店があります（加算の有無と金額は店ごとに異なります）。' },
  { title: '動作確認', description: '電源が入るか、ボタンが正常に動作するか、画面に異常がないか確認します。動作不良がある場合は、事前に申告してください。' },
  { title: '保証書の確認', description: 'メーカー保証期間内の場合は保証書を同梱すると査定額が上がることがあります。購入日が分かるレシートも有効です。' },
];

const resetSteps = [
  {
    console: 'Nintendo Switch',
    steps: [
      '「設定」→「ユーザー」→ニンテンドーアカウントの連携解除',
      'microSDカードの取り外し',
      '「設定」→「本体」→「初期化」→「本体の初期化」',
      '再起動後、初期設定画面が表示されれば完了',
    ],
  },
  {
    console: 'PlayStation 5',
    steps: [
      'セーブデータ・ゲーム・キャプチャーをバックアップする（USBドライブ、またはPS Plusのクラウドストレージ）',
      'トロフィーを手動で同期し、USB機器・ディスク・増設したM.2 SSDを取り外す',
      '機器認証を解除する：［設定］→［ユーザーとアカウント］→［その他］→［コンテンツ共有とオフラインプレイ］→［無効にする］',
      '［設定］→［システム］→［システムソフトウェア］→［初期化］→［PS5を初期化］',
      '初期化すると本体の設定や情報はすべて削除され、元に戻せません。プリインストールの『ASTRO\'s PLAYROOM』はPlayStation Storeから再ダウンロードできます',
    ],
  },
  {
    console: 'PlayStation 4',
    steps: [
      'セーブデータ・ゲーム・キャプチャーをバックアップする（USBストレージ、またはPS Plusのオンラインストレージ）',
      'トロフィーを手動で同期し、USB機器・ディスクを取り外す',
      '機器認証を解除する：［設定］→［アカウント管理］→［いつも使うPS4として登録する］→［登録解除する］',
      '［設定］→［初期化］→［PS4を初期化する］（より確実に消去するため、公式は［クイックフォーマット］ではなく［フルフォーマット］を推奨）',
      '初期化すると本体の設定や情報はすべて削除され、元に戻せません。内蔵HDDを別のPS4に付け替えて使うことはできません（再フォーマットされます）',
    ],
  },
  {
    console: 'Nintendo 3DS',
    steps: [
      '「本体設定」→「その他の設定」→「初期化」→「本体の初期化」',
      'ニンテンドーネットワークIDの解除（ニンテンドーのWebサイトから）',
      'SDカードを取り外してフォーマット',
      '初期化完了後、言語選択画面が表示されれば完了',
    ],
  },
];

const forgotConsequences = [
  { title: 'アカウント連携解除を忘れた場合', description: '次のオーナーがアカウントを登録できず、オンラインサービスが利用できません。場合によっては買取を断られることもあります。' },
  { title: '初期化を忘れた場合', description: '個人情報（名前・メールアドレス・購入履歴・クレジットカード情報など）が流出するリスクがあります。買取業者側で初期化してくれる場合もありますが、ご自身で行うほうが安全です。' },
  { title: 'ディスクを入れたまま売った場合', description: '買取業者によっては返却対応してくれますが、気づかないまま処分されるケースもあります。事前に必ずご確認ください。' },
];

const faqs = [
  { q: 'PS4を売る前に最低限やることは何ですか？', a: 'PlayStation公式サポートは、譲渡・廃棄の前にデータのバックアップと本体の初期化（［設定］→［初期化］→［PS4を初期化する］）を必ず行うよう案内しています。あわせてシリアル番号の記録、USB機器・ディスクの取り外し、トロフィーの手動同期、機器認証の解除（［設定］→［アカウント管理］→［いつも使うPS4として登録する］→［登録解除する］）も挙げられています。初期化は［フルフォーマット］が推奨されています（2026年12月30日・31日確認）。' },
  { q: 'PS4の内蔵HDDを外して新しいPS4で使えますか？', a: 'いいえ。PlayStation公式サポートによると、PS4の内蔵HDDを別の本体に取り付けるとHDDが再フォーマットされ、中のデータはすべて消去されます（2026年12月30日確認）。データはバックアップまたはデータ移行で引き継いでください。' },
  { q: '初期化したらゲームのダウンロード版も消えますか？', a: 'はい、本体内のデータはすべて消去されます。ただしダウンロード版はアカウントに紐づいているため、同じアカウントで別の本体にログインすれば再ダウンロード可能です。' },
  { q: 'アカウント連携解除をしないとどうなりますか？', a: '次のオーナーがアカウントを登録できず、オンラインサービスが利用できなくなります。買取業者によっては連携解除がされていないと買取を断られることもあります。' },
  { q: '初期化の手順が分からない場合はどうすればよいですか？', a: '各メーカーの公式サポートページに詳しい手順が掲載されています。なお、買取ウリエルは初期化されていないゲーム機・ソフトの買取を断ると公式に明記しているため、出張買取の前に初期化を済ませてください。' },
  { q: 'SDカードのデータも消去する必要がありますか？', a: 'はい、SDカードにもセーブデータや写真が保存されている場合があります。売却前にSDカードを取り外すか、フォーマットしてデータを消去してください。' },
  { q: '清掃はどの程度行えばよいですか？', a: '柔らかい布で本体表面のホコリや指紋を拭き取る程度で十分です。端子部分はエアダスターや綿棒で清掃します。水や洗剤は使わないでください。分解清掃は故障の原因になるため、お控えください。' },
  { q: '付属品が一部欠品していても売れますか？', a: 'はい、売れます。ただし欠品している付属品の種類と数に応じて減額されます。特にACアダプターやコントローラーの欠品は大きな減額要因になります。' },
];

export default function PreparationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "ゲームを売る前にやること10項目｜PS4・PS5・Switchの初期化とデータ消去の手順【2026年12月】", "datePublished": "2026-03-15", "dateModified": "2026-12-31", "author": {"@type": "Organization", "name": "ゲーム買取びより編集部", "description": "各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部"}, "publisher": {"@type": "Organization", "name": "ゲーム買取びより"}}) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: '売る前の準備' }]} />

      {/* Hero */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>お役立ち情報</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲームを売る前にやること｜PS4・PS5・Switchの準備ガイド
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            ゲーム機を売る前に行う10項目をチェックリストにまとめています。PS4・PS5の手順はPlayStation公式サポート「PlayStation本体を手放す / 廃棄する」（2026年12月30日確認）に合わせています。Switch・3DSの初期化手順や、準備を忘れた場合のリスクも掲載しています。
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="btn-primary py-2.5 px-6">
              おすすめ買取サービスを見る
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* PS4 summary (official 2026-12-30) */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />PS4を売る前にやること（PlayStation公式の手順）</h2>
          <div className="glass-card p-6" style={{ borderLeft: '4px solid var(--color-electric-green)' }}>
            <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>
              PlayStation公式サポートは、PS4・PS5を他人に譲る・廃棄する前に「データをバックアップし、本体を初期化する」よう案内しています。公式ページに載っている項目を、売る前の順番に並べると次のとおりです（2026年12月30日確認）。
            </p>
            <ol className="space-y-2 text-sm list-decimal pl-5" style={{ color: 'var(--color-text-light)' }}>
              <li><strong style={{ color: 'var(--color-deep-blue)' }}>シリアル番号を記録する</strong>：身元や所有権の証明に役立つ場合があるため、控えて保管します。</li>
              <li><strong style={{ color: 'var(--color-deep-blue)' }}>USB機器を外し、ディスクを取り出す</strong>：残しておきたいものはすべて本体から外します。</li>
              <li><strong style={{ color: 'var(--color-deep-blue)' }}>データをバックアップする</strong>：USBストレージへのバックアップ、またはPS Plusのオンラインストレージへのアップロードが案内されています。</li>
              <li><strong style={{ color: 'var(--color-deep-blue)' }}>新しい本体へ移行する（買い替えの場合）</strong>：両方の本体が手元にあれば、PS4からPS4・PS5へデータを移行できます。</li>
              <li><strong style={{ color: 'var(--color-deep-blue)' }}>トロフィーを手動で同期する</strong>：トロフィーデータが失われないようにするためです。</li>
              <li><strong style={{ color: 'var(--color-deep-blue)' }}>機器認証を解除する</strong>：［設定］→［アカウント管理］→［いつも使うPS4として登録する］→［登録解除する］。購入したコンテンツを使える本体の台数には制限があるため、手放す前に解除するよう案内されています。</li>
              <li><strong style={{ color: 'var(--color-deep-blue)' }}>初期化する</strong>：［設定］→［初期化］→［PS4を初期化する］。より確実にデータを消去するため、［クイックフォーマット］ではなく［フルフォーマット］が推奨されています。削除されたデータは復元できません。</li>
            </ol>
            <p className="text-xs mt-4" style={{ color: 'var(--color-text-light)' }}>
              出典：<a href="https://www.playstation.com/ja-jp/support/hardware/transfer-dispose-console/" target="_blank" rel="noopener noreferrer" className="underline">PlayStationサポート「PlayStation本体を手放す / 廃棄する」</a>（2026年12月30日確認）、<a href="https://www.playstation.com/ja-jp/support/hardware/let-go-of-playstation/" target="_blank" rel="noopener noreferrer" className="underline">同「PlayStation機器を手放す／廃棄するときの注意点」</a>（2026年12月31日確認）。データ移行の手順は<Link href="/knowledge/ps4-data-transfer/" className="underline">PS4のデータ移行の方法</Link>、本体の買取価格は<Link href="/hardware/ps4/" className="underline">PS4の買取相場</Link>をご覧ください。
            </p>
          </div>
        </section>

        {/* Checklist */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />売る前チェックリスト10項目</h2>
          <div className="space-y-4">
            {checklist.map((item, i) => (
              <div key={item.title} className="glass-card p-5 flex items-start gap-4">
                <div className="text-2xl font-black shrink-0" style={{ color: 'var(--color-electric-green)', opacity: 0.3 }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>{item.title}</h3>
                  <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reset Steps by Console */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />機種別 初期化手順</h2>
          <div className="space-y-6">
            {resetSteps.map((console) => (
              <div key={console.console} className="glass-card p-6">
                <h3 className="font-bold text-lg mb-4" style={{ color: 'var(--color-deep-blue)' }}>{console.console}</h3>
                <ol className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
                  {console.steps.map((step, i) => (
                    <li key={i}>
                      <strong style={{ color: 'var(--color-deep-blue)' }}>Step {i + 1}.</strong> {step}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* What happens if you forget */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />準備を忘れた場合のリスク</h2>
          <div className="glass-card p-6" style={{ borderLeft: '4px solid #EF4444' }}>
            <div className="space-y-4">
              {forgotConsequences.map((item) => (
                <div key={item.title} className="p-4 rounded-lg" style={{ background: 'var(--color-bg-alt)' }}>
                  <strong style={{ color: 'var(--color-deep-blue)' }}>{item.title}</strong>
                  <p className="text-sm mt-1" style={{ color: 'var(--color-text-light)' }}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />よくある質問</h2>
          <div>
            {faqs.map((faq, i) => (
              <details key={i} className="faq-item">
                <summary>{faq.q}</summary>
                <div className="faq-answer">{faq.a}</div>
              </details>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: faqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.q,
                  acceptedAnswer: { '@type': 'Answer', text: faq.a },
                })),
              }),
            }}
          />
        </section>

        {/* CTA */}
        <section className="glass-card-dark p-8 text-center">
          <h2 className="text-xl font-extrabold mb-3" style={{ color: '#FFFFFF' }}>
            準備が整いましたら<span style={{ color: 'var(--color-electric-green)' }}>一括査定</span>のご利用をおすすめします
          </h2>
          <p className="text-sm mb-6" style={{ color: '#94A3B8' }}>
            初期化・清掃が完了しましたら、最大20社に一括で査定を依頼し、査定額を比較することをおすすめします。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/" className="btn-primary py-3 px-8">
              おすすめランキングを見る
            </Link>
          </div>
        </section>

        {/* Internal Links */}
        <section className="mt-12">
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>お役立ち情報</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/knowledge/price-guide/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>買取相場ガイド</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>ハード・ソフト別の相場一覧</p>
            </Link>
            <Link href="/knowledge/timing/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>売り時ガイド</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>売却に適した時期</p>
            </Link>
            <Link href="/knowledge/boxless/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>箱なし・付属品なし</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>箱なしでも売れるかを解説</p>
            </Link>
          </div>
        </section>
        <AuthorBox />
      </div>
    </>
  );
}
