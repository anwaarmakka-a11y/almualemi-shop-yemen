import { formatYER } from '../utils/store.js'

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-photo">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.label && <span className="product-label">{product.label}</span>}
        <span className={`stock-label ${product.stock ? '' : 'sold-out'}`}><i />{product.stock ? 'متوفر الآن' : 'نفد المخزون'}</span>
        <button className="quick-add" onClick={() => onAdd(product)} disabled={!product.stock} aria-label={`إضافة ${product.name} للسلة`}>＋</button>
      </div>
      <div className="product-details">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <div className="product-bottom">
          <div className="product-price"><b>{formatYER(product.price)}</b>{product.oldPrice && <del>{formatYER(product.oldPrice)}</del>}</div>
          <button className="add-button" disabled={!product.stock} onClick={() => onAdd(product)}>أضف للسلة <span>＋</span></button>
        </div>
      </div>
    </article>
  )
}
