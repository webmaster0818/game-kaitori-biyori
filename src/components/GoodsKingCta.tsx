// グッズキング（旧ジャニキング）A8アフィリエイトCTA(2026-12-14設置・A8 s00000016322006 提携)。
// AFF_*はA8発行コードのバイト厳密一致(改変禁止)。表示文言・計測タグを変更しないこと。
// /review/goods-king/ に置く。

const AFF_TEXT_HTML = `<a href="https://px.a8.net/svt/ejp?a8mat=4BGV62+7QTTE+3HXW+ZQFQA" rel="nofollow">ゲーム買取の【グッズキング】</a> <img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BGV62+7QTTE+3HXW+ZQFQA" alt="">`;

const AFF_BANNER_HTML = `<a href="https://px.a8.net/svt/ejp?a8mat=4BGV62+7QTTE+3HXW+ZRXQP" rel="nofollow"> <img border="0" width="300" height="250" alt="" src="https://www28.a8.net/svt/bgt?aid=261127370013&wid=009&eno=01&mid=s00000016322006009000&mc=1"></a> <img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4BGV62+7QTTE+3HXW+ZRXQP" alt="">`;

export default function GoodsKingCta({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`kw-cta ${compact ? "kw-cta-compact" : ""}`}>
      <div className="kw-cta-head">
        <span className="kw-cta-pr">PR</span>
        <span className="kw-cta-label">グッズキング 公式サイト（提携リンク）</span>
      </div>
      <div className="kw-cta-main" dangerouslySetInnerHTML={{ __html: AFF_TEXT_HTML }} />
      {!compact && <div className="kw-cta-sub" style={{ textAlign: "center" }} dangerouslySetInnerHTML={{ __html: AFF_BANNER_HTML }} />}
    </div>
  );
}
