import React from "react";
import PopularTagsSection from "./PopularTagsSection";
import RecentComments from "./RecentComments";

const Aside: React.FunctionComponent = () => {
  return (
    <aside className=" min-w-85">
      <PopularTagsSection />
      <RecentComments />
    </aside>
  );
};

export default Aside;
