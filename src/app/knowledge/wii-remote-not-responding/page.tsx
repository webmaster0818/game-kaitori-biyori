import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "Wiiリモコンが反応しないときの対処｜シンクロのやり直し・ポインター・買取価格【2026年12月】";
const DESCRIPTION = "Wiiリモコンが反応しないときの対処を、任天堂のQ&Aと取扱説明書で整理しました。電池とシンクロ（ホーム登録）のやり直し、ポインターが出ない・振っても反応しない場合の確認と、Wiiリモコンプラスの買取価格を掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["wiiリモコン 反応しない", "wiiリモコン シンクロ", "wiiリモコン 点滅", "wiiリモコン ポインター 出ない", "wiiリモコン 買取"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/wii-remote-not-responding/' },
  openGraph: {
    images: ['/og.png'],
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'ja_JP',
    siteName: 'ゲーム買取びより',
  },
};

const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const muted = { color: 'var(--color-text-light)' } as const;
const strong = { color: 'var(--color-deep-blue)' } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

const faqs = [
  { q: "Wiiリモコンのランプが点滅して消えてしまいます。", a: "ホーム登録ができていない可能性があります。リモコンのシンクロボタンを押し、点滅している間にWii本体のシンクロボタンを押します。電池の残量が少ない場合は、2本とも交換します。" },
  { q: "Wii本体のシンクロボタンはどこにありますか？", a: "SDカードスロットのカバーの中にあります。リモコン側は、電池カバーを外した中にあります。" },
  { q: "ボタンは効くのにポインターが動きません。", a: "センサーバーのプラグが奥まで差し込まれているか、前に物がないか、1〜3mの距離で使っているかを確かめます。窓からの日光や白熱球の光、光沢のあるテーブルへの映り込みも原因になります。" },
  { q: "Wiiリモコンはまだ修理できますか？", a: "任天堂はWii本体の修理の受付を終了しています。周辺機器も受付が終わっている場合があるため、事前に任天堂の窓口で確認してください。" },
  { q: "Wiiリモコンはいくらで売れますか？", a: "Wiiリモコンプラスは、駿河屋の公式買取検索でシロ1,600円、クロ1,400円、クッパ5,800円などでした（2026年12月26日確認）。2006年発売の白いWiiリモコンは見積もりです。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Wiiリモコンが反応しないときの対処", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "Wiiリモコンが反応しないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Wiiリモコンが反応しないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>電池、シンクロ、ポインターの確認と買取価格【2026年12月26日確認】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Wiiリモコンが反応しないときは、本体の電源を切ってACアダプタを抜き、リモコンの電池を外して1分以上待ってから、電池とセンサーバーを確かめます。ランプがつかない場合や点滅を繰り返す場合は、本体とリモコンのシンクロボタンでホーム登録をやり直します。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月26日（仕様・買取価格は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>ランプがつくかどうかで、試すことが変わります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>ランプがつかない・点滅する：</span>電池を交換し、シンクロボタンでホーム登録をやり直します。</li>
            <li>・<span className="font-bold" style={strong}>ポインターが出ない：</span>センサーバーの差し込み、距離、窓や照明の光を確かめます。</li>
            <li>・<span className="font-bold" style={strong}>振っても反応しない：</span>落下などの衝撃で起こることがあります。</li>
            <li>・<span className="font-bold" style={strong}>買い替えて売る場合：</span>Wiiリモコンプラスは、アオ・シロ・クロ・ピンクが1,300円〜1,700円、キャラクターのデザインが2,200円〜5,800円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>買取価格は付属品・状態による減額前の掲載価格で、実際の金額とは異なる場合があります。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="type">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />症状から見る、最初に試すこと</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>症状</th><th>考えられる原因</th><th>最初に試すこと</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ボタンを押してもランプがつかない・点滅を繰り返す"}</td><td className="text-sm">{"電池、本体への登録"}</td><td className="text-sm">{"電池を2本とも交換し、ホーム登録をやり直す"}</td></tr>
                <tr><td className="font-bold text-sm">{"ボタンは効くが、ポインターが出ない・安定しない"}</td><td className="text-sm">{"センサーバー、距離、光の映り込み"}</td><td className="text-sm">{"センサーバーの差し込みと位置を直し、1〜3mの距離で使う"}</td></tr>
                <tr><td className="font-bold text-sm">{"ボタンは効くが、振っても反応しない"}</td><td className="text-sm">{"落下などの強い衝撃、持ち方"}</td><td className="text-sm">{"持ち方を確かめ、任天堂の案内にある対処を試す"}</td></tr>
                <tr><td className="font-bold text-sm">{"ソフトの途中で操作がずれる"}</td><td className="text-sm">{"Wiiモーションプラスの補正"}</td><td className="text-sm">{"ボタン側を下にして、水平な場所に数秒間置く"}</td></tr>
                <tr><td className="font-bold text-sm">{"振動しない・音が出ない"}</td><td className="text-sm">{"HOMEボタンメニューの設定"}</td><td className="text-sm">{"振動設定を「ON」にし、音量を上げる"}</td></tr>
                <tr><td className="font-bold text-sm">{"反応が遅い"}</td><td className="text-sm">{"テレビ側の画像処理"}</td><td className="text-sm">{"故障ではない"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/wii/q_and_a/015.html', '任天堂「Wiiリモコンが反応しなくなったのですが？」')}、{ext('https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/MAA-RVL-A-PN-JPN.pdf', 'Wiiリモコンプラス 取扱説明書')}、{ext('https://www.nintendo.co.jp/wii/support/pdf/wiimanual_functions.pdf', 'Wii取扱説明書 機能編')}（2026年12月26日確認）。任天堂の3つの資料を、当サイトで症状別にまとめました。</p>
        </section>
        <section className="mb-12" id="reset">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />まったく反応しないときの手順（任天堂の案内順）</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. 本体の電源を切る：</span>Wii本体の電源ボタンを4秒以上押し続け、電源ランプが赤くなったことを確かめて、ACアダプタをコンセントから抜きます。</li>
            <li><span className="font-bold" style={strong}>2. リモコンの電池を外す：</span>Wiiリモコンの電池を外し、1分以上待ちます。</li>
            <li><span className="font-bold" style={strong}>3. センサーバーを確かめる：</span>プラグをWii本体の奥まで差し込みます。センサーバーの前に物がある場合は取り除きます。</li>
            <li><span className="font-bold" style={strong}>4. 電源と電池を戻す：</span>ACアダプタを差して電源を入れ、リモコンに電池を入れます。残量が少ない場合は、2本とも新しい電池にします。</li>
            <li><span className="font-bold" style={strong}>5. 感度を調整する：</span>Wiiオプションの感度調整を行い、センサーバーから約1〜3mの距離で使います。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/wii/q_and_a/015.html', '任天堂「Wiiリモコンが反応しなくなったのですが？」')}（2026年12月26日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            Wiiリモコンプラスの取扱説明書では、ACアダプターを抜いたあと、約2分待ってから差し直すよう案内されています。電池は単3形アルカリ乾電池を2本使います。充電式は、単3形のニッケル水素電池に限って使えます。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/MAA-RVL-A-PN-JPN.pdf', 'Wiiリモコンプラス 取扱説明書')}、{ext('https://www.nintendo.co.jp/wii/q_and_a/011.html', '任天堂「Wiiリモコンで使える電池は？」')}（2026年12月26日確認）。</p>
        </section>
        <section className="mb-12" id="sync">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ランプが点滅するときのホーム登録（シンクロ）</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. Wii本体の電源を入れる：</span>登録していないリモコンの電源ボタンでは、本体の電源を入れられません。本体の電源ボタンを押します。</li>
            <li><span className="font-bold" style={strong}>2. カバーを開ける：</span>Wii本体のSDカードスロットカバーを開け、Wiiリモコンの電池カバーを外します。</li>
            <li><span className="font-bold" style={strong}>3. リモコンのシンクロボタンを押す：</span>プレイヤーインジケータが点滅します。点滅し始めたら、リモコンのシンクロボタンはもう押しません。</li>
            <li><span className="font-bold" style={strong}>4. 本体のシンクロボタンを押す：</span>リモコンのランプが点滅している間に押します。点滅から点灯に変わると、登録は完了です。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/wii/q_and_a/015.html', '任天堂「Wiiリモコンが反応しなくなったのですが？」')}（2026年12月26日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>10秒以上押さない：</span>Wii本体のシンクロボタンを10秒以上押すと、ホーム登録されているすべてのWiiリモコンの登録が消去されます。</li>
            <li>・<span className="font-bold" style={strong}>中古で手に入れたリモコン：</span>ほかの本体で使っていたリモコンは、使う本体であらためて登録する必要があります。</li>
            <li>・<span className="font-bold" style={strong}>Wii Uの場合：</span>Wii U本体のシンクロボタンを押したあと、画面の案内に従って登録します。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/wii/q_and_a/015.html', '任天堂「Wiiリモコンが反応しなくなったのですが？」')}、{ext('https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/MAA-RVL-A-PN-JPN.pdf', 'Wiiリモコンプラス 取扱説明書')}（2026年12月26日確認）。</p>
        </section>
        <section className="mb-12" id="pointer">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ポインターが出ない・安定しないとき</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>窓からの光：</span>テレビの背後に日光が差し込む窓がある場合は、カーテンを閉めます。</li>
            <li>・<span className="font-bold" style={strong}>照明：</span>テレビの近くに白熱球などの照明器具がある場合は消します。</li>
            <li>・<span className="font-bold" style={strong}>映り込み：</span>感度調整の画面で、点滅する点が3つ以上、または0〜1つしか出ない場合は、光沢のあるテーブルなどにセンサーバーが映り込んでいる可能性があります。テーブルに布をかけて防ぎます。</li>
            <li>・<span className="font-bold" style={strong}>距離：</span>点が1つになったり2つになったりする場合は、約1〜3mの距離で使うか、感度を調整します。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/wii/q_and_a/004.html', '任天堂「センサーバー設置の注意点は？」')}、{ext('https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/MAA-RVL-A-PN-JPN.pdf', 'Wiiリモコンプラス 取扱説明書')}、{ext('https://www.nintendo.co.jp/wii/support/pdf/wiimanual_functions.pdf', 'Wii取扱説明書 機能編')}（2026年12月26日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            ボタンは効くのに振っても反応しない症状は、落下などの衝撃でまれに起こると任天堂は説明しています。この場合は、手のひらでWiiリモコンを叩くと改善することがあるとして、図で方法を案内しています。力の加え方は、任天堂のページの図で確かめてから行ってください。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/wii/q_and_a/015.html', '任天堂「Wiiリモコンが反応しなくなったのですが？」')}（2026年12月26日確認）。</p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />直らない場合の相談先と、Wiiリモコンの買取価格</h2>
          <p className="text-sm mt-4" style={muted}>
            任天堂は、上の方法で直らない場合はサービスセンターに問い合わせるよう案内しています。一方で、Wii本体の修理の受付は終了しており、周辺機器も受付が終わっている場合があるため、修理に出す前に確認するよう書かれています。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.nintendo.co.jp/wii/q_and_a/015.html', '任天堂「Wiiリモコンが反応しなくなったのですが？」')}、{ext('https://support.nintendo.com/jp/repair/syuryou.html', '任天堂サポート「修理の受付が終了した商品」')}（2026年12月26日確認）。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>Wiiリモコンプラスの種類</th><th>駿河屋の買取価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"クッパ"}</td><td className="text-sm">{"5,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"キノピオ"}</td><td className="text-sm">{"5,100円"}</td></tr>
                <tr><td className="font-bold text-sm">{"2個セット（RVL-A-WR01）"}</td><td className="text-sm">{"3,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゴールド"}</td><td className="text-sm">{"3,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ピーチ"}</td><td className="text-sm">{"2,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ヨッシー"}</td><td className="text-sm">{"2,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ルイージ"}</td><td className="text-sm">{"2,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"マリオ"}</td><td className="text-sm">{"2,200円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アオ"}</td><td className="text-sm">{"1,700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"シロ"}</td><td className="text-sm">{"1,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"クロ"}</td><td className="text-sm">{"1,400円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ピンク"}</td><td className="text-sm">{"1,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"アカ"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"2006年発売のWiiリモコン 白（RVL-A-CW）"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=Wii%E3%83%AA%E3%83%A2%E3%82%B3%E3%83%B3%E3%83%97%E3%83%A9%E3%82%B9&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「Wiiリモコンプラス」')}、{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=RVL-A-CW&rankBy=purchase_price(int):descending', '「RVL-A-CW」')}（2026年12月26日確認）。動作する品の掲載価格です。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>キャラクターのデザイン：</span>クッパは5,800円、キノピオは5,100円で、無地のシロ（1,600円）の3倍以上でした。</li>
            <li>・<span className="font-bold" style={strong}>プラスかどうか：</span>「Wiiリモコンプラス」は型名がRVL-036で、Wiiモーションプラスの機能が入っています。2006年発売の白いWiiリモコンは、価格の掲載がなく見積もりでした。</li>
            <li>・<span className="font-bold" style={strong}>反応しないものを売る場合：</span>確認した検索結果に、反応しないWiiリモコンの買取価格はありませんでした。症状を申告し、値段が付かない場合の返送や処分の扱いを先に確かめます。</li>
            <li>・<span className="font-bold" style={strong}>売る前：</span>乾電池を抜き、ジャケットとストラップをそろえます。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/search_buy?category=2&search_word=Wii%E3%83%AA%E3%83%A2%E3%82%B3%E3%83%B3%E3%83%97%E3%83%A9%E3%82%B9&rankBy=purchase_price(int):descending', '駿河屋 公式買取検索「Wiiリモコンプラス」')}、{ext('https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/MAA-RVL-A-PN-JPN.pdf', 'Wiiリモコンプラス 取扱説明書')}（2026年12月26日確認）。3番目と4番目は当サイトの補足です。</p>
          <p className="text-sm mt-4" style={muted}>
            処分する場合の出し方は、<Link href="/knowledge/controller-disposal/" style={linkStyle}>ゲームコントローラーの捨て方</Link>にまとめています。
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
          <h3 className="font-bold mb-4" style={strong}>関連記事</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/knowledge/wii-repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiの修理と症状別の確認</p>
              <p className="text-xs" style={muted}>映らない・音が出ないとき</p>
            </Link>
            <Link href="/knowledge/wii-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiの付属品一覧</p>
              <p className="text-xs" style={muted}>セット内容と付属品の価格</p>
            </Link>
            <Link href="/hardware/wii/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Wiiの買取価格</p>
              <p className="text-xs" style={muted}>本体の種類別の相場</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
