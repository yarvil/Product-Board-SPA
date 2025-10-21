import React from "react";
import closeIcon from "../../images/close_icon.svg";
import PropTypes from "prop-types";

function ModalClose({ onClick }) {
  return (
    <button className="modal__close" onClick={onClick}>
      <img src={closeIcon} />
    </button>
  );
}

ModalClose.propTypes = {
  onClick: PropTypes.func,
};

export default ModalClose;
