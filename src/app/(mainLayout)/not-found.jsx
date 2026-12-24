import React from "react";
import Link from "next/link";
import { FiArrowLeft, FiShoppingBag } from "react-icons/fi";
import Container from "../../components/shared/Conatiner";

const NotFound = () => {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-[7rem] leading-none font-extrabold tracking-tighter text-primary sm:text-[10rem]">
        404
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
        Oops! Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted-foreground sm:text-base">
        The page you are looking for might have been removed, renamed, or is
        temporarily unavailable.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          <FiArrowLeft className="size-4" aria-hidden />
          Go Home
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-lg border border-primary px-5 py-3 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <FiShoppingBag className="size-4" aria-hidden />
          Browse Products
        </Link>
      </div>
    </Container>
  );
};

export default NotFound;
