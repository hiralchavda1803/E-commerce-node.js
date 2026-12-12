
import React, { useEffect, useState } from "react";
import { FiChevronUp } from "react-icons/fi";
import { Link } from "react-router-dom";
import axios from "axios";
import "./ui/Categories.css";

const categories = [
    {
        img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
        items: [
            "Clothing And Accessories",
            "Computers And Printers",
            "Food And Gift Baskets",
            "Furniture",
            "Gift Cards And Tickets",
            "Goods For Children",
            "Health And Beauty",
        ],
    },
    {
        img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600",
        items: [
            "Home And Decor",
            "Jewelry",
            "Office Products",
            "Pet Supplies",
            "Sale",
            "Sport And Fitness",
            "Clothing And Accessories",
        ],
    },
    {
        img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
        items: [
            "Computers And Printers",
            "Furniture",
            "Goods For Children",
            "Home And Decor",
            "Office Products",
            "Sale",
            "Sport And Fitness",
        ],
    },
    {
        img: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600",
        items: [
            "Food And Gift Baskets",
            "Furniture",
            "Gift Cards And Tickets",
            "Goods For Children",
            "Health And Beauty",
            "Home And Decor",
            "Jewelry",
        ],
    },
    {
        img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        items: [
            "Jewelry",
            "Office Products",
            "Pet Supplies",
            "Sale",
            "Sport And Fitness",
            "Clothing And Accessories",
            "Computers And Printers",
        ],
    },
    {
        img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600",
        items: [
            "Sport And Fitness",
            "Pet Supplies",
            "Jewelry",
            "Health And Beauty",
            "Gift Cards And Tickets",
            "Food And Gift Baskets",
            "Clothing And Accessories",
        ],
    },
];

const slug = (s) => s.toLowerCase().replace(/\s+/g, "-");

function Categories() {

    const [showTop, setShowTop] = useState(false);
    const [categoryData, setCategoryData] = useState([]);

    useEffect(() => {

        axios.get("http://localhost:3000/allcategory")
            .then((response) => {
                setCategoryData(response.data.category || []);
            })
            .catch((error) => {
                console.log(error);
            });

    }, []);

    useEffect(() => {

        const onScroll = () => {
            setShowTop(window.scrollY > 300);
        };

        window.addEventListener("scroll", onScroll);

        return () => window.removeEventListener("scroll", onScroll);

    }, []);

    return (
        <section className="categories">

            <div className="categories-grid">

                {categories.map((cat, i) => (

                    <div className="cat-card" key={i}>

                        <img
                            className="cat-card__img"
                            src={cat.img}
                            alt={`Category ${i + 1}`}
                        />

                        <div className="cat-card__body">

                            <ul className="cat-card__list">

                                {cat.items.map((item, index) => {

                                    let foundCategory = categoryData.find(
                                        (element) =>
                                            element.categoryname.toLowerCase() === item.toLowerCase()
                                    );

                                    return (
                                        <li key={index}>
                                            {foundCategory ? (
                                                <Link to={`/collection/${foundCategory._id}`}>
                                                    {item}
                                                </Link>
                                            ) : (
                                                <Link to={`/category/${slug(item)}`}>
                                                    {item}
                                                </Link>
                                            )}
                                        </li>
                                    );
                                })}

                            </ul>

                            <Link to="/catalog" className="cat-card__all">
                                See All
                            </Link>

                        </div>

                    </div>

                ))}

            </div>

            <div className="categories-bottom">
                <Link to="/catalog" className="cat-btn">
                    SEE ALL CATEGORIES
                </Link>
            </div>

            <button
                type="button"
                className={`scroll-top ${showTop ? "show" : ""}`}
                onClick={() => window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                })}
                aria-label="Scroll to top"
            >
                <FiChevronUp size={22} />
            </button>

        </section>
    );
}

export default Categories;
