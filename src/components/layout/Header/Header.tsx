import { cookies } from "next/headers";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import header from "./Header.module.css";
import HeaderNavigation from "./HeaderNavigation";
import { verifySession } from "@/lib/session";

async function UserSection() {
  const cookieStore = await cookies();
  const userName = cookieStore.get("userName")?.value ?? "";

  return <span className={header.userName}>{userName}</span>;
}

async function OrganizationSection() {
  const cookieStore = await cookies();
  const organization = cookieStore.get("organization")?.value ?? "";

  return <span className={header.organization}>{organization}</span>;
}

async function NavigationSection() {
  const cookieStore = await cookies();
  const token = cookieStore.get("authToken")?.value;
  const session = await verifySession(token);

  if (!session) return null;

  const role = Number(session.role ?? 1);

  return (
    <div data-navigation="true" style={{ display: "contents" }}>
      <HeaderNavigation role={role} />
    </div>
  );
}

export default async function Header() {
  return (
    <>
      <header className={header.header}>
        <div className={header.containerLink}>
          <Suspense fallback={null}>
            <NavigationSection />
          </Suspense>
          <Link href={"/"} className={header.link}>
            <div className={header.logoContainer}>
              <Image
                className={header.logo}
                src="/ctrlbyz.svg"
                alt="Logo FES"
                fill
                style={{ objectFit: "contain" }}
              />
            </div>
            <Suspense
              fallback={<span className={header.organization}>Loading</span>}
            >
              <OrganizationSection />
            </Suspense>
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
