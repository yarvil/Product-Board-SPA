import React, { useState } from "react";
import "./App.scss";
import Button from "../components/Button/Button";
import imgSrc from "../images/placeholder.png";
import ModalImage from "../components/Modal/ModalImage";
import ModalText from "../components/Modal/ModalText";

export default function App() {
  const [isFirstModalOpen, setIsFirstModalOpen] = useState(false);
  const [isSecondModalOpen, setIsSecondModalOpen] = useState(false);
  return (
    <>
      <div className="btn-wrapper">
        <Button
          onClick={() => setIsFirstModalOpen(true)}
          className="btn--green"
          type="button"
        >
          Open first modal
        </Button>
        <Button
          onClick={() => setIsSecondModalOpen(true)}
          className="btn--green"
          type="button"
        >
          Open second modal
        </Button>
      </div>
      <ModalImage
        isOpen={isFirstModalOpen}
        onClose={() => setIsFirstModalOpen(false)}
        imgSrc={imgSrc}
        title="Product Delete!"
        text="By clicking the “Yes, Delete” button, PRODUCT NAME will be deleted."
      />
      <ModalText
        isOpen={isSecondModalOpen}
        onClose={() => setIsSecondModalOpen(false)}
        title='Add Product "NAME"'
        text="Description for you product"
      />
    </>
  );
}
