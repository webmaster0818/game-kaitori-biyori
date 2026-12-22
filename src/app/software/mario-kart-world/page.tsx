import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AuthorBox from '@/components/AuthorBox';
import { SeriesPriceTable } from '@/components/PriceIndex';
import KaitoriWorldCta from '@/components/KaitoriWorldCta';
import { getPricesByKeyword, analyzeTitle, bestStoresLabel, PRICE_SURVEY_DATE } from '@/data/prices';

const KEYWORD = 'マリオカート ワールド';
const MONTH = `${PRICE_SURVEY_DATE.slice(0, 4)}年${Number(PRICE_SURVEY_DATE.slice(5, 7))}月`;
const SURVEY = `${PRICE_SURVEY_DATE.replace(/-0?(\d+)-0?(\d+)/, '年$1月$2日')}`;

function main() {
  const row = getPricesByKeyword(KEYWORD)[0];
  return row ? analyzeTitle(row) : null;
}

export function generateMetadata(): Metadata {
  const a = main();
  const best = a ? `${a.best.price.toLocaleString()}円(${bestStoresLabel(a)})` : '';
  return {
    title: `マリオカート ワールドの買取価格はいくら？【${MONTH}】公式買取価格を実測比較`,
    description: `マリオカート ワールドの買取価格を、ブックオフ・ゲオ・駿河屋の公式買取ページで定期的に実測して比較しています。${best ? `${SURVEY}実測の最高値は${best}です。` : ''}Switch 2本体セットとの査定の違いや高く売るコツについても、実測データにもとづいて解説します。`,
    keywords: ['マリオカート ワールド 買取', 'マリカ8 買取価格', 'マリオカート 売る', 'マリオカート8 買取相場'],
    openGraph: {
    images: ['/og.png'],
      title: `マリオカート ワールドの買取価格はいくら？【${MONTH}】`,
      description: 'ブックオフ・ゲオ・駿河屋の公式買取価格を定期的に実測して比較しています。',
      type: 'article',
      locale: 'ja_JP',
      siteName: 'ゲーム買取びより',
    },
  };
}

