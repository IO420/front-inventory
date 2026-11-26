"use client";

import { useState, Suspense } from "react";
import BarNavigation from "../BarNavigation/BarNavigation";
import header from "./Header.module.css";

export default function HeaderNavigation({ role }: { role: number }) {
  const [openMenu, setOpenMenu] = useState(false);

  const toggleMenu = () => setOpenMenu(!openMenu);
  const closeMenu = () => setOpenMenu(false);

  if (role !== 1) return null;

  return (
    <>
      <div
        className={`${header.menuToggle} ${openMenu ? header.open : ""}`}
        onClick={toggleMenu}
      >
        <div></div>
        <div></div>
        <div></div>
      </div>

      <Suspense fallback={null}>
        <BarNavigation openMenu={openMenu} closeMenu={closeMenu} />
      </Suspense>
    </>
  );
}
//IO
