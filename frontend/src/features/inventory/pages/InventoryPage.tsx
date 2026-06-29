// ERP 재고 현황 조회
// 입고/출고 기반 수량 관리 구조
// 구매/판매와 직접 연결되는 핵심 모듈
// 실제 ERP에서 가장 “데이터가 자주 바뀌는 화면”

import { useEffect, useState } from "react";

// ERP 재고의 기본 구조
type Inventory = {
  id: number;
  productName: string;
  productCode: string;
  quantity: number;
  warehouse: string;
};

function InventoryPage() {
  const [inventory, setInventory] = useState<Inventory[]>([]);

  // TODO: API 연동 (Spring Boot)
  useEffect(() => {
    // 구매 → 입고 → 재고 증가
    // 판매 → 출고 → 재고 감소
    const mockData: Inventory[] = [
      {
        id: 1,
        productName: "노트북",
        productCode: "P-1001",
        quantity: 10,
        warehouse: "서울창고",
      },
      {
        id: 2,
        productName: "모니터",
        productCode: "P-1002",
        quantity: 25,
        warehouse: "부산창고",
      },
    ];

    setInventory(mockData);
  }, []);

  return (
    <div className="inventory-page">
      <h1>재고 관리</h1>

      <table className="inventory-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>품목명</th>
            <th>품목코드</th>
            <th>창고</th>
            <th>수량</th>
          </tr>
        </thead>

        <tbody>
          {inventory.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.productName}</td>
              <td>{item.productCode}</td>
              <td>{item.warehouse}</td>
              <td>{item.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default InventoryPage;