import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import CartItem from "../../components/cart/CartItem";
import { products } from "../../data/products";
import { ShoppingCart } from "lucide-react";
import Button from "../../components/ui/Button";
import { FaArrowRight } from "react-icons/fa";
import { PiBellBold } from "react-icons/pi";
import { Link } from "react-router-dom";

const Cart = () => {
  const cartProducts = [
    { product: products[0], size: "L", quantity: 2 },
    { product: products[1], size: "M", quantity: 1 },
    { product: products[2], size: "L", quantity: 1 },
  ];

  const hasItems = cartProducts.length > 0;

  const subTotal = cartProducts.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const VAT_RATE = 0.0;
  const vatAmount = subTotal * VAT_RATE;

  const shippingFee = hasItems ? 80 : 0;
  const total = subTotal + vatAmount + shippingFee;

  return (
    <PageLayout>
      <PageHeader
        title="My Cart"
        rightIcon={<PiBellBold className="text-xl text-black" />}
      />

      {/* EMPTY STATE */}
      {!hasItems && (
        <>
        <hr className="text-gray-300" />
          <div className="flex flex-col items-center justify-center py-50 px-10 text-center">
            <ShoppingCart
              size={56}
              className="mb-4 text-gray-400 fill-gray-200"
            />
            <h2 className="text-base font-semibold text-gray-900">
              Your Cart Is Empty!
            </h2>
            <p className="mt-2 text-sm text-gray-400">
              When you add products, they’ll appear here.
            </p>
          </div>
        </>
      )}

      {/* CART CONTENT */}
      {hasItems && (
        <div className="flex flex-col gap-6">
          {/* ITEMS */}
          <div className="flex flex-col gap-3">
            {cartProducts.map((item, index) => (
              <CartItem
                key={index}
                item={{
                  id: item.product.id,
                  title: item.product.title,
                  price: item.product.price,
                  image: item.product.image,
                  size: item.size,
                  quantity: item.quantity,
                }}
              />
            ))}
          </div>

          {/* SUMMARY */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between ">
              <span className="text-gray-500">Sub-total</span>
              <span className="font-medium">$ {subTotal.toLocaleString()}</span>
            </div>

            {/* VAT */}
            <div className="flex justify-between ">
              <span className="text-gray-500">VAT (%)</span>
              <span className="font-medium">
                $ {vatAmount.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Shipping fee</span>
              <span className="font-medium">$ {shippingFee}</span>
            </div>
            <hr className="text-gray-300" />
            <div className="flex justify-between  text-base">
              <span className="text-[#1A1A1A]">Total</span>
              <span className="font-semibold">$ {total.toLocaleString()}</span>
            </div>
          </div>

          {/* CTA */}
          <Link to="/checkout" >
           <Button fullWidth iconRight={<FaArrowRight size={18} />}>
            Go To Checkout
          </Button>
          </Link>
         
        </div>
      )}
    </PageLayout>
  );
};

export default Cart;
