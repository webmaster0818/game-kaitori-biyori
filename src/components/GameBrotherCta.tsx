// ゲーム買取ブラザーズ felmatアフィリエイトCTA(2026-12-14 afb 8379 から felmat 2419 へ差し替え・同額同条件で felmat 優先)。
// AFF_*は felmat 発行コードのバイト厳密一致(改変禁止)。例外は <a> の表示文言のみブランド名に変更(felmat 規約13条で可)。
// /review/game-brother/ に置く。RT 5226 承認後は RT のコードへ差し替える(2本並べない)。

const AFF_TEXT_HTML = `<a href="https://t.felmat.net/fmcl?ak=R2419R.1.6488628.A138029M" target="_blank" rel="nofollow noopener">ゲーム買取ブラザーズ</a><img src="https://t.felmat.net/fmimp/R2419R.6488628.A138029M" width="1" height="1" alt="" style="border:none;" />`;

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
