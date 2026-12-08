import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Link } from "react-router-dom";

export default function PortfoSlider({ items }) {
  return (
    <div className="w-full mr-auto min-w-0">
      <Swiper
        slidesPerView={5}
        spaceBetween={20}
        modules={[Autoplay, Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          320: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 5,
          },
        }}
        className="relative pb-10"
      >
        {items.map((item) => (
          <SwiperSlide key={item.id}>
            <a href={item.link}  target="_blank"  rel="noopener noreferrer">
            <div className="relative h-auto">
              <div className="flex flex-col text-white">
                <div className="relative overflow-hidden rounded-3xl h-[500px]">
                  <img
                    src={item.image}
                    className="object-cover w-full h-full"
                    alt="products"
                  />
                </div>
              </div>
            </div>
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
