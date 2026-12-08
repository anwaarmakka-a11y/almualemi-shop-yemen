import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { demoProducts } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'
import { formatYER, formatUSD } from '../utils/pricing.js'

export default function ProductDetail() {
  const { id } = useParams()
  const product = demoProducts.find((item) => item.id === id) || demoProducts[0]
  const { addItem } = useCart()
  const [color, setColor] = useState(product.colors[0])
  const [size, setSize] = useState(product.sizes[0])

  return <section className="product-detail"><div className="detail-image"><img src={product.image} alt={product.name} /></div><div className="detail-copy"><small>{product.category}</small><h1>{product.name}</h1><div className="price"><strong>{formatYER(product.priceYER)}</strong><span>{formatUSD(product.priceUSD)}</span></div><p>منتج مختار بعناية، متوفر بمواصفات متعددة، ويُجهز بعناية قبل الشحن.</p><label>اللون<div className="choices">{product.colors.map((item) => <button className={color === item ? 'active' : ''} onClick={() => setColor(item)} key={item}>{item}</button>)}</div></label><label>المقاس<div className="choices">{product.sizes.map((item) => <button className={size === item ? 'active' : ''} onClick={() => setSize(item)} key={item}>{item}</button>)}</div></label><button className="primary-button wide" onClick={() => addItem(product, { color, size })}>أضف إلى السلة</button><Link className="text-link" to="/cart">عرض السلة</Link></div></section>
}
