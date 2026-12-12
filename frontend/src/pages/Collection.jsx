
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import "../components/ui/Collection.css";

export default function Collection() {

    const [categorydata, setCategorydata] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        axios.get("http://localhost:3000/allcategory")
            .then((response) => {

                console.log("CATEGORY DATA:", response.data.category);

                setCategorydata(response.data.category || []);
                setLoading(false);

            })
            .catch((error) => {

                console.log("CATEGORY ERROR:", error);
                setLoading(false);

            });

    }, []);

    return (
        <div className="collection-page">

            <h2>Our Collection</h2>

            <div className="collection-grid">

                {loading ? (

                    <h3>Loading Categories...</h3>

                ) : categorydata.length > 0 ? (

                    categorydata.map((item) => (

                        <Link
                            to={`/collection/${item._id}`}
                            className="category-card"
                            key={item._id}
                        >

                            <img
                                src={item.imgurl}
                                alt={item.categoryname}
                                onError={(e) => {
                                    e.target.src = "https://placehold.co/500x500?text=No+Image";
                                }}
                            />

                            <h3>{item.categoryname}</h3>

                        </Link>

                    ))

                ) : (

                    <h3>No Category Found</h3>

                )}

            </div>

        </div>
    );
}
