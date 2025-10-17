import React from "react";
import "./Modal.scss";
import Modal from "./Modal";
import ModalHeader from "./ModalHeader";
import ModalBody from "./ModalBody";
import ModalFooter from "./ModalFooter";

export default function ModalImage(props) {
  const { isOpen, onClose, imgSrc, title, text } = props;
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalHeader></ModalHeader>
      <ModalBody>
        <img src={imgSrc} alt="img" />
        <h2 className="modal__title">{title}</h2>
        <p className="modal__subtitle">{text}</p>
      </ModalBody>
      <ModalFooter
        firstText="NO, CANCEL"
        onClose={onClose}
        secondaryText="YES, DELETE"
      />
    </Modal>
  );
}
