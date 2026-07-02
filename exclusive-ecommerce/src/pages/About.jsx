import React from "react";
import aboutimg from "../assets/aboutimg.png";
import BrowseByCategory from "../components/ui/BrowseByCategory";
import { Smartphone } from "lucide-react";
import { FaMobile } from "react-icons/fa";
import {
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaShippingFast,
  FaHeadset,
  FaShieldAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const About = () => {
  const categoryItems = [
    { name: "10.5K", icon: <Smartphone size={50} /> },
    { name: "33K", icon: <FaMobile size={50} /> },
    { name: "45.5K", icon: <Smartphone size={50} /> },
    { name: "25K", icon: <Smartphone size={50} /> },
  ];

  const team = [
    {
      name: "Tom Cruise",
      role: "Founder & Chairman",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
    },
    {
      name: "Emma Watson",
      role: "Managing Director",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500",
    },
    {
      name: "Will Smith",
      role: "Product Designer",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500",
    },
  ];

  const features = [
    {
      icon: <FaShippingFast />,
      title: "FREE AND FAST DELIVERY",
      desc: "Free delivery for all orders over $140",
    },
    {
      icon: <FaHeadset />,
      title: "24/7 CUSTOMER SERVICE",
      desc: "Friendly 24/7 customer support",
    },
    {
      icon: <FaShieldAlt />,
      title: "MONEY BACK GUARANTEE",
      desc: "We return money within 30 days",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
      <div className="text-sm text-gray-500 mb-16">
        <Link to="/">Home</Link> <span className="mx-2">/</span>
        <span className="text-black font-medium">About</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-5xl font-bold mb-8">Our Story</h2>

          <p className="text-gray-600 leading-8 mb-8">
            Launched in 2015, Exclusive is South Asia's premier online shopping
            marketplace with an active presence in Bangladesh. Supported by wide
            range of tailored marketing, data and service solutions, Exclusive
            has 10,500 sellers and 300 brands and serves 3 millions customers
            across the region.
          </p>

          <p className="text-gray-600 leading-8">
            Exclusive has more than 1 Million products to offer, growing at a
            very fast. Exclusive offers a diverse assortment in categories
            ranging from consumer.
          </p>
        </div>

        <div>
          <img
            src={aboutimg}
            alt="About"
            className="w-full h-[500px] object-cover"
          />
        </div>
      </div>

      <div className="mt-15">
        <div className="flex justify-center gap-40">
          {categoryItems.map((category, index) => (
            <BrowseByCategory
              key={index}
              icon={category.icon}
              name={category.name}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          {team.map((member, index) => (
            <div key={index} className="text-center">
              <div className="bg-gray-100 h-80 flex items-end justify-center overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full object-cover"
                />
              </div>

              <h2 className="mt-5 text-2xl font-semibold">{member.name}</h2>

              <p className="text-gray-500 text-sm">{member.role}</p>

              <div className="flex justify-center gap-4 mt-3 text-lg">
                <FaTwitter className="cursor-pointer hover:text-blue-500" />
                <FaInstagram className="cursor-pointer hover:text-pink-500" />
                <FaLinkedinIn className="cursor-pointer hover:text-blue-700" />
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-8">
          <span className="w-2 h-2 rounded-full bg-gray-300"></span>
          <span className="w-2 h-2 rounded-full bg-gray-300"></span>
          <span className="w-3 h-3 rounded-full bg-red-500 border border-gray-300"></span>
          <span className="w-2 h-2 rounded-full bg-gray-300"></span>
          <span className="w-2 h-2 rounded-full bg-gray-300"></span>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mt-24 text-center">
          {features.map((item, index) => (
            <div key={index}>
              <div className="w-16 h-16 mx-auto rounded-full bg-gray-200 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-xl">
                  {item.icon}
                </div>
              </div>

              <h3 className="font-bold mt-5">{item.title}</h3>

              <p className="text-gray-500 text-sm mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
