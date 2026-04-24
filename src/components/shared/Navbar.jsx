import Image from "next/image";
import Link from "next/link";
import React from "react";
import Container from "./Container";
import NavLink from "../buttons/NavLink";

const Navbar = () => {
  const links = (
    <>
      <li>
        <NavLink href={"/"}>Home</NavLink>
      </li>
      <li>
        <NavLink href={"/services"}>Services</NavLink>
      </li>
      <li>
        <NavLink href={"/my-bookings"}>My Bookings</NavLink>
      </li>
      <li>
        <NavLink href={"/contact"}>Contact</NavLink>
      </li>
    </>
  );
  return (
    <div className="bg-base-100">
      <Container>
        <div className="navbar text-primary">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                {links}
              </ul>
            </div>
            <Link href={"/"}>
              <div className="flex items-center">
                <Image
                  src="/logo.png"
                  alt="logo"
                  width={50}
                  height={50}
                  className="w-10 h-10"
                ></Image>
                <h2 className="text-3xl font-semibold">
                  Pure<span className="text-primary">Care</span>
                </h2>
              </div>
            </Link>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">{links}</ul>
          </div>
          <div className="navbar-end">
            <Link
              href={"/register"}
              className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/30 rounded-lg transition-colors"
            >
              Register
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Navbar;
