import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "ゲームのコントローラーの捨て方は何ごみ？12自治体の分別とPS5・PS4・ジョイコンの出し方【2026年12月】";
const DESCRIPTION = "ゲームのコントローラーの捨て方を、練馬区・静岡市・横浜市など12自治体の公式の分別表で確認しました。小型家電が7自治体、不燃ごみが2自治体です。PS5・PS4・ジョイコンなど機種別の出し方と買取価格もまとめています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["コントローラー 捨て方", "ゲーム コントローラー 捨て方", "ps4 コントローラー 捨て方", "switch コントローラー 捨て方", "コントローラー 何ゴミ", "ps5 コントローラー 捨て方", "ジョイコン 捨て方"],
  alternates: { canonical: 'https://gamekaitori-biyori.com/knowledge/controller-disposal/' },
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
  { q: "ゲームのコントローラーは何ごみですか？", a: "自治体によって異なります。品名に「コントローラー」を載せている12自治体の公式の分別表を確認したところ（2026年12月16日・27日）、7自治体が小型家電、練馬区・釧路市の2自治体が不燃ごみでした。横浜市は燃やすごみ（小型家電回収ボックスも利用可）、川崎市は小物金属または粗大ごみ、市川市は電池を外せないものを有害ごみ・小型充電式電池類として集めています。" },
  { q: "ジョイコンはどう捨てますか？", a: "ジョイコンは本体に装着して充電する充電式のコントローラーです。電池を取り外す日本語の公式手順は当サイトでは確認できなかったため、分解せず製品のまま、お住まいの自治体の区分（小型家電回収ボックスなど）で出してください。東京都は、電池を外せない製品は分解せずそのまま出すよう案内しています。" },
  { q: "PS4・PS5のコントローラーはどう捨てますか？", a: "SIEの取扱説明書では、廃棄するときにバッテリーを取り外し、リサイクル協力店へ持ち込むよう案内しています。取り外しが難しい場合は、製品のまま出せるかどうかを自治体に確認してください。" },
  { q: "Switchのコントローラーは燃えるごみに出せますか？", a: "横浜市のように燃やすごみに分類する自治体もありますが、充電池を取り外せないものは別の袋で出すなどの条件があります。東京都は、リチウムイオン電池の製品を可燃ごみに混ぜないよう案内しています。必ずお住まいの自治体の方法に従ってください。" },
  { q: "壊れたコントローラーは売れますか？", a: "駿河屋には「ジャンク品」のSwitch ProコントローラーとDualSenseが登録されていますが、2026年12月16日時点では価格の掲載がなく「メールにてお見積」でした。値段が付くとは限らないため、見積もりの結果を見て処分と比べてください。" },
  { q: "電池が膨らんでいるコントローラーはどうすればよいですか？", a: "分解したり、回収ボックスに入れたりしないでください。堺市は膨張・破損した電池を回収ボックスに入れず、受付センターへ電話で申し込むよう案内しています。リネットジャパンの宅配回収も対象外です。お住まいの自治体の窓口にご相談ください。" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ゲームのコントローラーの捨て方｜12自治体の分別とPS5・PS4・ジョイコンの出し方", datePublished: '2026-12-16', dateModified: '2026-12-27', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/' }, { name: "コントローラーの捨て方" }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>買取の基礎知識</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
            ゲームのコントローラーの捨て方は何ごみ？<span className="block text-base md:text-lg font-normal mt-2" style={{ color: '#CBD5E1' }}>12自治体の公式の分別と、PS5・PS4・ジョイコンなど機種別の出し方【2026年12月27日更新】</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            コントローラーの捨て方は自治体によって異なりますが、公式の分別表で品名に「コントローラー」を載せている12自治体を確認したところ、7自治体が小型家電、2自治体が不燃ごみの区分でした。無線コントローラーの多くはリチウムイオン電池を内蔵しているため、ほかのごみに混ぜず、自治体が定める方法で出してください。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：2026年12月27日（自治体5件を同日に追加。そのほかの自治体・メーカー・買取価格は2026年12月16日確認）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={strong}>結論：小型家電の回収ボックスが基本で、電池の有無を先に確認します</h2>
          <ul className="space-y-2 text-sm" style={muted}>
            <li>・<span className="font-bold" style={strong}>小型家電：</span>名古屋市・堺市・静岡市・北名古屋市・盛岡市・三条市・西川町の7自治体です。</li>
            <li>・<span className="font-bold" style={strong}>不燃ごみ：</span>練馬区（ほかの不燃ごみと別の袋）・釧路市（電池は外す）の2自治体です。</li>
            <li>・<span className="font-bold" style={strong}>それ以外：</span>横浜市は燃やすごみ（回収ボックスも可）、川崎市は小物金属または粗大ごみ、市川市は電池を外せないものを「有害ごみ・小型充電式電池類」で出します。</li>
            <li>・<span className="font-bold" style={strong}>電池内蔵タイプ：</span>電池を外せないものは、分解せず製品のまま出すよう東京都が案内しています。</li>
            <li>・<span className="font-bold" style={strong}>捨てる前に：</span>駿河屋の掲載価格は、Switch Proコントローラーが1,800円、DualSense（ホワイト）が4,900円でした。</li>
          </ul>
          <p className="text-xs mt-3" style={muted}>分別の区分は変わることがあります。出す前に、お住まいの自治体の最新の案内をご確認ください。買取価格は減額前の掲載価格で、査定額を保証するものではありません。</p>
        </section>

        <section className="mb-12" id="by-model">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />機種別の捨て方：PS5・PS4・ジョイコン・Proコントローラー</h2>
          <ul className="space-y-3">
            <li className="glass-card p-4"><p className="font-bold text-sm" style={strong}>PS5（DualSense）</p><p className="text-xs mt-1" style={muted}>電池：内蔵の充電池</p><p className="text-sm mt-1" style={muted}>SIEの取扱説明書は、廃棄時にバッテリーを外してリサイクル協力店へ持ち込むよう案内。外せない場合は製品のまま自治体の区分へ</p></li>
            <li className="glass-card p-4"><p className="font-bold text-sm" style={strong}>PS4（DUALSHOCK 4）</p><p className="text-xs mt-1" style={muted}>電池：内蔵のリチウムイオン電池</p><p className="text-sm mt-1" style={muted}>DualSenseと同じ案内。製品のまま出すなら小型家電回収ボックスなど</p></li>
            <li className="glass-card p-4"><p className="font-bold text-sm" style={strong}>Switch（ジョイコン）</p><p className="text-xs mt-1" style={muted}>電池：充電式（本体に装着して充電）</p><p className="text-sm mt-1" style={muted}>電池を取り外す日本語の公式手順は当サイトで確認できなかったため、分解せず製品のまま自治体の区分で出す</p></li>
            <li className="glass-card p-4"><p className="font-bold text-sm" style={strong}>Switch Proコントローラー</p><p className="text-xs mt-1" style={muted}>電池：内蔵の充電池</p><p className="text-sm mt-1" style={muted}>任天堂（香港）のサポートは充電池を取り出して回収拠点へ持ち込むよう案内。分解に不安があれば製品のまま</p></li>
            <li className="glass-card p-4"><p className="font-bold text-sm" style={strong}>Wiiリモコンなど乾電池式</p><p className="text-xs mt-1" style={muted}>電池：乾電池</p><p className="text-sm mt-1" style={muted}>乾電池を抜き、本体と電池をそれぞれ自治体の区分で出す</p></li>
            <li className="glass-card p-4"><p className="font-bold text-sm" style={strong}>有線（DUALSHOCK 2など）</p><p className="text-xs mt-1" style={muted}>電池：なし</p><p className="text-sm mt-1" style={muted}>電池の取り外しは不要。ケーブルごと自治体の区分で出す</p></li>
          </ul>
          <p className="text-sm mt-4" style={muted}>
            東京都は、充電池を内蔵する製品を可燃ごみや資源ごみに混ぜないよう案内しています（出典は「電池の種類で出し方が変わります」の節）。どの機種でも、まず下の表でお住まいの自治体に近い区分を確認し、品名がない場合は「小型家電」「ゲーム機」の項目か担当窓口で確かめてください。PS5・PS4・Proコントローラーの案内の出典は、このページの「メーカーの案内」に記載しています。
          </p>
        </section>
        <section className="mb-12" id="table">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />コントローラーの分別区分：12自治体の公式記載（2026年12月16日・27日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>自治体</th><th>分別区分</th><th>公式の条件・注意</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"横浜市"}</td><td className="text-sm">{"燃やすごみ（回収ボックスも可）"}</td><td className="text-sm">{"電池・充電池は電池類へ。充電池を取り外せないものは、ほかの燃やすごみと別の袋で出す"}</td></tr>
                <tr><td className="font-bold text-sm">{"名古屋市"}</td><td className="text-sm">{"小型家電"}</td><td className="text-sm">{"取り外し可能な電池類は取り外す。回収ボックスは縦15cm×横40cm×奥行25cm以下"}</td></tr>
                <tr><td className="font-bold text-sm">{"堺市"}</td><td className="text-sm">{"小型家電"}</td><td className="text-sm">{"回収ボックスの投入口は縦8cm×横30cm。膨張・破損・水ぬれのある電池は入れない"}</td></tr>
                <tr><td className="font-bold text-sm">{"川崎市"}</td><td className="text-sm">{"小物金属または粗大ごみ"}</td><td className="text-sm">{"「ゲーム機やその周辺機器」の区分。最長辺が30cm以上なら粗大ごみ"}</td></tr>
                <tr><td className="font-bold text-sm">{"盛岡市（都南地域）"}</td><td className="text-sm">{"小型家電"}</td><td className="text-sm">{"集積所に出すときは大形・不燃ごみ。回収ボックスの投入口は15cm×25cm"}</td></tr>
                <tr><td className="font-bold text-sm">{"三条市"}</td><td className="text-sm">{"小型家電"}</td><td className="text-sm">{"回収ボックスの投入口は縦15cm×横35cm以下。電池を取り外せない製品はそのまま入れる"}</td></tr>
                <tr><td className="font-bold text-sm">{"山形県西川町"}</td><td className="text-sm">{"小型家電"}</td><td className="text-sm">{"「ゲーム機用コントローラー」を対象品目に記載"}</td></tr>
                <tr><td className="font-bold text-sm">{"東京都練馬区"}</td><td className="text-sm">{"不燃ごみ"}</td><td className="text-sm">{"品名「ゲームコントローラー」。ほかの不燃ごみとは別の袋で出す"}</td></tr>
                <tr><td className="font-bold text-sm">{"静岡市"}</td><td className="text-sm">{"使用済小型家電リサイクル"}</td><td className="text-sm">{"葵区・駿河区・清水区とも同じ。不燃・粗大ごみとしても出せる"}</td></tr>
                <tr><td className="font-bold text-sm">{"千葉県市川市"}</td><td className="text-sm">{"有害ごみ・小型充電式電池類（電池を外せないもの）"}</td><td className="text-sm">{"電池を本体から外せないものの例に「ゲームコントローラー」を記載。金属端子を絶縁し、透明か半透明の袋で出す"}</td></tr>
                <tr><td className="font-bold text-sm">{"愛知県北名古屋市"}</td><td className="text-sm">{"資源（小型家電）"}</td><td className="text-sm">{"品名「ゲーム機（コントローラー）」。回収ボックスに入らないものは不燃または粗大"}</td></tr>
                <tr><td className="font-bold text-sm">{"北海道釧路市"}</td><td className="text-sm">{"不燃（青色の袋）"}</td><td className="text-sm">{"ゲーム機の「コントローラー」。電池は外す"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://cgi.city.yokohama.lg.jp/shigen/bunbetsu/search.html?txt=%83Q%81%5B%83%80', '横浜市')}、{ext('https://www.city.nagoya.jp/kurashi/gomi/1012183/1035233.html', '名古屋市')}、{ext('https://www.city.sakai.lg.jp/kurashi/gomi/gomi_recy/recycle/kaisyu/df_filename_178870.files/hayamihyo2607.pdf', '堺市')}、{ext('https://www.city.kawasaki.jp/kurashi/category/261-1-10-2-0-0-0-0-0-0.html', '川崎市')}、{ext('https://www.city.morioka.iwate.jp/_res/projects/default_project/_page_/001/001/159/tonanziten.pdf', '盛岡市（都南地域）')}、{ext('https://www.city.sanjo.niigata.jp/material/files/group/14/R8wakekatadashikata.pdf', '三条市')}、{ext('http://www.town.nishikawa.yamagata.jp/uploaded/attachment/3700.pdf', '山形県西川町')}（以上2026年12月16日確認。盛岡市の資料は令和4年3月発行）、{ext('https://www.city.nerima.tokyo.jp/kurashi/gomi/wakekata/bunbetsu/kagyo.html', '練馬区')}、{ext('https://www.city.shizuoka.lg.jp/gomi/hinmoku/01219.html', '静岡市')}、{ext('https://www.city.ichikawa.lg.jp/uploaded/attachment/44336.pdf', '市川市（令和8年4月発行の冊子）')}、{ext('https://www.city.kitanagoya.lg.jp/kurashi/gomi/1006476/1006477/1006096.html', '北名古屋市')}、{ext('https://www.city.kushiro.lg.jp/_res/projects/default_project/_page_/001/004/151/2026p30-sebyousia4.pdf', '釧路市（2026年1月の冊子）')}（以上2026年12月27日確認）。コントローラーまたはゲームの周辺機器を品名に載せている自治体を当サイトで選んだもので、全国の割合を示すものではありません。大阪市・札幌市・福岡市・神戸市・広島市・新宿区の分別表は「ゲーム機」の項目だけで、コントローラーの品名はありませんでした（2026年12月27日確認）。</p>
          <p className="text-sm mt-4" style={muted}>
            12自治体のうち7自治体が小型家電、2自治体が不燃ごみの区分でした。区分の名前だけでなく出し方にも違いがあり、練馬区のように「ほかの不燃ごみと別の袋」を求める自治体や、市川市のように電池を外せないものを電池類として集める自治体があります。横浜市も、燃やすごみのほかに区役所などの小型家電回収ボックス（投入口30cm×15cm）へ出せます。品名に「コントローラー」がない自治体では、「ゲーム機」「リモコン」「小型家電」の項目を確認するか、担当窓口にお問い合わせください。
          </p>
        </section>
        <section className="mb-12" id="battery">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />電池の種類で出し方が変わります</h2>
          <ul className="space-y-2 text-sm mt-4" style={muted}>
            <li>・<span className="font-bold" style={strong}>充電池を内蔵するもの：</span>DualSenseやDUALSHOCK 4、Switch Proコントローラーなどの無線コントローラーは、リチウムイオン電池を内蔵しています。収集車や処理施設での火災の原因になるため、ほかのごみに混ぜずに出します。</li>
            <li>・<span className="font-bold" style={strong}>乾電池を使うもの：</span>Wiiリモコンなど乾電池式のものは、乾電池を抜いてから本体を出します。乾電池は自治体の電池類の区分に従ってください。</li>
            <li>・<span className="font-bold" style={strong}>有線のもの：</span>DUALSHOCK 2など電池のない有線コントローラーは、電池の取り外しは不要です。ケーブルを含めて自治体の区分に従います。</li>
          </ul>
          <p className="text-sm mt-4" style={muted}>
            東京都は、取扱説明書などを確認したうえで、電池を外せるものは外し、外せないものは分解せずに製品のまま出すよう案内しています。可燃ごみやプラスチックなどの資源ごみには絶対に混ぜないこと、電池を使い切った状態で出すことも挙げています。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.metro.tokyo.lg.jp/information/press/2026/11/2026112606', '東京都 報道発表（リチウムイオン電池の捨て方）')}（2026年12月16日確認）。</p>
        </section>
        <section className="mb-12" id="maker">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />メーカーの案内</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>製品</th><th>メーカーの案内（要約）</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"DualSense（PS5）"}</td><td className="text-sm">{"内蔵のバッテリーはリサイクルできる。廃棄するときはバッテリーを取り外し、リサイクル協力店へ持ち込む"}</td></tr>
                <tr><td className="font-bold text-sm">{"DUALSHOCK 4（PS4）"}</td><td className="text-sm">{"内蔵のリチウムイオン電池はリサイクルできる。廃棄するときはバッテリーを取り外し、リサイクル協力店へ持ち込む"}</td></tr>
                <tr><td className="font-bold text-sm">{"Switch Proコントローラー"}</td><td className="text-sm">{"内蔵の充電池を取り出して回収拠点へ持ち込む。端子にテープを貼って絶縁し、ラベルははがさず、電池は分解しない"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://manuals.playstation.net/document/pdf/CFI-ZCT2J-1.pdf', 'SIE DualSense 取扱説明書（PDF）')}、{ext('https://manuals.playstation.net/document/pdf/CUH-ZCT2J-1.pdf', 'SIE DUALSHOCK 4 取扱説明書（PDF）')}、{ext('https://support.nintendo.com/hk/faq/hk_33996/index.html', '任天堂（香港）サポート')}（2026年12月16日確認）。Switch Proコントローラーは日本語の案内ページを確認できなかったため、任天堂の香港向けサポートを要約しています。</p>
          <p className="text-sm mt-4" style={muted}>
            SIEの取扱説明書は、廃棄するとき以外はネジを取り外さないよう求めています。売る予定がある場合は、分解しないでください。取り外しに不安がある場合は、製品のまま出せる自治体の回収ボックスなどを利用する方法があります。
          </p>
        </section>
        <section className="mb-12" id="mail">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />宅配で回収してもらう方法</h2>
          <p className="text-sm mt-4" style={muted}>
            小型家電リサイクル法の認定事業者であるリネットジャパンの回収品目一覧には、「コントローラー」が載っています。バッテリーは製品に装着した状態なら回収できますが、電池単体、分解してばらばらにした製品、膨張・破損したバッテリーは回収できません。料金は、パソコンを含まない箱で1箱1,848円（税込）です。コントローラー1台だけでは割高なため、<Link href="/knowledge/disposal/" style={linkStyle}>ゲーム機本体の処分</Link>とまとめる場合に向いています。
          </p>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.renet.jp/item/list/', 'リネットジャパン 回収品目一覧')}、{ext('https://www.renet.jp/item/', '同 回収できない製品')}、{ext('https://www.renet.jp/', '同 回収料金')}（2026年12月16日確認）。</p>
        </section>
        <section className="mb-12" id="value">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />捨てる前に：コントローラーの買取価格（駿河屋・2026年12月16日確認）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>製品（駿河屋の記載をもとに表記）</th><th>掲載価格</th></tr></thead>
              <tbody>
                <tr><td className="font-bold text-sm">{"DualSense ホワイト（CFI-ZCT2J）"}</td><td className="text-sm">{"4,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Joy-Con (L)/(R) ネオンブルー（HAC-A-JACAA）"}</td><td className="text-sm">{"4,600円"}</td></tr>
                <tr><td className="font-bold text-sm">{"ニンテンドーゲームキューブコントローラ スマブラホワイト"}</td><td className="text-sm">{"3,500円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nintendo Switch 2 Proコントローラー"}</td><td className="text-sm">{"3,300円"}</td></tr>
                <tr><td className="font-bold text-sm">{"WiiU PROコントローラー（shiro）"}</td><td className="text-sm">{"1,900円"}</td></tr>
                <tr><td className="font-bold text-sm">{"Nintendo Switch Proコントローラー"}</td><td className="text-sm">{"1,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"DUALSHOCK 2 ミッドナイトブラック"}</td><td className="text-sm">{"1,800円"}</td></tr>
                <tr><td className="font-bold text-sm">{"クラシックコントローラPRO 白（Wii）"}</td><td className="text-sm">{"700円"}</td></tr>
                <tr><td className="font-bold text-sm">{"［ジャンク品］Switch Proコントローラー"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
                <tr><td className="font-bold text-sm">{"［ジャンク品］DualSense"}</td><td className="text-sm">{"メールにてお見積"}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={muted}>出典：{ext('https://www.suruga-ya.jp/kaitori/', '駿河屋 公式買取検索')}で製品名・型番・JANコードを検索した結果です。付属品・状態による減額前の価格です。</p>
          <p className="text-sm mt-4" style={muted}>
            動作するものは、古い機種の純正品にも価格が付いていました。駿河屋には「ジャンク品」として登録されているコントローラーもありますが、確認した2点は価格の掲載がなく「メールにてお見積」でした。ほかの製品や限定モデルの価格は<Link href="/knowledge/controller/" style={linkStyle}>ゲームコントローラーの買取相場</Link>をご覧ください。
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
            <Link href="/knowledge/controller/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>コントローラーの買取相場</p>
              <p className="text-xs" style={muted}>22品の買取価格を型番で確認</p>
            </Link>
            <Link href="/knowledge/disposal/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲーム機の処分方法</p>
              <p className="text-xs" style={muted}>小型家電リサイクル・宅配回収・買取</p>
            </Link>
            <Link href="/knowledge/game-soft-disposal/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={strong}>ゲームソフトの捨て方</p>
              <p className="text-xs" style={muted}>15自治体の公式分別を比較</p>
            </Link>
          </div>
        </section>
      </div>

      <AuthorBox />
    </>
  );
}
