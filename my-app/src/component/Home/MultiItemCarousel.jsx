import React from "react";
import SliderLib from "react-slick";
const Slider = SliderLib.default || SliderLib;

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { topMeel } from "./topMeel";
import CarouselItem from "./CarouselItem";

const MultiItemCarousel = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 1,
        // accessibility: true,        // enables keyboard arrow navigation
        swipe: true,                // enables mouse/touch drag
        swipeToSlide: true,         // allows swiping to any slide
        draggable: true,            // enables mouse drag
        focusOnSelect: true,
    };

    return (
        <div className="px-10 py-10">
            <Slider {...settings}>
                {topMeel.map((item, index) => (
                    <CarouselItem
                        key={index}
                        image={item.image}
                        title={item.title}  // ✅ was item.tittle
                    />
                ))}
            </Slider>
        </div>
    );
};

export default MultiItemCarousel;