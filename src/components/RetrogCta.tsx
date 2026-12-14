// レトログ A8アフィリエイトCTA(2026-12-14設置・A8 s00000012789002 提携)。
// AFF_TEXT_HTMLはA8発行コードのバイト厳密一致(改変禁止)。例外は <a> の表示文言のみブランド名に変更。
// /review/retrog/ に置く。

const AFF_TEXT_HTML = `<a href="https://px.a8.net/svt/ejp?a8mat=4BIQI9+E9TA0I+2QOI+BZ0Z6" rel="nofollow">レトログ</a> <img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4BIQI9+E9TA0I+2QOI+BZ0Z6" alt="">`;

export default function RetrogCta() {
  return (
    <div className="kw-cta kw-cta-compact">
      <div className="kw-cta-head">
        <span className="kw-cta-pr">PR</span>
        <span className="kw-cta-label">レトログ 公式サイト（提携リンク）</span>
      </div>
      <div className="kw-cta-main" dangerouslySetInnerHTML={{ __html: AFF_TEXT_HTML }} />
    </div>
  );
}
