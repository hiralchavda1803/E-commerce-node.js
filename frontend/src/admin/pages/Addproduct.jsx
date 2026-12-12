
import { useState, useEffect } from "react";
import axios from "axios";
import "../../components/ui/AddProduct.css";

function Addproduct() {

  const [category, setCategory] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [productName, setProductName] = useState("");
  const [Stock, setStock] = useState("");
  const [Price, setPrice] = useState("");
  const [imgurl, setimgurl] = useState("");

  const API = "http://localhost:3000/allcategory";
  const API2 = "http://localhost:3000/addproduct";

  useEffect(() => {

    async function getdata() {
      try {
        const response = await axios.get(API);

        console.log("API Response:", response.data);

        if (response.status === 200) {
          setCategory(response.data.category || []);
        }

      } catch (error) {
        console.log("Category Error:", error.response?.data || error.message);
      }
    }

    getdata();

  }, []);

  const handelsubmit = async (e) => {
    e.preventDefault();

    const productData = {
      productName: productName,
      stock: Number(Stock),
      price: Number(Price),
      imgurl: imgurl,
      category: selectedCategory
    };

    try {
      const response = await axios.post(API2, productData);

      if (response.status === 200 || response.status === 201) {

        alert("Product Added Successfully!");

        setProductName("");
        setStock("");
        setPrice("");
        setimgurl("");
        setSelectedCategory("");

      }

    } catch (error) {
      console.log("Product Error:", error.response?.data || error.message);
      alert("Product Add Failed!");
    }
  };

  return (
    <div className="ap-page">

      <div className="ap-card">

        <div className="ap-head">
          <div>
            <span className="ap-label">PRODUCT MANAGEMENT</span>
            <h1 className="ap-title">Add New Product</h1>
            <p className="ap-subtitle">
              Add your product details and make it available in your store.
            </p>
          </div>

          <div className="ap-icon">+</div>
        </div>

        <form className="ap-form" onSubmit={handelsubmit}>

          <div className="ap-section-title">
            <h3>Product Information</h3>
            <p>Enter the basic information about your product.</p>
          </div>

          <div className="ap-field">
            <label>Product Name</label>
            <input
              type="text"
              placeholder="Enter product name"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              required
            />
          </div>

          <div className="ap-row">

            <div className="ap-field">
              <label>Stock Quantity</label>
              <input
                type="number"
                placeholder="Enter stock quantity"
                value={Stock}
                onChange={(e) => setStock(e.target.value)}
                required
              />
            </div>

            <div className="ap-field">
              <label>Product Price (₹)</label>
              <input
                type="number"
                placeholder="Enter product price"
                value={Price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>

          </div>

          <div className="ap-row">

            <div className="ap-field">
              <label>Image URL</label>
              <input
                type="url"
                placeholder="Paste product image URL"
                value={imgurl}
                onChange={(e) => setimgurl(e.target.value)}
                required
              />
            </div>

            <div className="ap-field">
              <label htmlFor="category">Product Category</label>

              <select
                id="category"
                name="category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                required
              >
                <option value="">Select Category</option>

                {category.map((element) => (
                  <option key={element._id} value={element._id}>
                    {element.categoryname}
                  </option>
                ))}

              </select>
            </div>

          </div>

          {imgurl && (
            <div className="ap-preview">
              <label>Image Preview</label>
              <img src={imgurl} alt="Product Preview" />
            </div>
          )}

          <div className="ap-bottom">
            <p>Make sure all product details are correct.</p>

            <input
              className="ap-submit"
              type="submit"
              value="Add Product  →"
            />
          </div>

        </form>

      </div>

    </div>
  );
}

export default Addproduct;
