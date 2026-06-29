/*

ERP 공통 모달 컴포넌트
거래처 등록/수정
품목 등록/수정
사용자 등록
구매/판매 등록

사용 예시
<Modal
  open={isOpen}
  title="거래처 등록"
  onClose={handleClose}
>
  <CustomerForm
    onSubmit={handleSubmit}
  />
</Modal>

*/

import React from "react";

type ModalProps = {
  open: boolean;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
};

function Modal({
  open,
  title,
  children,
  onClose,
}: ModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
    >
      <div
        className="modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>{title}</h2>

          <button
            type="button"
            onClick={onClose}
          >
            X
          </button>
        </div>

        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Modal;