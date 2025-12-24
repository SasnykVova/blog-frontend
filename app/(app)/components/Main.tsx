import { Typography } from "@/components/ui/Typography";
import React from "react";
import ArticalSwitcherSection from "./ArticalSwitcherSection";
import ArticalsSection from "./ArticalsSection";

const Main: React.FunctionComponent = () => {
  return (
    <main className=" flex-1 px-4">
      <Typography as="h1" variant="h2" className=" mb-5">
        Latest publications
      </Typography>
      <ArticalSwitcherSection />
      <ArticalsSection />
    </main>
  );
};

export default Main;
