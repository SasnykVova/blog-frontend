import React from "react";
import ArticalBreadcrumbs from "./ArticalBreadcrumbs";
import ArticalContent from "./ArticalContent";
import ArticalComments from "./ArticalComments";

const Artical: React.FunctionComponent = () => {
  return (
    <div className=" max-w-200 mx-auto mb-8">
      <ArticalBreadcrumbs />
      <ArticalContent />
      <ArticalComments />
    </div>
  );
};

export default Artical;
