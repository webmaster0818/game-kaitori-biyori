import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import GeoTakuhaiNotice from '@/components/GeoTakuhaiNotice';

const TITLE = "Switchがテレビに映らないときの対処｜確認の順番とランプの見方・ドック修理3,300円【2026年12月】";
const DESCRIPTION = "Switchがテレビに映らないときの確認手順を、任天堂公式の案内で整理しました。ドックの端子の位置、ランプの意味、Switch 2で必要な電源とケーブル、ドックの修理料金を2026年12月17日に確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["switch テレビに映らない", "スイッチ テレビ 映らない", "switch ドック 映らない", "switch2 テレビに映らない", "switch ドック 修理"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/switch-tv-no-display/' },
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
  { q: "Switchがテレビに映らないときは最初に何をすればよいですか？", a: "テレビの電源を切ってドックのケーブルをすべて抜き、ACアダプターをコンセントからも抜いて30秒以上待ちます。その後、電源タップや分配器を使わずに直接つなぎ直してください。" },
  { q: "Switch Liteはテレビに映せますか？", a: "映せません。Switch LiteはTVモードに対応しておらず、ドックに差し込むこともできません。" },
  { q: "初代のドックやACアダプターをSwitch 2で使えますか？", a: "初代のドックはSwitch 2では使用できません。初代のACアダプターは、Switch 2の本体に直接つなぐ充電には使えますが、Switch 2のドックでは電力が足りません。" },
  { q: "ドックの修理料金はいくらですか？", a: "任天堂の参考価格では、「TVに映像が出ない」場合、通常モデルのドックが3,300円、有機ELモデルのドックが3,960円、Switch 2のドックが6,930円です（2026年12月17日確認・税込）。" },
  { q: "修理には何を送ればよいですか？", a: "任天堂は、改善しない場合は本体・ドック・HDMIケーブル・ACアダプターを任天堂サービスセンターへ送るよう案内しています。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Switchがテレビに映らないときの対処とドックの修理料金", datePublished: '2026-12-17', dateModified: '2026-12-17', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "Switchがテレビに映らないとき" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            Switchがテレビに映らないときの対処<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>確認する順番、ランプの意味、Switch 2との違い、ドックの修理料金【2026年12月17日確認】</span>
          </h1>
          <GeoTakuhaiNotice />
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            Switchがテレビに映らないときは、ドックのケーブルをすべて抜いて30秒以上待ち、ACアダプターはコンセントへ、HDMIケーブルはテレビへ直接つなぎ直します。別のドックで映る場合はドックの不具合が考えられ、修理の参考価格は3,300円（有機ELモデル用は3,960円、Switch 2用は6,930円）です。Switch LiteはTVモードに対応していません。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月17日（手順・料金は同日に各社の公式ページで確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>ケーブルを30秒以上抜いてからつなぎ直し、部品を替えて原因を絞ります</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>最初に試すこと：</span>ドックのケーブルをすべて抜き、電源タップや分配器を使わずにつなぎ直します。</li>
            <li>・<span className="font-bold" style={strong}>端子の位置：</span>HDMIは、有機ELモデルのドックが中央、通常モデルのドックが一番下です。</li>
            <li>・<span className="font-bold" style={strong}>Switch 2：</span>初代のACアダプターではドックの電力が足りません。54W以上の電源が必要です。</li>
            <li>・<span className="font-bold" style={strong}>修理料金：</span>ドックは3,300〜6,930円です。通常モデルとSwitch 2では、新品のドックセットの半額以下でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>修理料金は参考価格で、交換箇所によって変わります。買取価格は付属品・状態による減額前の金額で、査定額を保証するものではありません。申し込みの直前に公式ページでご確認ください。</p>
        </section>

        <section className="mb-12" id="steps">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />テレビに映らないときに確認する手順</h2>
          <ol className="space-y-2 text-sm mt-4" style={muted}>
            <li><span className="font-bold" style={strong}>1. テレビの電源を切り、ケーブルを外す：</span>ドックからすべてのケーブルを抜き、ACアダプターはコンセントからも抜いて30秒以上待ちます。</li>
            <li><span className="font-bold" style={strong}>2. 本体だけで起動するか確かめる：</span>ACアダプターを本体に直接つないで電源を入れ、本体を更新します。起動しない場合は<Link href="/knowledge/switch-wont-start/" style={linkStyle}>電源が入らないときの対処</Link>に進みます。</li>
            <li><span className="font-bold" style={strong}>3. 純正品か、破損がないかを確かめる：</span>ACアダプターはHAC-002、ドックはHAC-007かHEG-007です。コードの破れや端子のゆるみも確認します。</li>
            <li><span className="font-bold" style={strong}>4. 直接つなぎ直す：</span>ACアダプターは電源タップを使わずコンセントへ、HDMIケーブルは分配器やサウンドバーを通さずテレビへつなぎます。</li>
            <li><span className="font-bold" style={strong}>5. 本体を差し込む：</span>カバーを外し、本体の画面がドックの前面と同じ向きになるように、奥まで差し込みます。</li>
            <li><span className="font-bold" style={strong}>6. 入力と部品を替えて試す：</span>テレビの入力切換、本体のテレビ解像度の設定、別のHDMI端子・ケーブル・テレビ・ドックの順に試します。</li>
          </ol>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22264/', '任天堂（米国）サポート「Blank screen or no image displayed on the TV with Nintendo Switch」')}、{ext('https://support.nintendo.com/jp/switch/playmode/index.html', '任天堂「プレイモードと接続方法」')}（2026年12月17日確認）。英語の案内を当サイトで要約しています。任天堂の日本語のよくあるご質問は、当サイトの環境では表示できなかったため引用していません。</p>
          <p className="text-sm mt-4" style={muted}>
            任天堂の日本のページでも、TVモードは電力を多く消費するため、たこ足配線を使わず直接コンセントに差し込むよう案内しています。改善する可能性が高い順に並べた対処の動画も、同じページに掲載されています。
          </p>
        </section>
        <section className="mb-12" id="port">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />機種で異なるドックの端子の位置</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th></th><th>有機ELモデルのドック（HEG-007）</th><th>通常モデルのドック（HAC-007）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ACアダプターの端子"}</td><td className="text-sm">{"一番上"}</td><td className="text-sm">{"一番上"}</td></tr>
                <tr><td className="font-bold text-sm">{"HDMIケーブルの端子"}</td><td className="text-sm">{"中央"}</td><td className="text-sm">{"一番下"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/switch/playmode/index.html', '任天堂「プレイモードと接続方法」')}（2026年12月17日確認）。</p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ドックの組み合わせ：</span>有機ELモデルと通常モデルは、互いのドックを使用できます。</li>
            <li>・<span className="font-bold" style={strong}>Switch Lite：</span>TVモードに対応していないため、テレビには映せません。</li>
            <li>・<span className="font-bold" style={strong}>Joy-Con：</span>本体に取り付けたままドックに差すと操作できなくなります。取り外してから差し込みます。</li>
          </ul>
        </section>
        <section className="mb-12" id="sign">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ランプと表示で分かること</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>状態</th><th>意味・対応</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"ドックのTV出力ランプが緑色に点灯したまま"}</td><td className="text-sm">{"テレビに映像を出力している状態です。テレビ側の入力切換やHDMI端子を確認します"}</td></tr>
                <tr><td className="font-bold text-sm">{"差し込んだときに一瞬だけ点灯する"}</td><td className="text-sm">{"正常な動作です。充電中を示すものではありません"}</td></tr>
                <tr><td className="font-bold text-sm">{"ランプが点滅し続ける"}</td><td className="text-sm">{"本体の更新と再起動、ACアダプターのリセットを行い、可能であれば別のドックで試します"}</td></tr>
                <tr><td className="font-bold text-sm">{"「付属のACアダプターを使ってください」という内容の表示が出る"}</td><td className="text-sm">{"ACアダプターとドックが純正品かを確かめ、本体を更新します。別のアダプター、別のドックの順に試します"}</td></tr>
                <tr><td className="font-bold text-sm">{"別のドックなら映る"}</td><td className="text-sm">{"元のドックの不具合の可能性があり、ドックだけを修理します"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22622/', '任天堂（米国）サポート「TV Output LED on the Nintendo Switch Dock is Flashing」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/28186/', '任天堂（米国）サポート「Error Message: Could Not Connect to the TV」')}、{ext('https://support.nintendo.com/jp/switch/power/index.html', '任天堂「充電のしかた」')}（2026年12月17日確認）。英語の案内を当サイトで要約しています。任天堂の日本語のよくあるご質問は、当サイトの環境では表示できなかったため引用していません。</p>
        </section>
        <section className="mb-12" id="switch2">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Switch 2がテレビに映らない場合</h2>
          <p className="text-sm mt-4" style={muted}>
            Switch 2は、初代Switchと使える部品が異なります。初代のACアダプター（HAC-002）は本体に直接つなぐ充電には使えますが、Switch 2のドックでは電力が足りません。
          </p>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>ACアダプター：</span>付属品（NGN-01）の使用が勧められています。別の電源を使う場合は54W以上が必要です。</li>
            <li>・<span className="font-bold" style={strong}>HDMIケーブル：</span>「ウルトラハイスピード」と表示されたものを使います。</li>
            <li>・<span className="font-bold" style={strong}>端子の確認：</span>本体の下側と上側のUSB Type-C端子の両方で、充電できるかを確かめます。</li>
            <li>・<span className="font-bold" style={strong}>テレビの設定：</span>映らない場合は、テレビの可変リフレッシュレート（VRR）をオフにして試します。</li>
            <li>・<span className="font-bold" style={strong}>ドックの互換性：</span>初代Switchのドックは、Switch 2では使用できません。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/68305/', '任天堂（米国）サポート「No video output to TV in TV Mode on Nintendo Switch 2」')}、{ext('https://en-americas-support.nintendo.com/app/answers/detail/a_id/22622/', '任天堂（米国）サポート「TV Output LED on the Nintendo Switch Dock is Flashing」')}（2026年12月17日確認）。</p>
        </section>
        <section className="mb-12" id="fee">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />ドックの修理と買い替え・売却の比較（2026年12月17日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th></th><th>有機ELモデルのドック</th><th>通常モデルのドック</th><th>Switch 2のドック</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"修理（TVに映像が出ない）"}</td><td className="text-sm">{"3,960円"}</td><td className="text-sm">{"3,300円"}</td><td className="text-sm">{"6,930円"}</td></tr>
                <tr><td className="font-bold text-sm">{"カバーの破損"}</td><td className="text-sm">{"550円"}</td><td className="text-sm">{"330円"}</td><td className="text-sm">{"880円"}</td></tr>
                <tr><td className="font-bold text-sm">{"新品のドックセット（希望小売価格）"}</td><td className="text-sm">{"－"}</td><td className="text-sm">{"9,878円"}</td><td className="text-sm">{"14,980円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ゲオ宅配の買取価格（ドック単品）"}</td><td className="text-sm">{"300円"}</td><td className="text-sm">{"検索で表示なし"}</td><td className="text-sm">{"3,500円"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://support.nintendo.com/jp/repair/price/switch/index.html', '任天堂「修理の参考価格 Nintendo Switch」')}、{ext('https://support.nintendo.com/jp/repair/price/switch2/index.html', '任天堂「修理の参考価格 Nintendo Switch 2」')}、{ext('https://www.nintendo.com/jp/hardware/switch/accessories/index.html', '任天堂「周辺機器（Nintendo Switch）」')}、{ext('https://www.nintendo.com/jp/hardware/switch2/accessories/index.html', '同（Nintendo Switch 2）')}、{ext('https://buy.geo-online.co.jp/search/result/?sort=3&word=Switch%20%E3%83%89%E3%83%83%E3%82%AF', 'ゲオ宅配買取の買取価格検索')}（2026年12月17日確認・税込）。ドックセットにはACアダプターとHDMIケーブルが含まれます。</p>
          <p className="text-sm mt-4" style={muted}>
            ドックが原因であれば、修理は3,300〜6,930円です。通常モデルとSwitch 2では、新品のドックセットの半額以下でした。原因が分からない場合、任天堂は本体・ドック・HDMIケーブル・ACアダプターをそろえて送るよう案内しています。
          </p>
          <p className="text-sm mt-4" style={muted}>
            任天堂は、2026年12月16日以降にサービスセンターへ到着した修理品を、2027年1月5日以降に順次返却すると案内しています。年末年始に使う予定がある場合は、返却の時期も含めて判断してください。
          </p>
        </section>
        <section className="mb-12" id="sell">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />テレビに映らないSwitchを売る場合</h2>
          <p className="text-sm mt-4" style={muted}>
            本体の画面で問題なく遊べるかどうかを、先に確かめてください。別のドックで映る場合、不具合があるのはドックで、本体は動作品として査定を受けられる可能性があります。ドックを付けずに売ると付属品の欠品になるため、修理の3,300〜3,960円と減額の幅を比べて判断します。
          </p>
          <p className="text-sm mt-4" style={muted}>
            別のドックでも映らない場合は、本体の端子や基板の不具合が考えられます。申し込みの際に「TVモードで映らない」と伝えてください。ゲオ宅配は、ジャンク品のSwitchを5,000円、有機ELモデルを8,000円と掲載しています（{ext('https://buy.geo-online.co.jp/buyhard/', 'ゲオ宅配買取「動かないゲーム機本体」')}・2026年11月30日時点の価格）。
          </p>
          <p className="text-sm mt-4" style={muted}>
            付属品の内容は<Link href="/knowledge/switch-accessories/" style={linkStyle}>Switchの付属品</Link>、動作品の価格は<Link href="/hardware/switch/" style={linkStyle}>Switch本体の買取</Link>をご覧ください。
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
            <Link href="/knowledge/switch-wont-start/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchの電源が入らないとき</p>
              <p className="text-xs" style={muted}>充電の表示の有無で分かれる手順</p>
            </Link>
            <Link href="/knowledge/switch-accessories/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>Switchの付属品</p>
              <p className="text-xs" style={muted}>欠品の確認と付属品の価格</p>
            </Link>
            <Link href="/knowledge/repair/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲーム機の修理料金</p>
              <p className="text-xs" style={muted}>任天堂・SIEの参考価格と受付状況</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
