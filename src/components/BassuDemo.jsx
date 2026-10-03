import React, { useState, useEffect } from 'react';

export const BassuDemo = ({ autoAnimate = true }) => {
  const [activeStation, setActiveStation] = useState('orders');
  const [orders, setOrders] = useState([
    {
      id: 'Order #47',
      table: 'Table 5',
      time: 'Just now',
      server: 'Elena',
      items: ['2× Grilled Salmon', '1× Caesar Salad', '2× Sparkling Water'],
      status: 'new'
    },
    {
      id: 'Order #46',
      table: 'Table 3',
      time: '6m ago',
      server: 'David',
      items: ['1× Ribeye Steak (Med-Rare)', '1× Truffle Risotto', '2× Reserve Pinot Noir'],
      status: 'preparing'
    },
    {
      id: 'Order #45',
      table: 'Table 8',
      time: '14m ago',
      server: 'Sarah',
      items: ['3× Margherita Pizza', '1× House Tiramisu', '3× Handcrafted Lemonade'],
      status: 'ready'
    },
    {
      id: 'Order #44',
      table: 'Table 1',
      time: '24m ago',
      server: 'Elena',
      items: ['2× Pasta Carbonara', '2× Double Espresso'],
      status: 'completed'
    }
  ]);

  // Automated status progression demonstration
  useEffect(() => {
    if (!autoAnimate) return;

    const interval = setInterval(() => {
      setOrders((prev) => {
        const next = [...prev];
        const statusCycle = { new: 'preparing', preparing: 'ready', ready: 'completed', completed: 'new' };
        // Cycle the first order
        next[0] = { ...next[0], status: statusCycle[next[0].status] };
        return next;
      });
    }, 3800);

    return () => clearInterval(interval);
  }, [autoAnimate]);

  // Manual advance on card click
  const advanceOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          const statusCycle = { new: 'preparing', preparing: 'ready', ready: 'completed', completed: 'new' };
          return { ...order, status: statusCycle[order.status] };
        }
        return order;
      })
    );
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'new':
        return <div className="bassu-order-status bassu-status--new">NEW</div>;
      case 'preparing':
        return <div className="bassu-order-status bassu-status--preparing">PREPARING</div>;
      case 'ready':
        return <div className="bassu-order-status bassu-status--ready">READY</div>;
      case 'completed':
        return <div className="bassu-order-status bassu-status--completed">COMPLETED</div>;
      default:
        return null;
    }
  };

  return (
    <div className="bassu-interface">
      <div className="bassu-nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span className="bassu-logo">BASSU</span>
          <span style={{ fontSize: '0.65rem', color: '#999', letterSpacing: '0.1em' }}>KITCHEN ORCHESTRATOR</span>
        </div>
        <div className="bassu-nav-items">
          <span
            className={`bassu-nav-item ${activeStation === 'orders' ? 'bassu-nav-item--active' : ''}`}
            onClick={() => setActiveStation('orders')}
          >
            Live Kitchen Display
          </span>
          <span
            className={`bassu-nav-item ${activeStation === 'tables' ? 'bassu-nav-item--active' : ''}`}
            onClick={() => setActiveStation('tables')}
          >
            Floor & Tables
          </span>
          <span
            className={`bassu-nav-item ${activeStation === 'menu' ? 'bassu-nav-item--active' : ''}`}
            onClick={() => setActiveStation('menu')}
          >
            Menu Modifiers
          </span>
        </div>
      </div>

      <div className="bassu-content">
        {activeStation === 'orders' && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span style={{ fontSize: '0.72rem', color: '#6B6B6B' }}>
                Click any ticket to manually advance its state (New → Preparing → Ready → Completed)
              </span>
              <span
                style={{
                  fontSize: '0.6rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  background: 'rgba(39, 202, 64, 0.1)',
                  color: '#27CA40',
                  padding: '3px 8px',
                  borderRadius: '4px',
                  fontWeight: 600
                }}
              >
                Line Station 01 Live
              </span>
            </div>

            <div className="bassu-orders">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="bassu-order-card"
                  data-status={order.status}
                  onClick={() => advanceOrder(order.id)}
                  style={{ cursor: 'pointer' }}
                  title="Click to advance status"
                >
                  <div className="bassu-order-header">
                    <div>
                      <span className="bassu-order-id">{order.id}</span>
                      <span style={{ display: 'block', fontSize: '0.6rem', color: '#999' }}>{order.server}</span>
                    </div>
                    <span className="bassu-order-table">{order.table}</span>
                  </div>

                  <div className="bassu-order-items">
                    {order.items.map((item, idx) => (
                      <span key={idx}>{item}</span>
                    ))}
                  </div>

                  {getStatusBadge(order.status)}
                </div>
              ))}
            </div>
          </>
        )}

        {activeStation === 'tables' && (
          <div style={{ background: '#fff', borderRadius: '8px', padding: '24px', border: '1px solid rgba(26,26,26,0.08)' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
              Dining Room Floor Plan
            </span>
            <p style={{ fontSize: '0.75rem', color: '#6B6B6B', marginBottom: '16px' }}>
              Visual table availability, party seated times, and active ticket associations.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' }}>
              {[
                { name: 'Table 1', guests: '2 Guests', state: 'Occupied • Main Course', color: '#3B82F6' },
                { name: 'Table 2', guests: '4 Guests', state: 'Available', color: '#27CA40' },
                { name: 'Table 3', guests: '4 Guests', state: 'Ordered • Preparing', color: '#F59E0B' },
                { name: 'Table 4', guests: '6 Guests', state: 'Available', color: '#27CA40' },
                { name: 'Table 5', guests: '2 Guests', state: 'Order Placed', color: '#3B82F6' },
                { name: 'Table 6', guests: '8 Guests', state: 'Reserved (19:30)', color: '#6B6B6B' },
                { name: 'Table 7', guests: '2 Guests', state: 'Available', color: '#27CA40' },
                { name: 'Table 8', guests: '4 Guests', state: 'Ready to Serve', color: '#27CA40' }
              ].map((table) => (
                <div key={table.name} style={{ padding: '14px', borderRadius: '6px', background: '#F8F7F5', border: '1px solid rgba(0,0,0,0.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <strong style={{ fontSize: '0.8rem' }}>{table.name}</strong>
                    <span style={{ fontSize: '0.65rem', color: '#999' }}>{table.guests}</span>
                  </div>
                  <span style={{ fontSize: '0.68rem', color: table.color, fontWeight: 500 }}>{table.state}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeStation === 'menu' && (
          <div style={{ background: '#fff', borderRadius: '8px', padding: '24px', border: '1px solid rgba(26,26,26,0.08)' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
              Kitchen Station Routing & Item Modifiers
            </span>
            <p style={{ fontSize: '0.75rem', color: '#6B6B6B', marginBottom: '16px' }}>
              Routing rules ensure hot line dishes route directly to the Grill station while drinks print at the service bar.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
              <div style={{ padding: '14px', background: '#F8F7F5', borderRadius: '6px' }}>
                <strong style={{ fontSize: '0.78rem', display: 'block', marginBottom: '4px' }}>Grill / Saute Line</strong>
                <span style={{ fontSize: '0.7rem', color: '#6B6B6B' }}>Automatic split: Steaks, Seafood, Risottos</span>
              </div>
              <div style={{ padding: '14px', background: '#F8F7F5', borderRadius: '6px' }}>
                <strong style={{ fontSize: '0.78rem', display: 'block', marginBottom: '4px' }}>Pizza / Hearth Station</strong>
                <span style={{ fontSize: '0.7rem', color: '#6B6B6B' }}>Dedicated display with 8-minute fire alerts</span>
              </div>
              <div style={{ padding: '14px', background: '#F8F7F5', borderRadius: '6px' }}>
                <strong style={{ fontSize: '0.78rem', display: 'block', marginBottom: '4px' }}>Service Bar & Cellar</strong>
                <span style={{ fontSize: '0.7rem', color: '#6B6B6B' }}>Instant ticket chime for cocktails & bottles</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
