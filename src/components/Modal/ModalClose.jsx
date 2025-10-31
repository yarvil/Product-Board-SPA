import React from "react";
import CloseIcon from "./icons/close_icon.svg?react";
import PropTypes from "prop-types";

function ModalClose({ onClick }) {
  return (
    <button className="modal__close" onClick={onClick}>
      <CloseIcon />
    </button>
  );
}

ModalClose.propTypes = {
  onClick: PropTypes.func,
};

export default ModalClose;
