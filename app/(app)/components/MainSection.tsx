import React from "react";
import Main from "./Main";
import Aside from "./Aside";

const MainSection: React.FunctionComponent = () => {
  return (
    <div className="custom-container py-8 flex gap-5">
      <Main />
      <Aside />
    </div>
  );
};

export default MainSection;
