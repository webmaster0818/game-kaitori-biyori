// ネットオフ ゲーム機器買取 felmatアフィリエイトCTA(2026-12-04設置・felmat 8177 提携承認)。
// AFF_*は支給コードのバイト厳密一致(改変禁止)。文言・計測タグを変更しないこと。
// /review/netoff/ のみに置く(同一ブランドのため felmat 5773 は置かない)。

const AFF_TEXT_HTML = `<a href="https://t.felmat.net/fmcl?ak=W8177X.1.11255844.A138029M" target="_blank" rel="nofollow noopener">ネットオフ　ゲーム機器買取</a><img src="https://t.felmat.net/fmimp/W8177X.11255844.A138029M" width="1" height="1" alt="" style="border:none;" />`;

export default function NetoffCta() {
  return (
    <div className="kw-cta kw-cta-compact">
      <div className="kw-cta-head">
        <span className="kw-cta-pr">PR</span>
        <span className="kw-cta-label">ネットオフ 公式サイト（提携リンク）</span>
      </div>
      <div className="kw-cta-main" dangerouslySetInnerHTML={{ __html: AFF_TEXT_HTML }} />
    </div>
  );
}
