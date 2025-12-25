import type { ReactNode } from "react";

interface AuthLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

const AuthLayout = ({ title, subtitle, children }: AuthLayoutProps) => {
  return (
    <div className="min-h-screen bg-white overflow-y-auto">
      <div className="mx-auto flex min-h-screen max-w-md flex-col px-6 py-10 md:justify-center">
        <h1 className="text-3xl font-semibold text-black">{title}</h1>

        {subtitle && (
          <p className="mt-2 text-sm text-gray-500">{subtitle}</p>
        )}

        <div className="mt-8 flex-1">{children}</div>
      </div>
    </div>
  );
};

export default AuthLayout;
