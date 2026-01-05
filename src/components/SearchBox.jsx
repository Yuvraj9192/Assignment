import '../css/SearchBox.css';


function SearchBox({ products, setFilteredProducts, searchText, setSearchText }) {

    function handleChange(e) {
        const value = e.target.value;
        setSearchText(value);

        const filtered = products.filter((item) =>
            item.name.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredProducts(filtered);
    }

    return (
        <div className="search-box">
            <input
                type="text"
                placeholder="search for products"
                value={searchText}
                onChange={handleChange}
            />
        </div>
    );
}

export default SearchBox;