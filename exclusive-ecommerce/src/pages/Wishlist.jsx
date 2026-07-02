import {
  Trash2,
  ShoppingCart,
  Eye,
  Star,
} from "lucide-react";

const wishlist = [
  {
    id: 1,
    name: "Gucci duffle bag",
    price: 960,
    oldPrice: 1160,
    image: "/images/bag.png",
    discount: "-35%",
  },
  {
    id: 2,
    name: "RGB liquid CPU Cooler",
    price: 1960,
    image: "/images/cooler.png",
  },
  {
    id: 3,
    name: "GP11 Shooter USB Gamepad",
    price: 550,
    image: "/images/gamepad.png",
  },
  {
    id: 4,
    name: "Quilted Satin Jacket",
    price: 750,
    image: "/images/jacket.png",
  },
];

const products = [
  {
    id: 1,
    name: "ASUS FHD Gaming Laptop",
    price: 960,
    oldPrice: 1160,
    image: "/images/laptop.png",
    discount: "-35%",
  },
  {
    id: 2,
    name: "IPS LCD Gaming Monitor",
    price: 1160,
    image: "/images/monitor.png",
  },
  {
    id: 3,
    name: "HAVIT HV-G92 Gamepad",
    price: 560,
    image: "/images/red-gamepad.png",
    badge: "NEW",
  },
  {
    id: 4,
    name: "AK-900 Wired Keyboard",
    price: 200,
    image: "/images/keyboard.png",
  },
];

function ProductCard({ item, wishlistCard }) {
  return (
    <div className="group rounded bg-white">
      <div className="relative bg-gray-100 p-6">
        {item.discount && (
          <span className="absolute left-3 top-3 rounded bg-red-500 px-2 py-1 text-xs text-white">
            {item.discount}
          </span>
        )}

        {item.badge && (
          <span className="absolute left-3 top-3 rounded bg-green-500 px-2 py-1 text-xs text-white">
            {item.badge}
          </span>
        )}

        <button className="absolute right-3 top-3 rounded-full bg-white p-2 shadow">
          {wishlistCard ? <Trash2 size={16} /> : <Eye size={16} />}
        </button>

        <img
          src={item.image}
          alt={item.name}
          className="mx-auto h-40 object-contain"
        />

        <button className="mt-5 flex w-full items-center justify-center gap-2 bg-black py-2 text-sm text-white">
          <ShoppingCart size={16} />
          Add To Cart
        </button>
      </div>

      <div className="mt-3">
        <h3 className="font-medium">{item.name}</h3>

        <div className="mt-1 flex items-center gap-2">
          <span className="font-semibold text-red-500">
            ${item.price}
          </span>

          {item.oldPrice && (
            <span className="text-gray-400 line-through">
              ${item.oldPrice}
            </span>
          )}
        </div>

        {!wishlistCard && (
          <div className="mt-2 flex items-center gap-1 text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={15} fill="currentColor" />
            ))}

            <span className="ml-2 text-sm text-gray-500">(65)</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Wishlist() {
  return (
    <div className="container mx-auto px-6 py-10">

      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          Wishlist (4)
        </h2>

        <button className="rounded border px-6 py-3 hover:bg-gray-100">
          Move All To Bag
        </button>
      </div>

      {/* Wishlist */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {wishlist.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            wishlistCard
          />
        ))}
      </div>

      {/* Just For You */}
      <div className="mt-16">

        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-8 w-2 rounded bg-red-500"></span>

            <h2 className="text-xl font-semibold">
              Just For You
            </h2>
          </div>

          <button className="rounded border px-6 py-3">
            See All
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
            />
          ))}
        </div>

      </div>

    </div>
  );
}