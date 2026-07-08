import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    sku: "",
    description: "",
    quantity: "",
    costPrice: "",
    sellingPrice: "",
    lowStockThreshold: "",
    organizationId: "",
  });

  useEffect(() => {
    async function loadProduct() {
      try {
        const res = await api.get(`/products/${id}`);

        setProduct({
          name: res.data.name || "",
          sku: res.data.sku || "",
          description: res.data.description || "",
          quantity: res.data.quantity || "",
          costPrice: res.data.costPrice || "",
          sellingPrice: res.data.sellingPrice || "",
          lowStockThreshold: res.data.lowStockThreshold || "",
          organizationId: res.data.organizationId || "",
        });
      } catch (error) {
        console.log(error);
        alert("Failed to load product");
      }
    }

    loadProduct();
  }, [id]);

  function handleChange(e) {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await api.put(`/products/${id}`, {
        ...product,
        quantity: Number(product.quantity),
        costPrice: Number(product.costPrice),
        sellingPrice: Number(product.sellingPrice),
        lowStockThreshold: Number(product.lowStockThreshold),
        organizationId: Number(product.organizationId),
      });

      alert("Product Updated Successfully");
      navigate("/products");
    } catch (error) {
      console.log(error);
      alert("Update Failed");
    }
  }

  return (
    <div className="container">
      <h1 style={{ textAlign: "center" }}>Edit Product</h1>

      <form onSubmit={handleSubmit}>
        <label>Product Name</label>
        <input
          type="text"
          name="name"
          value={product.name}
          onChange={handleChange}
          required
        />

        <label>SKU</label>
        <input
          type="text"
          name="sku"
          value={product.sku}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <input
          type="text"
          name="description"
          value={product.description}
          onChange={handleChange}
        />

        <label>Quantity</label>
        <input
          type="number"
          name="quantity"
          value={product.quantity}
          onChange={handleChange}
          required
        />

        <label>Cost Price</label>
        <input
          type="number"
          name="costPrice"
          value={product.costPrice}
          onChange={handleChange}
        />

        <label>Selling Price</label>
        <input
          type="number"
          name="sellingPrice"
          value={product.sellingPrice}
          onChange={handleChange}
        />

        <label>Low Stock Threshold</label>
        <input
          type="number"
          name="lowStockThreshold"
          value={product.lowStockThreshold}
          onChange={handleChange}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            marginTop: "15px",
          }}
        >
          Update Product
        </button>
      </form>
    </div>
  );
}

export default EditProduct;