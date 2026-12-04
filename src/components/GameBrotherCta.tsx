// ゲーム買取ブラザーズ afbアフィリエイトCTA(2026-12-04設置・afb 8379 提携承認)。
// AFF_*は支給コードのバイト厳密一致(改変禁止)。例外は1x1計測画像への alt="" 付与のみ(site-precheck [13] 対応・計測パラメータは不変)。
// /review/game-brother/ に置く。RT 5226 承認後は RT のコードへ差し替える(2本並べない)。

const AFF_TEXT_HTML = `<a href="https://t.afi-b.com/visit.php?a=E8379W-v281167M&p=q988749u" rel="nofollow">ゲーム買取ブラザーズ</a><img src="https://t.afi-b.com/lead/E8379W/q988749u/v281167M" width="1" height="1" alt="" style="border:none;" />`;

export default function GameBrotherCta() {
  return (
    <div className="kw-cta kw-cta-compact">
      <div className="kw-cta-head">
        <span className="kw-cta-pr">PR</span>
        <span className="kw-cta-label">ゲーム買取ブラザーズ 公式サイト（提携リンク）</span>
      </div>
      <div className="kw-cta-main" dangerouslySetInnerHTML={{ __html: AFF_TEXT_HTML }} />
    </div>
  );
}
