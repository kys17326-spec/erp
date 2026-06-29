// React Router를 활성화하는 컴포넌트
import { BrowserRouter } from "react-router-dom";

// 실제 페이지 이동 규칙을 담당
import AppRouter from "./app/router";

function App() {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
}

export default App;