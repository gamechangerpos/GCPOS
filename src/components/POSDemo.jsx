import React, { useState } from 'react';

export const POSDemo = ({ interactive = true }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const transactions = [
    { id: '#1847', customer: 'Walk-in', items: 'Wireless Headphones (1x)', amount: '$127.50', status: 'completed', time: '14:22' },
    { id: '#1846', customer: 'M. Johnson', items: 'USB-C Hub Pro (2x)', amount: '$84.25', status: 'completed', time: '14:05' },
    { id: '#1845', customer: 'Walk-in', items: 'Smart Watch Band (4x)', amount: '$212.00', status: 'pending', time: '13:48' },
    { id: '#1844', customer: 'S. Williams', items: 'Mechanical Keyboard (1x)', amount: '$56.75', status: 'completed', time: '13:15' },
    { id: '#1843', customer: 'D. Vance', items: 'Display Adapter (1x)', amount: '$32.00', status: 'completed', time: '12:50' }
  ];

  const inventoryItems = [
    { sku: 'GC-WH-01', name: 'Wireless Noise-Canceling Headphones', stock: 42, threshold: 10, price: '$127.50', status: 'in-stock' },
    { sku: 'GC-HB-04', name: 'Multiport USB-C Hub Pro 8-in-1', stock: 8, threshold: 15, price: '$45.00', status: 'low-stock' },
    { sku: 'GC-SW-09', name: 'Silicone Smart Watch Band (Black)', stock: 114, threshold: 25, price: '$24.99', status: 'in-stock' },
    { sku: 'GC-MK-02', name: 'Compact Mechanical Keyboard (RGB)', stock: 3, threshold: 10, price: '$56.75', status: 'critical' },
    { sku: 'GC-US-11', name: 'Braided Fast-Charging Cable 2M', stock: 88, threshold: 20, price: '$18.00', status: 'in-stock' }
  ];

  const filteredTransactions = transactions.filter(
    (t) =>
      t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.items.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pos-interface">
      {/* Sidebar */}
      <div className="pos-sidebar">
        <div className="pos-sidebar-logo" title="GameChanger POS">GC</div>
        <button
          className={`pos-sidebar-item ${activeTab === 'overview' ? 'pos-sidebar-item--active' : ''}`}
          onClick={() => setActiveTab('overview')}
          title="Sales Dashboard"
          type="button"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect x="2" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2" />
            <rect x="10" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2" />
            <rect x="2" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2" />
            <rect x="10" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>
        <button
          className={`pos-sidebar-item ${activeTab === 'inventory' ? 'pos-sidebar-item--active' : ''}`}
          onClick={() => setActiveTab('inventory')}
          title="Live Inventory"
          type="button"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M3 5h12M3 9h12M3 13h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </button>
        <button
          className={`pos-sidebar-item ${activeTab === 'reports' ? 'pos-sidebar-item--active' : ''}`}
          onClick={() => setActiveTab('reports')}
          title="Financial Reports"
          type="button"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect x="3" y="4" width="12" height="10" rx="1" stroke="currentColor" strokeWidth="1.2" />
            <path d="M3 8h12" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>
        <button
          className={`pos-sidebar-item ${activeTab === 'customers' ? 'pos-sidebar-item--active' : ''}`}
          onClick={() => setActiveTab('customers')}
          title="Customer Accounts"
          type="button"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="7" r="3" stroke="currentColor" strokeWidth="1.2" />
            <path d="M4 15c0-2.8 2.2-5 5-5s5 2.2 5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="pos-main">
        {/* Header with Title and Interactive Search */}
        <div className="pos-header">
          <div>
            <span className="pos-page-title">
              {activeTab === 'overview' && 'Live Dashboard'}
              {activeTab === 'inventory' && 'Inventory Management'}
              {activeTab === 'reports' && 'Revenue & Margins'}
              {activeTab === 'customers' && 'Customer Directory'}
            </span>
            <span style={{ display: 'block', fontSize: '0.65rem', color: '#999', marginTop: '2px' }}>
              Terminal 01 • Main Register • Online Sync Active
            </span>
          </div>

          <div className="pos-search-wrapper" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <div className="pos-search" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder={activeTab === 'inventory' ? 'Filter SKU / product...' : 'Search orders / customers...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  outline: 'none',
                  fontSize: '0.72rem',
                  fontFamily: 'inherit',
                  width: '150px'
                }}
              />
            </div>
            {interactive && (
              <span
                style={{
                  fontSize: '0.6rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  background: 'rgba(122, 45, 58, 0.08)',
                  color: '#7A2D3A',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontWeight: 600
                }}
              >
                Interactive
              </span>
            )}
          </div>
        </div>

        {/* Global Key Metrics */}
        <div className="pos-stats">
          <div className="pos-stat-card">
            <span className="pos-stat-label">Today's Revenue</span>
            <span className="pos-stat-value">$4,285.00</span>
            <span className="pos-stat-badge pos-stat-badge--up">↑ 12.5% vs yesterday</span>
          </div>
          <div className="pos-stat-card">
            <span className="pos-stat-label">Orders Completed</span>
            <span className="pos-stat-value">142</span>
            <span className="pos-stat-badge pos-stat-badge--up">↑ 8.3% velocity</span>
          </div>
          <div className="pos-stat-card">
            <span className="pos-stat-label">Catalog SKUs</span>
            <span className="pos-stat-value">1,847</span>
            <span style={{ fontSize: '0.6rem', color: '#999', display: 'block', marginTop: '4px' }}>
              4 alerts pending
            </span>
          </div>
          <div className="pos-stat-card">
            <span className="pos-stat-label">Active Customers</span>
            <span className="pos-stat-value">523</span>
            <span className="pos-stat-badge pos-stat-badge--up">↑ 3.1% new</span>
          </div>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="pos-content-grid">
            <div className="pos-recent">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span className="pos-section-title" style={{ margin: 0 }}>Recent Transactions</span>
                <span style={{ fontSize: '0.65rem', color: '#999' }}>Live Feed</span>
              </div>
              <div className="pos-table">
                <div className="pos-table-row pos-table-header">
                  <span>Order</span>
                  <span>Customer</span>
                  <span>Amount</span>
                  <span>Status</span>
                </div>
                {filteredTransactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="pos-table-row"
                    onClick={() => setSelectedOrder(selectedOrder === tx.id ? null : tx.id)}
                    style={{
                      cursor: 'pointer',
                      background: selectedOrder === tx.id ? 'rgba(122, 45, 58, 0.04)' : 'transparent',
                      transition: 'background 0.2s'
                    }}
                  >
                    <span style={{ fontWeight: 600 }}>{tx.id}</span>
                    <span>{tx.customer}</span>
                    <span style={{ fontWeight: 600 }}>{tx.amount}</span>
                    <span className={`pos-badge ${tx.status === 'completed' ? 'pos-badge--done' : 'pos-badge--pending'}`}>
                      {tx.status === 'completed' ? 'Completed' : 'Pending'}
                    </span>
                  </div>
                ))}
              </div>
              {selectedOrder && (
                <div style={{ marginTop: '12px', padding: '10px', background: '#F8F7F5', borderRadius: '6px', fontSize: '0.72rem' }}>
                  <strong>{selectedOrder} Details:</strong>{' '}
                  {transactions.find((t) => t.id === selectedOrder)?.items} • Settled via Contactless Chip
                </div>
              )}
            </div>

            <div className="pos-chart-area">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="pos-section-title" style={{ margin: 0 }}>Weekly Revenue</span>
                <span style={{ fontSize: '0.65rem', color: '#7A2D3A', fontWeight: 600 }}>$28.4k Total</span>
              </div>
              <div className="pos-mini-chart">
                <div className="pos-mini-bar" style={{ '--h': '40%', '--bi': 0 }}><span>Mon</span></div>
                <div className="pos-mini-bar" style={{ '--h': '65%', '--bi': 1 }}><span>Tue</span></div>
                <div className="pos-mini-bar" style={{ '--h': '55%', '--bi': 2 }}><span>Wed</span></div>
                <div className="pos-mini-bar" style={{ '--h': '80%', '--bi': 3 }}><span>Thu</span></div>
                <div className="pos-mini-bar" style={{ '--h': '70%', '--bi': 4 }}><span>Fri</span></div>
                <div className="pos-mini-bar" style={{ '--h': '90%', '--bi': 5 }}><span>Sat</span></div>
                <div className="pos-mini-bar pos-mini-bar--accent" style={{ '--h': '96%', '--bi': 6 }}><span>Sun</span></div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Inventory */}
        {activeTab === 'inventory' && (
          <div className="pos-recent" style={{ background: '#fff', borderRadius: '8px', padding: '16px', border: '1px solid rgba(26,26,26,0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span className="pos-section-title" style={{ margin: 0 }}>Real-Time Inventory Catalog</span>
              <span style={{ fontSize: '0.65rem', color: '#999' }}>Click any item to inspect stock alert</span>
            </div>
            <div className="pos-table">
              <div className="pos-table-row pos-table-header" style={{ gridTemplateColumns: '1.2fr 2.5fr 1fr 1fr 1fr' }}>
                <span>SKU</span>
                <span>Product Name</span>
                <span>In Stock</span>
                <span>Unit Price</span>
                <span>Alert Status</span>
              </div>
              {inventoryItems.map((item) => (
                <div
                  key={item.sku}
                  className="pos-table-row"
                  style={{ gridTemplateColumns: '1.2fr 2.5fr 1fr 1fr 1fr', alignItems: 'center' }}
                >
                  <span style={{ fontFamily: 'monospace', fontWeight: 600 }}>{item.sku}</span>
                  <span style={{ color: '#1A1A1A' }}>{item.name}</span>
                  <span style={{ fontWeight: 600 }}>{item.stock} units</span>
                  <span>{item.price}</span>
                  <span
                    className="pos-badge"
                    style={{
                      background: item.status === 'critical' ? 'rgba(239, 68, 68, 0.1)' : item.status === 'low-stock' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(39, 202, 64, 0.1)',
                      color: item.status === 'critical' ? '#DC2626' : item.status === 'low-stock' ? '#D97706' : '#27CA40'
                    }}
                  >
                    {item.status === 'critical' ? 'Critical' : item.status === 'low-stock' ? 'Low Stock' : 'Optimal'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Reports */}
        {activeTab === 'reports' && (
          <div className="pos-recent" style={{ background: '#fff', borderRadius: '8px', padding: '20px', border: '1px solid rgba(26,26,26,0.08)' }}>
            <span className="pos-section-title">Automated Sales & Cost Reconciliation</span>
            <p style={{ fontSize: '0.78rem', color: '#6B6B6B', margin: '8px 0 16px' }}>
              Daily register balances are verified against automated bank deposits, eliminating manual reconciliation overhead.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
              <div style={{ padding: '12px', background: '#F8F7F5', borderRadius: '6px' }}>
                <span style={{ fontSize: '0.65rem', color: '#999', display: 'block' }}>Gross Profit Margin</span>
                <span style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1A1A1A' }}>64.8%</span>
              </div>
              <div style={{ padding: '12px', background: '#F8F7F5', borderRadius: '6px' }}>
                <span style={{ fontSize: '0.65rem', color: '#999', display: 'block' }}>Average Order Value</span>
                <span style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1A1A1A' }}>$30.17</span>
              </div>
              <div style={{ padding: '12px', background: '#F8F7F5', borderRadius: '6px' }}>
                <span style={{ fontSize: '0.65rem', color: '#999', display: 'block' }}>Cash vs Card Ratio</span>
                <span style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1A1A1A' }}>18% / 82%</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Customers */}
        {activeTab === 'customers' && (
          <div className="pos-recent" style={{ background: '#fff', borderRadius: '8px', padding: '20px', border: '1px solid rgba(26,26,26,0.08)' }}>
            <span className="pos-section-title">Customer Relationship Profiles</span>
            <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ padding: '10px 14px', background: '#F8F7F5', borderRadius: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                <div>
                  <strong>Marcus Johnson</strong> • <span>marcus.j@example.com</span>
                </div>
                <div>
                  <span style={{ color: '#7A2D3A', fontWeight: 600 }}>VIP Tier</span> • 18 Total Orders
                </div>
              </div>
              <div style={{ padding: '10px 14px', background: '#F8F7F5', borderRadius: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                <div>
                  <strong>Sarah Williams</strong> • <span>s.williams@domain.com</span>
                </div>
                <div>
                  <span style={{ color: '#6B6B6B' }}>Regular</span> • 6 Total Orders
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
