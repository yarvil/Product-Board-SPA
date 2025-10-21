import React from "react";
import PropTypes from "prop-types";

function ModalWrapper({ children, onClose }) {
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
ModalWrapper.propTypes = {
  children: PropTypes.node,
  onClose: PropTypes.func,
};

export default ModalWrapper;
