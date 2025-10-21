import React from "react";
import PropTypes from "prop-types";
import classNames from "classnames";
import "./Button.scss";

function Button(props) {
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

Button.propTypes = {
  className: PropTypes.string,
  type: PropTypes.string,
  onClick: PropTypes.func,
  children: PropTypes.node,
};

export default Button;
