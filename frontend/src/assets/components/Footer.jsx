
import {
  Utensils,
  Camera,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
} from "lucide-react";

function Footer() {
  return (
    <footer id="footer" className="bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Company Information */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-orange-500 p-3 rounded-xl">
                <Utensils size={27} />
              </div>

              <h2 className="text-2xl font-bold">
                 <span className="text-orange-400">Food Zone</span>
              </h2>
            </div>

            <p className="text-gray-400 leading-7">
              Welcome to FoodZone, your favourite online food delivery platform.
              We bring delicious food from your favourite restaurants to your doorstep.
              Enjoy fresh, tasty, and quality food with every order.
            </p>

            
            {/* Social Media */}
          <div className="flex gap-4 mt-6">
           <a
          href="#"
          aria-label="Social media"
          className="bg-gray-800 p-3 rounded-full hover:bg-orange-500 transition"
          >
           <Camera size={20} />
          </a>
          </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-400">
              <li><a href="#home" className="hover:text-orange-500 transition">Home</a></li>
              <li><a href="#categories" className="hover:text-orange-500 transition">Categories</a></li>
              <li><a href="#menu" className="hover:text-orange-500 transition">Our Menu</a></li>
              <li><a href="#about" className="hover:text-orange-500 transition">About Us</a></li>
              <li><a href="#footer" className="hover:text-orange-500 transition">Contact</a></li>
            </ul>
          </div>

          {/* Food Categories */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              Food Categories
            </h3>

            <ul className="space-y-4 text-gray-400">
              <li>🍕 Pizza</li>
              <li>🍔 Burger</li>
              <li>🥪 Sandwich</li>
              <li>🥡 Chinese</li>
              <li>🍰 Dessert</li>
              <li>🥤 Drinks</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              Contact Us
            </h3>

            <div className="space-y-5 text-gray-400">
              <div className="flex gap-3 items-start">
                <MapPin className="text-orange-500 shrink-0" />
                <p> Ahmedabad, Gujarat</p>
              </div>

              <div className="flex gap-3 items-center">
                <Phone className="text-orange-500 shrink-0" />
                <p>+91 XXXXX XXXXX</p>
              </div>

              <div className="flex gap-3 items-center">
                <Mail className="text-orange-500 shrink-0" />
                <p>your-email@example.com</p>
              </div>

              <div className="flex gap-3 items-center">
                <Clock className="text-orange-500 shrink-0" />
                <p>9:00 AM - 10:00 PM</p>
              </div>
            </div>
          </div>

        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-800 mt-14 pt-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">

            <div>
              <h3 className="text-2xl font-bold">
                Subscribe to Our Newsletter
              </h3>

              <p className="text-gray-400 mt-2">
                Get the latest food offers and special discounts.
              </p>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                alert("Thank you for subscribing!");
              }}
              className="flex w-full md:w-auto"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="px-4 py-3 rounded-l-lg bg-gray-800 text-white outline-none w-full md:w-72"
              />

              <button
                type="submit"
                className="bg-orange-500 px-5 rounded-r-lg hover:bg-orange-600 transition"
              >
                <ArrowRight size={22} />
              </button>
            </form>

          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-10 pt-7">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">

            <p>
              © 2026 FoodZone. All Rights Reserved.
            </p>

            <p>
              Made with ❤️ for Food Lovers
            </p>

          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
