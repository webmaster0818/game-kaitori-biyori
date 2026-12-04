// ブックオフ公式宅配買取 A8アフィリエイトCTA(2026-12-04設置・A8 s00000017033001 提携承認)。
// AFF_*はA8発行コードのバイト厳密一致(改変禁止)。例外は rel への sponsored 付与のみ(計測URL・0.gif は対で不変)。
// /review/bookoff/ のみに置く(同一ブランドは1サイト1つ)。

const AFF_TEXT_HTML = `<a href="https://px.a8.net/svt/ejp?a8mat=4BIH3G+4VN2EQ+3NFE+626XU" rel="sponsored nofollow">【ブックオフ】公式宅配買取サービス</a> <img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4BIH3G+4VN2EQ+3NFE+626XU" alt="">`;

export default function BookoffCta() {
  return (
    <div className="kw-cta kw-cta-compact">
      <div className="kw-cta-head">
        <span className="kw-cta-pr">PR</span>
        <span className="kw-cta-label">ブックオフ 公式宅配買取サービス（提携リンク）</span>
      </div>
      <div className="kw-cta-main" dangerouslySetInnerHTML={{ __html: AFF_TEXT_HTML }} />
    </div>
  );
}
