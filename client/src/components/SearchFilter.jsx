function SearchFilter({
  search,
  setSearch,
  category,
  setCategory,
}) {
  return (
    <div className="card p-3 mb-3">

      <div className="row">

        <div className="col-md-6">

          <input
            className="form-control"
            placeholder="Search Item..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

        </div>

        <div className="col-md-6">

          <select
            className="form-control"
            value={category}
            onChange={(e) =>
              setCategory(
                e.target.value
              )
            }
          >
            <option value="">
              All Categories
            </option>

            <option value="Grains">
              Grains
            </option>

            <option value="Dairy">
              Dairy
            </option>

            <option value="Vegetables">
              Vegetables
            </option>

            <option value="Fruits">
              Fruits
            </option>

          </select>

        </div>

      </div>

    </div>
  );
}

export default SearchFilter;