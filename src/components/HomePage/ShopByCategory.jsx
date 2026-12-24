import Link from "next/link";
import {
  LuApple,
  LuCarrot,
  LuCookie,
  LuCupSoda,
  LuDroplet,
  LuEgg,
  LuFish,
  LuFlame,
  LuSprayCan,
  LuWheat,
} from "react-icons/lu";
import Container from "../shared/Conatiner";

export const categories = [
  {
    name: "Chal & Dal",
    slug: "chal-dal",
    icon: LuWheat,
    productCount: 2,
  },
  {
    name: "Fresh Vegetables",
    slug: "fresh-vegetables",
    icon: LuCarrot,
    productCount: 1,
  },
  {
    name: "Fresh Fruits",
    slug: "fresh-fruits",
    icon: LuApple,
    productCount: 1,
  },
  {
    name: "Fish & Meat",
    slug: "fish-meat",
    icon: LuFish,
    productCount: 1,
  },
  {
    name: "Oil & Ghee",
    slug: "oil-ghee",
    icon: LuDroplet,
    productCount: 1,
  },
  {
    name: "Spices",
    slug: "spices",
    icon: LuFlame,
    productCount: 1,
  },
  {
    name: "Dairy & Eggs",
    slug: "dairy-eggs",
    icon: LuEgg,
    productCount: 1,
  },
  {
    name: "Snacks & Biscuits",
    slug: "snacks-biscuits",
    icon: LuCookie,
    comingSoon: true,
  },
  {
    name: "Beverages",
    slug: "beverages",
    icon: LuCupSoda,
    comingSoon: true,
  },
  {
    name: "Cleaning Supplies",
    slug: "cleaning-supplies",
    icon: LuSprayCan,
    comingSoon: true,
  },
];

const ShopByCategory = () => {
  return (
    <section className="bg-background-color py-10 sm:py-12">
      <Container>
        <h2 className="mb-6 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Shop by category
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500 hover:shadow-md"
              >
                <Icon
                  className="size-10 shrink-0 text-blue-600"
                  strokeWidth={1.7}
                  aria-hidden
                />
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-slate-900 transition-colors group-hover:text-blue-700">
                    {category.name}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {category.comingSoon
                      ? "Coming soon"
                      : `${category.productCount} product${category.productCount === 1 ? "" : "s"}`}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default ShopByCategory;
