import React from "react";
import "./Modal.scss";
import ModalWrapper from "./ModalWrapper";
import ModalClose from "./ModalClose";

export default function Modal(props) {
  const { isOpen, onClose, children } = props;
  if (!isOpen) {
    return null;
  }
  return (
    <ModalWrapper onClose={onClose}>
      <ModalClose onClick={onClose} />
      {children}
    </ModalWrapper>
  );
}
