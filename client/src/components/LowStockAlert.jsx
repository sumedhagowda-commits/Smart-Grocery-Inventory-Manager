function LowStockAlert({
  lowStock,
}) {
  return (
    <div className="card p-3 mb-3">
      <h5>
        Low Stock Alerts
      </h5>

      {lowStock.length === 0 ? (
        <p>No alerts</p>
      ) : (
        lowStock.map((item) => (
          <div
            key={item._id}
            className="alert alert-warning"
          >
            {item.itemName}
            {" "}
            is running low
          </div>
        ))
      )}
    </div>
  );
}

export default LowStockAlert;