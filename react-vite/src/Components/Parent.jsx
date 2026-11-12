import React, { lazy, Suspense, useEffect, useState } from 'react'
function Parent() {
    const [products, setProducts] = useState([]);
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');

    async function fetchProduct() {
        const res = await fetch('https://dummyjson.com/products');
        const data = await res.json();
        setProducts(data.products)
    }
    useEffect(() => {
        fetchProduct()
    }, []);

    async function addNewProduct(e) {
        e.preventDefault();
        let newProduct = {
            title: title,
            category: category,
        }
        let res = await fetch('https://dummyjson.com/products/add', {
            method: 'POST',
            headers: {
                "Content-type": "application/JSON"
            },
            body: JSON.stringify({ title, category })
        })
        let data = await res.json();
        console.log(data)
        setProducts(prev => [{ ...data, id: Date.now() }, ...prev])
        setCategory('');
        setTitle('')
    }

    async function handleEditPost(product) {

        let updatedTitle = prompt('Enter new title', product.title);
        if (updatedTitle == null) return;
        let updatedCategory = prompt('Enter new Category', product.category);
        if (updatedCategory == null) return;
        let updatedProduct = {
            ...product,
            title: updatedTitle,
            category: updatedCategory
        }
        let res = await fetch(`https://dummyjson.com/products/${product.id}`, {
            method: 'PUT',
            headers: { "Content-Type": "application/JSON" },
            body: JSON.stringify(updatedProduct)
        })
        console.log(res);
        let data = await res.json();
        console.log(data)
        setProducts(products.map(prod => prod.id === id ? data : prod))
    }

    async function handlePatchProduct(product) {
        let updatingCategory = prompt('Enter new Category', product.category);
        let res = await fetch(`https://dummyjson.com/products/${product.id}`, {
            method: 'PATCH',
            headers: { "Content-Type": "application/JSON" },
            body: JSON.stringify({ category: updatingCategory })
        })
        console.log(res)
        let data = await res.json();
        console.log(data);

        setProducts(products.map(prod => prod.id == product.id ? { ...prod, ...data } : prod))
    }

    async function handleDeleteProduct(id) {
        let res = await fetch(`https://dummyjson.com/products/${id}`, {
            method: "DELETE",
        })
        let data = await res.json();
        console.log(data);
        if (data.isDeleted) {
            setProducts(products.filter(prod => prod.id !== id))
        }
    }

    return (
        <>
            <section className="card m-auto mt-4" style={{ maxWidth: "620px" }}>
                <div className="card-body">
                    <h1 style={{ textAlign: "center" }}>Search your Product</h1>
                    <form onSubmit={addNewProduct} className='' >
                        <input type="text" placeholder='Enter title' className='ms-2' value={title} onChange={(e) => setTitle(e.target.value)} />
                        <input type="text" placeholder='Enter category' className='ms-2' value={category} onChange={(e) => setCategory(e.target.value)} />
                        <button type='submit' className='btn btn-danger ms-2'>Add Product</button>

                    </form>
                </div>
            </section>

            <section className="container mt-4">
                <div className="row g-4">
                    {products.map(prod => (
                        <div className="col-md-6 col-lg-4" key={prod.id}>
                            <div className="card h-100 shadow-sm border-0 rounded-4">
                                <div className="card-body p-4">
                                    <div className="d-flex justify-content-between mb-3">
                                        <span className="badge bg-secondary">
                                            {prod.category}
                                        </span>
                                    </div>
                                    <h5 className="card-title fw-bold text-dark">
                                        {prod.title}
                                    </h5>
                                    <p className="text-secondary small">
                                        Product details and category management.
                                    </p>
                                    <div className="d-flex flex-wrap gap-2">
                                        <button
                                            onClick={() => handleEditPost(prod)}
                                            className="btn btn-warning btn-sm">
                                            Edit PUT
                                        </button>
                                        <button
                                            onClick={() => handlePatchProduct(prod)}
                                            className="btn btn-success btn-sm">
                                            Edit PATCH
                                        </button>
                                        <button
                                            onClick={() => handleDeleteProduct(prod.id)}
                                            className="btn btn-danger btn-sm">
                                            DELETE
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

        </>
    )
}

export default Parent
