/*

거래처 등록(Create)
거래처 수정(Update)
입력값 검증
모달 내부에서 사용
React Hook Form 적용

*/

import { useForm } from "react-hook-form";

// export type CustomerFormValues = {
//   name: string;
//   type: "고객" | "공급업체";
//   phone: string;
//   address: string;
// };

import type { CustomerFormValues, } from "../types/customer";

type Props = {
  defaultValues?: CustomerFormValues;
  onSubmit: (data: CustomerFormValues) => void;
  isLoading?: boolean;
};

function CustomerForm({
  defaultValues,
  onSubmit,
  isLoading = false,
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CustomerFormValues>({
    defaultValues: defaultValues ?? {
      name: "",
      type: "고객",
      phone: "",
      address: "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>거래처명</label>

        <input
          {...register("name", {
            required: "거래처명을 입력해주세요.",
          })}
        />

        {errors.name && (
          <p>{errors.name.message}</p>
        )}
      </div>

      <div>
        <label>구분</label>

        <select {...register("type")}>
          <option value="고객">고객</option>
          <option value="공급업체">
            공급업체
          </option>
        </select>
      </div>

      <div>
        <label>전화번호</label>

        <input
          {...register("phone", {
            required: "전화번호를 입력해주세요.",
          })}
        />

        {errors.phone && (
          <p>{errors.phone.message}</p>
        )}
      </div>

      <div>
        <label>주소</label>

        <input
          {...register("address", {
            required: "주소를 입력해주세요.",
          })}
        />

        {errors.address && (
          <p>{errors.address.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
      >
        {isLoading ? "저장 중..." : "저장"}
      </button>
    </form>
  );
}

export default CustomerForm;