"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import bannerImage1 from "../../../public/assets/banner1.jpg";
import bannerImage2 from "../../../public/assets/banner2.jpg";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import Image from "next/image";

const slides = [bannerImage2, bannerImage1, bannerImage2];

const HomeSlider = () => {
  return (
    <div className="lg:col-span-2">
      <Swiper
        className="home-banner-swiper h-[320px] overflow-hidden rounded-2xl sm:h-[400px] lg:h-[480px]"
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        spaceBetween={0}
        slidesPerView={1}
      >
        {slides.map((image, index) => (
          <SwiperSlide key={index} className="h-full w-full!">
            <div className="relative h-full w-full overflow-hidden rounded-2xl">
              <Image
                src={image}
                alt={`Banner ${index + 1}`}
                fill
                priority={index === 0}
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <style jsx global>{`
        .home-banner-swiper .swiper-button-next,
        .home-banner-swiper .swiper-button-prev {
          width: 32px;
          height: 32px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.9);
          color: #0f172a;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }
        .home-banner-swiper .swiper-button-next::after,
        .home-banner-swiper .swiper-button-prev::after {
          font-size: 13px;
          font-weight: 700;
        }
        .home-banner-swiper .swiper-pagination {
          bottom: 14px !important;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }
        .home-banner-swiper .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: #ffffff;
          opacity: 0.9;
          margin: 0 !important;
          transition:
            width 0.25s ease,
            background 0.25s ease;
        }
        .home-banner-swiper .swiper-pagination-bullet-active {
          width: 26px;
          border-radius: 9999px;
          background: #2563eb;
          outline: 2px solid rgba(255, 255, 255, 0.9);
          outline-offset: 1px;
        }
        @media (max-width: 640px) {
          .home-banner-swiper .swiper-button-next,
          .home-banner-swiper .swiper-button-prev {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default HomeSlider;
