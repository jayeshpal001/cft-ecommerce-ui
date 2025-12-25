import { Route, Routes } from "react-router-dom";
import Splash from "./pages/splash/Splash";
import Onboarding from "./pages/onboarding/Onboarding";
import Signup from "./pages/auth/Signup";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
import VerifyOtp from "./pages/auth/VerifyOtp";
import ResetPassword from "./pages/auth/ResetPassword";
import Home from "./pages/home/Home";
import Notifications from "./pages/notifications/Notifications";
import Search from "./pages/search/Search";
import SavedItems from "./pages/cart/SavedItems";
import ProductDetail from "./pages/product/ProductDetails";
import Reviews from "./pages/reviews/Reviews";
import Cart from "./pages/cart/Cart";
import Checkout from "./pages/checkout/Checkout";
import Address from "./pages/address/Address";
import NewAddress from "./pages/address/NewAddress";
import PaymentMethod from "./pages/payments/PaymentMethod";
import NewCard from "./pages/payments/NewCard";
import Account from "./pages/profile/Account";
import MyOrders from "./pages/orders/MyOrders";
import TrackOrder from "./pages/orders/TrackOrder";
import MyDetails from "./pages/profile/MyDetails";
import NotificationSettings from "./pages/profile/NotificationSettings";
import FAQs from "./pages/profile/FAQs";
import HelpCenter from "./pages/profile/HelpCenter";
import CustomerService from "./pages/profile/CustomerService";



const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Splash/>} />
        <Route path="/onboarding" element={<Onboarding/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/home" element={<Home />} />
        <Route path="/notification" element={<Notifications />} />
        <Route path="/search" element={<Search />} />
        <Route path="/saved" element={<SavedItems />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/review" element={<Reviews />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/address" element={<Address />} />
        <Route path="/new-address" element={<NewAddress />} />
        <Route path="/payment-methods" element={<PaymentMethod />} />
        <Route path="/new-card" element={<NewCard />} />
        <Route path="/account" element={<Account />} />
        <Route path="/orders" element={<MyOrders />} />
        <Route path="/track-orders" element={<TrackOrder />} />
        <Route path="/details" element={<MyDetails />} />
        <Route path="/notification-setting" element={<NotificationSettings />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/help" element={<HelpCenter />} />
        <Route path="/customer-service" element={<CustomerService />} />
        
        
      </Routes>
    </div>
  );
};

export default App;
