import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import modelImage from "../../assets/images/onboarding-model.png";
import curves from "../../assets/images/onboarding-curves1.png";

const Onboarding = () => {
  const navigate = useNavigate();

  return (
    <div className="relative h-screen bg-white overflow-hidden">
      
      {/* Background Curves */}
      {["top-76", "top-66", "top-55", "top-46"].map((pos, index) => (
        <img
          key={index}
          src={curves}
          alt=""
          className={`absolute left-0 w-full ${pos}`}
        />
      ))}

      {/* Content Wrapper */}
      <div
        className="
          relative 
          mx-auto 
          flex 
          h-full 
          max-w-md 
          flex-col 
          px-6 
          pt-3 
          pb-24

          lg:max-w-6xl
          lg:flex-row
          lg:items-center
          lg:px-16
          lg:pt-0
        "
      >
        {/* Heading */}
        <h1
          className="
            text-5xl 
            font-semibold 
            text-black

            lg:text-6xl
            lg:leading-tight
            lg:max-w-xl
          "
        >
          Define <br />
          yourself in <br />
          your unique <br />
          way.
        </h1>
      </div>

      {/* Model Image */}
      <div
        className="
          absolute 
          bottom-0 
          top-25 
          z-10  
          left-[60%] 
          w-[130%] 
          -translate-x-1/2
            md:top-30
          md:left-auto
          md:right-0
          md:w-[50%]
          md:translate-x-0
          md:flex
          md:items-end
          lg:top-30
          lg:left-auto
          lg:right-0
          lg:w-[30%]
          lg:translate-x-0
          lg:flex
          lg:items-end
        "
      >
        <img
          src={modelImage}
          alt="Model"
          className="w-full object-cover"
        />
      </div>

      {/* Bottom CTA */}
      <div
        className="
          absolute 
          bottom-0 
          left-0 
          z-50 
          w-full 
          bg-white 
          px-4 
          py-4

          lg:flex
          lg:justify-center
          lg:bg-transparent
        "
      >
        <div className="lg:w-[40%]">
          <Button
            onClick={() => navigate("/signup")}
            iconRight={<span className="text-lg">→</span>}
          >
            Get Started
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
