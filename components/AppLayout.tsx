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
      <main className=" flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default AppLayout;
