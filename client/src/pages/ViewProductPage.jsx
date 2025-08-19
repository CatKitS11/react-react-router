import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

function ViewProductPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");

  async function getProduct() {
    const response = await axios.get(
      `http://localhost:4001/products/${params.id}`
    );
    //console.log(response.data.data);
    setName(response.data.data.name);
    setDescription(response.data.data.description);
    setImage(response.data.data.image);
    setPrice(response.data.data.price);
  }

  useEffect(() => {
    getProduct();
  }, []);

  const navigate = useNavigate();

  const params = useParams();

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>Product Title {name}</h2>
        <img src={image} alt="Product Image" />
        <p>Price {price}</p>
        <p>Content {description}</p>
      </div>
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
