import { useState } from "react";
import API from "../services/api";

function GroceryForm({ loadItems }) {
  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    quantity: "",
    unit: "",
    minStock: "",
    expiryDate: "",
  });

  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await API.post("/grocery", formData);

      setFormData({
        itemName: "",
        category: "",
        quantity: "",
        unit: "",
        minStock: "",
        expiryDate: "",
      });

      loadItems();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="card p-3 mb-4">
      <h4>Add Grocery Item</h4>

      <form onSubmit={submitHandler}>
        <input
          className="form-control mb-2"
          placeholder="Item Name"
          name="itemName"
          value={formData.itemName}
          onChange={changeHandler}
        />

        <input
          className="form-control mb-2"
          placeholder="Category"
          name="category"
          value={formData.category}
          onChange={changeHandler}
        />

        <input
          className="form-control mb-2"
          placeholder="Quantity"
          type="number"
          name="quantity"
          value={formData.quantity}
          onChange={changeHandler}
        />

        <input
          className="form-control mb-2"
          placeholder="Unit"
          name="unit"
          value={formData.unit}
          onChange={changeHandler}
        />

        <input
          className="form-control mb-2"
          placeholder="Minimum Stock"
          type="number"
          name="minStock"
          value={formData.minStock}
          onChange={changeHandler}
        />

        <input
          className="form-control mb-2"
          type="date"
          name="expiryDate"
          value={formData.expiryDate}
          onChange={changeHandler}
        />

        <button className="btn btn-success">
          Add Item
        </button>
      </form>
    </div>
  );
}

export default GroceryForm;