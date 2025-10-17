import React from "react";
import classNames from "classnames";
import "./Button.scss";

export default function Button(props) {
  const { type, className, onClick, children } = props;

  return (
    <button
      type={type}
      onClick={onClick}
      className={classNames("btn", className)}
    >
      {children}
    </button>
  );
}
