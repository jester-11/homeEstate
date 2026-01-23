import "./style.css";
import IMG_1 from "../../assets/IMG_1.jpg";
import IMG_2 from "../../assets/IMG_2.jpg";
import IMG_3 from "../../assets/IMG_3.jpg";
import IMG_4 from "../../assets/IMG_4.jpg";
import IMG_5 from "../../assets/IMG_5.jpg";
import IMG_7 from "../../assets/IMG_7.jpg";
import IMG_10 from "../../assets/IMG_10.jpg";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Mousewheel } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Gallery = () => {
  const images = [IMG_1, IMG_2, IMG_3, IMG_4, IMG_5, IMG_7, IMG_10];

  return (
    <section className="gallerySection">
      <div className="swiperWrapper">
        <h2>Gallery Section</h2>
        <Swiper
          modules={[Navigation, Pagination, Mousewheel]}
          spaceBetween={20}
          slidesPerView="auto"
          centeredSlides={true}
          navigation
          pagination={{ clickable: true }}
          mousewheel={{ forceToAxis: true }}
          loop={true}
          grabCursor={true}
          autoplay={true}
        >
          {images.map((img, i) => (
            <SwiperSlide key={i}>
              <img src={img} alt={`Gallery ${i + 1}`} draggable={false} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Gallery;
