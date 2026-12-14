// メディアワールド公式通販 felmatアフィリエイトCTA(2026-12-14設置・felmat 12045 提携)。
// AFF_TEXT_HTMLはfelmat発行コードのバイト厳密一致(改変禁止)。文言・計測タグを変更しないこと。
// /review/kaitori-world/ の「同社の販売サイト」の節に置く。

const AFF_TEXT_HTML = `<a href="https://t.felmat.net/fmcl?ak=E12045Z.1.O165691R.A138029M" target="_blank" rel="nofollow noopener">フィギュア・ゲーム・ホビー 新品・中古販売の【メディアワールド】</a><img src="https://t.felmat.net/fmimp/E12045Z.O165691R.A138029M" width="1" height="1" alt="" style="border:none;" />`;

export default function MediaWorldCta() {
  return (
    <div className="kw-cta kw-cta-compact">
      <div className="kw-cta-head">
        <span className="kw-cta-pr">PR</span>
        <span className="kw-cta-label">メディアワールド公式通販（提携リンク）</span>
      </div>
      <div className="kw-cta-main" dangerouslySetInnerHTML={{ __html: AFF_TEXT_HTML }} />
    </div>
  );
}
