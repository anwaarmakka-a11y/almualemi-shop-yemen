import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatYER } from '../utils/pricing.js'

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal } = useCart()
  if (!items.length) return <section className="empty-state"><div>🛒</div><h1>السلة فارغة</h1><p>ابدأ بإضافة بعض المنتجات المميزة.</p><Link className="primary-button" to="/products">تصفح المنتجات</Link></section>

  return <section className="section cart-layout"><div><div className="section-heading"><div><span>مشترياتك</span><h1>سلة التسوق</h1></div></div>{items.map((item) => <article className="cart-row" key={item.key}><img src={item.product.image} alt=""/><div><h3>{item.product.name}</h3><small>{item.variant.color} • {item.variant.size}</small><b>{formatYER(item.product.priceYER)}</b></div><div className="quantity"><button onClick={() => updateQuantity(item.key, item.quantity - 1)}>−</button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.key, item.quantity + 1)}>+</button></div><button className="remove" onClick={() => removeItem(item.key)}>حذف</button></article>)}</div><aside className="summary"><h2>ملخص الطلب</h2><div><span>المجموع الفرعي</span><b>{formatYER(subtotal)}</b></div><div><span>الشحن</span><b>يُحدد عند التأكيد</b></div><div className="summary-total"><span>الإجمالي</span><b>{formatYER(subtotal)}</b></div><Link className="primary-button wide" to="/checkout">إتمام الطلب</Link></aside></section>
}
