/*

삭제 확인
저장 취소 확인
승인/반려 확인
ERP 공통 확인 다이얼로그

*/

import Modal from "../Modal";

type ConfirmDialogProps = {
  open: boolean;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

function ConfirmDialog({
  open,
  title = "확인",
  message,
  confirmText = "확인",
  cancelText = "취소",
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Modal
      open={open}
      title={title}
      onClose={onCancel}
    >
      <div className="confirm-dialog">
        <p>{message}</p>

        <div className="confirm-dialog-actions">
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading
              ? "처리 중..."
              : confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmDialog;