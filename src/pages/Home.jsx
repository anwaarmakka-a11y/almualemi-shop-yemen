import { Link } from 'react-router-dom'
import { demoProducts } from '../data/products.js'
import { formatYER, formatUSD } from '../utils/pricing.js'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <span className="eyebrow">تشكيلة الموسم الجديدة</span>
          <h1>أناقتك تبدأ من هنا</h1>
          <p>ملابس وإكسسوارات مختارة بعناية تجمع الفخامة والجودة للسوق اليمني.</p>
          <Link className="primary-button" to="/products">تسوق الآن</Link>
        </div>
      </section>
      <section className="section">
        <div className="section-heading"><div><span>مختاراتنا</span><h2>الأكثر طلباً</h2></div><Link to="/products">عرض الكل ←</Link></div>
        <div className="product-grid">
          {demoProducts.map((product) => (
            <Link className="product-card" to={`/products/${product.id}`} key={product.id}>
              <div className="product-image"><img src={product.image} alt={product.name} /><span>{product.badge}</span></div>
              <div className="product-info"><small>{product.category}</small><h3>{product.name}</h3><div className="price"><strong>{formatYER(product.priceYER)}</strong><span>{formatUSD(product.priceUSD)}</span></div></div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
