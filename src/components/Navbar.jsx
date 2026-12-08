import { useTheme } from '../context/ThemeContext.jsx'

export default function Navbar({ search, setSearch, cartCount, openCart, openTracker }) {
  const { theme, toggleTheme } = useTheme()
  return (
    <>
      <div className="announcement-bar"><span>توصيل محلي إلى مختلف مدن اليمن</span><i>✦</i><span>الدفع عند الاستلام</span><a href="#shipping">اعرف المزيد <b>←</b></a></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="العودة للرئيسية"><span className="brand-emblem">م</span><span className="brand-name"><b>ALMUALEMI</b><small>SHOPPING · المعلمي للتسوق</small></span></a>
        <label className="search-box"><span aria-hidden="true">⌕</span><input aria-label="ابحث عن منتج" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="ما الذي تبحث عنه اليوم؟" /><kbd>بحث</kbd></label>
        <div className="header-tools">
          <button className="tool-button track-trigger" onClick={openTracker} aria-label="تتبع الطلب"><span className="tool-icon">⌖</span><span>تتبع الطلب</span></button>
          <button className="tool-button theme-toggle" onClick={toggleTheme} aria-label={theme === 'light' ? 'تفعيل الوضع الداكن' : 'تفعيل الوضع الفاتح'}>{theme === 'light' ? '☾' : '☀'}</button>
          <button className="tool-button cart-trigger" onClick={openCart} aria-label={`سلة المشتريات، ${cartCount} منتجات`}><span className="cart-icon">▱</span><span>السلة</span>{cartCount > 0 && <b className="cart-count">{cartCount}</b>}</button>
        </div>
      </header>
    </>
  )
}
