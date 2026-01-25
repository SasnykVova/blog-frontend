import React from "react";
import Main from "./Main";
import Aside from "./Aside";

const MainSection: React.FunctionComponent = () => {
  return (
    <div className="custom-container flex flex-col gap-12 xl:flex-row">
      <Main />
      <Aside />
    </div>
  );
};

export default MainSection;
