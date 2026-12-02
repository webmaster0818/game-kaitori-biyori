// 古本市場(ふるいち)トレカ買取・フィギュア買取 felmatアフィリエイトCTA(2026-12-02設置・felmat 12004/12005 提携承認)。
// AFF_*は支給コードのバイト厳密一致(改変禁止)。文言・計測タグを変更しないこと。
// /review/furuichi/ で、公式の買取価格検索がトレカ・フィギュアに対応している旨(2026-11-20確認)の近くに置く。

const AFF_TCG_HTML = `<a href="https://t.felmat.net/fmcl?ak=S120045.1.4165087P.A138029M" target="_blank" rel="nofollow noopener">スリーブのまま送るだけ！上場企業が運営するトレカの宅配買取【古本市場（ふるいち）トレカ買取】</a><img src="https://t.felmat.net/fmimp/S120045.4165087P.A138029M" width="1" height="1" alt="" style="border:none;" />`;

const AFF_FIGURE_HTML = `<a href="https://t.felmat.net/fmcl?ak=Z12005O.1.2165089Q.A138029M" target="_blank" rel="nofollow noopener">フィギュア・プラモデルを自宅から宅配買取で簡単売却！【古本市場（ふるいち）フィギュア買取】</a><img src="https://t.felmat.net/fmimp/Z12005O.2165089Q.A138029M" width="1" height="1" alt="" style="border:none;" />`;

export default function FuruichiHobbyCta() {
  return (
    <div className="kw-cta kw-cta-compact">
      <div className="kw-cta-head">
        <span className="kw-cta-pr">PR</span>
        <span className="kw-cta-label">トレカ・フィギュアも売る場合：古本市場（ふるいち）公式（提携リンク）</span>
      </div>
      <div className="kw-cta-main" dangerouslySetInnerHTML={{ __html: AFF_TCG_HTML }} />
      <div className="kw-cta-main" style={{ marginTop: 8 }} dangerouslySetInnerHTML={{ __html: AFF_FIGURE_HTML }} />
    </div>
  );
}
