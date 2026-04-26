import { useParams, Link, useNavigate } from "react-router-dom";
import { data } from "../assets/data/data";
import {
  LucideView,
  ArrowLeft,
  ShoppingCart,
  ShieldCheck,
  Truck,
} from "lucide-react";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find product - using .find() safely
  const product = data.find((item) => item.id.toString() === id);

  // Guard clause if product doesn't exist
  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <h2 className="text-2xl font-bold text-gray-800">Product not found</h2>
        <Link to="/" className="mt-4 text-blue-500 hover:underline">
          Return to Shop
        </Link>
      </div>
    );
  }

  const { fileName, brand, model, price, details } = product;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-black mb-6 transition-colors cursor-pointer"
      >
        <ArrowLeft size={18} />
        <span className="text-sm font-medium">Back to products</span>
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        {/* Left: Image Gallery (Visual Focus) */}
        <div className="bg-gray-50 rounded-xl flex items-center justify-center p-8 aspect-square md:aspect-auto">
          <img
            src={fileName}
            alt={`${brand} ${model}`}
            className="max-h-[400px] w-full object-contain hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Right: Product Info */}
        <div className="flex flex-col justify-center">
          <div className="mb-6">
            <span className="text-blue-600 font-bold tracking-widest text-xs uppercase">
              {brand}
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">
              {model}
            </h1>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <span className="text-3xl font-bold text-gray-900">${price}</span>
            <span className="text-lg text-gray-400 line-through">
              ${price + 100}
            </span>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">
              SAVE $100
            </span>
          </div>

          <hr className="border-gray-100 mb-8" />

          {/* Specs Selection Style */}
          <div className="space-y-6 mb-8">
            <div>
              <h4 className="text-sm font-bold text-gray-900 mb-3">
                Available Color
              </h4>
              <div className="inline-block px-4 py-2 border-2 border-blue-500 rounded-lg text-sm font-medium bg-blue-50">
                {details.color}
              </div>
            </div>

            {details.storage && (
              <div>
                <h4 className="text-sm font-bold text-gray-900 mb-3">
                  Storage Capacity
                </h4>
                <div className="inline-block px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium">
                  {details.storage}
                </div>
              </div>
            )}
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="flex items-center gap-2 text-gray-500">
              <Truck size={18} className="text-blue-500" />
              <span className="text-xs">Free Delivery</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <ShieldCheck size={18} className="text-blue-500" />
              <span className="text-xs">1 Year Warranty</span>
            </div>
          </div>

          {/* Primary Action */}
          <button
            type="button"
            className="w-full bg-gray-900 text-white py-4 rounded-xl hover:bg-blue-600 active:scale-[0.98] transition-all flex items-center justify-center gap-3 text-lg font-bold shadow-lg shadow-gray-200 cursor-pointer"
          >
            <ShoppingCart size={20} />
            Add to Shopping Bag
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
