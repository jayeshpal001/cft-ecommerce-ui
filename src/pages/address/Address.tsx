import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/ui/Button";
import { PiBellBold } from "react-icons/pi";
import { IoLocationOutline } from "react-icons/io5";
import { FaPlus } from "react-icons/fa";
import { addresses } from "../../data/addresses";
import { useNavigate } from "react-router-dom";


const Address = () => {
    const navigate = useNavigate(); 
  return (
    <PageLayout showBottomNav={false}>
      <PageHeader
        title="Address"
        rightIcon={<PiBellBold className="text-xl text-black" />}
      />

      <hr className="text-gray-200" />

      <div className="flex flex-col gap-6 py-4">
        {/* SAVED ADDRESS */}
        <section className="space-y-4">
          <h3 className="text-sm font-semibold text-[#1A1A1A]">
            Saved Address
          </h3>

          <div className="flex flex-col gap-3">
            {addresses.map(address => (
              <div
                key={address.id}
                className="flex items-center justify-between rounded-xl border border-gray-200 p-4"
              >
                <div className="flex gap-3">
                  <IoLocationOutline
                    size={20}
                    className="mt-1 text-gray-700"
                  />

                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium">
                        {address.label}
                      </p>

                      {address.tag && (
                        <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                          {address.tag}
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-xs text-gray-400">
                      {address.address}
                    </p>
                  </div>
                </div>

                {/* RADIO */}
                <div
                  className={`h-5 w-5 rounded-full border flex items-center justify-center ${
                    address.isSelected
                      ? "border-black"
                      : "border-gray-300"
                  }`}
                >
                  {address.isSelected && (
                    <div className="h-3 w-3 rounded-full bg-black" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ADD NEW ADDRESS */}
      
      
        <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 py-4 text-sm font-medium"
        onClick={()=>navigate("/new-address") } >
          <FaPlus size={14} />
          Add New Address
        </button>
      
       

        {/* APPLY */}
        <Button fullWidth  onClick={()=>navigate("/checkout") } >Apply</Button>
      </div>
    </PageLayout>
  );
};

export default Address;
