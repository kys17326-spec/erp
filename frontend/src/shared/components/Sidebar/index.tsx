// ERP 전체 메뉴 네비게이션
// 페이지 이동 처리
// 메뉴 구조 표시 (트리 형태)
// 추후 권한별 메뉴 필터링 가능

import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <nav>

        <div className="menu-group">
          <h4>대시보드</h4>
          {/* 클릭하면 페이지 이동
          현재 선택된 메뉴 자동 active 처리 가능 */}
          <NavLink to="/dashboard">Dashboard</NavLink>
        </div>

        <div className="menu-group">
          <h4>기준정보</h4>
          <NavLink to="/customers">거래처관리</NavLink>
          <NavLink to="/products">품목관리</NavLink>
        </div>

        <div className="menu-group">
          <h4>구매관리</h4>
          <NavLink to="/purchase">구매관리</NavLink>
        </div>

        <div className="menu-group">
          <h4>판매관리</h4>
          <NavLink to="/sales">판매관리</NavLink>
        </div>

        <div className="menu-group">
          <h4>재고관리</h4>
          <NavLink to="/inventory">재고관리</NavLink>
        </div>

      </nav>
    </aside>
  );
}

export default Sidebar;