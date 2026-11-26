import Image from "next/image";
import Link from "next/link";
import header from "./Header.module.css";
import HeaderNavigation from "./HeaderNavigation";

export default async function Header() {
  let role: number = 1;
  let userName: string = "Usuario UNAM";

  return (
    <>
      <header className={header.header}>
        <div className={header.containerLink}>
          <HeaderNavigation role={role} />
          <Link href={"/"}>
            <div className={header.logoContainer}>
              <Image
                className={header.logo}
                src="/ctrlbyz.svg"
                alt="Logo FES"
                fill
                style={{ objectFit: "contain" }}
              />
            </div>
          </Link>
        </div>

        <div className={header.rightSection}>
          <span className={header.userName}>{userName}</span>
        </div>
      </header>
    </>
  );
}
//IO
