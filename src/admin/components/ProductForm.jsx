import { useState, useEffect } from "react";
import "../../styles/productForm.css";

function ProductForm({ product, onSave, onCancel }) {
  const [form, setForm] = useState({ title: "", description: "", note: "", image: "", category: "" });

  useEffect(() => {
    if (product) setForm(product);
  }, [product]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  function submit(e) {
    e.preventDefault();
    if (onSave) onSave(form);
    if (!product) setForm({ title: "", description: "", note: "", image: "", category: "" });
  }

  return (
    <form className="pf-form" onSubmit={submit}>
      <div className="pf-row">
        <label className="pf-label">عنوان</label>
        <input className="pf-input" name="title" value={form.title} onChange={handleChange} required />
      </div>

      <div className="pf-row">
        <label className="pf-label">کټګوري</label>
        <input className="pf-input" name="category" value={form.category} onChange={handleChange} />
      </div>

      <div className="pf-row">
        <label className="pf-label">یاداشت</label>
        <input className="pf-input" name="note" value={form.note} onChange={handleChange} />
      </div>

      <div className="pf-row">
        <label className="pf-label">عکس (url)</label>
        <input className="pf-input" name="image" value={form.image} onChange={handleChange} />
      </div>

      <div className="pf-row">
        <label className="pf-label">توضیحات</label>
        <textarea className="pf-textarea" name="description" value={form.description} onChange={handleChange} rows={3} />
      </div>

      <div className="pf-actions">
        <button type="submit" className="pf-btn pf-primary">ذخیره</button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="pf-btn pf-ghost">انصراف</button>
        )}
      </div>
    </form>
  );
}

export default ProductForm;
