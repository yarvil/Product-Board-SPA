import React from "react";
import Button from "../src/components/Button/Button";
import { render, screen, fireEvent } from "@testing-library/react";

const handleClick = jest.fn();

describe("testing for Button", () => {
  it("should render with children", () => {
    render(
      <Button>
        <span>Test</span>
      </Button>
    );
    expect(screen.getByText("Test")).toBeInTheDocument();
  });

  it("should have default class btn", () => {
    render(<Button>Test</Button>);
    expect(screen.getByText("Test")).toHaveClass("btn");
  });

  it("should render with additional classes", () => {
    render(<Button className="test">Test</Button>);
    expect(screen.getByText("Test")).toHaveClass("test");
  });

  it("should have the correct type", () => {
    render(<Button type="submit">Test</Button>);
    expect(screen.getByText("Test")).toHaveAttribute("type", "submit");
  });

  it("should call onClick", () => {
    render(<Button onClick={handleClick}>Test</Button>);
    fireEvent.click(screen.getByText("Test"));
    expect(handleClick).toHaveBeenCalled();
  });
});
