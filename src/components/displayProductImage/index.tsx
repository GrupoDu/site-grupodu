"use client";

import styles from "./styles.module.scss";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export const ProductImages = ({ images }: { images: string[] }) => {
  if (images.length < 2) {
    return (
      <Image
        src={images[0]}
        alt={"product-image"}
        className={styles.imagemProduto}
        width={300}
        height={300}
      />
    );
  }

  return (
    <Swiper
      className={styles.swiper}
      spaceBetween={50}
      slidesPerView={1}
      modules={[Autoplay]}
      loop={true}
      autoplay={{ delay: 4000 }}
    >
      {images.map((image, index) => (
        <SwiperSlide key={index}>
          <Image
            src={image}
            alt={"product-image"}
            className={styles.imagemProduto}
            width={300}
            height={300}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};
