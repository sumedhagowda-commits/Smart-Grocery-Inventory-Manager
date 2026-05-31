function ShoppingList({
  lowStock,
}) {
  return (
    <div className="card p-3 mb-3">

      <h5>
        Shopping List
      </h5>

      {lowStock.length === 0 ? (
        <p>
          Everything stocked
        </p>
      ) : (
        <ul>
          {lowStock.map(
            (item) => (
              <li
                key={item._id}
              >
                {item.itemName}
              </li>
            )
          )}
        </ul>
      )}

    </div>
  );
}

export default ShoppingList;