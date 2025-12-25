import { useState } from "react";
import PageLayout from "../../components/layout/PageLayout";
import PageHeader from "../../components/layout/PageHeader";
import ToastModal from "../../components/ui/ToastModal";
import { PiBellBold } from "react-icons/pi";
import {
  HiOutlineCube,
  HiOutlineUser,
  HiOutlineHome,
  HiOutlineCreditCard,
  HiOutlineBell,
  HiOutlineQuestionMarkCircle,
  HiOutlineSupport,
  HiOutlineLogout,
} from "react-icons/hi";
import { IoChevronForward } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";

const Account = () => {
  const navigate = useNavigate(); 
  const [logoutOpen, setLogoutOpen] = useState(false);

  const handleLogout = () => {
    navigate("/login")
    localStorage.clear(); 
    console.log("User logged out");
  };

  return (
    <PageLayout>
      <PageHeader
        title="Account"
        rightIcon={<PiBellBold className="text-xl text-black" />}
      />

      <hr className="text-gray-200" />

      <div className="flex flex-col gap-4">
        {/* SECTION 1 */}
        <div className="divide-y divide-gray-200 flex flex-col gap-4 ">
          <Link to="/orders">
            <AccountItem icon={<HiOutlineCube />} label="My Orders" />
            <div className="h-2 bg-gray-200" />
          </Link>

          <Link to="/details">
            <AccountItem icon={<HiOutlineUser />} label="My Details" />
          </Link>

          <Link to="/address-book">
            <AccountItem icon={<HiOutlineHome />} label="Address Book" />
          </Link>

          <Link to="/payment-methods">
            <AccountItem
              icon={<HiOutlineCreditCard />}
              label="Payment Methods"
            />
          </Link>

          <Link to="/notification-setting">
            <AccountItem icon={<HiOutlineBell />} label="Notifications" />
          </Link>
        </div>

        <div className="h-2 bg-gray-200" />

        {/* SECTION 2 */}
        <div className="divide-y divide-gray-200">
          <Link to="/faqs">
            <AccountItem icon={<HiOutlineQuestionMarkCircle />} label="FAQs" />
          </Link>

          <Link to="/help">
            <AccountItem icon={<HiOutlineSupport />} label="Help Center" />
          </Link>
        </div>

        <div className="h-3 bg-gray-200" />

        {/* LOGOUT */}
        <button
          onClick={() => setLogoutOpen(true)}
          className="flex items-center gap-3 px-4 py-4 text-sm font-medium text-red-500"
        >
          <HiOutlineLogout size={20} />
          Logout
        </button>
      </div>

      {/* LOGOUT TOAST MODAL */}
      <ToastModal
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        title="Logout?"
        message="Are you sure you want to logout?"
        confirmText="Yes, Logout"
        cancelText="No, Cancel"
        variant="error"
        onConfirm={handleLogout}
      />
    </PageLayout>
  );
};

export default Account;

/* ---------- Reusable Row ---------- */

const AccountItem = ({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) => {
  return (
    <button className="flex w-full items-center justify-between px-4 py-4 text-sm">
      <div className="flex items-center gap-3 text-gray-800">
        <span className="text-xl">{icon}</span>
        <span>{label}</span>
      </div>
      <IoChevronForward className="text-gray-400" />
    </button>
  );
};
