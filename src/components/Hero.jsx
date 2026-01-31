import React from 'react'
import bagImage from '../assets/bag1.png'
export default function Hero() {
  return (
   <section className="grid md:grid-cols-2 gap-8 px-8 py-16 items-center">
<div>
<h2 className="text-4xl font-bold mb-4 text-[#5a2e15]">Aesthetic Handmade Bags</h2>
<p className="mb-6 text-lg">
Crafted with love, tradition, and creativity. Each bag tells a story.
</p>
<a
href="#products"
className="inline-block bg-[#7a3e1d] text-white px-6 py-3 rounded-xl hover:bg-[#5a2e15] transition"
>
Explore Collection
</a>
</div>
<img
src={bagImage}
alt="Handmade Bags"
className="rounded-3xl shadow-lg"
/>
</section>
)
}
