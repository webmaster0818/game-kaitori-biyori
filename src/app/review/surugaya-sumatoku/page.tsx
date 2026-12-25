import FuruichiCta from '@/components/FuruichiCta';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';

const TITLE = "駿河屋のスマ得買取とは？使い方5ステップ・年末年始の営業・対象117店舗を公式で確認【2026年12月25日】";
const DESCRIPTION = "駿河屋の店頭買取サービス「スマ得買取」を公式ページで2026年12月25日に確認しました。使い方の5ステップ、あんしん持込との違い、対象117店舗の都道府県別一覧、店舗紹介に載っている年末年始（12/31〜1/3）の営業時間、持ち物と注意点を整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["駿河屋 スマ得", "スマ得買取", "スマ得買取 使い方", "駿河屋 年末年始 営業時間 買取", "駿河屋 スマ得買取", "スマ得買取 あんしん持込 違い", "駿河屋 店頭買取 事前登録", "駿河屋 スマ得 店舗"],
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

const CHECKED = '2026年12月25日';
const linkStyle = { color: 'var(--color-electric-green)', fontWeight: 700 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>{label}</a>
);

// 駿河屋公式 スマ得買取・店舗選択（headless で取得し店舗ブロック117件を集計）・あんしん持込のページを 2026-12-15 2〜3時台に確認
// 2026-12-25 16時台に3ページを再確認：店舗117件（同数）・キャンペーン告知と詳細リンクは同じ。住所に都道府県が無い3店舗を愛知県1・大阪府2に振り分け、年末年始の記載75店舗を集計
const STORES_BY_PREF: [string, string[]][] = [["北海道", ["駿河屋 札幌ノルベサ店", "ブックマーケット 函館美原店 Supported by 駿河屋・買取センター", "駿河屋 室蘭弥生店", "玉光堂 小樽本店", "駿河屋 イオンモール旭川駅前店", "駿河屋 新札幌DUO店"]], ["岩手県", ["駿河屋 盛岡MOSSビル店", "バンダレコード矢巾店"]], ["宮城県", ["駿河屋 利府店", "駿河屋 フォレオ東仙台店"]], ["秋田県", ["駿河屋 秋田オーパ店"]], ["福島県", ["ブックマーケット福島北店 Supported by 駿河屋", "ブックマーケットいわき平店Supported By 駿河屋", "ブックマーケット うねめ通り店 Supported by 駿河屋・買取センター", "駿河屋 イオンタウン郡山店", "バンダレコード 福島西道路店 Supported by 駿河屋"]], ["茨城県", ["バリQ 古河ホビー館 Supported by 駿河屋", "駿河屋 ひたちなかファッションクルーズ店"]], ["栃木県", ["駿河屋 ＭＥＧＡドン・キホーテ ラパーク宇都宮店", "駿河屋 小山店", "駿河屋 宇都宮テクノ店", "駿河屋 矢板店"]], ["群馬県", ["駿河屋 高崎オーパ店", "ジョイホンパーク吉岡店"]], ["埼玉県", ["駿河屋 大宮マルイ店", "駿河屋 鴻巣吹上店", "駿河屋 本庄店", "駿河屋 秩父店", "駿河屋 春日部店", "駿河屋 狭山店", "駿河屋 鶴ヶ島店"]], ["千葉県", ["駿河屋 千葉中央店", "エンターキング 南行徳店 Supported by 駿河屋・買取センター", "駿河屋 サンピア千葉東金店", "駿河屋 柏青葉台店", "駿河屋 津田沼ビート店", "駿河屋 市原五井店", "駿河屋 千葉駅前店", "駿河屋 木更津店"]], ["東京都", ["駿河屋 秋葉原本館", "駿河屋 秋葉原駅前店", "駿河屋 秋葉原ゲーム館", "駿河屋 秋葉原アニメ・ホビー館", "駿河屋 秋葉原プラモデル館", "駿河屋 秋葉原買取センター", "駿河屋 新宿マルイアネックス店", "エンターキング 西新井店 Supported by 駿河屋・買取センター", "駿河屋 立川北口店", "駿河屋 町田旭町店", "駿河屋池袋買取センター", "駿河屋 町田モディ店"]], ["神奈川県", ["駿河屋 横浜店", "バンダレコード イオン金沢八景店 Supported by 駿河屋", "駿河屋 溝ノ口店"]], ["新潟県", ["駿河屋 新潟駅南店"]], ["富山県", ["駿河屋 富山 北の森店"]], ["石川県", ["駿河屋 野々市店"]], ["山梨県", ["駿河屋 甲府店"]], ["長野県", ["駿河屋 松本店"]], ["岐阜県", ["駿河屋 大垣店", "岐阜マーサ21店"]], ["静岡県", ["駿河屋 馬渕店", "駿河屋 藤枝店", "ブックマーケット・エーツー 南瀬名店 Supported by 駿河屋・買取センター", "駿河屋 本店 駿河屋ビル", "駿河屋 浜松領家店", "駿河屋 本店 ゲーム館"]], ["愛知県", ["駿河屋 名古屋駅前乙女館 Supported by 明輝堂・名古屋地区買取センター", "駿河屋 名古屋大須本館", "駿河屋 名古屋大須トレカ・ボードゲーム館", "駿河屋 江南店", "駿河屋 津島店", "駿河屋 香久山店", "駿河屋 東海荒尾店", "駿河屋 名古屋新開橋店", "駿河屋 ウイングタウン岡崎店", "駿河屋 名古屋栄店", "駿河屋 豊橋三ノ輪店"]], ["三重県", ["駿河屋 桑名店", "駿河屋 津白塚店", "駿河屋 四日市店"]], ["滋賀県", ["駿河屋 滋賀豊郷店", "駿河屋 滋賀草津店"]], ["京都府", ["駿河屋 京都寺町店"]], ["大阪府", ["駿河屋 大阪日本橋本館", "駿河屋 オタロード アニメ・ホビー館", "駿河屋 高槻店", "駿河屋 高槻店トレカ館", "駿河屋 日本橋オタロード買取センター", "駿河屋 梅田茶屋町店", "駿河屋 日本橋でんでんタウン店", "駿河屋 日本橋メンズ館&とらのあな出張所", "駿河屋 日本橋乙女同人誌館＆とらのあな"]], ["兵庫県", ["駿河屋 神戸兵庫駅前店・兵庫トレカ館/ 駿河屋神戸兵庫買取センター", "駿河屋 神戸三宮2F買取センター", "本の森 垂水店 Supported by 駿河屋", "駿河屋 イオン明石店"]], ["奈良県", ["駿河屋 奈良大安寺店"]], ["広島県", ["駿河屋 福山店", "駿河屋 アルパーク北棟店", "駿河屋 MEGA中筋店"]], ["山口県", ["駿河屋 山口大学前店"]], ["香川県", ["駿河屋 高松瓦町FLAG店"]], ["愛媛県", ["駿河屋 松山大街道店"]], ["高知県", ["駿河屋 高知南国店"]], ["福岡県", ["駿河屋 博多マルイ店", "駿河屋 小倉あるあるCity店", "駿河屋 GIGA福岡春日店", "駿河屋 ゆめタウン大牟田店", "駿河屋 新天町店トレカ館"]], ["佐賀県", ["駿河屋 佐賀上峰店", "駿河屋 佐大通り店"]], ["熊本県", ["駿河屋 近見店"]], ["宮崎県", ["駿河屋 日向店"]], ["鹿児島県", ["駿河屋 天文館店", "駿河屋 七ッ島店"]], ["沖縄県", ["駿河屋 那覇沖映通り店"]]];
const YEAREND: [string, string, string[]][] = [["玉光堂 小樽本店", "北海道", ["10:00～17:00", "10:00～16:00", "10:00～17:00", "10:00～18:00"]], ["駿河屋 イオンモール旭川駅前店", "北海道", ["10:00～18:00", "9:00～19:00", "通常営業", "通常営業"]], ["駿河屋 新札幌DUO店", "北海道", ["10:00～18:00", "10:00～18:00", "10:00～19:00", "10:00～19:00"]], ["駿河屋 盛岡MOSSビル店", "岩手県", ["10:00～18:00", "休み", "通常営業", "通常営業"]], ["バンダレコード矢巾店", "岩手県", ["10:00～18:00", "12:00～18:00", "10:00～18:00", "通常営業"]], ["駿河屋 フォレオ東仙台店", "宮城県", ["9:00～19:00", "10:00～20:00", "9:00～21:00", "通常営業"]], ["駿河屋 秋田オーパ店", "秋田県", ["10:00～18:00", "10:00～18:00", "通常営業", "通常営業"]], ["駿河屋 イオンタウン郡山店", "福島県", ["10:00～20:00", "通常営業", "通常営業", "通常営業"]], ["バンダレコード 福島西道路店 Supported by 駿河屋", "福島県", ["10:00～20:00", "10:00～18:00", "10:00～18:00", "10:00～18:00"]], ["バリQ 古河ホビー館 Supported by 駿河屋", "茨城県", ["10:00～15:00", "休み", "休み", "通常営業"]], ["駿河屋 ひたちなかファッションクルーズ店", "茨城県", ["10:00～18:00", "通常営業", "通常営業", "通常営業"]], ["駿河屋 宇都宮テクノ店", "栃木県", ["10:00～21:00", "10:00～21:00", "10:00～21:00", "10:00～21:00"]], ["駿河屋 矢板店", "栃木県", ["10:00～21:00", "10:00～21:00", "10:00～21:00", "10:00～21:00"]], ["駿河屋 高崎オーパ店", "群馬県", ["10:00～19:00", "10:00～19:00", "通常営業", "通常営業"]], ["ジョイホンパーク吉岡店", "群馬県", ["10:00～19:30", "休み", "10:00～19:30", "10:00～19:30"]], ["駿河屋 大宮マルイ店", "埼玉県", ["10:30～18:30", "休み", "休み", "通常営業"]], ["駿河屋 鴻巣吹上店", "埼玉県", ["10:00～18:00", "休み", "10:00～18:00", "通常営業"]], ["駿河屋 本庄店", "埼玉県", ["10:00～19:00", "12:00～19:00", "10:00～20:00", "通常営業"]], ["駿河屋 秩父店", "埼玉県", ["10:00～18:00", "12:00～19:00", "通常営業", "通常営業"]], ["駿河屋 春日部店", "埼玉県", ["10:00～18:00", "12:00～20:00", "通常営業", "通常営業"]], ["駿河屋 狭山店", "埼玉県", ["10:00～18:00", "12:00～20:00", "通常営業", "通常営業"]], ["駿河屋 鶴ヶ島店", "埼玉県", ["10:00～18:00", "12:00～20:00", "通常営業", "通常営業"]], ["駿河屋 サンピア千葉東金店", "千葉県", ["記載なし", "休み", "通常営業", "通常営業"]], ["駿河屋 柏青葉台店", "千葉県", ["10:00～18:00", "休み", "通常営業", "通常営業"]], ["駿河屋 津田沼ビート店", "千葉県", ["10:00～18:00", "休み", "休み", "10:00～19:00"]], ["駿河屋 市原五井店", "千葉県", ["10:00～20:00", "12:00～21:00", "通常営業", "通常営業"]], ["駿河屋 千葉駅前店", "千葉県", ["10:00～18:00", "休み", "10:00～20:00", "10:00～20:00"]], ["駿河屋 木更津店", "千葉県", ["10:00～19:00", "12:00～21:00", "通常営業", "通常営業"]], ["駿河屋 新宿マルイアネックス店", "東京都", ["休み", "休み", "休み", "休み"]], ["駿河屋 立川北口店", "東京都", ["10:00～18:00", "休み", "10:00～18:00", "通常営業"]], ["駿河屋 町田旭町店", "東京都", ["10:00～18:00", "休み", "通常営業", "通常営業"]], ["駿河屋 町田モディ店", "東京都", ["休み", "休み", "休み", "休み"]], ["駿河屋 横浜店", "神奈川県", ["記載なし", "休み", "記載なし", "記載なし"]], ["駿河屋 溝ノ口店", "神奈川県", ["10:00～19:00", "12:00～19:00", "10:00～20:00", "10:00～20:00"]], ["駿河屋 新潟駅南店", "新潟県", ["10:00～19:00", "休み", "通常営業", "通常営業"]], ["駿河屋 富山 北の森店", "富山県", ["10:00～18:00", "10:00～19:00", "10:00～19:00", "通常営業"]], ["駿河屋 野々市店", "石川県", ["10:00～20:00", "12:00～22:00", "10:00～22:00", "10:00～22:00"]], ["駿河屋 甲府店", "山梨県", ["10:00～18:00", "12:00～19:00", "通常営業", "通常営業"]], ["駿河屋 松本店", "長野県", ["10:00～18:00", "休み", "通常営業", "通常営業"]], ["岐阜マーサ21店", "岐阜県", ["10:00～18:00", "8:00～21:00", "通常営業", "通常営業"]], ["駿河屋 浜松領家店", "静岡県", ["10:00～20:00", "12:00～20:00", "10:00～20:00", "10:00～20:00"]], ["駿河屋 本店 ゲーム館", "静岡県", ["記載なし", "休み", "記載なし", "記載なし"]], ["駿河屋 津島店", "愛知県", ["10:00～20:00", "12:00～20:00", "10:00～21:00", "10:00～21:00"]], ["駿河屋 東海荒尾店", "愛知県", ["10:00～20:00", "12:00～20:00", "10:00～20:00", "10:00～20:00"]], ["駿河屋 ウイングタウン岡崎店", "愛知県", ["10:00～19:00", "10:00～20:00", "10:00～20:00", "通常営業"]], ["駿河屋 名古屋栄店", "愛知県", ["10:00～18:00", "休み", "10:00～18:00", "10:00～18:00"]], ["駿河屋 豊橋三ノ輪店", "愛知県", ["10:00～21:00", "12:00～21:00", "通常営業", "通常営業"]], ["駿河屋 滋賀草津店", "滋賀県", ["10:00～18:00", "休み", "休み", "10:00～18:00"]], ["駿河屋 高槻店", "大阪府", ["12:00～19:00", "休み", "12:00～19:00", "通常営業"]], ["駿河屋 高槻店トレカ館", "大阪府", ["10:00～18:00", "休み", "12:00～18:00", "通常営業"]], ["駿河屋 日本橋オタロード買取センター", "大阪府", ["11:00～18:00（買取受付終了 17:00）", "休み", "11:00～19:00（買取受付終了 18:00）", "11:00～19:00（買取受付終了 18:00）"]], ["駿河屋 梅田茶屋町店", "大阪府", ["10:00～18:00", "休み", "11:00～19:00", "通常営業"]], ["駿河屋 日本橋でんでんタウン店", "大阪府", ["12:00～18:00", "休み", "11:00～20:00", "11:00～20:00"]], ["駿河屋 日本橋メンズ館&とらのあな出張所", "大阪府", ["12:00～18:00", "休み", "通常営業", "通常営業"]], ["駿河屋 日本橋乙女同人誌館＆とらのあな", "大阪府", ["12:00～18:00", "休み", "11:00～20:00", "11:00～20:00"]], ["駿河屋 神戸兵庫駅前店・兵庫トレカ館/ 駿河屋神戸兵庫買取センター", "兵庫県", ["10:00～19:00", "休み", "12:00～19:00", "通常営業"]], ["駿河屋 神戸三宮2F買取センター", "兵庫県", ["12:00～18:00", "休み", "通常営業", "通常営業"]], ["本の森 垂水店 Supported by 駿河屋", "兵庫県", ["11:00～18:00", "休み", "12:00～19:00", "通常営業"]], ["駿河屋 アルパーク北棟店", "広島県", ["10:00～19:00", "10:00～18:00", "通常営業", "通常営業"]], ["駿河屋 MEGA中筋店", "広島県", ["10:00～18:00", "10:00～19:00", "10:00～19:00", "通常営業"]], ["駿河屋 山口大学前店", "山口県", ["10:00～18:00", "12:00～19:00", "10:00～20:00", "通常営業"]], ["駿河屋 高松瓦町FLAG店", "香川県", ["10:00～18:00", "休み", "10:00～19:00", "10:00～19:00"]], ["駿河屋 松山大街道店", "愛媛県", ["10:00～18:00", "休み", "通常営業", "通常営業"]], ["駿河屋 高知南国店", "高知県", ["9:00～18:00", "12:00～19:00", "12:00～19:00", "10:00～20:00"]], ["駿河屋 博多マルイ店", "福岡県", ["10:00～18:30", "休み", "10:00～18:30", "通常営業"]], ["駿河屋 GIGA福岡春日店", "福岡県", ["10:00～18:00", "10:00～21:00", "通常営業", "通常営業"]], ["駿河屋 ゆめタウン大牟田店", "福岡県", ["10:00～19:00", "10:00～19:00", "通常営業", "通常営業"]], ["駿河屋 新天町店トレカ館", "福岡県", ["12:00～18:00", "休み", "12:00～18:00", "12:00～20:00"]], ["駿河屋 佐賀上峰店", "佐賀県", ["10:00～19:00", "12:00～19:00", "通常営業", "通常営業"]], ["駿河屋 佐大通り店", "佐賀県", ["9:00～21:00", "10:00～21:00", "通常営業", "通常営業"]], ["駿河屋 近見店", "熊本県", ["10:00～20:00", "13:00～22:00", "通常営業", "通常営業"]], ["駿河屋 日向店", "宮崎県", ["10:00～19:00", "12:00～19:00", "通常営業", "通常営業"]], ["駿河屋 天文館店", "鹿児島県", ["10:00～18:00", "休み", "通常営業", "通常営業"]], ["駿河屋 七ッ島店", "鹿児島県", ["10:00～20:00", "12:00～19:00", "10:00～20:00", "10:00～20:00"]], ["駿河屋 那覇沖映通り店", "沖縄県", ["10:00～18:00", "10:00～18:00", "通常営業", "通常営業"]]];

