import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { validateProduct } from "../utils/Validate";
import "../css/ProductForm.css";

function ProductForm({ products, setProducts, setFilteredProducts }) {

    const [error, setError] = useState({});

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        category: "",
        stock: "",
        description: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validateProduct(formData);
        setError(validationErrors);

        if (Object.keys(validationErrors).length > 0) return;

        const newProduct = {
            ...formData,
            id: uuidv4(),
            image:
                "https://plus.unsplash.com/premium_photo-1681488229881-d733064c22cf?q=80&w=1046&auto=format&fit=crop"
        };

        const updatedProducts = [...products, newProduct];

        setProducts(updatedProducts);
        setFilteredProducts(updatedProducts);

        setFormData({
            name: "",
            price: "",
            category: "",
            stock: "",
            description: ""
        });

        setError({});
    };

    return (
        <div className="form-container">
            <h3 className="form-title">Add Product</h3>

            <form onSubmit={handleSubmit} className="product-form">

                {/* ROW 1 */}
                <div className="form-row">
                    <div className="form-group">
                        <label>Name *</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                        {error.name && <span className="error">{error.name}</span>}
                    </div>

                    <div className="form-group">
                        <label>Price *</label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                        />
                        {error.price && <span className="error">{error.price}</span>}
                    </div>
                </div>

                {/* ROW 2 */}
                <div className="form-row">
                    <div className="form-group">
                        <label>Category *</label>
                        <input
                            type="text"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                        />
                        {error.category && <span className="error">{error.category}</span>}
                    </div>

                    <div className="form-group">
                        <label>Stock *</label>
                        <input
                            type="number"
                            name="stock"
                            value={formData.stock}
                            onChange={handleChange}
                        />
                        {error.stock && <span className="error">{error.stock}</span>}
                    </div>
                </div>

                {/* DESCRIPTION */}
                <div className="form-group full-width">
                    <label>Description</label>
                    <textarea
                        rows="3"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-actions">
                    <button type="submit">Add</button>
                </div>

            </form>
        </div>
    );
}

export default ProductForm;
