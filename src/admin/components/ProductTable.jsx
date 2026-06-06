import React from 'react';

function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="product-table-panel">
      <div className="table-head">
        <div>عکس</div>
        <div>عنوان</div>
        <div>کټګوري</div>
        <div>یاداشت</div>
        <div>عملیات</div>
      </div>
      <div className="table-body">
        {products.map((p) => (
          <div key={p.id || p.title} className="table-row">
            <div className="cell image-cell">
              {p.image ? <img src={p.image} alt={p.title} /> : <div className="placeholder">عکس</div>}
            </div>
            <div className="cell">{p.title}</div>
            <div className="cell">{p.category}</div>
            <div className="cell">{p.note}</div>
            <div className="cell actions">
              <button className="btn btn-edit" onClick={() => onEdit(p)}>ویرایش</button>
              <button className="btn btn-delete" onClick={() => onDelete(p.id)}>حذف</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductTable;
