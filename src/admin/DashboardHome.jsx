import "../styles/dashboard.css";

function DashboardHome() {
  return (
    <section className="dashboard-root">
      <div className="dashboard-cards">
        <div className="card">
          <div className="card-left">ټول محصولات</div>
          <div className="card-right">{12}</div>
        </div>
        <div className="card">
          <div className="card-left">آرډرونه</div>
          <div className="card-right">{5}</div>
        </div>
        <div className="card">
          <div className="card-left">مراجعین</div>
          <div className="card-right">{40}</div>
        </div>
        <div className="card">
          <div className="card-left">عاید</div>
          <div className="card-right">{"۵۳٬۰۰۰"} AFN</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="panel chart-panel">نمودارها (Placeholder)</div>
        <div className="panel recent-panel">تازه فعالیتونه (Placeholder)</div>
      </div>
    </section>
  );
}

export default DashboardHome;
