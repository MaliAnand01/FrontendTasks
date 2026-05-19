import React, { useEffect, useState } from "react";
import { Search } from "lucide-react";

const Task3Search = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        ``;
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const filteredProducts = query
    ? products.filter((product) =>
        product.title.toLowerCase().includes(query.toLowerCase()),
      )
    : products;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8 border-b pb-4">
        <h2 className="text-3xl font-bold text-gray-800">Product Search</h2>
        <p className="text-gray-500 mt-1">
          Real-time case-insensitive filtering.
        </p>
      </div>

      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search size={20} color="gray" />
        </div>
        <input
          type="text"
          placeholder="Search products... (e.g., 'ssd' or 'jacket')"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all text-gray-700"
        />
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden min-h-[300px]">
        {loading ? (
          <div className="p-8 text-center text-gray-500">
            Loading products...
          </div>
        ) : error ? (
          <div className="p-8 text-center text-red-500">Error: {error}</div>
        ) : filteredProducts.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No results found for "{query}"
          </div>
        ) : (
          <ul className="divide-y divide-gray-200 max-h-[500px] overflow-y-auto">
            {filteredProducts.map((product) => (
              <li
                key={product.id}
                className="px-6 py-4 hover:bg-gray-100 transition-colors flex items-center gap-4 group"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-10 h-10 object-contain mix-blend-multiply"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-gray-700 font-medium truncate block">
                    {product.title}
                  </span>
                  <span className="text-gray-500 text-sm">
                    ${product.price}
                  </span>
                </div>
                <button className="text-indigo-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  View Details
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Task3Search;
