import React from 'react'
import ProductCart from './ProductCart.jsx'

export default function Products({PRODUCTS}) {
  return (
    <section id="products" className="px-8 py-16">
<h3 className="text-3xl font-bold text-center mb-12 text-[#5a2e15]">
Our Collection
</h3>
<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
{PRODUCTS.map((product) => (
<ProductCart key={product.id} product={product} />
))}
</div>
</section>
  )
}
