// ERP 전체 공통 레이아웃
// Header 영역
// Sidebar 메뉴 영역
// 페이지 컨텐츠 영역
// React Router의 Outlet 렌더링

import { Outlet } from "react-router-dom";

import Header from "../shared/components/Header/index";
import Sidebar from "../shared/components/Sidebar/index";

function MainLayout() {
  return (
    <div className="layout">
      {/* ERP 상단 영역 */}
      <Header />

      <div className="layout-body">
        {/* ERP 메뉴 */}
        <Sidebar />

        <main className="layout-content">
          {/* 현재 URL에 맞는 페이지 출력 */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;