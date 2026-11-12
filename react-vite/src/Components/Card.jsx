import React, { useEffect, useState } from 'react';

function Card() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [search, setSearch] = useState('');
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');

    async function fetchProduct() {
        try {
            const res = await fetch('https://dummyjson.com/products');
            const data = await res.json();
            setProducts(data.products);
        }
        catch (error) {
            console.log(error);
            alert('Failed to fetch products');
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchProduct();
    }, []);

    // POST - Add Product
    async function addNewProduct(e) {
        e.preventDefault();
        if (!title.trim() || !price || !category) {
            alert('Please fill all required fields');
            return;
        }
        try {
            const res = await fetch('https://dummyjson.com/products/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    title,
                    price: Number(price),
                    category,
                    description,
                    thumbnail: image
                })
            });

            const data = await res.json();
            setProducts(prev => [data, ...prev]);
            setTitle('');
            setPrice('');
            setCategory('');
            setDescription('');
            setImage('');
            setShowModal(false);
            alert('Product added successfully');
        }
        catch (error) {
            console.log(error);
            alert('Failed to add product');
        }
    }

    // PUT - Update Complete Product
    async function handleEditPost(product) {
        const updatedTitle = prompt('Enter new title', product.title);
        if (updatedTitle === null || !updatedTitle.trim()) return;
        const updatedCategory = prompt(
            'Enter new category',
            product.category
        );
        if (updatedCategory === null || !updatedCategory.trim()) return;
        const updatedProduct = {
            title: updatedTitle,
            category: updatedCategory,
            price: product.price,
            description: product.description
        };

        try {
            const res = await fetch(
                `https://dummyjson.com/products/${product.id}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(updatedProduct)
                }
            );

            const data = await res.json();
            setProducts(prev =>
                prev.map(prod =>
                    prod.id === product.id
                        ? { ...prod, ...data }
                        : prod
                )
            );
        }
        catch (error) {
            console.log(error);
            alert('Failed to update product');
        }
    }

    // PATCH - Update Category
    async function handlePatchProduct(product) {
        const updatingCategory = prompt(
            'Enter new category',
            product.category
        );
        if (updatingCategory === null || !updatingCategory.trim()) return;
        try {
            const res = await fetch(
                `https://dummyjson.com/products/${product.id}`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        category: updatingCategory
                    })
                }
            );
            const data = await res.json();
            setProducts(prev =>
                prev.map(prod =>
                    prod.id === product.id
                        ? { ...prod, ...data }
                        : prod
                )
            );
        }
        catch (error) {
            console.log(error);
            alert('Failed to update category');
        }
    }

    // DELETE - Delete Product
    async function handleDeleteProduct(id) {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this product?'
        );

        if (!confirmDelete) return;

        try {
            const res = await fetch(
                `https://dummyjson.com/products/${id}`,
                {
                    method: 'DELETE'
                }
            );

            const data = await res.json();

            console.log(data);

            setProducts(prev =>
                prev.filter(prod => prod.id !== id)
            );
        }
        catch (error) {
            console.log(error);
            alert('Failed to delete product');
        }
    }

    // SEARCH - Filter Products
    const filteredProducts = products.filter(prod =>
        prod.title.toLowerCase().includes(search.toLowerCase()) ||
        prod.category.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <div className="container py-4">

                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">

                    <div>
                        <h1 className="fw-bold">Product Dashboard</h1>

                        <p className="text-secondary mb-0">
                            Explore and manage your product collection.
                        </p>
                    </div>

                    <button
                        className="btn btn-primary"
                        onClick={() => setShowModal(true)}
                    >
                        + Add Product
                    </button>

                </div>

                {/* Search */}
                <div className="row align-items-center mb-4">

                    <div className="col-md-9 mb-2 mb-md-0">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search Products here..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="col-md-3">
                        <div className="bg-light text-center p-2 rounded fw-bold">
                            Showing {filteredProducts.length}/{products.length}
                        </div>
                    </div>

                </div>

                {/* ADD PRODUCT MODAL */}
                {showModal && (
                    <>
                        <div
                            className="modal-backdrop fade show"
                            onClick={() => setShowModal(false)}
                        ></div>

                        <div
                            className="modal fade show d-block"
                            tabIndex="-1"
                            role="dialog"
                        >
                            <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">

                                <div className="modal-content">

                                    <div className="modal-header">
                                        <h5 className="modal-title fw-bold">
                                            Add New Product
                                        </h5>

                                        <button
                                            type="button"
                                            className="btn-close"
                                            onClick={() => setShowModal(false)}
                                        ></button>
                                    </div>

                                    <form onSubmit={addNewProduct}>

                                        <div className="modal-body">

                                            <div className="mb-3">
                                                <label className="form-label">
                                                    Product Title
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Enter product title"
                                                    value={title}
                                                    onChange={(e) => setTitle(e.target.value)}
                                                    required
                                                />
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label">
                                                    Price
                                                </label>

                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    placeholder="Enter price"
                                                    value={price}
                                                    onChange={(e) => setPrice(e.target.value)}
                                                    min="0.01"
                                                    step="0.01"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label">
                                                    Category
                                                </label>

                                                <select
                                                    className="form-select"
                                                    value={category}
                                                    onChange={(e) => setCategory(e.target.value)}
                                                    required
                                                >
                                                    <option value="">
                                                        Select Category
                                                    </option>
                                                    <option value="beauty">Beauty</option>
                                                    <option value="fragrances">Fragrances</option>
                                                    <option value="furniture">Furniture</option>
                                                    <option value="groceries">Groceries</option>
                                                    <option value="laptops">Laptops</option>
                                                    <option value="mens-shirts">Men's Shirts</option>
                                                    <option value="mens-shoes">Men's Shoes</option>
                                                    <option value="smartphones">Smartphones</option>
                                                    <option value="tablets">Tablets</option>
                                                    <option value="tops">Tops</option>
                                                    <option value="womens-dresses">Women's Dresses</option>
                                                </select>
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label">
                                                    Description
                                                </label>

                                                <textarea
                                                    className="form-control"
                                                    rows="3"
                                                    placeholder="Enter product description"
                                                    value={description}
                                                    onChange={(e) => setDescription(e.target.value)}
                                                ></textarea>
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label">
                                                    Image URL
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Enter image URL"
                                                    value={image}
                                                    onChange={(e) => setImage(e.target.value)}
                                                />
                                            </div>

                                        </div>

                                        <div className="modal-footer">

                                            <button
                                                type="button"
                                                className="btn btn-secondary"
                                                onClick={() => setShowModal(false)}
                                            >
                                                Cancel
                                            </button>

                                            <button
                                                type="submit"
                                                className="btn btn-primary"
                                            >
                                                Add Product (POST)
                                            </button>

                                        </div>

                                    </form>

                                </div>
                            </div>
                        </div>
                    </>
                )}

                {/* Product Heading */}
                <div className="d-flex justify-content-between align-items-center mb-3">

                    <h3 className="fw-bold">All Products</h3>

                    <span className="badge bg-primary fs-6">
                        {filteredProducts.length} Products
                    </span>

                </div>

                {/* Product Cards */}
                {loading ? (

                    <div className="text-center py-5">
                        <div className="spinner-border text-primary"></div>
                        <p className="mt-2">Loading Products...</p>
                    </div>

                ) : (

                    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">

                        {filteredProducts.map(prod => (

                            <div className="col" key={prod.id}>

                                <div className="card h-100 shadow-sm">

                                    <img
                                        src={prod.thumbnail || 'https://placehold.co/300x200?text=No+Image'}
                                        className="card-img-top p-3"
                                        alt={prod.title}
                                        style={{
                                            height: '200px',
                                            objectFit: 'contain'
                                        }}
                                    />

                                    <div className="card-body d-flex flex-column">

                                        <span className="badge bg-primary mb-2">
                                            {prod.category}
                                        </span>

                                        <h5 className="card-title">
                                            {prod.title}
                                        </h5>

                                        <p className="card-text text-secondary small">
                                            {prod.description}
                                        </p>

                                        <h5 className="text-success fw-bold mt-auto">
                                            ${prod.price}
                                        </h5>

                                        <div className="d-grid gap-2 mt-3">

                                            <button
                                                className="btn btn-outline-primary btn-sm"
                                                onClick={() => handleEditPost(prod)}
                                            >
                                                Edit - PUT
                                            </button>

                                            <button
                                                className="btn btn-outline-warning btn-sm"
                                                onClick={() => handlePatchProduct(prod)}
                                            >
                                                Edit - PATCH
                                            </button>

                                            <button
                                                className="btn btn-outline-danger btn-sm"
                                                onClick={() => handleDeleteProduct(prod.id)}
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>
                                </div>

                            </div>

                        ))}

                        {filteredProducts.length === 0 && (
                            <div className="col-12 text-center py-5">
                                <h4 className="text-secondary">
                                    No Products Found
                                </h4>
                            </div>
                        )}

                    </div>

                )}

            </div>

        </>
    );
}

export default Card;
