import React from "react";
import ModalImage from "../src/components/Modal/ModalImage";
import ModalText from "../src/components/Modal/ModalText";
import { render, screen, fireEvent } from "@testing-library/react";

const onClose = jest.fn();
const onConfirm = jest.fn();

describe("testing for ModalImage", () => {
  it("should render img, title and text when open", () => {
    render(
      <ModalImage
        isOpen={true}
        imgSrc="/img.jpg"
        title="Test title"
        text="Test text"
      />
    );
    expect(screen.getByAltText("img")).toHaveAttribute("src", "/img.jpg");
    expect(screen.getByText("Test title")).toBeInTheDocument();
    expect(screen.getByText("Test text")).toBeInTheDocument();
  });

  it("should not render content when closed", () => {
    render(<ModalImage isOpen={false} />);
    expect(screen.queryByAltText("img")).toBeNull();
    expect(screen.queryByText(/./)).toBeNull();
  });

  it("should call click onClose", () => {
    render(
      <ModalImage
        isOpen={true}
        imgSrc="/img.jpg"
        title="Test title"
        text="Test text"
        onClose={onClose}
        firstText="Cancel"
        secondaryText="OK"
      />
    );
    fireEvent.click(screen.getByText("Cancel"));
    expect(onClose).toHaveBeenCalled();
  });

  it("should call click onConfirm", () => {
    render(
      <ModalImage
        isOpen={true}
        imgSrc="/img.jpg"
        title="Test title"
        text="Test text"
        onConfirm={onConfirm}
        firstText="Cancel"
        secondaryText="OK"
      />
    );
    fireEvent.click(screen.getByText("OK"));
    expect(onConfirm).toHaveBeenCalled();
  });
});

describe("testing for ModalText", () => {
  it("should render title and text when open", () => {
    render(<ModalText isOpen={true} title="Test title" text="Test text" />);
    expect(screen.getByText("Test title")).toBeInTheDocument();
    expect(screen.getByText("Test text")).toBeInTheDocument();
  });

  it("should not render content when closed", () => {
    render(<ModalText isOpen={false} />);
    expect(screen.queryByText(/./)).toBeNull();
  });

  it("should call click onConfirm", () => {
    render(
      <ModalText
        isOpen={true}
        title="Test title"
        text="Test text"
        onConfirm={onConfirm}
        secondaryText="OK"
      />
    );
    fireEvent.click(screen.getByText("OK"));
    expect(onConfirm).toHaveBeenCalled();
  });
});
