
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Home.css";

const Home = () => {
  const slides = [
    { id: 1, image: "https://thetravelshots.com/wp-content/uploads/2020/10/darjeeling.jpg", title: "Darjeeling Hills" },
    { id: 2, image: "https://i.natgeofe.com/n/a50f7239-ff6d-4874-9448-25d94d8d1c80/sundarbans-bangladesh_16x9.jpg?w=1200", title: "Sundarbans Forest" },
    { id: 3, image: "https://cdn.pixabay.com/photo/2017/12/31/14/43/victoria-memorial-3052473_1280.jpg", title: "Kolkata Heritage" },
    { id: 4, image: "https://hblimg.mmtcdn.com/content/hubble/img/tarapith/mmt/activities/m_Hazarduari%20Palace_Murshidabad-2_l_427_640.jpg", title: "Murshidabad Palace" },
    { id: 5, image: "https://www.mytourplans.com/storage/ck/010623044104-digha2.jpg", title: "Digha beaches" }
    
  ];

  return (
    <div className="home">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        className="swiper-container"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="slide">
              <img src={slide.image} alt={slide.title} className="slide-img" />
              <div className="slide-text">
                <h2>{slide.title}</h2>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Home;
