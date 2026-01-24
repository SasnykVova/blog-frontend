import { Typography } from "@/components/ui/Typography";
import React, { Suspense } from "react";
import ArticalSwitcherSection from "./ArticalSwitcherSection";
import ArticalsSection from "./ArticalsSection";

const Main: React.FunctionComponent = () => {
  return (
    <main className=" flex-1 px-4">
      <Typography as="h1" variant="h2" className=" mb-5">
        Latest publications
      </Typography>
      <ArticalSwitcherSection />
      <Suspense fallback={null}>
        <ArticalsSection />
      </Suspense>
    </main>
  );
};

export default Main;