const faqs = [
  { q: "駿河屋のスマ得とは何ですか？", a: "駿河屋の店頭買取で使える事前登録のサービスです。公式サイトで持ち込む店舗を選び、売りたい商品を検索して登録してから店舗に持ち込みます。公式ページでは、買取金額が気になる商品やバーコードの無い商品を事前に登録することで、査定時間を短くできると案内されています。" },
  { q: "スマ得とあんしん持込はどちらが得ですか？", a: "価格の扱いが異なります。スマ得の表示価格は参考価格で、店頭の査定で変わる場合があります。あんしん持込は見積価格のメールが届いてから7日以内に持ち込めば、完品・状態良好の場合にその価格が保障されます。すぐ持ち込みたい場合はスマ得、価格を確定させたい場合はあんしん持込が向いています。" },
  { q: "スマ得はどの店舗で使えますか？", a: "2026年12月15日に公式の店舗選択ページを確認したところ、117店舗（37都道府県）が表示されました。東京都12店舗・愛知県11店舗・大阪府9店舗・千葉県8店舗・埼玉県7店舗です。店舗ごとに取り扱い品が異なるため、ゲームを扱う店舗かを店舗紹介で確認してください。" },
  { q: "スマ得買取は年末年始も使えますか？", a: "2026年12月25日に公式の店舗選択ページを確認したところ、117店舗のうち75店舗の紹介文に12月31日〜1月3日の営業時間が載っていました。1月1日は34店舗が休み、41店舗が営業（時間短縮を含む）で、12月31日は43店舗が18時30分までに閉店します。新宿マルイアネックス店と町田モディ店は12月31日〜1月3日が休みです。持ち込む前に店舗紹介の記載をご確認ください。" },
  { q: "スマ得で平日に持ち込むと10%アップしますか？", a: "2026年12月25日時点では、実施中の告知は公式ページに表示されていません。あんしん持込のページのHTMLには平日持ち込みで10%アップするキャンペーンの案内が残っていますが、表示期間が2025年1月8日〜21日と1月22日〜2月4日に設定された過去の回のもので、画面には表示されません。店舗独自の企画がある場合もあるため、持ち込む店舗にお問い合わせください。" },
  { q: "スマ得で必要な持ち物は何ですか？", a: "取引番号（スマホの申込完了画面など）、駿河屋メンバーズカード（初回に登録）、身分証明書です。身分証の住所が現住所と違う場合は、現住所を確認できる書類も必要です。" },
];

