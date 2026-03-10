function Product({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">
        <h2 className="text-xl font-bold mb-1">{product.name}</h2>
        <p className="text-gray-500 mb-2">{product.brand}</p>

        <p className="text-sm text-gray-600 mb-4">
          {product.description}
        </p>

        <p className="text-lg font-semibold text-green-600">
          ${product.price}
        </p>
      </div>
    </div>
  );
}

export default Product;