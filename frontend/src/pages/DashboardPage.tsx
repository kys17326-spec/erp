// ERP 로그인 후 첫 진입 화면
// 핵심 지표(KPI) 요약
// 매출/구매/재고 상태 확인
// 이후 차트 + 위젯 확장 기반

function DashboardPage() {
  // TODO: API 연결 예정 (Spring Boot)
  const summary = {
    sales: 12500000,
    purchase: 8200000,
    inventory: 340,
    customers: 58,
  };

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      <div className="kpi-grid">

        <div className="kpi-card">
          <h3>매출</h3>
          <p>{summary.sales.toLocaleString()} 원</p>
        </div>

        <div className="kpi-card">
          <h3>구매</h3>
          <p>{summary.purchase.toLocaleString()} 원</p>
        </div>

        <div className="kpi-card">
          <h3>재고</h3>
          <p>{summary.inventory} 개</p>
        </div>

        <div className="kpi-card">
          <h3>거래처</h3>
          <p>{summary.customers} 개</p>
        </div>

      </div>
    </div>
  );
}

export default DashboardPage;