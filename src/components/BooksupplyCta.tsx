// ブックサプライ アクセストレードCTA(2026-12-07設置・AT 688227 提携承認)。
// AFF_*は支給コードのバイト厳密一致(改変禁止)。変更は <a> の中身(テキスト)のみ:
// 支給文言「【ブックサプライ】初版から1ヵ月なら定価の40％以上で買取！」は公式未照合のため、ブランド名の案内文に差し替え。計測画像・href・属性は不変。
// /review/booksupply/ のみに置く(同一ブランドの別ASPリンクは置かない)。

const AFF_TEXT_HTML = `<a href="https://h.accesstrade.net/sp/cc?rk=0100ity100p4ak" rel="nofollow" referrerpolicy="no-referrer-when-downgrade">ブックサプライ 公式サイトで宅配買取を申し込む<img src="https://h.accesstrade.net/sp/rr?rk=0100ity100p4ak" width="1" height="1" border="0" alt=""></a>`;

const AFF_BANNER_HTML = `<a href="https://h.accesstrade.net/sp/cc?rk=0100ps7f00p4ak" rel="nofollow" referrerpolicy="no-referrer-when-downgrade"><img src="https://h.accesstrade.net/sp/rr?rk=0100ps7f00p4ak" alt="ブックサプライ古本買取のブックサプライ[本/CD/DVD/ゲーム]" border="0" width="300" height="250"></a>`;

export default function BooksupplyCta() {
  return (
    <div className="kw-cta">
      <div className="kw-cta-head">
        <span className="kw-cta-pr">PR</span>
        <span className="kw-cta-label">ブックサプライ 公式サイト（提携リンク）</span>
      </div>
      <div className="kw-cta-main" dangerouslySetInnerHTML={{ __html: AFF_TEXT_HTML }} />
      <div className="kw-cta-sub" style={{ textAlign: "center" }} dangerouslySetInnerHTML={{ __html: AFF_BANNER_HTML }} />
    </div>
  );
}
