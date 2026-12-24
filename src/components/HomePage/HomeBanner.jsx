import { Suspense } from "react";
import bannerImage1 from "../../../public/assets/banner1.jpg";

import Image from "next/image";
import Link from "next/link";
import Container from "../shared/Conatiner";
import HomeSlider from "./HomeSlider";

const HomeBanner = () => {
  return (
    <Container className="py-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Suspense
          fallback={
            <div className="h-[320px] rounded-2xl bg-slate-200 sm:h-[400px] lg:col-span-2 lg:h-[480px]" />
          }
        >
          <HomeSlider />
        </Suspense>

        <Link
          href="/products"
          className="group relative block h-[320px] overflow-hidden rounded-2xl sm:h-[400px] lg:h-[480px]"
        >
          <Image
            src={bannerImage1}
            alt="New Arrival"
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
      </div>
    </Container>
  );
};

export default HomeBanner;
