function ProductCard({ image, title, description, note }) {
  return (
    <article className="product-card" aria-label={title}>
      <img src={image} alt={title} loading="lazy" />
      <div className="product-info">
        <h3>{title}</h3>
        <p>{description}</p>
        <span>{note}</span>
      </div>
    </article>
  );
}

export default ProductCard;
