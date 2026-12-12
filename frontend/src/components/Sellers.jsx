
import React, { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ui/BestSellers.css";

const products = [
    { id: 11, name: "Burt's Bees Baby Bee Getting Started Gift Set", img: "https://picsum.photos/seed/best-1/400/400", price: "$12.00" },
    { id: 12, name: "Celtic Cross iPhone 6 Case Eco Friendly Bamboo ...", img: "https://picsum.photos/seed/best-2/400/400", price: "$22.00" },
    { id: 13, name: "Chef'n Buttercup Butter Maker", img: "https://picsum.photos/seed/best-3/400/400", price: "$12.00 – $14.00" },
    { id: 14, name: "Cressi Pro Light Open Heel Diving Fin", img: "https://picsum.photos/seed/best-4/400/400", oldPrice: "$65.00", price: "$55.00" },
    { id: 15, name: "Baby Bee Lotion And Wash Travel Kit", img: "https://picsum.photos/seed/best-5/400/400", price: "$9.00" },
    { id: 16, name: "Bamboo Phone Case Floral Edition", img: "https://picsum.photos/seed/best-6/400/400", price: "$19.00" },
    { id: 17, name: "Butter Keeper Glass Jar With Lid", img: "https://picsum.photos/seed/best-7/400/400", price: "$8.00 – $11.00" },
    { id: 18, name: "Snorkel Fins Adjustable Dive Pair", img: "https://picsum.photos/seed/best-8/400/400", oldPrice: "$80.00", price: "$60.00" },
];

export default function BestSellers() {
    const trackRef = useRef(null);

    const scroll = (dir) => {
        const el = trackRef.current;
        if (!el) return;

        const card = el.querySelector(".seller-card");
        const step = card ? card.offsetWidth + 30 : 300;

        el.scrollBy({ left: dir * step, behavior: "smooth" });
    };

    return (
        <section className="sellers container">
            <h2 className="sellers__title">
                <span className="sellers__dot"></span>
                <span>Best Sellers In Sport Shoes Category</span>
                <span className="sellers__dot"></span>
            </h2>

            <div className="sellers__wrap">
                <button
                    type="button"
                    className="sellers__arrow sellers__arrow--left"
                    onClick={() => scroll(-1)}
                    aria-label="Previous"
                >
                    <FiChevronLeft size={18} />
                </button>

                <div className="sellers__track" ref={trackRef}>
                    {products.map((p) => (
                        <a href={`/product/${p.id}`} className="seller-card" key={p.id}>
                            <div className="seller-card__img">
                                <img src={p.img} alt={p.name} />
                            </div>

                            <h3 className="seller-card__name">{p.name}</h3>

                            <p className="seller-card__price">
                                {p.oldPrice && <del>{p.oldPrice}</del>}
                                <span>{p.price}</span>
                            </p>
                        </a>
                    ))}
                </div>

                <button
                    type="button"
                    className="sellers__arrow sellers__arrow--right"
                    onClick={() => scroll(1)}
                    aria-label="Next"
                >
                    <FiChevronRight size={18} />
                </button>
            </div>
        </section>
    );
}
