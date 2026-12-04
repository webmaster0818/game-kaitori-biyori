// あおば堂 もしもアフィリエイトCTA(2026-12-04設置・もしも p_id=7648 提携承認)。
// AFF_*は支給コードのバイト厳密一致(改変禁止)。変更は href/src 先頭への https: 付与・<a> の中身(自由テキスト)・1x1計測画像への alt="" 付与(site-precheck [13] 対応)のみ。
// /review/aobado/ に置く。

const AFF_TEXT_HTML = `<a href="https://af.moshimo.com/af/c/click?a_id=5939216&p_id=7648&pc_id=22116&pl_id=95512" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc>あおば堂 公式サイトで買取を申し込む</a><img src="https://i.moshimo.com/af/i/impression?a_id=5939216&p_id=7648&pc_id=22116&pl_id=95512" width="1" height="1" alt="" style="border:none;" loading="lazy">`;

export default function AobadoCta() {
  return (
    <div className="kw-cta kw-cta-compact">
      <div className="kw-cta-head">
        <span className="kw-cta-pr">PR</span>
        <span className="kw-cta-label">あおば堂 公式サイト（提携リンク）</span>
      </div>
      <div className="kw-cta-main" dangerouslySetInnerHTML={{ __html: AFF_TEXT_HTML }} />
    </div>
  );
}
