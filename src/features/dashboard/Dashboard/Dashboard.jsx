import React from 'react';
import { useSelector } from 'react-redux';
import StatCard from '../../../components/common/StatCard/StatCard';

const Dashboard = () => {
  const orders = useSelector((s) => s.orders.items);
  const products = useSelector((s) => s.products.items);
  const customers = useSelector((s) => s.customers.items);
  const user = useSelector((s) => s.user);

  const revenue = orders.reduce((a, o) => a + (o.status !== 'Cancelled' ? o.amount : 0), 0);
  const pending = orders.filter((o) => o.status === 'Processing' || o.status === 'Shipped').length;

  const badgeFor = (status) =>
    status === 'Delivered' ? 'badge badge-success' :
    status === 'Shipped' ? 'badge badge-info' :
    status === 'Processing' ? 'badge badge-warning' :
    'badge badge-danger';

  return (
    <div>
      <div className="hero-banner parallax-wrap">
        <div className="layer layer-1"></div>
        <div className="layer layer-2"></div>
        <div className="layer layer-3"></div>
        <div className="title">Welcome back, {user.name.split(' ')[0]}.</div>
        <div className="sub">Here is what's happening across your farms today. Orders are tracking ahead of last week and inventory levels look healthy.</div>
      </div>

      <div className="stat-grid">
        <StatCard icon="fas fa-shopping-bag" label="Total Orders" value={orders.length.toLocaleString()} color="blue" delta="12.4%" />
        <StatCard icon="fas fa-dollar-sign" label="Revenue" value={`$${revenue.toFixed(2)}`} color="green" delta="8.1%" />
        <StatCard icon="fas fa-users" label="Customers" value={customers.length} color="purple" delta="4.7%" />
        <StatCard icon="fas fa-box" label="Inventory" value={products.length} color="orange" delta="2.3%" deltaDir="down" />
      </div>

      <div className="section-title">Recent Orders</div>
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
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 8).map((o) => (
                <tr key={o.id}>
                  <td style={{ fontWeight: 700 }}>#{o.id}</td>
                  <td>{o.customer}</td>
                  <td>{o.product}</td>
                  <td className="text-muted">{o.date}</td>
                  <td>${o.amount.toFixed(2)}</td>
                  <td><span className={badgeFor(o.status)}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
