import { Link } from "react-router-dom";
import footerqr from "../../assets/footer-qr.png";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        <div>
          <h2 className="text-2xl font-bold mb-4">Exclusive</h2>
          <h3 className="text-lg font-semibold mb-2">Subscribe</h3>
          <p className="text-gray-400 mb-4">Get 10% off your first order</p>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 rounded border border-gray-500 bg-transparent focus:outline-none"
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Support</h3>
          <p className="text-gray-400">
            111 Bijoy Sarani,
            <br />
            Dhaka, Bangladesh.
          </p>

          <p className="mt-3 text-gray-400">exclusive@gmail.com</p>

          <p className="mt-2 text-gray-400">+88015-88888-9999</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Account</h3>

          <ul className="space-y-2 text-gray-400">
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/register">Register</Link>
            </li>
            <li>
              <Link to="/">Cart</Link>
            </li>
            <li>
              <Link to="/">Wishlist</Link>
            </li>
            <li>
              <Link to="/">Shop</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Link</h3>

          <ul className="space-y-2 text-gray-400">
            <li>
              <Link to="/">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/">Terms Of Use</Link>
            </li>
            <li>
              <Link to="/">FAQ</Link>
            </li>
            <li>
              <Link to="/">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Download App</h3>

          <p className="text-gray-400 mb-4">Save $3 with App New User Only</p>

          <div className="flex flex-col gap-4 text-white">
            <h3 className="text-xl font-medium">Download App</h3>

            <p className="text-sm text-gray-400">
              Save $3 with App New User Only
            </p>

            <div className="flex gap-3">
              <img src={footerqr} alt="QR" className="w-24 h-24" />
            </div>

            <div className="flex gap-6 text-xl">
              <FaFacebookF />
              <FaTwitter />
              <FaInstagram />
              <FaLinkedinIn />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 py-4 text-center text-gray-500 text-sm">
        © Copyright Rimel 2025. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
