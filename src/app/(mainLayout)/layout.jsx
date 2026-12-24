import Navbar from "../../components/shared/Navbar";
import React from "react";
import Footer from "../../components/shared/Footer";

const MainLayout = ({ children }) => {
  return (
    <div>
      <Navbar />
      <main className=" min-h-screen">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
