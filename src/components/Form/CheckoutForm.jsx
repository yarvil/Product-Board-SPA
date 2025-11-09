import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { actionCheckout } from "@store/slices/app.slice";
import Button from "components/Button/Button";
import "./CheckoutForm.scss";
import classNames from "classnames";
import PhoneInput from "./PhoneInput/PhoneInput";

const ValidateSchema = Yup.object().shape({
  firstName: Yup.string()
    .min(2, "Імʼя дуже коротке")
    .max(15, "Імʼя дуже довге")
    .matches(/^[A-Za-zА-Яа-яЁёІіЇїЄє']+$/, "Тільки літери")
    .required("Обовʼязкове поле"),
  lastName: Yup.string()
    .min(2, "Прізвище дуже коротке")
    .max(15, "Прізвище дуже довге")
    .matches(/^[A-Za-zА-Яа-яЁёІіЇїЄє']+$/, "Тільки літери")
    .required("Обовʼязкове поле"),
  age: Yup.number().required("Обовʼязкове поле"),
  adress: Yup.string().required("Обовʼязкове поле"),
  phone: Yup.string()
    .transform((value) => value.replace(/\D/g, ""))
    .matches(/^\d{12}$/, "Введіть повний номер")
    .required("Обовʼязкове поле"),
});

export default function CheckoutForm() {
  const dispatch = useDispatch();
  return (
    <Formik
      initialValues={{
        firstName: "",
        lastName: "",
        age: "",
        adress: "",
        phone: "",
      }}
      validationSchema={ValidateSchema}
      onSubmit={(values) => {
        dispatch(actionCheckout());
        console.log(
          `Покупець: ${values.firstName} ${values.lastName}. Вік: ${values.age}. Номер телефону: ${values.phone}. Адреса доставки: ${values.adress}`
        );
      }}
    >
      {({ touched, errors }) => (
        <Form>
          <div className="form-wrapper">
            <div className="input-wrapper">
              <label className="input-label" htmlFor="firstName">
                Імʼя *
              </label>
              <Field
                className={classNames("input-checkout", {
                  "input-invalid": touched.firstName && errors.firstName,
                })}
                id="firstName"
                name="firstName"
                placeholder="Ваше імʼя"
              />
              <ErrorMessage
                className="input-error"
                name="firstName"
                component="p"
              />
            </div>
            <div className="input-wrapper">
              <label className="input-label" htmlFor="lastName">
                Прізвище *
              </label>
              <Field
                className={classNames("input-checkout", {
                  "input-invalid": touched.lastName && errors.lastName,
                })}
                id="lastName"
                name="lastName"
                placeholder="Ваше прізвище"
              />
              <ErrorMessage
                className="input-error"
                name="lastName"
                component="p"
              />
            </div>
          </div>
          <div className="form-wrapper">
            <div className="input-wrapper">
              <label className="input-label" htmlFor="adress">
                Адреса *
              </label>
              <Field
                className={classNames("input-checkout", {
                  "input-invalid": touched.adress && errors.adress,
                })}
                id="adress"
                name="adress"
                placeholder="Ваша адреса"
              />
              <ErrorMessage
                className="input-error"
                name="adress"
                component="p"
              />
            </div>
            <div className="input-wrapper">
              <label className="input-label" htmlFor="age">
                Вік *
              </label>
              <Field
                className={classNames("input-checkout", "input--small", {
                  "input-invalid": touched.age && errors.age,
                })}
                id="age"
                name="age"
                placeholder="Ваш вік"
              />
              <ErrorMessage className="input-error" name="age" component="p" />
            </div>
            <PhoneInput
              id="phone"
              name="phone"
              label="Номер телефону *"
              isError={touched.phone && errors.phone}
            />
          </div>
          <Button type="submit" className="btn--purple">
            Checkout
          </Button>
        </Form>
      )}
    </Formik>
  );
}
