import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#faf7f2] px-8 py-20"
    >
      <div className="max-w-5xl mx-auto text-center">
        
        {/* Heading */}
        <h2 className="text-4xl font-bold text-[#5a2e15] mb-4">
          Get in Touch
        </h2>
        <p className="text-lg text-gray-600 mb-10">
          Have a question or want to order a handmade bag?  
          We’d love to hear from you.
        </p>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          
          {/* WhatsApp */}
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
            <FaWhatsapp className="text-green-500 text-4xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">WhatsApp</h3>
            <p className="text-gray-600 mb-4">
              Fastest way to place your order
            </p>
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-green-500 text-white px-5 py-2 rounded-full hover:bg-green-600 transition"
            >
              Chat Now
            </a>
          </div>

          {/* Instagram */}
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
            <FaInstagram className="text-pink-500 text-4xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Instagram</h3>
            <p className="text-gray-600 mb-4">
              Explore our latest designs
            </p>
            <a
              href="#"
              className="inline-block bg-pink-500 text-white px-5 py-2 rounded-full hover:bg-pink-600 transition"
            >
              Follow Us
            </a>
          </div>

          {/* Facebook */}
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
            <FaFacebookF className="text-blue-600 text-4xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Facebook</h3>
            <p className="text-gray-600 mb-4">
              Stay connected with us
            </p>
            <a
              href="#"
              className="inline-block bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition"
            >
              Visit Page
            </a>
          </div>
        </div>

        {/* Closing Text */}
        <p className="text-gray-700 text-lg">
          ✨ Handmade with care • Crafted to impress ✨
        </p>
      </div>
    </section>
  );
}
