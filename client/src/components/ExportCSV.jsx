function ExportCSV({ items }) {

  const exportData = () => {

    const csvRows = [];

    csvRows.push(
      [
        "Item",
        "Category",
        "Quantity",
        "Unit",
      ].join(",")
    );

    items.forEach((item) => {
      csvRows.push(
        [
          item.itemName,
          item.category,
          item.quantity,
          item.unit,
        ].join(",")
      );
    });

    const blob = new Blob(
      [csvRows.join("\n")],
      {
        type: "text/csv",
      }
    );

    const url =
      window.URL.createObjectURL(
        blob
      );

    const a =
      document.createElement("a");

    a.href = url;

    a.download =
      "inventory.csv";

    a.click();
  };

  return (
    <button
      className="btn btn-success mb-3"
      onClick={exportData}
    >
      Export Inventory CSV
    </button>
  );
}

export default ExportCSV;