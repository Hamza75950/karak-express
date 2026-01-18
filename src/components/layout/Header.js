"use client";
import { CartContext } from "../AppContext";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useContext, useState } from "react";
import ShoppingCart from "@/components/icons/ShoppingCart";
import Hamburger from "@/components/icons/Hamburger";

function AuthLinks({ status, userName }) {
  if (status === "authenticated") {
    return (
      <>
        <Link href={"/profile"} className="whitespace-nowrap">
          {" "}
          Hello, {userName}{" "}
        </Link>
        <button
          onClick={() => signOut()}
          className="bg-primary rounded-full text-white px-8 py-2"
        >
          Logout
        </button>
      </>
    );
  } else {
    return (
      <>
        <Link href={"/login"}> Login </Link>
        <Link
          href={"/register"}
          className="bg-primary rounded-full text-white px-8 py-2"
        >
          Register
        </Link>
      </>
    );
  }
}
export default function Header() {
  const session = useSession();
  const status = session?.status;
  const userData = session.data?.user;
  let userName = userData?.name || userData?.email;
  const { cartProducts } = useContext(CartContext);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  if (userName && userName.includes(" ")) {
    userName = userName.split(" ")[0];
  }
  return (
    <header className="bg-primary p-2">
      <div className="flex md:hidden justify-between items-center">
        <Link
          className="flex gap-2 items-center  font-semibold text-2xl"
          href={"/"}
        >
          <div>
            <Image
              src={"/logo.png"}
              width={50}
              height={50}
              alt={"Karak Express"}
              className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 object-contain absolute z-50"
            />
          </div>
          {/* <div className="mt-2">Pizzeria</div> */}

          {/* layout={'fill'} objectFit={'contain'} */}
        </Link>
        <div className="flex items-center gap-4">
          <Link className="relative mr-2" href={"/cart"}>
            <ShoppingCart />
            {cartProducts?.length > 0 && (
              <span
                className="absolute -top-2 -right-4 bg-primary text-white text-xs
    py-1 px-1 rounded-full leading-3"
              >
                {cartProducts.length}
              </span>
            )}
          </Link>

          <button
            className="p-2 border-0"
            onClick={() => setMobileNavOpen((prev) => !prev)}
          >
            <Hamburger />
          </button>
        </div>
      </div>
      {mobileNavOpen && (
        <div
          onClick={() => setMobileNavOpen(false)}
          className="md:hidden p-4 bg-white rounded-lg mt-2 flex flex-col text-center gap-2"
        >
          <Link href={"/"}>Home</Link>
          <Link href={"/menu"}>Menu</Link>
          <Link href={"/#about"}>About</Link>
          <Link href={"/#contact"}>Contact</Link>
          <AuthLinks status={status} userName={userName} />
        </div>
      )}
      <div className="md:flex items-center justify-between hidden ">
        <nav className="flex items-center  gap-8 text-white font-semibold">
          <Link
            className="flex gap-2  text-white font-semibold text-2xl absolute top-4 z-50"
            href={"/"}
          >
            <div>
              <Image
                src={"/logo.png"}
                height={50}
                width={50}
                alt={"Karak Express"}
              />
            </div>
          </Link>
          <Link href={"/"} className="pl-16">
            Home
          </Link>
          <Link href={"/menu"}>Menu</Link>
          <Link href={"/#about"}>About</Link>
          <Link href={"/#contact"}>Contact</Link>
        </nav>
        <nav className="flex items-center gap-4 text-white font-semibold">
          <AuthLinks status={status} userName={userName} />
          <Link className="relative" href={"/cart"}>
            <ShoppingCart />
            {cartProducts?.length > 0 && (
              <span
                className="absolute -top-2 -right-4 bg-primary text-white text-xs
  py-1 px-1 rounded-full leading-3"
              >
                {cartProducts.length}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
