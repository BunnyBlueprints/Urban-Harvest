import React, { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../../../components/common/Button/Button';
import Input from '../../../components/common/Input/Input';
import Modal from '../../../components/common/Modal/Modal';
import { addProduct, removeProduct, setFilter, setSearch } from '../productsSlice';

const CATEGORIES = ['All', 'Leafy Greens', 'Vegetables', 'Root Vegetables', 'Microgreens', 'Herbs', 'Fruits'];

const Products = () => {
  const dispatch = useDispatch();
  const { items, filter, search } = useSelector((s) => s.products);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', price: '', description: '', status: 'Available', category: 'Vegetables' });

  const handleChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return;
    dispatch(addProduct({
      name: form.name,
      price: parseFloat(form.price),
      description: form.description,
      status: form.status,
      category: form.category
    }));
    setForm({ name: '', price: '', description: '', status: 'Available', category: 'Vegetables' });
    setOpen(false);
  };

  const filtered = useMemo(() => items.filter((p) => {
    const matchFilter = filter === 'All' || p.category === filter;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  }), [items, filter, search]);

  return (
    <div>
      <div className="page-head">
        <div>
          <h2>Product Inventory</h2>
          <p>Manage stock levels, pricing and availability across your catalog.</p>
        </div>
        <Button variant="primary" icon="fas fa-plus" onClick={() => setOpen(true)}>Add Product</Button>
      </div>

      <div className="row mb-16" style={{ flexWrap: 'wrap', gap: 16 }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          <Input
            icon="fas fa-search"
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            placeholder="Search products by name"
          />
        </div>
      </div>

      <div className="chip-row">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`chip ${filter === c ? 'active' : ''}`}
            onClick={() => dispatch(setFilter(c))}
          >{c}</button>
        ))}
      </div>

      <div className="product-grid">
        {filtered.map((p) => (
          <div key={p.id} className="product-card">
            <div className="product-media">
              {p.image
                ? <img src={p.image} alt={p.name} onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                : <div className="placeholder"><i className="fas fa-leaf"></i></div>}
              <span className={`badge ${p.status === 'Available' ? 'badge-success' : 'badge-danger'} status-tag`}>{p.status}</span>
            </div>
            <div className="product-body">
              <div className="product-title">{p.name}</div>
              <div className="text-muted" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.6 }}>{p.category}</div>
              <div className="product-desc">{p.description}</div>
              <div className="product-foot">
                <span className="product-price">${p.price.toFixed(2)}</span>
                <button
                  className="btn btn-ghost"
                  style={{ color: 'var(--danger)', padding: '6px 10px' }}
                  onClick={() => dispatch(removeProduct(p.id))}
                  aria-label="remove"
                >
                  <i className="fas fa-trash-alt"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="card" style={{ gridColumn: '1 / -1', textAlign: 'center' }}>
            <i className="fas fa-seedling text-primary" style={{ fontSize: 32 }}></i>
            <p className="mt-16 text-muted">No products match the current filters.</p>
          </div>
        )}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add New Product">
        <form onSubmit={onSubmit} className="col">
          <Input label="Product Name" value={form.name} onChange={handleChange('name')} required />
          <div className="grid-2">
            <Input label="Price ($)" type="number" value={form.price} onChange={handleChange('price')} required />
            <div className="input-group">
              <label className="input-label">Category</label>
              <div className="input-wrap">
                <select value={form.category} onChange={handleChange('category')}>
                  {CATEGORIES.filter(c => c !== 'All').map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>
          <div className="input-group">
            <label className="input-label">Status</label>
            <div className="input-wrap">
              <select value={form.status} onChange={handleChange('status')}>
                <option value="Available">Available</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>
          </div>
          <Input label="Description" as="textarea" value={form.description} onChange={handleChange('description')} required />
          <div className="modal-actions">
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" type="submit" icon="fas fa-check">Save Product</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Products;
