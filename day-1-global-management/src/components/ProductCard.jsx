const ProductCard = ({ product, cart, setCart }) => {
  const handleAddToCart = () => {
    setCart([...cart, product]);
  };

  return (
    <div className="border border-gray-200 rounded-md p-4 flex items-center justify-between">
      <div>
        <h3 className="font-medium">{product.name}</h3>
        <p className="text-sm text-gray-600">₹{product.price}</p>
      </div>

      <button
        onClick={handleAddToCart}
        className="px-4 py-1 text-sm bg-black text-white rounded hover:bg-gray-800"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
