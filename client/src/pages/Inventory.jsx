import {
  useEffect,
  useState,
} from "react";

import API from "../services/api";

import Navbar from "../components/Navbar";
import GroceryForm from "../components/GroceryForm";
import InventoryTable from "../components/InventoryTable";
import LowStockAlert from "../components/LowStockAlert";
import ExpiryAlert from "../components/ExpiryAlert";
import SearchFilter from "../components/SearchFilter";
import ShoppingList from "../components/ShoppingList";
import StatsCards from "../components/StatsCards";
import InventoryChart from "../components/InventoryChart";
import ExportCSV from "../components/ExportCSV";

function Inventory() {

  const [items, setItems] =
    useState([]);

  const [lowStock, setLowStock] =
    useState([]);

  const [expiring, setExpiring] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("");

  const loadItems = async () => {
    try {

      const res =
        await API.get(
          "/grocery"
        );

      setItems(res.data);

      const low =
        await API.get(
          "/grocery/low-stock"
        );

      setLowStock(low.data);

      const exp =
        await API.get(
          "/grocery/expiry-alerts"
        );

      setExpiring(exp.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const filteredItems =
    items.filter((item) => {

      const matchesSearch =
        item.itemName
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesCategory =
        category === ""
          ? true
          : item.category ===
            category;

      return (
        matchesSearch &&
        matchesCategory
      );
    });

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <StatsCards
          items={items}
          lowStock={lowStock}
          expiring={expiring}
        />

        <InventoryChart
          items={items}
        />

        <ExportCSV
          items={items}
        />

        <GroceryForm
          loadItems={
            loadItems
          }
        />

        <SearchFilter
          search={search}
          setSearch={
            setSearch
          }
          category={category}
          setCategory={
            setCategory
          }
        />

        <LowStockAlert
          lowStock={
            lowStock
          }
        />

        <ExpiryAlert
          expiring={
            expiring
          }
        />

        <ShoppingList
          lowStock={
            lowStock
          }
        />

        <InventoryTable
          items={
            filteredItems
          }
          loadItems={
            loadItems
          }
        />

      </div>
    </>
  );
}

export default Inventory;