
import React, { useState, useEffect } from 'react'
import Navbar from './Components/Navbar'

function App() {
  const [products, setProducts] = useState([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');

  async function fetchProducts() {
    let res = await fetch("https://dummyjson.com/products");
    let data = await res.json();
    setProducts(data.products);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  async function addNewProducts(e) {
    e.preventDefault();

    let newProduct = {
      title,
      category,
    }

    let res = await fetch("https://dummyjson.com/products/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newProduct)
    });

    let data = await res.json();

    setProducts(prev => [
      { ...data, id: Date.now() },
      ...prev
    ]);

    setCategory('');
    setTitle('');
  }

  return (
    <>
      <Navbar />

      <form className='mt-4 ms-4' onSubmit={addNewProducts}>
        <input
          type="text"
          placeholder='Enter your Product Title'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder='Enter your Product Category'
          className='ms-4'
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <button type="submit" className='btn btn-primary ms-4'>
          Add Products
        </button>

      </form>

      {
        products.map((prod) => (
          <div key={prod.id}>
            <h4>{prod.title}</h4>
            <h6>{prod.category}</h6>
            <button className='ms-2 btn btn-outline-primary'>Edit Post(PUT)</button>
            <button className='ms-2 btn btn-outline-warning'> Edit Category(Patch)</button>
          </div>
        ))
      }
    </>
  )
}

export default App
