export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-topline"><span>ALMUALEMI SHOPPING</span><i>تسوق بلمسة محلية</i></div>
      <div className="footer-main">
        <div className="footer-brand"><a className="brand" href="#home"><span className="brand-emblem">م</span><span className="brand-name"><b>ALMUALEMI</b><small>SHOPPING · المعلمي للتسوق</small></span></a><p>تجربة تسوق محلية تجمع اختيارات مميزة، أسعاراً واضحة، وخدمة قريبة منك في أنحاء اليمن.</p><span className="footer-local"><b>✦</b> بفخر، لخدمة عملائنا في اليمن</span></div>
        <div><h3>اكتشف المتجر</h3><a href="#home">الرئيسية</a><a href="#products">جميع المنتجات</a><a href="#products">الأقسام والتصنيفات</a></div>
        <div id="shipping"><h3>التوصيل والدفع</h3><p>نوصل إلى عدد من المحافظات والمدن اليمنية. تختلف مدة ورسوم التوصيل حسب الوجهة.</p><p className="footer-payment"><span>✓</span> الدفع نقداً عند الاستلام</p></div>
        <div><h3>تواصل معنا</h3><p>يسعدنا الرد على استفساراتك ومساعدتك في طلبك.</p><a className="footer-email" href="mailto:hello@almualemi.shop">hello@almualemi.shop</a><a href="#contact">خدمة العملاء · يومياً</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} ALMUALEMI SHOPPING. جميع الحقوق محفوظة.</span><span>صُمم بعناية <b>✦</b></span></div>
    </footer>
  )
}
