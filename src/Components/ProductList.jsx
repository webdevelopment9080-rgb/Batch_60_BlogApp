import React, { useEffect, useState } from 'react'

function ProductList() {

   const [products, setProducts] =  useState([])
   const [count, setCount] =  useState(0)

    useEffect(()=>{

       async function getProducts() {
            try {
                
                let res = await fetch('https://fakestoreapi.com/products/');
                let data = await res.json();
                console.log(data)
                setProducts(data)

            } catch (error) {
                console.log(error)
            }
        }

        getProducts()


    }, [count])


  return (
    <div>
      {

        products.map((product)=>{

            return  <div className="max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-2xl transition duration-300">

      {/* Product Image */}
      <div className="h-64 bg-gray-100 flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="p-5">

        <span className="text-xs uppercase tracking-wider bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
          {product.category}
        </span>

        <h2 className="text-lg font-bold text-gray-800 mt-3 line-clamp-2">
          {product.title}
        </h2>

        <p className="text-sm text-gray-500 mt-2 line-clamp-3">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-4">
          <span className="text-yellow-500 font-bold">
            ★ {product.rating.rate}
          </span>
          <span className="text-sm text-gray-500">
            ({product.rating.count} reviews)
          </span>
        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between mt-5">
          <h3 className="text-2xl font-bold text-gray-900">
            ${product.price}
          </h3>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition" onClick={()=>{ setCount(count +1)}}>
            Add to Cart
          </button>
        </div>

      </div>
    </div>

        })
      }
    </div>
  )
}

export default ProductList
