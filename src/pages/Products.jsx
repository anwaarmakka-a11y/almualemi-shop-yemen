import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { demoProducts } from '../data/products.js'
import { formatYER, formatUSD } from '../utils/pricing.js'

export default function Products() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('الكل')
  const categories = ['الكل', ...new Set(demoProducts.map((item) => item.category))]
  const filtered = useMemo(() => demoProducts.filter((item) =>
    (category === 'الكل' || item.category === category) &&
    item.name.toLowerCase().includes(query.toLowerCase()), [query, category]))

  return <section className="section"><div className="section-heading"><div><span>المتجر</span><h2>جميع المنتجات</h2></div></div>
    <div className="filters"><input aria-label="البحث" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث عن منتج..." />{categories.map((item) => <button className={category === item ? 'active' : ''} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div>
    <div className="product-grid">{filtered.map((product) => <Link className="product-card" to={`/products/${product.id}`} key={product.id}><div className="product-image"><img src={product.image} alt={product.name} /><span>{product.badge}</span></div><div className="product-info"><small>{product.category}</small><h3>{product.name}</h3><div className="price"><strong>{formatYER(product.priceYER)}</strong><span>{formatUSD(product.priceUSD)}</span></div></div></Link>)}</div>
  </section>
}
