import { useState } from "react";
import API from "../services/api";

function InventoryTable({
  items,
  loadItems,
}) {
  const [editingId, setEditingId] =
    useState(null);

  const [editData, setEditData] =
    useState({
      itemName: "",
      category: "",
      quantity: "",
      unit: "",
    });

  const startEdit = (item) => {
    setEditingId(item._id);

    setEditData({
      itemName: item.itemName,
      category: item.category,
      quantity: item.quantity,
      unit: item.unit,
    });
  };

  const saveEdit = async (id) => {
    await API.put(
      `/grocery/${id}`,
      editData
    );

    setEditingId(null);

    loadItems();
  };

  const deleteItem = async (id) => {
    if (
      !window.confirm(
        "Delete item?"
      )
    )
      return;

    await API.delete(
      `/grocery/${id}`
    );

    loadItems();
  };

  const increaseQty = async (
    id
  ) => {
    await API.put(
      `/grocery/increase/${id}`,
      {
        amount: 1,
      }
    );

    loadItems();
  };

  const decreaseQty = async (
    id
  ) => {
    await API.put(
      `/grocery/decrease/${id}`,
      {
        amount: 1,
      }
    );

    loadItems();
  };

  return (
    <div className="card p-3">

      <h4>Inventory</h4>

      <table className="table">

        <thead>
          <tr>
            <th>Item</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {items.map((item) => (
            <tr key={item._id}>

              <td>
                {editingId ===
                item._id ? (
                  <input
                    value={
                      editData.itemName
                    }
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        itemName:
                          e.target
                            .value,
                      })
                    }
                  />
                ) : (
                  item.itemName
                )}
              </td>

              <td>
                {editingId ===
                item._id ? (
                  <input
                    value={
                      editData.category
                    }
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        category:
                          e.target
                            .value,
                      })
                    }
                  />
                ) : (
                  item.category
                )}
              </td>

              <td>
                {editingId ===
                item._id ? (
                  <input
                    type="number"
                    value={
                      editData.quantity
                    }
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        quantity:
                          e.target
                            .value,
                      })
                    }
                  />
                ) : (
                  <>
                    {item.quantity}
                    {" "}
                    {item.unit}
                  </>
                )}
              </td>

              <td>

                <button
                  className="btn btn-success btn-sm me-1"
                  onClick={() =>
                    increaseQty(
                      item._id
                    )
                  }
                >
                  +
                </button>

                <button
                  className="btn btn-warning btn-sm me-1"
                  onClick={() =>
                    decreaseQty(
                      item._id
                    )
                  }
                >
                  -
                </button>

                {editingId ===
                item._id ? (
                  <button
                    className="btn btn-primary btn-sm me-1"
                    onClick={() =>
                      saveEdit(
                        item._id
                      )
                    }
                  >
                    Save
                  </button>
                ) : (
                  <button
                    className="btn btn-info btn-sm me-1"
                    onClick={() =>
                      startEdit(
                        item
                      )
                    }
                  >
                    Edit
                  </button>
                )}

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    deleteItem(
                      item._id
                    )
                  }
                >
                  Delete
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default InventoryTable;