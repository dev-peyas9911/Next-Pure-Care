"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const NavLink = ({ children, href }) => {
  const pathname = usePathname();
  console.log(pathname);
  // Check if current path matches the link href
  const isActive = pathname === href;

  const combinedClasses =
    ` ${isActive ? "text-blue-500 underline font-bold" : ""}`.trim();
  return (
    <Link href={href} className={combinedClasses}>
      {children}
    </Link>
  );
};

export default NavLink;
