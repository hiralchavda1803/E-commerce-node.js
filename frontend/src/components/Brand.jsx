
import React from "react";
import "./ui/Brand.css";

const brands = [
    "Level Shoes",
    "GEOX",
    "SAVA",
    "Boxfresh",
    "AHINSA SHOES",
    "CONVERSE",
    "LACOSTE",
    "JIMMY CHOO",
    "PLEASER",
    "ellie",
    "Clarks",
    "New Balance"
];

function Brand() {
    return (
        <section className="brand-section container">

            <div className="brand-heading">
                <span></span>
                <h2>SHOP BY BRAND</h2>
                <span></span>
            </div>

            <div className="brand-grid">
                {brands.map((brand) => (
                    <div className="brand-item" key={brand}>
                        <span className={"brand-logo " + brand.toLowerCase().replaceAll(" ", "-")}>
                            {brand}
                        </span>
                    </div>
                ))}
            </div>

            <div className="brand-button">
                <button type="button">SEE ALL BRANDS</button>
            </div>

        </section>
    );
}

export default Brand;
