import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setStatusFilter, updateOrderStatus } from '../ordersSlice';

const STATUSES = ['All', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

const badgeFor = (status) =>
  status === 'Delivered' ? 'badge badge-success' :
  status === 'Shipped' ? 'badge badge-info' :
  status === 'Processing' ? 'badge badge-warning' :
  'badge badge-danger';

const Orders = () => {
  const dispatch = useDispatch();
  const { items, statusFilter } = useSelector((s) => s.orders);

  const filtered = statusFilter === 'All' ? items : items.filter((o) => o.status === statusFilter);

  const cycleStatus = (id, current) => {
    const order = ['Processing', 'Shipped', 'Delivered', 'Cancelled'];
    const next = order[(order.indexOf(current) + 1) % order.length];
    dispatch(updateOrderStatus({ id, status: next }));
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <h2>Order History</h2>
          <p>Review and update the status of all customer orders.</p>
        </div>
      </div>

      <div className="chip-row">
        {STATUSES.map((s) => (
          <button
            key={s}
            className={`chip ${statusFilter === s ? 'active' : ''}`}
            onClick={() => dispatch(setStatusFilter(s))}
          >{s}</button>
        ))}
      </div>

      <div className="table-wrap">
        <div className="table-scroll">
          <table className="table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id}>
                  <td style={{ fontWeight: 700 }}>#{o.id}</td>
                  <td>{o.customer}</td>
                  <td>{o.product}</td>
                  <td className="text-muted">{o.date}</td>
                  <td>${o.amount.toFixed(2)}</td>
                  <td><span className={badgeFor(o.status)}>{o.status}</span></td>
                  <td>
                    <button className="btn" style={{ padding: '6px 12px', fontSize: 12 }} onClick={() => cycleStatus(o.id, o.status)}>
                      Advance
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="7" style={{ textAlign: 'center', padding: 32 }} className="text-muted">No orders for this filter.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;
