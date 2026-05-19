import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Input from '../../../components/common/Input/Input';
import Button from '../../../components/common/Button/Button';
import { updateProfile } from '../userSlice';

const Settings = () => {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.user);
  const customers = useSelector((s) => s.customers.items);
  const orders = useSelector((s) => s.orders.items);

  const [form, setForm] = useState({ name: user.name, role: user.role, email: user.email });
  const [saved, setSaved] = useState(false);

  const onChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    dispatch(updateProfile(form));
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <h2>User Settings</h2>
          <p>Update your account information and security preferences.</p>
        </div>
      </div>

      <div className="settings-grid">
        <div className="card profile-card">
          <img className="profile-avatar" src={user.avatar} alt={user.name} />
          <h3>{user.name}</h3>
          <div className="role">{user.role}</div>

          <div className="profile-stats">
            <div>
              <div className="n">{orders.length}</div>
              <div className="l">Orders</div>
            </div>
            <div>
              <div className="n">{customers.length}</div>
              <div className="l">Customers</div>
            </div>
          </div>

          <Button block icon="fas fa-id-badge" className="mt-24">View Public Profile</Button>
        </div>

        <div className="col">
          <div className="card">
            <h4 className="section-title" style={{ marginBottom: 18 }}>Edit Credentials</h4>
            <form onSubmit={onSubmit} className="col">
              <div className="grid-2">
                <Input label="Full Name" value={form.name} onChange={onChange('name')} icon="fas fa-user" required />
                <Input label="Role" value={form.role} onChange={onChange('role')} icon="fas fa-briefcase" required />
              </div>
              <Input label="Email Address" type="email" value={form.email} onChange={onChange('email')} icon="fas fa-envelope" required />
              <div className="row" style={{ justifyContent: 'flex-end', gap: 12, marginTop: 8 }}>
                {saved && <span style={{ color: 'var(--accent)', fontSize: 13, fontWeight: 600 }}><i className="fas fa-check-circle"></i> Profile updated</span>}
                <Button variant="primary" type="submit" icon="fas fa-save">Save Changes</Button>
              </div>
            </form>
          </div>

          <div className="card">
            <h4 className="section-title text-danger" style={{ marginBottom: 14 }}>Security</h4>
            <div className="col" style={{ gap: 14 }}>
              <div className="flex-between">
                <div>
                  <div style={{ fontWeight: 600 }}>Change Password</div>
                  <div className="text-muted" style={{ fontSize: 12 }}>Rotate your password every 90 days</div>
                </div>
                <Button icon="fas fa-key">Change</Button>
              </div>
              <div className="flex-between">
                <div>
                  <div style={{ fontWeight: 600 }}>Two-Factor Authentication</div>
                  <div className="text-muted" style={{ fontSize: 12 }}>Add an extra layer of security to your account</div>
                </div>
                <Button icon="fas fa-shield-alt">Enable</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
