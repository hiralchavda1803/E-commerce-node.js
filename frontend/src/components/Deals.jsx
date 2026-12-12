
import React, { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ui/TodaysDeals.css";

const products = [
    {
        id: 1,
        name: "Air Jordan Baby infant 3Pcs sets bodysuit layette",
        img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600",
        oldPrice: "$219.00",
        price: "$40.00"
    },
    {
        id: 2,
        name: "5 Piece 5.5 9.75 Inches Nesting Mixing Bowl Set",
        img: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600",
        price: "$10.00 – $14.00"
    },
    {
        id: 3,
        name: "Alexander McQueen 344023BUK0O 2305",
        img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
        price: "$299.00"
    },
    {
        id: 4,
        name: "Alka seltzer Original Effervescent Tablets 72 Count",
        img: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600",
        price: "$6.00 – $9.00"
    },
    {
        id: 5,
        name: "Kids Bodysuit And Cap Gift Set",
        img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600",
        oldPrice: "$120.00",
        price: "$35.00"
    },
    {
        id: 6,
        name: "Ceramic Mixing Bowl Collection",
        img: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600",
        price: "$18.00 – $24.00"
    },
    {
        id: 7,
        name: "Leather Tote Handbag Tan",
        img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
        price: "$199.00"
    },
    {
        id: 8,
        name: "Heartburn Relief Tablets 36 Count",
        img: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600",
        price: "$4.00 – $7.00"
    },
];

export default function Deals() {

    const trackRef = useRef(null);

    const scroll = (dir) => {
        const el = trackRef.current;

        if (!el) return;

        const card = el.querySelector(".deal-card");
        const step = card ? card.offsetWidth + 30 : 300;

        el.scrollBy({
            left: dir * step,
            behavior: "smooth"
        });
    };

    return (
        <section className="deals container">

            <h2 className="deals__title">
                <span className="deals__dot"></span>
                <span>Today's Deals</span>
                <span className="deals__dot"></span>
            </h2>

            <div className="deals__wrap">

                <button
                    type="button"
                    className="deals__arrow deals__arrow--left"
                    onClick={() => scroll(-1)}
                    aria-label="Previous"
                >
                    <FiChevronLeft size={18} />
                </button>

                <div className="deals__track" ref={trackRef}>

                    {products.map((p) => (

                        <a
                            href={`/product/${p.id}`}
                            className="deal-card"
                            key={p.id}
                        >

                            <div className="deal-card__img">
                                <img src={p.img} alt={p.name} />
                            </div>

                            <h3 className="deal-card__name">
                                {p.name}
                            </h3>

                            <p className="deal-card__price">
                                {p.oldPrice && <del>{p.oldPrice}</del>}
                                <span>{p.price}</span>
                            </p>

                        </a>

                    ))}

                </div>

                <button
                    type="button"
                    className="deals__arrow deals__arrow--right"
                    onClick={() => scroll(1)}
                    aria-label="Next"
                >
                    <FiChevronRight size={18} />
                </button>

            </div>

        </section>
    );
}
