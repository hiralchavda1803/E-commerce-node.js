
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ui/FindGift.css";

const gifts = [
    {
        key: "beauty",
        title: "Beauty Must-Haves",
        img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700",
        link: "/gifts/beauty",
    },
    {
        key: "summer",
        title: "Trendy Summer",
        img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
        link: "/gifts/summer",
    },
    {
        key: "kids",
        title: "Kids Fashion",
        img: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=700",
        link: "/gifts/kids",
    },
    {
        key: "tech",
        title: "Tech Gadgets",
        img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700",
        link: "/gifts/tech",
    },
];

export default function Gift() {
    return (
        <section className="gift container">

            <h2 className="gift__title">
                <span className="gift__dot"></span>
                <span>Find The Perfect Gift</span>
                <span className="gift__dot"></span>
            </h2>

            <div className="gift__grid">

                {gifts.map((g) => (
                    <a
                        href={g.link}
                        className={`gift-card gift-card--${g.key}`}
                        key={g.key}
                    >
                        <img src={g.img} alt={g.title} />

                        <span className="gift-card__label">
                            {g.title}
                        </span>
                    </a>
                ))}

            </div>

        </section>
    );
}
