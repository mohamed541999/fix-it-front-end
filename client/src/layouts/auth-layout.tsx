import { ReactNode } from "react";
import { SquareStack } from "lucide-react";

interface AuthLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  showLogo?: boolean;
}

export default function AuthLayout({ children, showLogo = true }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col justify-center items-center p-4">
      {showLogo && (
        <div className="absolute top-8 left-8 flex items-center gap-2">
          <div className="bg-primary p-1 rounded-md">
            <SquareStack className="text-white w-6 h-6" />
          </div>
          <span className="font-bold text-xl text-foreground">Technician Booking</span>
        </div>
      )}
      
      <div className="w-full max-w-[480px]">
        {children}
      </div>

      <div className="absolute bottom-8 text-center text-sm text-muted-foreground">
        © 2024 Technician Booking Platform. All rights reserved.
      </div>
    </div>
  );
}
