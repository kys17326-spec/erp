// 전체 URL 관리
// 로그인 여부 확인
// 페이지 연결
// ERP 메뉴 라우팅 설정

import { Navigate, Route, Routes } from "react-router-dom";

import MainLayout from "../../layouts/MainLayout";

import LoginPage from "../../pages/LoginPage";
import DashboardPage from "../../pages/DashboardPage";

import CustomerListPage from "../../features/customers/pages/CustomerListPage";
import ProductListPage from "../../features/products/pages/ProductListPage";
import InventoryPage from "../../features/inventory/pages/InventoryPage";

function AppRouter() {
  // TODO: 나중에 Zustand Store로 교체
  const isLoggedIn = true;
  
  // 나중에:
  // const { isLoggedIn } = useAuthStore();

  // ERP 로그인 화면만 접근 가능
  if (!isLoggedIn) {
    return (
      <Routes>
        <Route path="*" element={<LoginPage />} />
      </Routes>
    );
  }

  return (
    <Routes>
      {/* ERP 공통 화면 */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />


        {/* ERP 첫 화면

        매출 현황
        재고 현황
        최근 공지 */}
        <Route
          path="/dashboard"
          element={<DashboardPage />}
        />

        {/* 거래처 관리 */}
        <Route
          path="/customers"
          element={<CustomerListPage />}
        />

        {/* 품목 관리 */}
        <Route
          path="/products"
          element={<ProductListPage />}
        />

        {/* 재고 관리 */}
        <Route
          path="/inventory"
          element={<InventoryPage />}
        />

        <Route
          path="*"
          element={<Navigate to="/dashboard" replace />}
        />
      </Route>
    </Routes>
  );
}

export default AppRouter;