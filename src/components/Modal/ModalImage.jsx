import React from "react";
import PropTypes from "prop-types";
import { Modal, ModalHeader, ModalBody, ModalFooter } from "./index";

function ModalImage(props) {
  const {
    isOpen,
    onClose,
    onConfirm,
    imgSrc,
    title,
    text,
    firstText,
    secondaryText,
  } = props;
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalHeader></ModalHeader>
      <ModalBody>
        <img src={imgSrc} alt="img" />
        <h2 className="modal__title">{title}</h2>
        <p className="modal__subtitle">{text}</p>
      </ModalBody>
      <ModalFooter
        firstText={firstText}
        onClose={onClose}
        onConfirm={onConfirm}
        secondaryText={secondaryText}
      />
    </Modal>
  );
}

ModalImage.propTypes = {
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
  onConfirm: PropTypes.func,
  imgSrc: PropTypes.string,
  title: PropTypes.string,
  text: PropTypes.string,
  firstText: PropTypes.string,
  secondaryText: PropTypes.string,
};

export default ModalImage;
