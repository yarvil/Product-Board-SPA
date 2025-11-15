import React, { useContext } from "react";
import { ViewContext } from "context/ViewContext";
import classNames from "classnames";
import "./Button.scss";

const ViewToggle = () => {
  const { view, setView } = useContext(ViewContext);

  return (
    <div className="view-toggle">
      <button
        onClick={() => setView("grid")}
        className={classNames("btn-view", { active: view === "grid" })}
      >
        Картки
      </button>
      <button
        onClick={() => setView("list")}
        className={classNames("btn-view", { active: view === "list" })}
      >
        Список
      </button>
    </div>
  );
};

export default ViewToggle;
