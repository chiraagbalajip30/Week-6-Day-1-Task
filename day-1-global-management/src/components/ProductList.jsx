import ProductCard from "./ProductCard";

const ProductList = ({ products, cart, setCart }) => {
  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-4">Products</h2>

      <div className="space-y-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            cart={cart}
            setCart={setCart}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
