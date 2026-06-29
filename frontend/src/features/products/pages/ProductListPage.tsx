// 품목(상품) 관리 CRUD 기본 구조
// 재고/구매/판매의 핵심 데이터
// ERP에서 가장 중요한 기준 데이터 중 하나
// 추후 재고관리, 주문관리와 직접 연결됨

import { useEffect, useState } from "react";

// ERP 핵심 기준정보
// 모든 판매/구매/재고의 기준이 됨
type Product = {
  id: number;
  name: string;
  code: string;
  price: number;
  stock: number;
};

function ProductListPage() {
  const [products, setProducts] = useState<Product[]>([]);

  // TODO: API 연동 (Spring Boot)
  useEffect(() => {
    const mockData: Product[] = [
      {
        id: 1,
        name: "노트북",
        code: "P-1001",
        price: 1200000,
        stock: 15,
      },
      {
        id: 2,
        name: "모니터",
        code: "P-1002",
        price: 300000,
        stock: 30,
      },
    ];
    
    // product.price.toLocaleString()
    // Product
    // ├─ Sales (판매)
    // ├─ Purchase (구매)
    // ├─ Inventory (재고)
    // └─ Accounting (회계)

    setProducts(mockData);
  }, []);

  return (
    <div className="product-page">
      <h1>품목 관리</h1>

      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>품목명</th>
            <th>품목코드</th>
            <th>가격</th>
            <th>재고</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>{product.code}</td>
              <td>{product.price.toLocaleString()} 원</td>
              <td>{product.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductListPage;