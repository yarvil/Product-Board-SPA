import React from "react";
import "./Modal.scss";
import Modal from "./Modal";
import ModalHeader from "./ModalHeader";
import ModalBody from "./ModalBody";
import ModalFooter from "./ModalFooter";

export default function ModalText(props) {
  const { isOpen, onClose, title, text } = props;
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalHeader></ModalHeader>
      <ModalBody>
        <h2 className="modal__title">{title}</h2>
        <p className="modal__subtitle">{text}</p>
      </ModalBody>
      <ModalFooter firstText="ADD TO FAVORITE" />
    </Modal>
  );
}
