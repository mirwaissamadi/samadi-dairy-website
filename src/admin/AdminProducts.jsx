import { useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import { productCategories } from "../data/products";
import "../styles/productForm.css";
import "../styles/productTable.css";

const initialProducts = productCategories.flatMap((cat) =>
  cat.items.map((it, idx) => ({ ...it, category: cat.title, id: `${cat.title}-${idx}` }))
);

function AdminProducts() {
  const [products, setProducts] = useState(initialProducts);
  const [editing, setEditing] = useState(null);

  function handleAdd(product) {
    setProducts((prev) => [{ ...product, id: Date.now().toString() }, ...prev]);
  }

  function handleUpdate(updated) {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    setEditing(null);
  }

  function handleDelete(id) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <section className="admin-products-root">
      <div className="products-page-head">
        <div>
          <h2>د محصولاتو مدیریت</h2>
          <p>دلته کولی شئ نوې محصولات اضافه کړئ، موجود معلومات سم کړئ او د محصولاتو برخه په منظمه توګه اداره کړئ.</p>
        </div>
      </div>

      <div className="products-page-wrap">
        <section className="product-form-panel">
          <div className="form-panel-head">
            <h3>نوی محصول اضافه کړئ</h3>
            <p>دا فورم په منځ کې مرکز شوی او د موبایل او ټابلیټ لپاره هم ښکلې ښکاري.</p>
          </div>
          <ProductForm onSave={handleAdd} />
        </section>

        <section className="product-table-panel">
          <div className="form-panel-head">
            <h3>د محصولاتو لیست</h3>
            <p>ستاسې ټول محصولات په واضحه، منظم او روان جدول کې.</p>
          </div>
          <ProductTable products={products} onEdit={(p) => setEditing(p)} onDelete={handleDelete} />
        </section>
      </div>

      {editing && (
        <div className="modal">
          <div className="modal-body">
            <h3>ویرایش محصول</h3>
            <ProductForm product={editing} onSave={handleUpdate} onCancel={() => setEditing(null)} />
          </div>
        </div>
      )}
    </section>
  );
}

export default AdminProducts;
