import React from 'react';

const StatCard = ({ icon, label, value, color = 'green', delta, deltaDir = 'up' }) => (
  <div className="stat-card">
    <div className={`stat-icon ${color}`}>
      <i className={icon}></i>
    </div>
    <div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {delta && (
        <div className={`stat-delta ${deltaDir === 'down' ? 'down' : ''}`}>
          <i className={`fas fa-arrow-${deltaDir === 'down' ? 'down' : 'up'}`}></i> {delta}
        </div>
      )}
    </div>
  </div>
);

export default StatCard;
