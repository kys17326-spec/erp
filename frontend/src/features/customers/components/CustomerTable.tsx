/*

거래처 목록 테이블 전용 컴포넌트
수정 버튼
삭제 버튼
행 선택
목록 화면과 테이블 UI 분리

*/

import type { Customer } from "../types/customer";

type Props = {
  customers: Customer[];
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
};

function CustomerTable({
  customers,
  onEdit,
  onDelete,
}: Props) {
  if (customers.length === 0) {
    return (
      <div>
        등록된 거래처가 없습니다.
      </div>
    );
  }

  return (
    <table className="customer-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>거래처명</th>
          <th>구분</th>
          <th>전화번호</th>
          <th>주소</th>
          <th>관리</th>
        </tr>
      </thead>

      <tbody>
        {customers.map((customer) => (
          <tr key={customer.id}>
            <td>{customer.id}</td>
            <td>{customer.name}</td>
            <td>{customer.type}</td>
            <td>{customer.phone}</td>
            <td>{customer.address}</td>

            <td>
              <button
                type="button"
                onClick={() =>
                  onEdit(customer)
                }
              >
                수정
              </button>

              <button
                type="button"
                onClick={() =>
                  onDelete(customer)
                }
              >
                삭제
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default CustomerTable;