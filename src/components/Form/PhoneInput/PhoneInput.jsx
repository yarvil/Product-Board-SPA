import React from "react";
import { useField } from "formik";
import { PatternFormat } from "react-number-format";
import classNames from "classnames";

export default function PhoneInput({ label, isError, ...props }) {
  const [field, meta, helpers] = useField(props);
  return (
    <div className="input-wrapper">
      {label && (
        <label className="input-label" htmlFor={props.id}>
          {label}
        </label>
      )}
      <PatternFormat
        {...field}
        {...props}
        format="+38 (###)-###-##-##"
        allowEmptyFormatting="_"
        mask="_"
        onValueChange={(values) => {
          helpers.setValue(values.value);
        }}
        className={classNames("input-checkout", "input--medium", {
          "input-invalid": isError,
        })}
      />
      {isError && <p className="input-error">{meta.error}</p>}
    </div>
  );
}
