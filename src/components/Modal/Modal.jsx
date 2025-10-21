import React from "react";
import "./Modal.scss";
import { ModalWrapper, ModalClose } from "./index";
import PropTypes from "prop-types";

function Modal(props) {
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

Modal.propTypes = {
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
  children: PropTypes.node,
};

export default Modal;
