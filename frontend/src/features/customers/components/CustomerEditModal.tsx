import Modal from "../../../shared/components/Modal";

import CustomerForm from "./CustomerForm";

import type {
  Customer,
  CustomerFormValues,
} from "../types/customer";

import { useUpdateCustomer } from "../hooks/useCustomer";

type Props = {
  open: boolean;
  customer: Customer | null;
  onClose: () => void;
};

function CustomerEditModal({
  open,
  customer,
  onClose,
}: Props) {
  const updateCustomer =
    useUpdateCustomer();

  if (!customer) {
    return null;
  }

  const handleSubmit = async (
    data: CustomerFormValues
  ) => {
    try {
      await updateCustomer.mutateAsync({
        id: customer.id,
        customer: data,
      });

      onClose();
    } catch (error) {
      console.error(error);
      alert("수정에 실패했습니다.");
    }
  };

  return (
    <Modal
      open={open}
      title="거래처 수정"
      onClose={onClose}
    >
      <CustomerForm
        defaultValues={{
          name: customer.name,
          type: customer.type,
          phone: customer.phone,
          address: customer.address,
        }}
        onSubmit={handleSubmit}
        isLoading={
          updateCustomer.isPending
        }
      />
    </Modal>
  );
}

export default CustomerEditModal;