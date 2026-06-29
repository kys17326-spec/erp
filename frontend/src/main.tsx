import React from "react";

//React 앱을 브라우저에 렌더링
import ReactDOM from "react-dom/client";

import App from "./App";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";


//ERP에서 사용하는 API 데이터 캐시 관리
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
).render(
  <React.StrictMode>
    {/* 프로젝트 전체에서 React Query 사용 가능하게 설정 */}
    <QueryClientProvider client={queryClient}>
      {/* 실제 ERP 화면의 최상위 컴포넌트 */}
      <App />
    </QueryClientProvider>
  </React.StrictMode>
);