import React from "react";
import { Outlet } from "react-router-dom";
import TopNav from "./TopNav";
import NewRecordFAB from "./NewRecordFAB";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <Outlet />
      <NewRecordFAB />
    </div>
  );
}