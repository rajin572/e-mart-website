import React from "react";
import Container from "./Conatiner";
import { LuShoppingBag } from "react-icons/lu";
import { FiBox } from "react-icons/fi";
import { MdShoppingCart } from "react-icons/md";
import Link from "next/link";
import { BiSearch } from "react-icons/bi";

const categorieItems = [
  {
    id: 1,
    categoryName: "All Products",
    url: "/category/all-product",
  },
  {
    id: 2,
    categoryName: "Chal & Dal",
    url: "/category/chal-dal",
  },
  {
    id: 3,
    categoryName: "Fresh Vegetables",
    url: "/category/fresh-vegetables",
  },
  {
    id: 4,
    categoryName: "Fresh Fruits",
    url: "/category/fresh-fruits",
  },
  {
    id: 5,
    categoryName: "Fish & Meat",
    url: "/category/fish-meat",
  },
  {
    id: 6,
    categoryName: "Oil & Ghee",
    url: "/category/oil-ghee",
  },
  {
    id: 7,
    categoryName: "Spices",
    url: "/category/spices",
  },
  {
    id: 8,
    categoryName: "Dairy & Eggs",
    url: "/category/dairy-eggs",
  },
  {
    id: 9,
    categoryName: "Snacks & Biscuits",
    url: "/category/snacks-biscuits",
  },
  {
    id: 10,
    categoryName: "Beverages",
    url: "/category/beverages",
  },
  {
    id: 11,
    categoryName: "Cleaning Supplies",
    url: "/category/cleaning-supplies",
  },
];

const Navbar = () => {
  return (
    <div className="">
      <div className="border-b">
        <Container className=" flex justify-between items-center py-2">
          <h3 className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <LuShoppingBag className="size-5" aria-hidden />
            </span>
            <span className="text-lg font-bold tracking-tight whitespace-nowrap">
              E Mart
            </span>
          </h3>
          <form
            action="/products"
            role="search"
            className="relative order-last w-full md:order-none md:w-auto md:max-w-xl md:flex-1"
          >
            <input
              type="search"
              name="q"
              aria-label="Search products"
              placeholder="Search rice, dal, fish..."
              className="h-11 w-full rounded-lg border border-input bg-background pr-12 pl-4 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 md:text-sm"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute inset-y-1 right-1 flex w-10 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <BiSearch className="size-5" aria-hidden />
            </button>
          </form>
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
      <div className="border-b bg-background">
        <Container className="flex flex-wrap items-center justify-start gap-x-8 gap-y-2 py-3 text-sm text-foreground">
          {categorieItems.map((item) => (
            <Link
              key={item.id}
              href={item.url}
              className="whitespace-nowrap transition-colors hover:text-primary"
            >
              {item.categoryName}
            </Link>
          ))}
        </Container>
      </div>
    </div>
  );
};

export default Navbar;
