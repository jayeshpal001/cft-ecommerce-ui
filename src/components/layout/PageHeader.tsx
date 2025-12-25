import { Link, useNavigate } from "react-router-dom";
import type { ReactNode } from "react";
import { FaArrowLeft } from "react-icons/fa6";

interface PageHeaderProps {
  title: string;
  rightIcon?: ReactNode;
}

const PageHeader = ({ title, rightIcon }: PageHeaderProps) => {
     const navigate = useNavigate();

  const handleBack = () => {
      navigate(-1);
  };
  return (
    <div className="relative mb-4 flex items-center justify-center">
      <div className="absolute left-0">
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="
    
            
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
      </div>

      <h1 className="text-lg font-semibold">{title}</h1>

      {rightIcon && (
       
         <div className="absolute right-0">
           <Link to="/notification" >{rightIcon}</Link>
          
        </div>
        
       
      )}
    </div>
  );
};

export default PageHeader;
