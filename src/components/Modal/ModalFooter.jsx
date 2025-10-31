import React from "react";
import Button from "components/Button/Button";
import PropTypes from "prop-types";

function ModalFooter(props) {
  const { firstText, secondaryText, onClose, onConfirm } = props;
  return (
    <div className="modal__footer">
      {firstText && (
        <Button className="btn--transparent" onClick={onClose}>
          {firstText}
        </Button>
      )}
      {secondaryText && (
        <Button className="btn--purple" onClick={onConfirm}>
          {secondaryText}
        </Button>
      )}
    </div>
  );
}

ModalFooter.propTypes = {
  firstText: PropTypes.string,
  secondaryText: PropTypes.string,
  onClose: PropTypes.func,
  onConfirm: PropTypes.func,
};

export default ModalFooter;
