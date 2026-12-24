import React from "react";
import Container from "./Conatiner";
import { LuShoppingBag } from "react-icons/lu";
import { FiBox } from "react-icons/fi";
import { MdShoppingCart } from "react-icons/md";
import Link from "next/link";

const Navbar = () => {
  return (
    <div className="">
      <Container className=" flex justify-between items-center py-2">
        <h3 className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <LuShoppingBag className="size-5" aria-hidden />
          </span>
          <span className="text-lg font-bold tracking-tight whitespace-nowrap">
            E Mart
          </span>
        </h3>
        <div className="flex items-center gap-10">
          <Link href="/order">
            <button className="flex items-center gap-1 px-4 py-2 border border-primary rounded cursor-pointer">
              <FiBox className="size-5" />
              <span>My Orders</span>
            </button>
          </Link>
          <Link href="/cart" className="cursor-pointer!">
            <button className="flex items-center gap-1 px-4 py-2 border border-primary bg-primary text-primary-foreground rounded">
              <MdShoppingCart className="size-5" aria-hidden />
              Cart
              <span className="tabular-nums">
                {0}
                <span className="sr-only"> items</span>
              </span>
            </button>
          </Link>
        </div>
      </Container>
    </div>
  );
};

export default Navbar;
