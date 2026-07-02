import { useState } from "react";
import { Heart, Truck, RotateCcw, Star } from "lucide-react";
import gamepad from "../assets/gamepad.png";
import Card from "../components/ui/Card";

const ProductDetailPage = () => {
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
  const [qty, setQty] = useState(2);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <p className="text-sm text-gray-400 mb-8">
        Account / Gaming /{" "}
        <span className="text-black">Havic HV G-92 Gamepad</span>
      </p>

      <div className="grid md:grid-cols-2 gap-14">
        <div className="flex gap-5">
          <div className="flex flex-col gap-4">
            {[gamepad, gamepad, gamepad, gamepad].map((img, index) => (
              <div
                key={index}
                onClick={() => setSelectedImage(img)}
                className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden cursor-pointer border hover:border-red-500"
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          <div className="flex-1 bg-gray-100 rounded-lg flex items-center justify-center p-10">
            <img src={gamepad} alt="" className="w-full max-w-md" />
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-bold">Havic HV G-92 Gamepad</h1>

          <div className="flex items-center gap-3 mt-4">
            <div className="flex text-yellow-500">
              {[1, 2, 3, 4].map((i) => (
                <Star key={i} size={18} fill="currentColor" />
              ))}
            </div>

            <span className="text-gray-500">(150 Reviews)</span>

            <span className="text-green-600">In Stock</span>
          </div>

          <h2 className="text-3xl font-semibold mt-5">$192.00</h2>

          <p className="text-gray-500 mt-5 leading-7">
            PlayStation 5 Controller Skin High quality vinyl with air channel
            adhesive for easy bubble free install & mess free removal.
          </p>

          <hr className="my-8" />

          <div className="flex items-center gap-4">
            <span className="font-semibold text-lg">Colours:</span>

            <div className="w-6 h-6 rounded-full bg-sky-400 border-2 border-black"></div>
            <div className="w-6 h-6 rounded-full bg-red-400"></div>
          </div>

          <div className="flex items-center gap-4 mt-8">
            <span className="font-semibold text-lg">Size:</span>

            {["XS", "S", "M", "L", "XL"].map((size) => (
              <button
                key={size}
                className={`border rounded-md px-4 py-2 ${
                  size === "M"
                    ? "bg-red-500 text-white border-red-500"
                    : "hover:bg-gray-100"
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-5 mt-10">
            <div className="flex border rounded-md overflow-hidden">
              <button
                className="px-5 py-3 hover:bg-gray-100"
                onClick={() => qty > 1 && setQty(qty - 1)}
              >
                -
              </button>

              <div className="px-6 py-3 border-x">{qty}</div>

              <button
                className="px-5 py-3 bg-red-500 text-white"
                onClick={() => setQty(qty + 1)}
              >
                +
              </button>
            </div>

            <button className="bg-red-500 text-white px-10 py-3 rounded-md">
              Buy Now
            </button>

            <button className="border rounded-md p-3">
              <Heart size={20} />
            </button>
          </div>

          <div className="border rounded-lg mt-10">
            <div className="flex gap-4 p-5 border-b">
              <Truck size={28} />

              <div>
                <h3 className="font-semibold">Free Delivery</h3>

                <p className="text-sm text-gray-500">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-5">
              <RotateCcw size={28} />

              <div>
                <h3 className="font-semibold">Return Delivery</h3>

                <p className="text-sm text-gray-500">
                  Free 30 Days Delivery Returns.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-30 flex items-center gap-2">
        <div className="w-5 h-10 bg-[#DB4444] rounded-md"></div>
        <span className="ml-2 text-[#DB4444] font-semibold ">Today's</span>
      </div>
      <div className="mt-4">
        <div className="flex items-end gap-30">
          <h2 className="text-3xl font-semibold">Flash Sales</h2>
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
    </div>
  );
};

export default ProductDetailPage;
