import Loader from "../../components/ui/Loader";
import splashCurves1 from "../../assets/images/splash-curves-1.png";
import logo from "../../assets/logos/logo.png";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/onboarding");
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="relative min-h-screen bg-primary overflow-hidden">

      {/* Background Curves (same image rendered 4 times) */}
      {[
        "top-16 md:top-28 lg:top-10",
        "top-24 md:top-36 lg:top-20",
        "top-32 md:top-44 lg:top-30",
        "top-40 md:top-56 lg:top-40",
      ].map((position, index) => (
        <img
          key={index}
          src={splashCurves1}
          alt=""
          className={`absolute left-0 w-full opacity-60 ${position}`}
        />
      ))}

      {/* Logo Center */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-30 w-30 md:h-24 md:w-24 lg:h-28 lg:w-28">
          <img
            src={logo}
            alt="App Logo"
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Loader Bottom */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-12 md:bottom-16 lg:bottom-20">
        <Loader />
      </div>

    </div>
  );
};

export default Splash;
