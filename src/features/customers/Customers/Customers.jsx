import React, { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Input from '../../../components/common/Input/Input';
import { setSearch, removeCustomer } from '../customersSlice';

const statusBadge = (s) =>
  s === 'Active' ? 'badge badge-success' :
  s === 'VIP' ? 'badge badge-vip' :
  'badge badge-danger';

const Customers = () => {
  const dispatch = useDispatch();
  const { items, search } = useSelector((s) => s.customers);

  const filtered = useMemo(() => items.filter((c) => {
    const q = search.toLowerCase();
    return !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.city.toLowerCase().includes(q);
  }), [items, search]);

  return (
    <div>
      <div className="page-head">
        <div>
          <h2>Customer Directory</h2>
          <p>{items.length} customers across {new Set(items.map(c => c.city)).size} cities</p>
        </div>
        <div style={{ minWidth: 260, flex: '0 1 320px' }}>
          <Input
            icon="fas fa-search"
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            placeholder="Search by name, email, city"
          />
        </div>
      </div>

      <div className="customer-grid">
        {filtered.map((c) => (
          <div key={c.id} className="customer-card">
            <div className="customer-head">
              <img src={c.avatar} alt={c.name} />
              <div style={{ flex: 1 }}>
                <div className="customer-name">{c.name}</div>
                <div className="customer-email">{c.email}</div>
              </div>
              <span className={statusBadge(c.status)}>{c.status}</span>
            </div>

            <div className="flex-between" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              <span><i className="fas fa-phone" style={{ marginRight: 6 }}></i>{c.phone}</span>
              <span><i className="fas fa-map-marker-alt" style={{ marginRight: 6 }}></i>{c.city}</span>
            </div>

            <div className="customer-meta">
              <div>
                <div className="label">Orders</div>
                <div className="value">{c.totalOrders}</div>
              </div>
              <div>
                <div className="label">Lifetime Spend</div>
                <div className="value">${c.totalSpent.toFixed(2)}</div>
              </div>
            </div>

            <div className="flex-between">
              <span className="text-muted" style={{ fontSize: 11 }}>Joined {c.joined}</span>
              <button
                className="btn btn-ghost"
                style={{ color: 'var(--danger)', padding: '6px 10px', fontSize: 12 }}
                onClick={() => dispatch(removeCustomer(c.id))}
              >
                <i className="fas fa-user-minus"></i>
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="card" style={{ gridColumn: '1 / -1', textAlign: 'center' }}>
            <i className="fas fa-user-slash text-muted" style={{ fontSize: 32 }}></i>
            <p className="mt-16 text-muted">No customers match the search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Customers;
