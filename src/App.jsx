import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Products from './components/Products.jsx'
import WhyUs from './components/WhyUs.jsx'
import Footer from './components/Footer.jsx'
import Contact from './components/contact.jsx'
import bag from './assets/bag2.0.png'
import bag2 from './assets/bag3.png'
import bag3 from './assets/bag4.png'

const PRODUCTS = [
{
id: 1,
name: "Handmade Boho Sling Bag",
price: "₹1,499",
image: bag,
description: "Aesthetic handmade sling bag with traditional patterns."
},
{
id: 2,
name: "Ethnic Tote Bag",
price: "₹1,899",
image: bag2,
description: "Spacious eco-friendly tote bag, perfect for daily use."
},
{
id: 3,
name: "Patchwork Shoulder Bag",
price: "₹1,299",
image: bag3,
description: "Colorful patchwork handmade shoulder bag."
}
];
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="min-h-screen bg-[#faf7f2] text-gray-800">
        <Header />
        <Hero />
        <Products PRODUCTS={PRODUCTS} />
        <Contact />
        <WhyUs />
        <Footer />
      </div>
    </>
  )
}

export default App