export default function SurugayaSumatokuPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "駿河屋のスマ得買取とは？あんしん持込との違い・対象店舗・持ち物", datePublished: '2026-12-15', dateModified: '2026-12-25', author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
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
          <p className="text-xs" style={{ color: '#94A3B8' }}>最終更新日：{CHECKED}（駿河屋公式の「スマ得買取」「スマ得買取 店舗選択」「O2O買取サービスあんしん持込」で同日確認。初回作成は2026年12月15日）</p>
        </div>
        <FuruichiCta variant="strip" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="glass-card p-6 mb-12">
          <h2 className="font-bold text-lg mb-3" style={{ color: 'var(--color-deep-blue)' }}>結論：すぐ持ち込むならスマ得、価格を確定させてから売るならあんしん持込</h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>スマ得買取：</span>商品を自分で登録し、持ち込む店舗を選んだ直後から持ち込めます。表示される価格は参考価格で、最終的な金額は店頭の査定で決まります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>あんしん持込：</span>申し込みの翌々日以降にお見積価格がメールで届き、メール送信日から7日以内に持ち込めばその価格が保障されます（完品・状態良好の場合）。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>対象店舗：</span>{CHECKED}時点で117店舗（37都道府県）。東京都12店舗・愛知県11店舗・大阪府9店舗の順に多く、店舗ごとに取り扱い品が異なります。</li>
            <li>・<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>年末年始：</span>75店舗が店舗紹介に12/31〜1/3の営業時間を掲載しています。1月1日は34店舗が休みです（<a href="#yearend" style={linkStyle}>店舗別の一覧</a>）。</li>
          </ul>
        </section>

        <section className="mb-12" id="howto">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />スマ得買取の使い方（公式の5ステップ）</h2>
          <ol className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>1. マイページに登録する：</span>駿河屋のマイページ（会員登録）を作成します。スマホ・タブレットとパソコンで登録画面が分かれています。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>2. 持ち込む店舗を選ぶ：</span>「スマ得買取店舗選択」の画面で、商品を持ち込む店舗の「このお店に持ち込む」を選びます。店舗にいる場合は店内ポスターのQRコードからも開けます。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>3. 売りたい商品を登録する：</span>スマ得専用の買取検索画面で商品を検索し、売却カートに入れます。表示される価格は参考価格で、買取額の保証ではありません。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>4. 店舗に持ち込む：</span>申し込んだ直後から持ち込めます。リストと同じ番号を付箋で商品に貼る、高く売りたい商品は分けて持ち込む、ブックカバーやシュリンクは外す、といった準備が案内されています。バーコードや商品タグの無い商品を分けずに持ち込むと、一括査定になる場合があります。</li>
            <li><span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>5. 査定額に同意して買取：</span>店頭で状態を確認したうえで最終査定額が伝えられ、同意すると買取が成立します。現金を受け取った後の返金はできません。</li>
          </ol>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.suruga-ya.jp/kaitori/sumatoku/index.html", "駿河屋「スマ得買取」")}（{CHECKED}確認）。公式ページの「スマ得買取対象店舗」のお知らせ欄は2020年5月のサービス開始時の記載のままで、現在の対象店舗は店舗選択の画面で確認する必要があります。</p>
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
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.suruga-ya.jp/kaitori/sumatoku/index.html", "駿河屋「スマ得買取」")}、{ext("https://www.suruga-ya.jp/kaitori/shop_ansin.html", "駿河屋「O2O買取サービスあんしん持込」")}（いずれも{CHECKED}確認）。</p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>どちらも駿河屋の店舗へ商品を持ち込んで売る方法で、宅配で送る「あんしん買取」とは別のサービスです。宅配買取の手数料や査定の流れは<Link href="/review/surugaya/" style={linkStyle}>駿河屋のゲーム買取の評判</Link>で解説しています。</p>
        </section>

        <section className="mb-12" id="stores">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />スマ得買取の対象店舗（117店舗・都道府県別）</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>都道府県（店舗数）</th><th>店舗名（公式の店舗選択ページの表記）</th></tr></thead>
              <tbody>
                {STORES_BY_PREF.map(([pref, names]) => (
                  <tr key={pref}><td className="text-sm font-bold" style={{ whiteSpace: 'nowrap' }}>{pref}（{names.length}）</td><td className="text-xs" style={{ whiteSpace: 'normal', wordBreak: 'break-all', minWidth: '15rem' }}>{names.join('／')}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>公式の「スマ得買取店舗選択」ページに{CHECKED}時点で表示された店舗を当サイトで数えると117店舗で、うち駿河屋の店名は102店舗、ブックマーケットなど「Supported by 駿河屋」の店舗も含まれていました。都道府県は37都道府県です（住所に都道府県の記載が無い3店舗は、市区町村名から愛知県1店舗・大阪府2店舗として数えています）。店舗ごとに取り扱い品が異なり、たとえば秋葉原ではゲームは「駅前店」「ゲーム館」が扱い、アーケードゲーム基板の持ち込みは秋葉原ゲーム館だけと案内されています。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.suruga-ya.jp/kaitori/smart_buy/store", "駿河屋「スマ得買取 店舗選択」")}（{CHECKED}確認・店舗数と都道府県の集計は当サイト。12月15日の確認時も117店舗でした）。</p>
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
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>12月15日の確認では、117店舗のうち20店舗の店舗紹介に買取受付の終了時刻や「受付後は預かり・翌日以降に精算」といった記載がありました（上の6店舗は12月25日にも同じ記載を確認）。スマ得買取は申し込んだ直後から持ち込めますが、閉店間際に持ち込むと当日に精算できない店舗があるため、出発前に店舗紹介の記載を確認すると確実です。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.suruga-ya.jp/kaitori/smart_buy/store", "駿河屋「スマ得買取 店舗選択」")}の各店舗の紹介文（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="yearend">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />年末年始（12/31〜1/3）の営業時間：店舗紹介に記載のある75店舗</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>{CHECKED}に公式の店舗選択ページを確認したところ、117店舗のうち77店舗の紹介文に年末年始の記載がありました。このうち2店舗（名古屋新開橋店・奈良大安寺店）は曜日が2025年のものだったため除き、75店舗を一覧にしています。<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>1月1日は34店舗が休み・41店舗が営業</span>（時間短縮を含む）、<span className="font-bold" style={{ color: 'var(--color-deep-blue)' }}>12月31日は43店舗が18時30分までに閉店</span>します。「通常営業」は店舗紹介にある通常の営業時間、「記載なし」はその日の記載が無いことを示します。</p>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead><tr><th>店舗</th><th>12/31（木）</th><th>1/1（金）</th><th>1/2（土）</th><th>1/3（日）</th></tr></thead>
              <tbody>
                {YEAREND.map(([name, pref, v]) => (
                  <tr key={name}><td className="text-xs font-bold" style={{ whiteSpace: 'normal', minWidth: '8.5rem' }}>{name}<span className="block font-normal">{pref}</span></td>{v.map((x, i) => <td key={i} className="text-xs" style={x === '休み' ? { color: '#DC2626', fontWeight: 700 } : undefined}>{x}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>年末年始は営業時間が短くなる店舗が多く、買取受付は閉店より前に締め切る店舗もあります（例：日本橋オタロード買取センターは12月31日の買取受付が17時まで）。営業時間は変更される場合があるため、出発前に公式の店舗紹介でご確認ください。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.suruga-ya.jp/kaitori/smart_buy/store", "駿河屋「スマ得買取 店舗選択」")}の各店舗の紹介文（{CHECKED}確認・集計は当サイト）。</p>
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
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>{CHECKED}時点で、平日持ち込みの10%アップキャンペーンは公式ページに表示されていません。あんしん持込のページのHTMLには「駿河屋リアルストアに平日持込で査定額から買取価格全品10%アップする『あんしん持込』『スマ得買取』キャンペーン」の案内文が残っていますが、表示期間が2025年1月8日〜21日と1月22日〜2月4日に設定された過去の回のもので、画面には表示されない設定です（2回目の回は申し込み1月22日〜2月4日・平日持ち込み・対象64店舗）。当サイトでは12月15日の公開時にこの案内を「掲載されている」と記載していましたが、表示期間の設定を確認できていなかったため、12月25日に訂正しました。</p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-light)' }}>なお、スマ得買取の店舗選択ページには「駿河屋HP（ネットショップ駿河屋）の通信買取キャンペーンは店舗では適用されません」と記載されています。宅配買取のキャンペーンと店舗のキャンペーンは別のものです。</p>
          <p className="text-xs mt-3" style={{ color: 'var(--color-text-light)' }}>出典：{ext("https://www.suruga-ya.jp/kaitori/shop_ansin.html", "駿河屋「O2O買取サービスあんしん持込」")}、{ext("https://www.suruga-ya.jp/blog/?q=node/19210", "駿河屋オフィシャルブログ（2025年1月21日）")}、{ext("https://www.suruga-ya.jp/kaitori/smart_buy/store", "駿河屋「スマ得買取 店舗選択」")}（いずれも{CHECKED}確認）。</p>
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