export default function MarioKartWorldPage() {
  const a = main();
  const bestTxt = a ? `${a.best.price.toLocaleString()}円(${bestStoresLabel(a)})` : null;

  const faqs = [
    {
      q: 'マリオカート ワールドの買取価格は現在いくらですか？',
      a: a
        ? `${SURVEY}の実測では、公表買取価格の最高値は${bestTxt}です(完品・通常版基準)。当ページの表は定期的な実測で更新しています（最終実測日は表に記載）。`
        : '当ページの表(公式価格の実測値・最終実測日を記載)をご覧ください。',
    },
    {
      q: '最も高く売れる店はどこですか？',
      a: `${SURVEY}の実測では駿河屋5,000円が最高値で、ブックオフは3,500円でした(差は1,500円)。ゲオは前回11月19日の調査で4,000円でした。価格差に加えて、送料・持ち込みやすさ・即日の現金化(店頭)など、価格以外の条件で選ぶ方法もあります。公表価格は予告なく変わることがあるため、売る直前に当ページの実測表で最新の差をご確認ください。`,
    },
    {
      q: 'マリオカート ワールドは発売から年数が経っていますが、まだ売れますか？',
      a: 'はい、売却できます。Switch 2の発売初期を代表する人気タイトルで、ブックオフの高価買取リストと駿河屋の公式買取検索に掲載されています。ただし新作は供給が安定すると段階的に下がるのが通例のため、遊び終えている場合は早めの売却が有利です。ダウンロード版は売却できない点にご注意ください。',
    },
    {
      q: '高く売るコツはありますか？',
      a: '①パッケージなどを揃えた完品にする ②本体セット品はソフト単品と査定が別なので混同しない ③売る直前に当サイトの実測表で最新価格を確認する——の3点です。新作は価格の動きが速いため、実測表をこまめにご確認いただくことが特に有効です。',
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: `マリオカート ワールドの買取価格はいくら？【${MONTH}】`, datePublished: '2026-08-16', dateModified: PRICE_SURVEY_DATE, author: { '@type': 'Organization', name: 'ゲーム買取びより編集部', description: '各社公式買取ページの掲載価格を定期的に実測し、確認日を記載して比較する編集部' }, publisher: { '@type': 'Organization', name: 'ゲーム買取びより' } }) }} />
      <Breadcrumb items={[{ name: 'ソフト別', href: '/' }, { name: 'マリオカート ワールドの買取価格' }]} />

      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="tag-pill text-xs mb-4 inline-block" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>タイトル別買取相場</span>
          <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">マリオカート ワールドの買取価格【{MONTH}】</h1>
          <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
            マリオカート ワールドの買取価格を、ブックオフ・ゲオ・駿河屋の公式買取ページで定期的に実測して比較しています。
            {bestTxt && <>今回の実測({SURVEY})の公表最高値は<strong className="text-white">{bestTxt}</strong>です。</>}
            Switch 2ソフトの売却を検討している方に向けて、価格の動きを掲載しています。
          </p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>調査時点: {SURVEY}(各社公式買取ページの公表値・完品基準)</p>
          <div className="flex flex-wrap gap-3 mt-4">
            <Link href="/compare/kaitori-ranking/" className="btn-primary py-2.5 px-6">おすすめ買取サービスを見る</Link>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <SeriesPriceTable keyword={KEYWORD} heading="マリオカート ワールドの店舗別 買取価格【公式価格の実測データ】" />

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />Switch 2の代表的な人気ソフトの売却時期</h2>
          <div className="glass-card p-5">
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              マリオカート ワールドはSwitch 2の発売初期を代表する人気タイトルで、2026年12月22日の実測では<strong style={{ color: 'var(--color-deep-blue)' }}>駿河屋5,000円・ブックオフ3,500円</strong>でした。ブックオフ・ゲオは9月16日の各5,000円から10月15日に各4,500円、11月19日にはブックオフ3,500円・ゲオ4,000円へと下がりました。12月22日はブックオフが3,500円のままで、駿河屋は10月15日・11月19日の5,300円から5,000円に下がっています。
              新作は発売直後〜数ヶ月が最も高く、供給が安定すると段階的に下がるのが通例です。遊び終えている場合は、最新の実測表を確認しながら、下げ止まりを待たずに早めに売却することをおすすめします。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />マリオカートを高く売るコツ</h2>
          <div className="space-y-4">
            {[
              { title: 'ダウンロード版でないか確認する', description: '売却できるのはパッケージ版のみです。Switch 2本体との同梱セットは本体側の査定(駿河屋のマリオカート ワールド セット38,000円等・2026年10月15日実測)になり、ソフト単品とは別の扱いです。' },
              { title: '掲載リストの有無で店を選ぶ', description: 'ゲオは高価買取リストに掲載がない週があり、その場合は店頭査定になります。公表価格を出している店(実測表参照)に持ち込む方が、価格の見通しを立てやすくなります。' },
              { title: '完品状態で売る', description: '各社の公表価格はパッケージ・説明書ありの完品基準です。ケース割れや欠品は減額対象になります。' },
              { title: '新作マリオカートの普及前に判断する', description: 'Switch 2世代の新作の普及が進むと旧作は下落しやすくなります。遊び終えている場合は、最新の実測表で価格を確認しながら早めに売却することをおすすめします。' },
            ].map((tip, i) => (
              <div key={tip.title} className="glass-card p-5 flex items-start gap-4">
                <div className="text-2xl font-black shrink-0" style={{ color: 'var(--color-electric-green)', opacity: 0.3 }}>{String(i + 1).padStart(2, '0')}</div>
                <div>
                  <h3 className="font-bold mb-1" style={{ color: 'var(--color-deep-blue)' }}>{tip.title}</h3>
                  <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>{tip.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="section-heading mb-6"><span className="section-heading-bar" />よくある質問</h2>
          <div>
            {faqs.map((faq, i) => (
              <details key={i} className="faq-item">
                <summary>{faq.q}</summary>
                <div className="faq-answer">{faq.a}</div>
              </details>
            ))}
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })) }) }} />
        </section>

        <section className="glass-card-dark p-8 text-center">
          <h2 className="text-xl font-extrabold mb-3" style={{ color: '#FFFFFF' }}>マリオカートを<span style={{ color: 'var(--color-electric-green)' }}>最高値</span>で売るために</h2>
          <p className="text-sm mb-6" style={{ color: '#94A3B8' }}>版の違いと店舗差で手取りが変わります。売却前に、最新の実測価格をご確認ください。</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/compare/kaitori-ranking/" className="btn-primary py-3 px-8">おすすめランキングを見る</Link>
          </div>
        </section>

        <section className="mt-12">
          <h3 className="font-bold mb-4" style={{ color: 'var(--color-deep-blue)' }}>関連するソフト買取ガイド</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/software/high-value/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>高く売れるソフトランキング</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>公式買取価格で横断比較</p>
            </Link>
            <Link href="/software/smash-bros/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>スマブラSPの買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>公式価格の実測比較</p>
            </Link>
            <Link href="/software/animal-crossing/" className="glass-card p-4 card-hover block">
              <p className="font-bold text-sm" style={{ color: 'var(--color-deep-blue)' }}>あつ森の買取価格</p>
              <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>Switch 2 Edition対応</p>
            </Link>
          </div>
        </section>
        <KaitoriWorldCta compact />
        <AuthorBox />
      </div>
    </>
  );
}
