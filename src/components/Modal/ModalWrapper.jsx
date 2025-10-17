import React from "react";
import "./Modal.scss";

export default function ModalWrapper({ children, onClose }) {
  return (
    <div className="modal__overlay" onClick={onClose}>
      <div
        className="modal__window"
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
