import React, { useState, useEffect } from "react";
import axios from "axios";

function DisplayInventory({ inventory }) {
  return (
    <div>
      <h2>Inventory List</h2>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Quantity</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {inventory.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.qty}</td>
              <td>{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AddInventory({ onAdded }) {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");

  const SubmitEvent = async () => {
    const product = { id, name, qty, price };

    await axios.post("http://localhost:8000/add", product);

    onAdded();

    setId("");
    setName("");
    setQty("");
    setPrice("");
  };

  return (
    <div>
      <h2>Add Inventory</h2>

      <input
        placeholder="ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />

      <input
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Quantity"
        value={qty}
        onChange={(e) => setQty(e.target.value)}
      />

      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={SubmitEvent}>Add Product</button>
    </div>
  );
}

function App() {
  const [inventory, setInventory] = useState([]);

  const getInventory = async () => {
    const response = await axios.get("http://localhost:8000");

    setInventory(response.data);
  };

  useEffect(() => {
    getInventory();
  }, []);

  return (
    <div>
      <h1>Inventory Management</h1>

      <DisplayInventory inventory={inventory} />

      <AddInventory onAdded={getInventory} />
    </div>
  );
}

export default App;
