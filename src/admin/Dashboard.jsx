import React from 'react';
import { ResponsiveContainer, AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { FiPackage, FiShoppingCart, FiUsers, FiDollarSign, FiActivity, FiClock } from 'react-icons/fi';
import { salesData, visitorsData, products, customers, activities, orders } from '../data/adminData';
import '../styles/dashboard.css';

function Dashboard() {
  const stats = [
    { label: 'ټول محصولات', value: products.length, icon: FiPackage, accent: 'gold' },
    { label: 'ټول آرډرونه', value: orders.length, icon: FiShoppingCart, accent: 'olive' },
    { label: 'پېرودونکي', value: customers.length, icon: FiUsers, accent: 'soft' },
    { label: 'ټول عاید', value: '۵۳٬۰۰۰ AFN', icon: FiDollarSign, accent: 'cream' },
  ];

  return (
    <div className="dashboard-root">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">اداري ډشبورډ</h1>
          <p className="dashboard-subtitle">د صمدي لبنیاتو د سوداګرۍ مهم ارقام، تازه فعالیتونه او آرډرونه په څرګنده، ساده او پر پښتو ژبه کې له لاسه ورکول کیږي.</p>
        </div>
      </div>

      <div className="dashboard-cards">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.label} className={`stat-card stat-card--${item.accent}`}>
              <div className="stat-card-body">
                <div className="stat-card-title">{item.label}</div>
                <div className="stat-card-value">{item.value}</div>
              </div>
              <div className="stat-card-icon">
                <Icon />
              </div>
            </article>
          );
        })}
      </div>

      <div className="dashboard-grid">
        <section className="panel chart-panel">
          <div className="panel-head">
            <div>
              <h3>میاشتنی عاید</h3>
              <p>د تیر کال میاشتنۍ پلور او عاید په رڼا کې.</p>
            </div>
            <span className="panel-badge">نوي معلومات</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={salesData} margin={{ top: 18, right: 14, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d4b04c" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#d4b04c" stopOpacity={0.08} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(36,48,14,0.12)" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#5f5b49', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#5f5b49', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: '#fff', borderRadius: 18, border: '1px solid rgba(36,48,14,0.08)' }} />
              <Area type="monotone" dataKey="sales" stroke="#7a682d" strokeWidth={3} fill="url(#colorSales)" activeDot={{ r: 6, fill: '#d4b04c' }} />
            </AreaChart>
          </ResponsiveContainer>
        </section>

        <section className="panel summary-panel">
          <div className="panel-head">
            <div>
              <h4>میاشتني لیدونکي</h4>
              <p>د ویب او پلورنځي میاشتنۍ ترافیک او ګډون کچه.</p>
            </div>
            <span className="panel-label">مهم</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={visitorsData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(36,48,14,0.08)" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#5f5b49', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#5f5b49', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: '#fff', borderRadius: 16, border: '1px solid rgba(36,48,14,0.08)' }} />
              <Bar dataKey="visitors" radius={[12, 12, 0, 0]} fill="#7f6e37" />
            </BarChart>
          </ResponsiveContainer>
        </section>
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>د محصولاتو پلور</h3>
              <p>د محصولاتو د پلور او بازار د ودې کتنه.</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={salesData} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(36,48,14,0.08)" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#5f5b49', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#5f5b49', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: '#fff', borderRadius: 16, border: '1px solid rgba(36,48,14,0.08)' }} />
              <Line type="monotone" dataKey="products" stroke="#394121" strokeWidth={3} dot={{ r: 4, fill: '#d4b04c' }} />
            </LineChart>
          </ResponsiveContainer>
        </section>

        <section className="panel activity-panel">
          <div className="panel-head">
            <div>
              <h3>وروستي فعالیتونه</h3>
              <p>د ټیم وروستي ګامونه او مهم اعلانونه.</p>
            </div>
            <FiActivity className="panel-icon" />
          </div>
          <div className="activities-list">
            {activities.map((item) => (
              <article key={item.id} className="activity-card">
                <div className="activity-left">
                  <div className="activity-icon">
                    <FiClock />
                  </div>
                  <div className="activity-meta">
                    <p className="activity-title">{item.text}</p>
                    <p className="activity-time">{item.time}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>تازه آرډرونه</h3>
              <p>وروستي ثبت شوي آرډرونه او د هغوی حالتونه.</p>
            </div>
          </div>
          <div className="table-wrap">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>آی‌دی</th>
                  <th>پېرودونکی</th>
                  <th>مبلغ</th>
                  <th>حالت</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.total} AFN</td>
                    <td>
                      <span className={`status-badge status-${order.status.replace(/\s+/g, '-').toLowerCase()}`}>{order.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>نوي پېرودونکي</h3>
              <p>وروستۍ ثبت شوي پېرودونکي د ښار سره.</p>
            </div>
          </div>
          <ul className="customers-list">
            {customers.map((customer) => (
              <li key={customer.id}>
                <div>
                  <div className="customer-name">{customer.name}</div>
                  <div className="customer-meta">{customer.city}</div>
                </div>
                <span className="customer-tag">فعال</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
