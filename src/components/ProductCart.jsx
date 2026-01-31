import React from 'react'

export default function ProductCart({product}) {

    const whatsappNumber = import.meta.env.VITE_WHATSAPP; // replace with your number
    const message = `Hello, I want to order the product: ${product.name}`;
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:scale-105 transition">
        <img src={product.image} alt={product.name} className="h-60 w-full object-cover" />
        <div className="p-5">
        <h4 className="text-xl font-semibold mb-2">{product.name}</h4>
        <p className="text-sm mb-2 text-gray-600">{product.description}</p>
        <p className="font-bold mb-4">{product.price}</p>
        <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="block text-center bg-green-500 text-white py-2 rounded-xl hover:bg-green-600"
        >
        Order on WhatsApp
        </a>
    </div>
</div>
  )
}
