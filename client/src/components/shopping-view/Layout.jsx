import React from "react";
import { Outlet } from "react-router";
import ShoppingHeader from "./Header";
import Footer from "./Footer";

const ShoppingLayout = () => {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-paper">
      {/* common header */}
      <ShoppingHeader />
      <main className="flex w-full flex-1 flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default ShoppingLayout;
