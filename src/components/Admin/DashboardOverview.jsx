'use client';

import {
  TrendingUp,
  Package,
  Users,
  Truck,
  ArrowUpRight,
  Plus,
  CreditCard,
  CheckCircle2,
  Clock,
  Activity,
  DollarSign,
  Sparkles,
  Zap,
  ArrowRight
} from 'lucide-react';
import styles from './DashboardOverview.module.css';

export default function DashboardOverview({ onNavigateTab, role }) {
  const salesData = [
    { month: 'Jan', amount: '৳ 320k', height: '55%' },
    { month: 'Feb', amount: '৳ 380k', height: '65%' },
    { month: 'Mar', amount: '৳ 410k', height: '72%' },
    { month: 'Apr', amount: '৳ 390k', height: '68%' },
    { month: 'May', amount: '৳ 480k', height: '88%' },
    { month: 'Jun', amount: '৳ 540k', height: '100%' },
  ];

  const recentOrders = [
    { id: '#DM4592', customer: 'John Doe', city: 'Dhaka', courier: 'Pathao', amount: '4,500 ৳', status: 'Pending' },
    { id: '#DM4593', customer: 'Sarah Ali', city: 'Chittagong', courier: 'RedX', amount: '2,100 ৳', status: 'Processing' },
    { id: '#DM4594', customer: 'Kamal Hasan', city: 'Sylhet', courier: 'Steadfast', amount: '8,900 ৳', status: 'Confirmed' },
    { id: '#DM4595', customer: 'Nusrat Parveen', city: 'Dhaka', courier: 'Pathao', amount: '3,400 ৳', status: 'Processing' },
    { id: '#DM4596', customer: 'Shakib Khan', city: 'Khulna', courier: 'Steadfast', amount: '6,200 ৳', status: 'Confirmed' },
  ];

  return (
    <div className={styles.overviewContainer}>
      {/* Welcome Banner */}
      <div className={styles.welcomeBanner}>
        <div className={styles.bannerText}>
          <div className={styles.badgePill}>
            <Sparkles size={14} /> LIVE STORE PERFORMANCE
          </div>
          <h2>Welcome back, <span>{role === 'superadmin' ? 'Shop Owner' : 'Staff Admin'}</span>! 👋</h2>
          <p>Here is your DullyMart executive overview & live ecommerce trajectory today.</p>
        </div>
        <div className={styles.bannerActions}>
          <button
            className={styles.shadcnBtnPrimary}
            onClick={() => onNavigateTab('manage-products')}
          >
            <Plus size={16} /> Add Product
          </button>
          <button
            className={styles.shadcnBtnSecondary}
            onClick={() => onNavigateTab('salary')}
          >
            <Users size={16} /> Staff Payroll
          </button>
        </div>
      </div>

      {/* Top 4 KPI Metric Cards */}
      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <div className={`${styles.kpiIcon} ${styles.kpiIconRevenue}`}>
            <DollarSign size={24} />
          </div>
          <div className={styles.kpiContent}>
            <h4>Total Revenue</h4>
            <p className={styles.kpiValue}>৳ 450,230</p>
            <span className={styles.kpiBadge}>
              <TrendingUp size={14} /> +12.5% vs last month
            </span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={`${styles.kpiIcon} ${styles.kpiIconOrders}`}>
            <Package size={24} />
          </div>
          <div className={styles.kpiContent}>
            <h4>Active Orders</h4>
            <p className={styles.kpiValue}>142</p>
            <span className={`${styles.kpiBadge} ${styles.kpiBadgeWarn}`}>
              <Clock size={14} /> 18 Pending Action
            </span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={`${styles.kpiIcon} ${styles.kpiIconPayroll}`}>
            <CreditCard size={24} />
          </div>
          <div className={styles.kpiContent}>
            <h4>Monthly Payroll</h4>
            <p className={styles.kpiValue}>৳ 185,000</p>
            <span className={styles.kpiBadge}>
              <CheckCircle2 size={14} /> ৳ 125k Disbursed
            </span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={`${styles.kpiIcon} ${styles.kpiIconCourier}`}>
            <Truck size={24} />
          </div>
          <div className={styles.kpiContent}>
            <h4>COD Remittance</h4>
            <p className={styles.kpiValue}>৳ 85,400</p>
            <span className={styles.kpiBadge}>
              <Activity size={14} /> 3 Couriers Auto Sync
            </span>
          </div>
        </div>
      </div>

      {/* Grid: Sales Visualizer & Courier API Sync */}
      <div className={styles.gridTwoCol}>
        {/* Left: Revenue Bar Chart */}
        <div className={styles.shadcnCard}>
          <div className={styles.cardHeaderRow}>
            <div>
              <h3>Revenue & Sales Trajectory</h3>
              <span className={styles.cardSubtitle}>Real-time monthly revenue growth breakdown</span>
            </div>
            <button className={styles.shadcnBtnSecondary} style={{ fontSize: '0.8rem', padding: '6px 12px' }} onClick={() => onNavigateTab('insights')}>
              Full Analytics <ArrowRight size={14} />
            </button>
          </div>

          <div className={styles.chartContainer}>
            {salesData.map((d, i) => (
              <div key={i} className={styles.barCol}>
                <span className={styles.barAmount}>{d.amount}</span>
                <div className={styles.barWrapper}>
                  <div
                    className={styles.barFill}
                    style={{ height: d.height, animationDelay: `${i * 0.1}s` }}
                  />
                </div>
                <span className={styles.barMonth}>{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Courier Integration Status */}
        <div className={styles.shadcnCard}>
          <div className={styles.cardHeaderRow}>
            <div>
              <h3>Courier API Sync</h3>
              <span className={styles.cardSubtitle}>Automated logistics status</span>
            </div>
            <button className={styles.shadcnBtnSecondary} style={{ fontSize: '0.8rem', padding: '6px 12px' }} onClick={() => onNavigateTab('couriers')}>
              Sync <Zap size={14} />
            </button>
          </div>

          <div className={styles.courierList}>
            <div className={styles.courierItem}>
              <div className={styles.courierLeft}>
                <span className={styles.greenDot}></span>
                <div>
                  <div className={styles.courierName}>Pathao Express</div>
                  <div className={styles.courierSub}>0.2s latency • Auto API</div>
                </div>
              </div>
              <span className={styles.courierBadge}>45 Orders Today</span>
            </div>

            <div className={styles.courierItem}>
              <div className={styles.courierLeft}>
                <span className={styles.greenDot}></span>
                <div>
                  <div className={styles.courierName}>Steadfast Logistics</div>
                  <div className={styles.courierSub}>0.5s latency • Auto API</div>
                </div>
              </div>
              <span className={styles.courierBadge}>28 Orders Today</span>
            </div>

            <div className={styles.courierItem}>
              <div className={styles.courierLeft}>
                <span className={styles.greenDot}></span>
                <div>
                  <div className={styles.courierName}>RedX Courier</div>
                  <div className={styles.courierSub}>0.1s latency • Auto API</div>
                </div>
              </div>
              <span className={styles.courierBadge}>12 Orders Today</span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Recent Orders Roster */}
      <div className={styles.shadcnCard}>
        <div className={styles.cardHeaderRow}>
          <div>
            <h3>Live Orders Dispatch Queue</h3>
            <span className={styles.cardSubtitle}>Real-time incoming customer orders requiring fulfillment</span>
          </div>
          <button className={styles.shadcnBtnPrimary} style={{ fontSize: '0.82rem', padding: '8px 14px' }} onClick={() => onNavigateTab('orders')}>
            Manage All Orders Queue <ArrowUpRight size={14} />
          </button>
        </div>

        <table className={styles.recentTable}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer Name</th>
              <th>City</th>
              <th>Courier</th>
              <th>Amount</th>
              <th>Fulfillment Status</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((ord) => (
              <tr key={ord.id}>
                <td style={{ fontWeight: '800', color: '#ff6b81' }}>{ord.id}</td>
                <td style={{ fontWeight: '600' }}>{ord.customer}</td>
                <td>{ord.city}</td>
                <td>{ord.courier}</td>
                <td style={{ fontWeight: '800', color: '#ffffff' }}>{ord.amount}</td>
                <td>
                  {ord.status === 'Pending' && <span className={styles.statusPending}>⏳ Pending</span>}
                  {ord.status === 'Confirmed' && <span className={styles.statusConfirmed}>✓ Confirmed</span>}
                  {ord.status === 'Processing' && <span className={styles.statusProcessing}>⚙ Processing</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
