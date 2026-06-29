/*

모달 상태 관리
모달 열기
모달 닫기
ERP 전체 공통 Hook

*/

import { useCallback, useState } from "react";

export const useModal = (
  initialState = false
) => {
  const [isOpen, setIsOpen] =
    useState(initialState);

  const openModal = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggleModal = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return {
    isOpen,
    openModal,
    closeModal,
    toggleModal,
  };
};