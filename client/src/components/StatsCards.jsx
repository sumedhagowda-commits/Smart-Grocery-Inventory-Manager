function StatsCards({
  items,
  lowStock,
  expiring,
}) {
  return (
    <div className="row mb-3">

      <div className="col-md-4">
        <div className="card p-3">
          <h5>Total Items</h5>
          <h2>{items.length}</h2>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card p-3">
          <h5>Low Stock</h5>
          <h2>{lowStock.length}</h2>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card p-3">
          <h5>Expiring Soon</h5>
          <h2>{expiring.length}</h2>
        </div>
      </div>

    </div>
  );
}

export default StatsCards;