// ERP 상단 헤더 표시
// 시스템명 표시
// 로그인 사용자 표시
// 로그아웃 기능
// 향후 알림, 다크모드, 프로필 메뉴 확장 가능

import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    // logout();

    navigate("/login");
  };

  return (
    <header className="header">
      <div className="header-left">
        <h1>ERP SYSTEM</h1>
      </div>

      <div className="header-right">
        <span>관리자</span>

        {/* 추후: */}
        {/* <span>{user.name}</span>     */}

        <button
          type="button"
          onClick={handleLogout}
        >
          로그아웃
        </button>
      </div>
    </header>
  );
}

export default Header;