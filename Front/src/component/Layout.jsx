import React from "react";
import { Outlet } from "react-router-dom";
import RightSideBar from "./SideBar/RightSideBar";
function Layout() {
  return (
    <div className="h-screen flex font-sa text-[#51514D]">
      <RightSideBar />
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;
