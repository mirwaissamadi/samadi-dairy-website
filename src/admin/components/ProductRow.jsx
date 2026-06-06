function ProductRow({ product, onEdit, onDelete }) {
  return (
    <div className="table-row">
      <div className="cell image-cell">
        {product.image ? <img src={product.image} alt={product.title} /> : <div className="placeholder">عکس</div>}
      </div>
      <div className="cell">{product.title}</div>
      <div className="cell">{product.category}</div>
      <div className="cell">{product.note}</div>
      <div className="cell actions">
        <button onClick={onEdit} className="btn">ویرایش</button>
        <button onClick={onDelete} className="btn btn-danger">حذف</button>
      </div>
    </div>
  );
}

export default ProductRow;
