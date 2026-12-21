// ゲオ宅配買取のサービス停止（2026-11-19 公式 buy.geo-online.co.jp で確認）。2026-11-22 にメンテナンス画面が解除。2026-12-20 に再びメンテナンス画面（12/19 20:55〜終了時期未定・全ページ閲覧不可・503）を確認。2026-12-21 も停止中（案内の表示は 12/21 12:00〜終了時期未定に変更）。再開を確認したら文言を更新する
export default function GeoTakuhaiNotice() {
  return (
    <div
      role="note"
      className="text-xs md:text-sm rounded-lg px-4 py-3 my-4 text-left"
      style={{ background: '#FFF7E6', color: '#5C3B00', border: '1px solid #F5C26B', lineHeight: 1.7 }}
    >
      <span className="font-bold">【ゲオ宅配買取の受付状況について（2026年12月21日確認）】</span>
      ゲオの宅配買取の公式サイトは、2026年12月21日に当サイトが確認した時点で、サーバーメンテナンスのため全てのページの閲覧・利用が停止されています（公式の案内では、停止期間は2026年12月21日12時00分から終了時期未定。12月20日の案内では12月19日20時55分からでした）。ゲオの宅配買取は2026年11月19日にも新規申込の受付を停止しており、11月22日にはメンテナンス案内の画面が解除されていました。本ページのゲオ宅配買取の価格・条件は、ページに記載した確認日時点の値です。お申し込みの前に、受付状況を
      <a href="https://buy.geo-online.co.jp/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>ゲオの買取 公式サイト</a>
      でご確認ください。ゲオの店頭買取はこの案内の対象に含まれていません。
    </div>
  );
}
