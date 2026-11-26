import { cookies } from "next/headers";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import header from "./Header.module.css";
import HeaderNavigation from "./HeaderNavigation";

async function UserSection() {
  const cookieStore = await cookies();
  const userName = cookieStore.get("userName")?.value ?? "";

  return <span className={header.userName}>{userName}</span>;
}

export default async function Header() {
  let role: number = 1;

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
          <Suspense fallback={<span className={header.userName}>Loading</span>}>
            <UserSection />
          </Suspense>
        </div>
      </header>
    </>
  );
}
//IO
