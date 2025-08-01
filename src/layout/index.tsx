import React from "react";
import type { ReactNode } from "react";
import Navbar from "../components/custom/Navbar";
import Footer from "@/components/custom/Footer";

type Props = {
  children: ReactNode;
};

export const Layout: React.FC<Props> = ({ children }) => {
  return (
    <>
      <div className="">
        <Navbar />
        <main className="">
          <div >{children}</div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Layout;
