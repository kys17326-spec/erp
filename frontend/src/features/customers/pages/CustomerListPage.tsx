/*

거래처 목록 조회(Read)
거래처 등록(Create)
모달 관리
React Query 연동
ERP CRUD 기본 패턴 완성

*/
import { useState } from "react";

import CustomerEditModal from "../components/CustomerEditModal";
import Modal from "../../../shared/components/Modal";
import ConfirmDialog from "../../../shared/components/ConfirmDialog";
import { useModal } from "../../../shared/hooks/useModal";

import CustomerForm from "../components/CustomerForm";
import CustomerTable from "../components/CustomerTable";

import type {
  Customer,
  CustomerFormValues,
} from "../types/customer";

import {
  useCustomers,
  useCreateCustomer,
  useDeleteCustomer,
} from "../hooks/useCustomer";

function CustomerListPage() {
  const {
    data: customers,
    isLoading,
    isError,
    error,
  } = useCustomers();

  const createCustomer =
    useCreateCustomer();

  const deleteCustomer =
    useDeleteCustomer();

  const createModal = useModal();
  const deleteModal = useModal();
  const editModal = useModal();

  const [selectedCustomer, setSelectedCustomer] =
    useState<Customer | null>(null);

  const handleCreate = async (
    data: CustomerFormValues
  ) => {
    try {
      await createCustomer.mutateAsync(data);

      createModal.closeModal();
    } catch (error) {
      console.error(error);
      alert("등록에 실패했습니다.");
    }
  };

  const handleEdit = (
    customer: Customer
  ) => {
    setSelectedCustomer(customer);
    editModal.openModal();
  };
  const handleDeleteClick = (
    customer: Customer
  ) => {
    setSelectedCustomer(customer);
    deleteModal.openModal();
  };

  const handleDeleteConfirm =
    async () => {
      if (!selectedCustomer) {
        return;
      }

      try {
        await deleteCustomer.mutateAsync(
          selectedCustomer.id
        );

        deleteModal.closeModal();
        setSelectedCustomer(null);
      } catch (error) {
        console.error(error);
        alert("삭제에 실패했습니다.");
      }
    };

  if (isLoading) {
    return <div>로딩 중...</div>;
  }

  if (isError) {
    return (
      <div>
        오류가 발생했습니다.

        <pre>
          {error instanceof Error
            ? error.message
            : "Unknown Error"}
        </pre>
      </div>
    );
  }

  return (
    <div className="customer-page">
      <div className="page-header">
        <h1>거래처 관리</h1>

        <button
          type="button"
          onClick={createModal.openModal}
        >
          거래처 등록
        </button>
      </div>

      <CustomerTable
        customers={customers ?? []}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
      />

      <Modal
        open={createModal.isOpen}
        title="거래처 등록"
        onClose={createModal.closeModal}
      >
        <CustomerForm
          onSubmit={handleCreate}
          isLoading={
            createCustomer.isPending
          }
        />
      </Modal>

      <ConfirmDialog
        open={deleteModal.isOpen}
        title="거래처 삭제"
        message={
          selectedCustomer
            ? `${selectedCustomer.name} 거래처를 삭제하시겠습니까?`
            : "삭제하시겠습니까?"
        }
        confirmText="삭제"
        isLoading={
          deleteCustomer.isPending
        }
        onConfirm={
          handleDeleteConfirm
        }
        onCancel={() => {
          deleteModal.closeModal();
          setSelectedCustomer(null);
        }}
      />

      <CustomerEditModal
        open={editModal.isOpen}
        customer={selectedCustomer}
        onClose={() => {
          editModal.closeModal();
          setSelectedCustomer(null);
        }}
      />
    </div>
  );
}

export default CustomerListPage;