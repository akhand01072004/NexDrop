import React from "react";
import { MainCarouselData } from "./MainCaroseldata";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { Link } from "react-router-dom";

const MainCarousel = () => {
  const items = MainCarouselData.map((item, index) => (
    <Link to={item.path} key={index}>
      <img
        src={item.image}
        alt={`slide-${index}`}
        className="w-full h-[600px] object-cover rounded-lg cursor-pointer"
      />
    </Link>
  ));

  return (
    <AliceCarousel
      mouseTracking
      items={items}
      autoPlay
      autoPlayInterval={3000}
      infinite
      disableButtonsControls
      disableDotsControls={false}
    />
  );
};

export default MainCarousel;
