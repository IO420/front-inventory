import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import header from "./Header.module.css";
import HeaderNavigation from "./HeaderNavigation";

export default async function Header() {
  const cookieStore = await cookies();

  let role: number = 1;
  const userName: string = cookieStore.get("userName")?.value ?? "";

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
