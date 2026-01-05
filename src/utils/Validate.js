
export function validateProduct(formData) {
    const errors = {};

    if (!formData.name.trim()) {
        errors.name = "Name is required";
    }

    if (!formData.price) {
        errors.price = "Price is required";
    } else if (isNaN(formData.price)) {
        errors.price = "Price must be a number";
    }

    if (!formData.category.trim()) {
        errors.category = "Category is required";
    }

    if (formData.stock && isNaN(formData.stock)) {
        errors.stock = "Stock must be a number";
    }

    return errors;
}
