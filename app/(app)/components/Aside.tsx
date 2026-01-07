import React from "react";
import PopularTagsSection from "./PopularTagsSection";
import RecentComments from "./RecentComments";

const Aside: React.FunctionComponent = () => {
  return (
    <aside className=" min-w-85 flex flex-col gap-8 flex-[0_0_400px]">
      <PopularTagsSection />
      <RecentComments />
    </aside>
  );
};

export default Aside;
