import { useState } from 'react'
import { formatYER } from '../utils/store.js'
import { createWhatsAppUrl, isValidYemeniPhone, makeOrderId } from '../utils/store.js'

const governorates = ['أمانة العاصمة صنعاء', 'صنعاء', 'عدن', 'تعز', 'الحديدة', 'إب', 'حضرموت - المكلا', 'ذمار', 'مأرب', 'لحج', 'أبين', 'شبوة', 'البيضاء', 'عمران', 'حجة', 'صعدة', 'المحويت', 'ريمة', 'الضالع', 'الجوف', 'المهرة']

export default function CheckoutModal({ open, onClose, items, total, onComplete }) {
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  if (!open) return null

  function submit(event) {
    event.preventDefault()
    if (submitting || !items.length) return
    const form = new FormData(event.currentTarget)
    const customer = Object.fromEntries(form.entries())
    if (String(customer.name || '').trim().length < 3) { setError('يرجى إدخال الاسم كاملاً.'); return }
    if (!isValidYemeniPhone(customer.phone)) { setError('أدخل رقم هاتف يمني صحيحاً، مثل 771234567 أو +967771234567'); return }

    setError('')
    setSubmitting(true)
    const order = {
      id: makeOrderId(),
      customer: { ...customer, name: String(customer.name).trim() },
      items: items.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
      total,
      payment: 'الدفع عند الاستلام',
      status: 'تم استلام الطلب',
      createdAt: new Date().toISOString(),
    }

    try { localStorage.setItem(`almualemi-order-${order.id}`, JSON.stringify(order)) } catch { /* Continue with confirmation if storage is unavailable. */ }
    const whatsappUrl = createWhatsAppUrl(import.meta.env.VITE_STORE_WHATSAPP, order)
    onComplete({ ...order, whatsappUrl })
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
        <div className="drawer-head">
          <div><span className="eyebrow">خطوة أخيرة</span><h2 id="checkout-title">إتمام الطلب</h2></div>
          <button className="close-button" onClick={onClose} aria-label="إغلاق">×</button>
        </div>
        <form onSubmit={submit} className="checkout-form">
          <label>الاسم الكامل<input name="name" autoComplete="name" minLength="3" required placeholder="اكتب اسمك" /></label>
          <label>رقم الهاتف اليمني<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="771234567" /></label>
          <div className="form-pair">
            <label>المحافظة<select name="governorate" required defaultValue=""><option value="" disabled>اختر المحافظة</option>{governorates.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label>المدينة / المنطقة<input name="city" required placeholder="المدينة أو المديرية" /></label>
          </div>
          <label>العنوان التفصيلي<textarea name="address" required minLength="5" placeholder="الحي، الشارع، أقرب معلم" /></label>
          <fieldset className="payment-method"><legend>طريقة الدفع</legend><label><input type="radio" checked readOnly /> الدفع عند الاستلام</label><small>تدفع قيمة الطلب عند وصوله إليك.</small></fieldset>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="checkout-total"><span>الإجمالي (دون رسوم التوصيل)</span><b>{formatYER(total)}</b></div>
          <button className="button button-gold checkout-trigger" type="submit" disabled={submitting}>{submitting ? 'جارٍ تأكيد الطلب…' : 'تأكيد الطلب'} <span>←</span></button>
        </form>
      </section>
    </div>
  )
}
