import { useTitle } from "../hooks/useTitle";
import { CartCard } from "../components";
import { useSelector } from "react-redux";

export const Cart = () => {
  useTitle("Cart");

  const products = useSelector((s) => s.cartState.cartList);
  const total = useSelector((s) => s.cartState.total);

  return (
    <main>
      <section className="cart">
        <h1>
          Cart Items: {products.length}/${total}
        </h1>
        {products.map((product) => (
          <CartCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  );
};
