import { useMemo, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ProductCard from './components/ProductCard.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import CheckoutModal from './components/CheckoutModal.jsx'
import Footer from './components/Footer.jsx'
import { categories, products } from './data/products.js'
import { useCart } from './context/CartContext.jsx'

export default function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('الكل')
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [order, setOrder] = useState(null)
  const cart = useCart()
  const visibleProducts = useMemo(() => products.filter((product) => (category === 'الكل' || product.category === category) && product.name.toLocaleLowerCase('ar').includes(search.trim().toLocaleLowerCase('ar'))), [category, search])
  const addToCart = (product) => { cart.addItem(product); setCartOpen(true) }
  const finishOrder = (newOrder) => { setOrder(newOrder); cart.clearCart(); setCheckoutOpen(false); setCartOpen(false) }

  return <div className="app-shell"><Navbar search={search} setSearch={setSearch} cartCount={cart.count} openCart={() => setCartOpen(true)} /><main><Hero onShop={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} />{order && <div className="order-success" role="status"><span>✓</span><div><b>تم استلام طلبك بنجاح</b><small>رقم الطلب: <strong dir="ltr">{order.id}</strong> · سنتواصل معك لتأكيد التوصيل.</small></div><button onClick={() => setOrder(null)} aria-label="إغلاق">×</button></div>}<section className="catalog-section" id="products"><div className="section-title"><div><span className="eyebrow">اختيارات منتقاة بعناية</span><h2>تسوّق حسب احتياجك</h2></div><span className="catalog-count">{visibleProducts.length} منتجات</span></div><div className="category-tabs" role="tablist" aria-label="تصنيفات المنتجات">{categories.map((item) => <button key={item} role="tab" aria-selected={category === item} className={category === item ? 'selected' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div>{visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} />)}</div> : <div className="no-results"><span>⌕</span><h3>لم نعثر على منتجات</h3><p>جرّب كلمة بحث أخرى أو اختر تصنيفاً مختلفاً.</p><button className="button button-dark" onClick={() => { setSearch(''); setCategory('الكل') }}>عرض كل المنتجات</button></div>}</section><section className="trust-strip"><div><b>✦</b><span><strong>اختيارات مميزة</strong><small>منتجات نافعة لحياتك اليومية</small></span></div><div><b>↗</b><span><strong>توصيل محلي</strong><small>خدمة لمدن ومحافظات اليمن</small></span></div><div><b>◈</b><span><strong>الدفع عند الاستلام</strong><small>تسوق براحة واطمئنان</small></span></div></section></main><Footer /><CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} items={cart.items} total={cart.total} updateQuantity={cart.updateQuantity} removeItem={cart.removeItem} onCheckout={() => { setCartOpen(false); setCheckoutOpen(true) }} /><CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} items={cart.items} total={cart.total} onComplete={finishOrder} /></div>
}
