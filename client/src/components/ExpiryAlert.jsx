function ExpiryAlert({
  expiring,
}) {
  return (
    <div className="card p-3 mb-3">

      <h5>
        Expiry Alerts
      </h5>

      {expiring.length === 0 ? (
        <p>No alerts</p>
      ) : (
        expiring.map((item) => (
          <div
            key={item._id}
            className="alert alert-danger"
          >
            {item.itemName}
            {" "}
            expiring soon
          </div>
        ))
      )}

    </div>
  );
}

export default ExpiryAlert;