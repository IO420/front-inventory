"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./BarNavigation.css";

interface BarNavigationProps {
  openMenu: boolean;
  closeMenu: () => void;
}

export default function BarNavigation({
  openMenu,
  closeMenu,
}: BarNavigationProps) {
  const [openSubMenu, setOpenSubMenu] = useState<number | null>(null);

  const pathname = usePathname();

  const isActive = (paths: string[]) => {
    return paths.some((path) =>
      path === "/" ? pathname === "/" : pathname.startsWith(path),
    );
  };

  const toggleSubMenu = (index: number) => {
    if (typeof window !== "undefined" && window.innerWidth <= 1000) {
      setOpenSubMenu(openSubMenu === index ? null : index);
    }
  };

  const handleLinkClick = () => {
    closeMenu();
    setOpenSubMenu(null);
  };

  return (
    <aside className={`sidebarNavigation ${openMenu ? "active" : ""}`}>
      <nav className="barNavigation">
        <ul>
          <li className={`subMenu ${isActive(["/"]) ? "active" : ""}`}>
            <Link href="/" className="links" onClick={handleLinkClick}>
              <span>Panel de Control</span>
            </Link>
          </li>

          <li
            className={`subMenu ${openSubMenu === 1 ? "open" : ""} ${isActive(["/inventory", "/create"]) ? "active" : ""}`}
          >
            <span onClick={() => toggleSubMenu(1)}>Inventario</span>
            <ul>
              <Link
                href="/inventory"
                className="links"
                onClick={handleLinkClick}
              >
                <li>Gestionar Inventario</li>
              </Link>

              <Link
                href="/create/products"
                className="links"
                onClick={handleLinkClick}
              >
                <li>Crear producto</li>
              </Link>

              <Link
                href="/create/productType"
                className="links"
                onClick={handleLinkClick}
              >
                <li>Crear Categoria</li>
              </Link>

              <Link
                href="/create/unit"
                className="links"
                onClick={handleLinkClick}
              >
                <li>Crear Unidad de medida</li>
              </Link>
            </ul>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
//IO
