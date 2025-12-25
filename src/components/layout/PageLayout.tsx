import type { ReactNode } from "react";
import BottomNav from "./BottomNav";

interface PageLayoutProps {
  children: ReactNode;
  showBottomNav?: boolean; 
}

const PageLayout = ({
  children,
  showBottomNav = true, 
}: PageLayoutProps) => {
  return (
    <div
      className={`min-h-screen bg-white ${
        showBottomNav ? "pb-24" : "pb-0"
      }`}
    >
      <div className="mx-auto max-w-md px-4 pt-6">
        {children}
      </div>

      {/* Bottom Navigation */}
      {showBottomNav && <BottomNav />}
    </div>
  );
};

export default PageLayout;
