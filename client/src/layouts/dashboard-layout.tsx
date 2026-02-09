import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Calendar, 
  User, 
  HelpCircle, 
  Settings, 
  Bell, 
  Search,
  LogOut,
  Menu
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [location, setLocation] = useLocation();

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#FAFAFA] border-r border-gray-100">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="bg-primary p-1.5 rounded-md">
            <LayoutDashboard className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl">HandyHelper</span>
        </div>

        <div className="flex items-center gap-3 mb-8 p-3 bg-white rounded-xl shadow-sm border border-gray-100">
          <Avatar className="h-10 w-10">
            <AvatarImage src="/placeholder-avatar.jpg" />
            <AvatarFallback className="bg-orange-100 text-orange-700">AJ</AvatarFallback>
          </Avatar>
          <div className="overflow-hidden">
            <h3 className="font-bold text-sm truncate">Alex Johnson</h3>
            <p className="text-xs text-muted-foreground truncate">Customer Portal</p>
          </div>
        </div>

        <nav className="space-y-1">
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={location === '/dashboard'}
            onClick={() => setLocation('/dashboard')} 
          />
          <NavItem 
            icon={<Calendar size={20} />} 
            label="My Bookings" 
            active={location === '/bookings' || true} // Hardcoded active for demo as per screenshot
            onClick={() => setLocation('/dashboard')} 
          />
          <NavItem 
            icon={<User size={20} />} 
            label="Profile" 
            active={location === '/profile'}
            onClick={() => {}} 
          />
          <NavItem 
            icon={<HelpCircle size={20} />} 
            label="Support" 
            active={location === '/support'}
            onClick={() => {}} 
          />
        </nav>
      </div>

      <div className="mt-auto p-6">
        <Button 
          className="w-full bg-primary hover:bg-primary/90 text-white shadow-md rounded-lg mb-6"
        >
          + Book New Service
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <div className="hidden md:block w-64 fixed inset-y-0 left-0 z-50">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-100 px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="w-full max-w-md relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input 
              placeholder="Search bookings or technicians..." 
              className="pl-10 bg-gray-50 border-none rounded-lg focus-visible:ring-1 focus-visible:ring-primary/20"
            />
          </div>
          
          <div className="flex items-center gap-3 ml-auto">
            <Button variant="ghost" size="icon" className="rounded-full bg-gray-50 text-gray-600 hover:text-primary">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full bg-gray-50 text-gray-600 hover:text-primary">
              <Settings className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full bg-gray-50 text-gray-600 hover:text-destructive">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </header>

        <main className="flex-1 p-8 bg-[#FAFAFA]">
          {children}
        </main>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
        active 
          ? "bg-orange-100 text-orange-900" 
          : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
