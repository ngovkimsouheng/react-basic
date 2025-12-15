import React from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router";
export default function Mainlayout() {
  return (
    <>
      <Navbar></Navbar>
      <Outlet></Outlet>
    </>
  );
}
