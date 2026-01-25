import React from "react";
import Header from "./Header";
import Footer from "./Footer";

interface IAppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FunctionComponent<IAppLayoutProps> = ({ children }) => {
  return (
    <div className=" min-h-screen flex flex-col">
      <Header />
      <div className=" flex-1 bg-background mt-15.25 py-8 px-4 sm:px-8">
        {children}
      </div>
      <Footer />
    </div>
  );
};

export default AppLayout;
