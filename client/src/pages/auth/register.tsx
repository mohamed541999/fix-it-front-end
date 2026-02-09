import { useState } from "react";
import { Link, useLocation } from "wouter";
import { User, Wrench } from "lucide-react";
import AuthLayout from "@/layouts/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

export default function RegisterPage() {
  const [_, setLocation] = useLocation();
  const [userType, setUserType] = useState<"customer" | "technician">("customer");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation("/login");
  };

  return (
    <AuthLayout>
       {/* Top Navigation Links - Positioning relative to layout */}
       <div className="absolute top-8 right-8 flex gap-6 text-sm font-medium">
        <span className="text-foreground/80 hover:text-primary cursor-pointer">Home</span>
        <span className="text-foreground/80 hover:text-primary cursor-pointer">Services</span>
        <span className="text-foreground/80 hover:text-primary cursor-pointer">Contact</span>
        <Button 
          variant="secondary" 
          size="sm" 
          className="rounded-md px-6"
          onClick={() => setLocation("/login")}
        >
          Login
        </Button>
      </div>

      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">Create Your Account</h1>
        <p className="text-muted-foreground">Join our community of technicians and customers today.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div 
          className={`cursor-pointer rounded-xl border-2 p-6 flex flex-col items-center justify-center gap-3 transition-all ${
            userType === "customer" 
              ? "border-primary bg-primary/5 shadow-md" 
              : "border-gray-100 bg-white hover:border-gray-200"
          }`}
          onClick={() => setUserType("customer")}
        >
          <div className={`p-3 rounded-full ${userType === "customer" ? "bg-primary/20" : "bg-gray-100"}`}>
            <User className={`w-6 h-6 ${userType === "customer" ? "text-primary" : "text-gray-500"}`} />
          </div>
          <div className="text-center">
            <h3 className="font-bold text-sm">I am a Customer</h3>
            <p className="text-xs text-muted-foreground mt-1 px-2">I want to book expert technicians for my needs.</p>
          </div>
          {userType === "customer" && <span className="text-xs font-semibold text-primary mt-2">Selected</span>}
        </div>

        <div 
          className={`cursor-pointer rounded-xl border-2 p-6 flex flex-col items-center justify-center gap-3 transition-all ${
            userType === "technician" 
              ? "border-primary bg-primary/5 shadow-md" 
              : "border-gray-100 bg-white hover:border-gray-200"
          }`}
          onClick={() => setUserType("technician")}
        >
          <div className={`p-3 rounded-full ${userType === "technician" ? "bg-primary/20" : "bg-gray-100"}`}>
            <Wrench className={`w-6 h-6 ${userType === "technician" ? "text-primary" : "text-gray-500"}`} />
          </div>
          <div className="text-center">
            <h3 className="font-bold text-sm">I am a Technician</h3>
            <p className="text-xs text-muted-foreground mt-1 px-2">I want to provide high-quality services.</p>
          </div>
          {userType === "technician" && <span className="text-xs font-semibold text-primary mt-2">Selected</span>}
        </div>
      </div>

      <Card className="border-none shadow-xl bg-white rounded-2xl overflow-hidden">
        <CardContent className="p-8">
          <h2 className="text-lg font-bold mb-6">Personal Information</h2>
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullname">Full Name</Label>
                <Input id="fullname" placeholder="John Doe" className="h-11 rounded-lg" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" placeholder="+1 (555) 000-0000" className="h-11 rounded-lg" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="john@example.com" className="h-11 rounded-lg" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" className="h-11 rounded-lg" required />
            </div>

            <div className="flex items-center space-x-2 py-2">
              <Checkbox id="terms" className="data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
              <label htmlFor="terms" className="text-sm text-gray-500">
                I agree to the <span className="text-primary cursor-pointer hover:underline">Terms of Service</span> and <span className="text-primary cursor-pointer hover:underline">Privacy Policy</span>.
              </label>
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-white shadow-md rounded-lg mt-2"
            >
              Create Account
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-500">
            Already have an account? <Link href="/login"><span className="text-primary font-semibold hover:underline cursor-pointer">Log in here</span></Link>
          </div>
        </CardContent>
      </Card>
      
      {/* Security badges at bottom */}
      <div className="flex justify-center gap-4 mt-8 opacity-40 grayscale">
         <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">🛡️</div>
         <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">🔒</div>
         <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">✅</div>
      </div>
    </AuthLayout>
  );
}
