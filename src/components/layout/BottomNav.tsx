import {
  PiHouseSimpleBold,
  PiMagnifyingGlassBold,
  PiHeartBold,
  PiShoppingCartBold,
} from "react-icons/pi";
import { VscAccount } from "react-icons/vsc";
import { NavLink } from "react-router-dom";

const BottomNav = () => {
  const baseClasses =
    "flex flex-col items-center gap-1 text-xs transition-colors";

  const activeClasses = "text-black";
  const inactiveClasses = "text-gray-400";

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#d1d0d0] bg-white px-3 py-3">
      <div className="mx-auto flex max-w-md justify-between px-3 py-2">
        {/* HOME */}
        <NavLink
          to="/home"
          className={({ isActive }) =>
            `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
          }
        >
          <PiHouseSimpleBold size={22} />
          <span>Home</span>
        </NavLink>

        {/* SEARCH */}
        <NavLink
          to="/search"
          className={({ isActive }) =>
            `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
          }
        >
          <PiMagnifyingGlassBold size={22} />
          <span>Search</span>
        </NavLink>

        {/* SAVED */}
        <NavLink
          to="/saved"
          className={({ isActive }) =>
            `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
          }
        >
          <PiHeartBold size={22} />
          <span>Saved</span>
        </NavLink>

        {/* CART */}
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
          }
        >
          <PiShoppingCartBold size={22} />
          <span>Cart</span>
        </NavLink>

        {/* ACCOUNT */}
         <NavLink
          to="/account"
          className={({ isActive }) =>
            `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
          }
        >
          <VscAccount size={22} />
          <span>Account</span>
        </NavLink>
      </div>
    </div>
  );
};

export default BottomNav;
