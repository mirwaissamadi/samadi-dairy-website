import { Link } from "react-router-dom";
import "../styles/products.css";
import ProductCard from "../components/ProductCard";
import { productCategories } from "../data/products";

function Products() {
  return (
    <div className="products-page">
      <section className="page-banner">
        <div className="banner-copy">
          <h1>زموږ محصولات</h1>
          <p>د صمدي لبنیاتو هر محصول د خوند، پاکوالي او تازه والي لپاره ډیزاین شوی دی.</p>
          <Link to="/contact" className="banner-button">
            د تحویلۍ لپاره اړیکه
          </Link>
        </div>
      </section>
      {productCategories.map((category) => (
        <section
          className="product-section"
          key={category.title}
          aria-labelledby={`${category.title}-label`}
        >
          <h2 id={`${category.title}-label`}>{category.title}</h2>
          <div className="product-grid">
            {category.items.map((item) => (
              <ProductCard key={item.title} {...item} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default Products;
