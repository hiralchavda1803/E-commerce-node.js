
import React, { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./ui/Items.css";

const products = [
    {
        id: 1,
        name: "Jack Wolfskin Men's Gecko Fleece Pullover",
        price: "$46.00",
        img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600"
    },
    {
        id: 2,
        name: "Golden State Fruit California Fruit Gift Box",
        price: "$45.00 – $51.00",
        img: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600"
    },
    {
        id: 3,
        name: "Douwe Egberts Excellent Aroma Whole Beans Coffee...",
        price: "$31.00",
        img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600"
    },
    {
        id: 4,
        name: "Cressi Pro Light Open Heel Diving Fin",
        oldPrice: "$65.00",
        price: "$55.00",
        img: "https://images.unsplash.com/photo-1530053969600-caed2596d242?w=600"
    },
    {
        id: 5,
        name: "Men's Outdoor Winter Jacket",
        price: "$59.00",
        img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
    },
    {
        id: 6,
        name: "Fresh Seasonal Fruit Gift Box",
        price: "$42.00",
        img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600"
    },
    {
        id: 7,
        name: "Premium Coffee Beans",
        price: "$28.00",
        img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600"
    },
    {
        id: 8,
        name: "Professional Diving Fins",
        price: "$60.00",
        img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600"
    }
];

function Items() {

    const slider = useRef(null);

    function leftSlide() {
        slider.current.scrollBy({
            left: -410,
            behavior: "smooth"
        });
    }

    function rightSlide() {
        slider.current.scrollBy({
            left: 410,
            behavior: "smooth"
        });
    }

    return (
        <section className="most-viewed">

            <div className="items-heading">
                <span></span>
                <h2>MOST-VIEWED ITEMS</h2>
                <span></span>
            </div>

            <div className="items-wrap">

                <button
                    type="button"
                    className="items-arrow items-left"
                    onClick={leftSlide}
                    aria-label="Previous products"
                >
                    <FiChevronLeft />
                </button>

                <div className="items-slider" ref={slider}>

                    {products.map((item) => (
                        <div className="items-card" key={item.id}>

                            <div className="items-image">
                                <img
                                    src={item.img}
                                    alt={item.name}
                                />
                            </div>

                            <div className="items-info">

                                <h3>{item.name}</h3>

                                <p className="items-price">
                                    {item.oldPrice && (
                                        <del>{item.oldPrice}</del>
                                    )}
                                    <span>{item.price}</span>
                                </p>

                            </div>

                        </div>
                    ))}

                </div>

                <button
                    type="button"
                    className="items-arrow items-right"
                    onClick={rightSlide}
                    aria-label="Next products"
                >
                    <FiChevronRight />
                </button>

            </div>

        </section>
    );
}

export default Items;
