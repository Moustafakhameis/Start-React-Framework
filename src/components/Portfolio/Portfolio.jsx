
import { useState, useEffect } from "react";
import PortfolioCSS from "./portfolio.module.css";
import homePink from "../../assets/images/homePink.png";
import homeCyan from "../../assets/images/homeCyan.png";
import homeBlack from "../../assets/images/homeBlack.png";

export default function Portfolio() {
  const imageSources = [
    homePink,
    homeCyan,
    homeBlack,
    homePink,
    homeCyan,
    homeBlack,
  ];

  const [slider, setSlider] = useState({ isVisible: false, currentIndex: 0 });

  const openSlider = (index) => {
    setSlider({ isVisible: true, currentIndex: index });
  };

  const closeSlider = () => {
    setSlider({ ...slider, isVisible: false });
  };

  const nextImage = () => {
    const nextIndex = (slider.currentIndex + 1) % imageSources.length;
    setSlider({ ...slider, currentIndex: nextIndex });
  };

  const prevImage = () => {
    const prevIndex =
      (slider.currentIndex - 1 + imageSources.length) % imageSources.length;
    setSlider({ ...slider, currentIndex: prevIndex });
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeSlider();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    if (slider.isVisible) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [slider]);

  return (
    <>
      <div className={`pt-4 ${PortfolioCSS.portfolio}`}>
        <div className={`text-center pt-4 mb-3 ${PortfolioCSS.titleBoxColor}`}>
          <h1 className="text-uppercase m-0 fw-bold mt-3">Portfolio Section</h1>
          <div className="d-flex justify-content-center align-items-center mb-2">
            <div className={`${PortfolioCSS.lineLeft} me-3`}></div>
            <i className="fa-solid fa-star"></i>
            <div className={`${PortfolioCSS.lineRight} ms-3`}></div>
          </div>
        </div>
        <div className="container">
          <div className="row g-5">
            {/* Divs مكتوبة بشكل يدوي كما طلبت */}
            <div className="col-lg-4 col-md-6">
              <div
                className={`rounded-3 overflow-hidden position-relative ${PortfolioCSS.box}`}
                onClick={() => openSlider(0)} // Index 0
              >
                <img
                  src={homePink}
                  className="w-100 rounded-3"
                  alt="portfolio item"
                />
                <div
                  className={`d-flex justify-content-center align-items-center ${PortfolioCSS.layer}`}
                >
                  <i className="text-white fa-solid fa-plus fa-6x"></i>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div
                className={`rounded-3 overflow-hidden position-relative ${PortfolioCSS.box}`}
                onClick={() => openSlider(1)} // Index 1
              >
                <img
                  src={homeCyan}
                  className="w-100 rounded-3"
                  alt="portfolio item"
                />
                <div
                  className={`d-flex justify-content-center align-items-center ${PortfolioCSS.layer}`}
                >
                  <i className="text-white fa-solid fa-plus fa-6x"></i>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div
                className={`rounded-3 overflow-hidden position-relative ${PortfolioCSS.box}`}
                onClick={() => openSlider(2)} // Index 2
              >
                <img
                  src={homeBlack}
                  className="w-100 rounded-3"
                  alt="portfolio item"
                />
                <div
                  className={`d-flex justify-content-center align-items-center ${PortfolioCSS.layer}`}
                >
                  <i className="text-white fa-solid fa-plus fa-6x"></i>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div
                className={`rounded-3 overflow-hidden position-relative ${PortfolioCSS.box}`}
                onClick={() => openSlider(3)} // Index 3
              >
                <img
                  src={homePink}
                  className="w-100 rounded-3"
                  alt="portfolio item"
                />
                <div
                  className={`d-flex justify-content-center align-items-center ${PortfolioCSS.layer}`}
                >
                  <i className="text-white fa-solid fa-plus fa-6x"></i>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div
                className={`rounded-3 overflow-hidden position-relative ${PortfolioCSS.box}`}
                onClick={() => openSlider(4)} // Index 4
              >
                <img
                  src={homeCyan}
                  className="w-100 rounded-3"
                  alt="portfolio item"
                />
                <div
                  className={`d-flex justify-content-center align-items-center ${PortfolioCSS.layer}`}
                >
                  <i className="text-white fa-solid fa-plus fa-6x"></i>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div
                className={`rounded-3 overflow-hidden position-relative ${PortfolioCSS.box}`}
                onClick={() => openSlider(5)} // Index 5
              >
                <img
                  src={homeBlack}
                  className="w-100 rounded-3"
                  alt="portfolio item"
                />
                <div
                  className={`d-flex justify-content-center align-items-center ${PortfolioCSS.layer}`}
                >
                  <i className="text-white fa-solid fa-plus fa-6x"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {slider.isVisible && (
        <div
          className={`${PortfolioCSS.slider} d-flex justify-content-center align-items-center`}
          onClick={closeSlider}
        >
          <div
            className={PortfolioCSS.sliderItem}
            style={{
              backgroundImage: `url(${imageSources[slider.currentIndex]})`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <i
              className={`fa-solid fa-arrow-left ${PortfolioCSS.prevIcon}`}
              onClick={prevImage}
            ></i>
            <i
              className={`fa-solid fa-xmark ${PortfolioCSS.closeIcon}`}
              onClick={closeSlider}
            ></i>
            <i
              className={`fa-solid fa-arrow-right ${PortfolioCSS.nextIcon}`}
              onClick={nextImage}
            ></i>
          </div>
        </div>
      )}
    </>
  );
}
