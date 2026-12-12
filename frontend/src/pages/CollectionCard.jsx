
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import "../components/ui/CollectionCard.css";

export default function CollectionCard() {
  const { category } = useParams();

  const [productdata, setProductdata] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:3000/getproduct")
      .then((response) => {
        console.log("CATEGORY ID FROM URL:", category);
        console.log("ALL PRODUCTS:", response.data.getproduct);

        setProductdata(response.data.getproduct || []);
        setLoading(false);
      })
      .catch((error) => {
        console.log("PRODUCT ERROR:", error);
        setLoading(false);
      });
  }, [category]);

  const filterdata = productdata.filter((item) => {
    const productCategoryId = item.category?._id || item.category;

    return String(productCategoryId) === String(category);
  });

  console.log("FILTERED PRODUCTS:", filterdata);

  return (
    <div className="cc-page">
      <div className="cc-container">

        <div className="cc-heading">
          <span>EXPLORE OUR PRODUCTS</span>
          <h2>Our Collection</h2>
          <p>Find your favourite products here.</p>
        </div>

        <div className="cc-grid">
          {loading ? (
            <h3>Loading Products...</h3>
          ) : filterdata.length > 0 ? (
            filterdata.map((item) => (
              <div className="cc-card" key={item._id}>
                <div className="cc-image">
                  <img
                    src={item.imgurl}
                    alt={item.productName}
                  />
                </div>

                <div className="cc-content">
                  <h3>{item.productName}</h3>
                  <div className="cc-price">
                    ₹{item.price}
                  </div>
                  <p className="cc-stock">
                    Stock: {item.stock}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="cc-empty">
              <h3>No Products Found</h3>
              <p>This category has no products yet.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
