import { useState } from 'react'
import { formatYER, readSavedOrders } from '../utils/store.js'

export default function OrderTracker({ open, onClose }) {
  const [query, setQuery] = useState('')
  const [order, setOrder] = useState(null)
  const [searched, setSearched] = useState(false)
  if (!open) return null

  function search(event) {
    event.preventDefault()
    const found = readSavedOrders().find((item) => item.id.toLowerCase() === query.trim().toLowerCase())
    setOrder(found || null)
    setSearched(true)
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="checkout-modal tracker-modal" role="dialog" aria-modal="true" aria-labelledby="tracker-title">
        <div className="drawer-head"><div><span className="eyebrow">خدمة العملاء</span><h2 id="tracker-title">تتبع طلبك</h2></div><button className="close-button" onClick={onClose} aria-label="إغلاق">×</button></div>
        <form className="tracker-form" onSubmit={search}><label htmlFor="order-number">رقم الطلب</label><div><input id="order-number" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="مثال: AM-12345678-ABCDEF" required /><button className="button button-gold" type="submit">بحث</button></div></form>
        {order ? <div className="tracker-result"><span className="eyebrow">{order.status}</span><h3>الطلب <b dir="ltr">{order.id}</b></h3><p>العميل: {order.customer.name}</p><p>الوجهة: {order.customer.governorate} - {order.customer.city}</p><p>الإجمالي: <b>{formatYER(order.total)}</b></p><p>الدفع: {order.payment}</p></div> : searched && <p className="form-error" role="status">لم نعثر على الطلب على هذا الجهاز.</p>}
        <p className="tracker-disclaimer">تتبع الطلب محلياً في هذه النسخة. يلزم الربط بقاعدة بيانات لعرض الطلبات من مختلف الأجهزة.</p>
      </section>
    </div>
  )
}
