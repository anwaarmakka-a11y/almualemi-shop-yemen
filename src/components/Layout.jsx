import { NavLink, Outlet, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Layout() {
  const cart = useCart()
  return (
    <>
      <header className="header">
        <Link className="brand" to="/" aria-label="الرئيسية">
          <span className="brand-mark">A</span>
          <span><strong>المعلمي للتسوق</strong><small>ALMUALEMI SHOPPING</small></span>
        </Link>
        <nav className="nav" aria-label="التنقل الرئيسي">
          <NavLink to="/">الرئيسية</NavLink>
          <NavLink to="/products">المنتجات</NavLink>
          <NavLink to="/track">تتبع الطلب</NavLink>
          <NavLink to="/about">من نحن</NavLink>
          <NavLink to="/contact">اتصل بنا</NavLink>
        </nav>
        <div className="header-actions">
          <Link className="icon-button" to="/auth" aria-label="تسجيل الدخول">👤</Link>
          <Link className="icon-button cart-button" to="/cart" aria-label="السلة">🛒{cart.count > 0 && <b>{cart.count}</b>}</Link>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="footer">
        <div><b>ALMUALEMI SHOPPING</b><p>تجربة تسوق عصرية للسوق اليمني.</p></div>
        <div><b>روابط مهمة</b><Link to="/policies/privacy">الخصوصية</Link><Link to="/policies/return">الاستبدال والاسترجاع</Link><Link to="/policies/shipping">الشحن والدفع</Link></div>
        <div><b>الدعم</b><Link to="/track">تتبع الطلب</Link><Link to="/contact">اتصل بنا</Link></div>
      </footer>
    </>
  )
}
