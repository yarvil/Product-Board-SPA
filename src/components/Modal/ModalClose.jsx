import React from "react";
import closeIcon from "../../images/close_icon.svg";
import "./Modal.scss";

export default function ModalClose({ onClick }) {
  return (
    <button className="modal__close" onClick={onClick}>
      <img src={closeIcon} />
    </button>
  );
}
