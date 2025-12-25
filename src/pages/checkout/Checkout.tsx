import { useState } from "react";
import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/ui/Button";
import ToastModal from "../../components/ui/ToastModal";

import { PiBellBold } from "react-icons/pi";
import { CreditCard, Pencil } from "lucide-react";
import { FaApplePay } from "react-icons/fa";
import { BsCash } from "react-icons/bs";
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlineDiscount } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const navigate = useNavigate();
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const subTotal = 5870;
  const vat = 0;
  const shippingFee = 80;
  const total = subTotal + vat + shippingFee;

  const handlePlaceOrder = () => {
    // ✅ API success ke baad
    setShowSuccessToast(true);
  };

  return (
    <PageLayout showBottomNav={false}>
      <PageHeader
        title="Checkout"
        rightIcon={<PiBellBold className="text-xl text-black" />}
      />

      <hr className="text-gray-200" />

      <div className="flex flex-col gap-6 py-4">
        {/* DELIVERY ADDRESS */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#1A1A1A]">
              Delivery Address
            </h3>
            <button className="text-sm font-medium text-black underline">
              Change
            </button>
          </div>

          <div className="flex gap-2">
            <IoLocationOutline size={20} className="text-gray-700" />
            <div>
              <p className="text-sm font-medium">Home</p>
              <p className="mt-1 text-xs text-gray-400">
                925 S Chugach St #APT 10, Alaska 99645
              </p>
            </div>
          </div>
        </section>

        {/* PAYMENT METHOD */}
        <section className="space-y-3">
          <h3 className="text-sm font-semibold text-[#1A1A1A]">
            Payment Method
          </h3>

          <div className="flex gap-3">
            <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-black py-2 text-sm font-medium text-white">
              <CreditCard size={16} />
              Card
            </button>

            <button className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-300 text-black font-medium">
              <BsCash />
              Cash
            </button>

            <button className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-300 text-black">
              <FaApplePay size={35} />
            </button>
          </div>

          {/* SELECTED CARD */}
          <div className="flex items-center justify-between rounded-xl border border-gray-200 p-2">
            <p className="text-sm font-medium">VISA **** **** **** 2512</p>
            <button onClick={() => navigate("/payment-methods")}>
              <Pencil size={16} className="text-black" />
            </button>
          </div>
        </section>

        {/* ORDER SUMMARY */}
        <section className="space-y-3">
          <h3 className="text-sm font-semibold text-[#1A1A1A]">
            Order Summary
          </h3>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-500">
              <span>Sub-total</span>
              <span>$ {subTotal.toLocaleString()}</span>
            </div>

            <div className="flex justify-between text-gray-500">
              <span>VAT (%)</span>
              <span>$ {vat.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-gray-500">
              <span>Shipping fee</span>
              <span>$ {shippingFee}</span>
            </div>

            <hr className="text-gray-200" />

            <div className="flex justify-between text-base font-semibold">
              <span>Total</span>
              <span>$ {total.toLocaleString()}</span>
            </div>
          </div>
        </section>

        {/* PROMO CODE */}
        <section className="flex items-center gap-3">
          <div className="relative flex-1">
            <MdOutlineDiscount className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="Enter promo code"
              className="w-full rounded-xl border border-gray-300 pl-11 pr-4 py-3 text-sm outline-none"
            />
          </div>

          <button className="rounded-xl bg-black px-6 py-3 text-sm font-medium text-white">
            Add
          </button>
        </section>

        {/* PLACE ORDER */}
        <Button fullWidth onClick={handlePlaceOrder}>
          Place Order
        </Button>
      </div>


      <ToastModal
        open={showSuccessToast}
        onClose={() => setShowSuccessToast(false)}
        title="Congratulations!"
        message="Your order has been placed."
        confirmText="Track Your Order"
        variant="success"
        onConfirm={() => {
          setShowSuccessToast(false);
          navigate("/orders");
        }}
      />
    </PageLayout>
  );
};

export default Checkout;
