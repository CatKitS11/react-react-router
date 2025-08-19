import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function ViewProductPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const getProduct = async () => {
      const result = await axios.get(`http://localhost:4001/products/${id}`);
      setProduct(result.data.data);
    };
    getProduct();
  }, [id]);

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        {/* <h2>Name: {product[id].name}</h2>
        <p>{product[id].price}</p>
        <p>{product[id].description}</p> */}
      </div>
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
