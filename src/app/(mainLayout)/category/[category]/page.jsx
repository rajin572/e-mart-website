import React, { Suspense } from "react";
import Link from "next/link";
import { LuArrowLeft, LuPackage } from "react-icons/lu";
import Container from "../../../../components/shared/Conatiner";
import { categories } from "../../../../components/HomePage/ShopByCategory";

export async function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

const formatSlug = (slug) =>
  slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const CategoryContent = async ({ params }) => {
  const { category: slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  const name = category ? category.name : formatSlug(slug);
  const countLabel = category
    ? category.comingSoon
      ? "Coming soon"
      : `${category.productCount} product${category.productCount === 1 ? "" : "s"}`
    : "";

  return (
    <Container className="py-10 sm:py-14">
      <nav className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-blue-600">
          Home
        </Link>
        <span>/</span>
        <span className="font-medium text-slate-900">{name}</span>
      </nav>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {name}
        </h1>
        {countLabel && (
          <p className="text-sm text-muted-foreground">{countLabel}</p>
        )}
      </div>

      <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <LuPackage className="size-8" aria-hidden />
        </div>
        <h2 className="mt-5 text-xl font-semibold text-slate-900">
          {category?.comingSoon ? "Coming soon" : "No products to show yet"}
        </h2>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          {category?.comingSoon
            ? `We are preparing products for ${name}. Check back soon.`
            : `Products for ${name} will be added here soon.`}
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          <LuArrowLeft className="size-4" aria-hidden />
          Back to Home
        </Link>
      </div>
    </Container>
  );
};

const CategoryPage = ({ params }) => {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <CategoryContent params={params} />
    </Suspense>
  );
};

export default CategoryPage;
