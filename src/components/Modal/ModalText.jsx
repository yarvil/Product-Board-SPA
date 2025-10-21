import React from "react";
import PropTypes from "prop-types";
import { Modal, ModalHeader, ModalBody, ModalFooter } from "./index";

function ModalText(props) {
  const { isOpen, onClose, title, text, secondaryText, onConfirm } = props;
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalHeader></ModalHeader>
      <ModalBody>
        <h2 className="modal__title">{title}</h2>
        <p className="modal__subtitle">{text}</p>
      </ModalBody>
      <ModalFooter secondaryText={secondaryText} onConfirm={onConfirm} />
    </Modal>
  );
}

ModalText.propTypes = {
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
  onConfirm: PropTypes.func,
  title: PropTypes.string,
  text: PropTypes.string,
  secondaryText: PropTypes.string,
};

export default ModalText;
