import React from "react";
import "./Modal.scss";
import Button from "../Button/Button";

export default function ModalFooter(props) {
  const { firstText, secondaryText, firstClick, secondaryClick, onClose } =
    props;
  return (
    <div className="modal__footer">
      {firstText && (
        <Button className="btn--purple" onClick={firstClick || onClose}>
          {firstText}
        </Button>
      )}
      {secondaryText && (
        <Button className="btn--transparent" onClick={secondaryClick}>
          {secondaryText}
        </Button>
      )}
    </div>
  );
}
