import { FaArrowLeft } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

interface BackButtonProps {
  to?: string; // optional: custom route
}

const BackButton = ({ to }: BackButtonProps) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (to) {
      navigate(to);
    } else {
      navigate(-1);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label="Go back"
      className="
        absolute left-4 top-4 z-10
        flex items-center justify-center
        h-10 w-10
        rounded-full
        text-[#1A1A1A]
        hover:bg-gray-100
        active:scale-95
        transition

        md:left-6 md:top-6
        md:h-11 md:w-11
        md:hover:bg-gray-200
      "
    >
      <FaArrowLeft className="text-base md:text-lg" />
    </button>
  );
};

export default BackButton;
