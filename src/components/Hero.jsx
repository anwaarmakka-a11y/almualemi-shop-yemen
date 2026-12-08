export default function Hero({ onShop }) {
  return (
    <section className="hero-banner" id="home">
      <div className="hero-copy">
        <span className="hero-kicker"><i /> تسوّق بثقة، واستلم بسهولة</span>
        <h1>تفاصيل صغيرة،<br /><em>تجربة أجمل.</em></h1>
        <p>اكتشف منتجات مختارة بعناية، تجمع الجودة والأناقة وتصل إليك أينما كنت في اليمن.</p>
        <div className="hero-actions">
          <button className="button button-gold" onClick={onShop}>اكتشف التشكيلة <span>←</span></button>
          <span className="hero-delivery"><b>✦</b> توصيل محلي إلى عدة محافظات</span>
        </div>
        <div className="hero-proof"><span><b>01</b> اختيارات يومية</span><span><b>02</b> أسعار واضحة</span><span><b>03</b> الدفع عند الاستلام</span></div>
      </div>
      <div className="hero-visual" aria-label="تشكيلة مختارة من المنتجات">
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-photo" />
        <div className="hero-caption"><span>مختارة لك هذا الموسم</span><b>الجمال في التفاصيل</b></div>
        <div className="hero-stamp">ALMUALEMI<br /><strong>✦</strong><br />YEMEN</div>
        <div className="hero-floating-note"><span>✧</span><div><b>تسوّق براحة</b><small>خدمة محلية قريبة منك</small></div></div>
      </div>
    </section>
  )
}
