import { LucideView } from "lucide-react";
import { Link } from "react-router-dom";

// 1. Individual Card Component to isolate state
const ProductItem = ({ item }) => {
  const { fileName, brand, model, price, details, id } = item;

  return (
    <div className="group flex flex-col bg-white rounded border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
      {/* Image Section */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img
          src={fileName}
          alt={`${brand} ${model}`}
          className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content Section */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-sm font-bold text-gray-800 line-clamp-1">
          {brand}
        </h3>
        <p className="text-xs text-gray-500 mb-2">{model}</p>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg font-bold text-blue-600">${price}</span>
          <span className="text-xs text-gray-400 line-through">
            ${price + 100}
          </span>
        </div>

        <div className="space-y-1 mb-4">
          <p className="text-[10px] uppercase tracking-wider font-semibold text-gray-400">
            Specs
          </p>
          <div className="flex gap-2">
            <span className="px-2 py-0.5 bg-gray-100 rounded text-[10px] text-gray-600">
              {details.color}
            </span>
            {details.storage && (
              <span className="px-2 py-0.5 bg-gray-100 rounded text-[10px] text-gray-600">
                {details.storage}
              </span>
            )}
          </div>
        </div>

        {/* Action Section */}
        <div className="mt-auto space-y-3">
          <Link to={"/product-detail/" + id.toString()}>
            <button
              type="button"
              className="w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-blue-600 active:scale-95 transition-all flex items-center justify-center gap-2 text-sm font-medium cursor-pointer"
            >
              <LucideView size={16} />
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

// 2. Main Grid Container
const Card = ({ product }) => {
  if (!product) return null;

  return (
    <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-6">
      {product.map((item) => (
        <ProductItem key={item.id} item={item} />
      ))}
    </div>
  );
};

export default Card;
