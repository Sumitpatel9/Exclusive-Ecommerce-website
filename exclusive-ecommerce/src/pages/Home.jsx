import React from "react";
import homefirst from "../assets/homefirst.png";
import { ArrowLeft, ArrowRight, Smartphone } from "lucide-react";
import Card from "../components/ui/Card";

import gamepad from "../assets/gamepad.png";
import clothes from "../assets/clothes.png";
import camera from "../assets/camera.png";
import home2 from "../assets/home2.png";
import ps5 from "../assets/ps5.png";
import wc from "../assets/womencollection.png";
import perfume from "../assets/perfume.png";
import speaker from "../assets/speakers.png";
import {
  FaTruck,
  FaHeadphonesAlt,
  FaShieldAlt,
  FaMobile,
} from "react-icons/fa";
import BrowseByCategory from "../components/ui/BrowseByCategory";
import { Link } from "react-router-dom";

const Home = () => {
  const categories = [
    "Woman's Fashion",
    "Men's Fashion",
    "Electronics",
    "Home & Lifestyle",
    "Medicine",
    "Sports & Outdoor",
    "Baby's & Toys",
    "Groceries & Pets",
    "Health & Beauty",
  ];

  const products = [
    {
      id: 1,
      img: gamepad,
      title: "HAVIT HV-G92 Gamepad",
      price: 120,
      oldPrice: 160,
      rating: 5,
      reviews: 88,
    },
    {
      id: 2,
      img: gamepad,
      title: "AK-900 Wired Keyboard",
      price: 960,
      oldPrice: 1160,
      rating: 4,
      reviews: 75,
    },
    {
      id: 3,
      img: gamepad,
      title: "IPS LCD Gaming Monitor",
      price: 370,
      oldPrice: 400,
      rating: 5,
      reviews: 99,
    },
    {
      id: 4,
      img: gamepad,
      title: "S-Series Comfort Chair",
      price: 375,
      oldPrice: 400,
      rating: 5,
      reviews: 99,
    },
    {
      id: 5,
      img: gamepad,
      title: "RGB Gaming Mouse",
      price: 80,
      oldPrice: 100,
      rating: 4,
      reviews: 45,
    },
  ];

  const categoryItems = [
    { name: "Phones", icon: <Smartphone size={50} /> },
    { name: "Computers", icon: <FaMobile size={50} /> },
    { name: "Smartwatch", icon: <Smartphone size={50} /> },
    { name: "Camera", icon: <Smartphone size={50} /> },
    { name: "Headphones", icon: <Smartphone size={50} /> },
    { name: "Gaming", icon: <Smartphone size={50} /> },
  ];

  const bestSelling = [
    {
      id: 1,
      img: clothes,
      title: "The North Coat",
      price: 260,
      oldPrice: 360,
      rating: 5,
      reviews: 65,
    },
    {
      id: 2,
      img: clothes,
      title: "Gucci duffle bag",
      price: 960,
      oldPrice: 1160,
      rating: 4,
      reviews: 65,
    },
    {
      id: 3,
      img: clothes,
      title: "RGB liquid CPU Cooler",
      price: 160,
      oldPrice: 170,
      rating: 5,
      reviews: 99,
    },
    {
      id: 4,
      img: clothes,
      title: "Small Bookself",
      price: 360,
      oldPrice: 400,
      rating: 5,
      reviews: 65,
    },
    {
      id: 5,
      img: clothes,
      title: "RGB Gaming Mouse",
      price: 80,
      oldPrice: 100,
      rating: 4,
      reviews: 45,
    },
  ];

  const exploreProducts = [
    {
      id: 1,
      img: camera,
      title: "The North Coat",
      price: 260,
      oldPrice: 360,
      rating: 5,
      reviews: 65,
    },
    {
      id: 2,
      img: camera,
      title: "Gucci duffle bag",
      price: 960,
      oldPrice: 1160,
      rating: 4,
      reviews: 65,
    },
    {
      id: 3,
      img: camera,
      title: "RGB liquid CPU Cooler",
      price: 160,
      oldPrice: 170,
      rating: 5,
      reviews: 99,
    },
    {
      id: 4,
      img: camera,
      title: "Small Bookself",
      price: 360,
      oldPrice: 400,
      rating: 5,
      reviews: 65,
    },
    {
      id: 5,
      img: camera,
      title: "RGB Gaming Mouse",
      price: 80,
      oldPrice: 100,
      rating: 4,
      reviews: 45,
    },
    {
      id: 6,
      img: camera,
      title: "The North Coat",
      price: 260,
      oldPrice: 360,
      rating: 5,
      reviews: 65,
    },
    {
      id: 7,
      img: camera,
      title: "Gucci duffle bag",
      price: 960,
      oldPrice: 1160,
      rating: 4,
      reviews: 65,
    },
    {
      id: 8,
      img: camera,
      title: "RGB liquid CPU Cooler",
      price: 160,
      oldPrice: 170,
      rating: 5,
      reviews: 99,
    },
    {
      id: 9,
      img: camera,
      title: "Small Bookself",
      price: 360,
      oldPrice: 400,
      rating: 5,
      reviews: 65,
    },
    {
      id: 10,
      img: camera,
      title: "RGB Gaming Mouse",
      price: 80,
      oldPrice: 100,
      rating: 4,
      reviews: 45,
    },
  ];

  const features = [
    {
      icon: <FaTruck />,
      title: "FREE AND FAST DELIVERY",
      description: "Free delivery for all orders over $140",
    },
    {
      icon: <FaHeadphonesAlt />,
      title: "24/7 CUSTOMER SERVICE",
      description: "Friendly 24/7 customer support",
    },
    {
      icon: <FaShieldAlt />,
      title: "MONEY BACK GUARANTEE",
      description: "We return money within 30 days",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="flex">
        <div className="w-64 pr-6">
          <div className="flex flex-col gap-2">
            {categories.map((item, index) => (
              <p
                key={index}
                className="text-gray-800 hover:text-red-500 cursor-pointer"
              >
                {item}
              </p>
            ))}
          </div>
        </div>

        <div className="w-px bg-gray-300"></div>

        <div className="flex-1 pl-8">
          <img
            src={homefirst}
            alt="Banner"
            className="w-full h-[300px] object-cover rounded"
          />
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2">
        <div className="w-5 h-10 bg-[#DB4444] rounded-md"></div>
        <span className="ml-2 text-[#DB4444] font-semibold ">Today's</span>
      </div>
      <div className="mt-4">
        <div className="flex items-end gap-30">
          <h2 className="text-3xl font-semibold">Flash Sales</h2>

          <div className="flex gap-6">
            <div className="text-center">
              <p className="text-xs font-medium">Days</p>
              <h3 className="text-3xl font-bold">03</h3>
            </div>

            <span className="text-3xl mt-3 font-bold text-red-500">:</span>

            <div className="text-center">
              <p className="text-xs font-medium">Hours</p>
              <h3 className="text-3xl font-bold">23</h3>
            </div>

            <span className="text-3xl mt-3 font-bold text-red-500">:</span>

            <div className="text-center">
              <p className="text-xs font-medium">Minutes</p>
              <h3 className="text-3xl font-bold">19</h3>
            </div>

            <span className="text-3xl mt-3 font-bold text-red-500">:</span>

            <div className="text-center">
              <p className="text-xs font-medium">Seconds</p>
              <h3 className="text-3xl font-bold">56</h3>
            </div>
          </div>
          <div className="flex gap-2 ml-auto">
            <span className="bg-gray-200 rounded-full p-1 cursor-pointer">
              <ArrowLeft />
            </span>
            <span className="bg-gray-200 rounded-full p-1 cursor-pointer">
              <ArrowRight />
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex gap-3 flex-wrap">
          {products.map((product) => (
            <Card
              key={product.id}
              img={product.img}
              title={product.title}
              price={product.price}
              oldPrice={product.oldPrice}
              rating={product.rating}
              reviews={product.reviews}
            />
          ))}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex justify-center">
          <Link to="/products" className="bg-[#DB4444] text-[16px] px-5 py-3 rounded text-white cursor-pointer">
            View All Products
          </Link>
        </div>
      </div>

      <div className="w-full h-[1px] bg-gray-300 mt-10"></div>

      <div className="mt-6 flex items-center gap-2">
        <div className="w-5 h-10 bg-[#DB4444] rounded-md"></div>
        <span className="ml-2 text-[#DB4444] font-semibold ">Categories</span>
      </div>
      <div className="mt-4">
        <div className="flex items-end gap-30">
          <h2 className="text-3xl font-semibold">Browse By Category</h2>

          <div className="flex gap-2 ml-auto">
            <span className="bg-gray-200 rounded-full p-1 cursor-pointer">
              <ArrowLeft />
            </span>
            <span className="bg-gray-200 rounded-full p-1 cursor-pointer">
              <ArrowRight />
            </span>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex justify-around gap-5">
            {categoryItems.map((category, index) => (
              <BrowseByCategory
                key={index}
                icon={category.icon}
                name={category.name}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="w-full h-[1px] bg-gray-300 mt-10"></div>

      <div className="mt-6 flex items-center gap-2">
        <div className="w-5 h-10 bg-[#DB4444] rounded-md"></div>
        <span className="ml-2 text-[#DB4444] font-semibold ">This Month</span>
      </div>
      <div className="mt-4">
        <div className="flex items-end gap-30">
          <h2 className="text-3xl font-semibold">Best Selling Products</h2>

          <div className="flex gap-2 ml-auto">
            <button className="bg-[#DB4444] text-[16px] px-5 py-3 rounded text-white cursor-pointer">
              View All
            </button>
          </div>
        </div>
      </div>
      <div className="mt-6">
        <div className="flex gap-3 flex-wrap">
          {bestSelling.map((product) => (
            <Card
              key={product.id}
              img={product.img}
              title={product.title}
              price={product.price}
              oldPrice={product.oldPrice}
              rating={product.rating}
              reviews={product.reviews}
            />
          ))}
        </div>
      </div>

      <div className="mt-10">
        <div className="w-[1170px] h-[500px] flex justify-center items-center">
          <img
            src={home2}
            alt="Enhance Your Music Experience"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="mt-15 flex items-center gap-2">
        <div className="w-5 h-10 bg-[#DB4444] rounded-md"></div>
        <span className="ml-2 text-[#DB4444] font-semibold ">Our Products</span>
      </div>
      <div className="mt-4">
        <div className="flex items-end gap-30">
          <h2 className="text-3xl font-semibold">Explore Our Products</h2>

          <div className="flex gap-2 ml-auto">
            <span className="bg-gray-200 rounded-full p-1 cursor-pointer">
              <ArrowLeft />
            </span>
            <span className="bg-gray-200 rounded-full p-1 cursor-pointer">
              <ArrowRight />
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex gap-3 flex-wrap">
          {exploreProducts.map((product) => (
            <Card
              key={product.id}
              img={product.img}
              title={product.title}
              price={product.price}
              oldPrice={product.oldPrice}
              rating={product.rating}
              reviews={product.reviews}
            />
          ))}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex justify-center">
          <button className="bg-[#DB4444] text-[16px] px-5 py-3 rounded text-white cursor-pointer">
            View All Products
          </button>
        </div>
      </div>

      <div className="mt-15 flex items-center gap-2">
        <div className="w-5 h-10 bg-[#DB4444] rounded-md"></div>
        <span className="ml-2 text-[#DB4444] font-semibold ">Featured</span>
      </div>
      <div className="mt-4">
        <div className="flex items-end gap-30">
          <h2 className="text-3xl font-semibold">New Arrival</h2>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 lg:grid-rows-2 gap-6 h-auto lg:h-[600px]">
        {/* PlayStation */}
        <div className="relative lg:col-span-2 lg:row-span-2 bg-black rounded-md overflow-hidden">
          <img src={ps5} alt="PS5" className="w-full h-full object-cover" />

          {/* <div className="absolute bottom-8 left-8 text-white max-w-xs">
            <h2 className="text-3xl font-semibold mb-3">PlayStation 5</h2>

            <p className="text-sm text-gray-300 mb-4">
              Black and White version of the PS5 coming out on sale.
            </p>

            <button className="border-b border-white font-medium">
              Shop Now
            </button>
          </div> */}
        </div>

        {/* Women's Collection */}
        <div className="relative lg:col-span-2 bg-black rounded-md overflow-hidden">
          <img src={wc} alt="Women" className="w-full h-full object-cover" />

          {/* <div className="absolute left-8 top-1/2 -translate-y-1/2 text-white max-w-xs">
            <h2 className="text-3xl font-semibold mb-3">Women's Collections</h2>

            <p className="text-sm text-gray-300 mb-4">
              Featured woman collections that give you another vibe.
            </p>

            <button className="border-b border-white font-medium">
              Shop Now
            </button>
          </div> */}
        </div>

        {/* Speakers */}
        <div className="relative bg-black rounded-md overflow-hidden">
          <img
            src={speaker}
            alt="Speakers"
            className="w-full h-full object-cover"
          />

          {/* <div className="absolute bottom-6 left-6 text-white">
            <h3 className="text-2xl font-semibold mb-2">Speakers</h3>

            <p className="text-sm text-gray-300 mb-3">
              Amazon wireless speakers
            </p>

            <button className="border-b border-white">Shop Now</button>
          </div> */}
        </div>

        {/* Perfume */}
        <div className="relative bg-black rounded-md overflow-hidden">
          <img
            src={perfume}
            alt="Perfume"
            className="w-full h-full object-cover"
          />

          {/* <div className="absolute bottom-6 left-6 text-white">
            <h3 className="text-2xl font-semibold mb-2">Perfume</h3>

            <p className="text-sm text-gray-300 mb-3">GUCCI INTENSE OUD EDP</p>

            <button className="border-b border-white">Shop Now</button>
          </div> */}
        </div>
      </div>

      <div className="mt-30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {features.map((item, index) => (
              <div key={index} className="flex flex-col items-center">
                {/* Icon Circle */}
                <div className="w-20 h-20 rounded-full bg-gray-300 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center text-2xl">
                    {item.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="mt-6 text-xl font-bold uppercase">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
