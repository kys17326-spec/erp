// ERP 시스템 로그인 화면
// 토큰 발급 시작 지점
// 로그인 성공 시 /dashboard 이동
// 추후 JWT 인증과 연결되는 핵심 페이지

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  // 입력값 관리
  // React 기본 상태관리
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // TODO: 실제 API 연동 (Spring Boot)
    if (userId === "admin" && password === "1234") {
      
      // 로그인 상태 유지
      // 추후 Axios interceptor에서 사용
      localStorage.setItem("accessToken", "dummy-token");
      navigate("/dashboard");
    } else {
      alert("아이디 또는 비밀번호가 올바르지 않습니다.");
    }
  };

  return (
    <div className="login-container">
      <h1>ERP LOGIN</h1>

      <form onSubmit={handleLogin}>
        <div>
          <input
            type="text"
            placeholder="User ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">
          로그인
        </button>
      </form>
    </div>
  );
}

export default LoginPage;