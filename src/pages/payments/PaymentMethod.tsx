import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/ui/Button";
import { PiBellBold } from "react-icons/pi";
import { FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


const PaymentMethod = () => {

    const navigate = useNavigate(); 
  const cards = [
    {
      id: 1,
      brand: "VISA",
      number: "**** **** **** 2512",
      isDefault: true,
      isSelected: true,
    },
    {
      id: 2,
      brand: "Mastercard",
      number: "**** **** **** 5421",
      isDefault: false,
      isSelected: false,
    },
    {
      id: 3,
      brand: "VISA",
      number: "**** **** **** 2512",
      isDefault: false,
      isSelected: false,
    },
  ];

  return (
    <PageLayout showBottomNav={false}>
      <PageHeader
        title="Payment Method"
        rightIcon={<PiBellBold className="text-xl text-black" />}
      />

      <hr className="text-gray-200" />

      <div className="flex flex-col gap-6 py-4">
        {/* SAVED CARDS */}
        <section className="space-y-4">
          <h3 className="text-sm font-semibold text-[#1A1A1A]">
            Saved Cards
          </h3>

          <div className="flex flex-col gap-3">
            {cards.map(card => (
              <div
                key={card.id}
                className="flex items-center justify-between rounded-xl border border-gray-200 p-4"
              >
                <div className="flex items-center gap-3">
                  {/* CARD BRAND */}
                  <p className="text-sm font-semibold">
                    {card.brand}
                  </p>

                  <p className="text-sm text-gray-600">
                    {card.number}
                  </p>

                  {card.isDefault && (
                    <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                      Default
                    </span>
                  )}
                </div>

                {/* RADIO */}
                <div
                  className={`h-5 w-5 rounded-full border flex items-center justify-center ${
                    card.isSelected
                      ? "border-black"
                      : "border-gray-300"
                  }`}
                >
                  {card.isSelected && (
                    <div className="h-3 w-3 rounded-full bg-black" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ADD NEW CARD */}
        <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 py-4 text-sm font-medium" onClick={()=>navigate("/new-card")} >
          <FaPlus size={14} />
          Add New Card
        </button>

        {/* APPLY */}
        <Button fullWidth>Apply</Button>
      </div>
    </PageLayout>
  );
};

export default PaymentMethod;
