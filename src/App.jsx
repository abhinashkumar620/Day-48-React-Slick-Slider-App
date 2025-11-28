import React from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Custom arrows
const NextArrow = ({ onClick }) => (
  <div
    className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/80
    text-black w-10 h-10 flex items-center justify-center rounded-full 
    cursor-pointer shadow-md z-20"
    onClick={onClick}
  >
    →
  </div>
);

const PrevArrow = ({ onClick }) => (
  <div
    className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/80
    text-black w-10 h-10 flex items-center justify-center rounded-full 
    cursor-pointer shadow-md z-20"
    onClick={onClick}
  >
    ←
  </div>
);

const App = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  const slides = [
    {
      id: 1,
      img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
      title: "Discover Your Next Adventure",
      subtitle: "Travel the world with comfort and style.",
    },
    {
      id: 2,
      img: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1400&q=80",
      title: "Experience Nature Like Never Before",
      subtitle: "Find peace in breathtaking destinations.",
    },
    {
      id: 3,
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
      title: "Your Dream Vacation Awaits",
      subtitle: "Let us take you on an unforgettable journey.",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="w-full bg-black p-5 shadow-2xl text-white">
        <div>
          <h2 className="text-2xl uppercase">Slick slides</h2>
        </div>
        <div>

        </div>

      </div>
      <Slider {...settings}>

        {slides.map((slide) => (
          <div key={slide.id}>
            <div
              className="w-full h-[85vh] bg-cover bg-center relative"
              style={{ backgroundImage: `url(${slide.img})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40"></div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col mt-9  items-start justify-center px-40 lg:px-50 text-white">
                <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-2xl mb-6 max-w-xl drop-shadow-md">
                  {slide.subtitle}
                </p>

                <button className="bg-black hover:bg-black text-white px-6 py-3 rounded-lg text-lg shadow-lg">
                  Explore Now
                </button>
              </div>
            </div>
          </div>
        ))}

      </Slider>
    </div>
  );
};

export default App;
