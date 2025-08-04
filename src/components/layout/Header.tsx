import React from "react";
import Navbar from "../nav/NavBar";
import TopNav from "../nav/TopNav";

export default function Header() {
  return (
    <div className="w-full">
      <TopNav />
      <Navbar />
    </div>
  );
}
