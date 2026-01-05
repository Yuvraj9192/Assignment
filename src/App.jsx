import Data from './data/Data';
import './App.css';
import Table from './components/Table';
import ProductForm from './components/ProductForm';
import { useState, useRef, useEffect } from 'react';
import SearchBox from './components/SearchBox';


function App() {
  const [view, setView] = useState("table");
  const [products, setProducts] = useState(Data);
  const [filteredProducts, setFilteredProducts] = useState(Data);
  const [searchText, setSearchText] = useState("");
  const debounceRef = useRef(null);
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      const filtered = products.filter((item) =>
        item.name.toLowerCase().includes(searchText.toLowerCase())
      );

      setFilteredProducts(filtered);
      setVisibleCount(4);
    }, 500);

    return () => clearTimeout(debounceRef.current);
  }, [searchText, products]);



  return (
    <div className="app-container">

      <div className="header">
        <h2>Products</h2>

        <button
          className="toggle-btn"
          onClick={() =>
            setView(view === "table" ? "card" : "table")
          }
        >
          {view === "table" ? "Card View" : "Table View"}
        </button>
      </div>

      <SearchBox
        searchText={searchText}
        setSearchText={setSearchText}
      />

      <div className="content">
        {view === "table" ? (
          <div className="table-container">
            <Table data={filteredProducts} />
          </div>
        ) : (
          <>
            <div className="card-grid">
              {filteredProducts.slice(0, visibleCount).map(item => (
                <div className="card" key={item.id}>
                  <img src="https://plus.unsplash.com/premium_photo-1681488229881-d733064c22cf?q=80&w=1046&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                  <h4>{item.name}</h4>
                  <p>₹{item.price}</p>
                  <span>{item.category}</span>
                  <button>Edit</button>

                </div>
              ))}
            </div>
              {visibleCount < filteredProducts.length && (
                <div className="load-more-wrapper">
                  <button
                    className="load-more-btn"
                    onClick={() => setVisibleCount(prev => prev + 4)}
                  >
                    Load More
                  </button>
                </div>
              )}
          </>
        )}
      </div>

      {/* FORM */}
      <ProductForm
        products={products}
        setProducts={setProducts}
        setFilteredProducts={setFilteredProducts}
      />

    </div>

  );
}

export default App;
