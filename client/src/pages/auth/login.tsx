import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Eye, EyeOff, CheckCircle } from "lucide-react";
import AuthLayout from "@/layouts/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function LoginPage() {
  const [_, setLocation] = useLocation();
  const [userType, setUserType] = useState<"customer" | "technician">("customer");
  const [showPassword, setShowPassword] = useState(false);
  
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation("/dashboard");
  };

  return (
    <AuthLayout>
      {/* Top Navigation Links - Positioning relative to layout */}
      <div className="absolute top-8 right-8 flex gap-6 text-sm font-medium">
        <span className="text-foreground/80 hover:text-primary cursor-pointer">Find Technicians</span>
        <span className="text-foreground/80 hover:text-primary cursor-pointer">Services</span>
        <span className="text-foreground/80 hover:text-primary cursor-pointer">How it Works</span>
        <Button 
          variant="default" 
          size="sm" 
          className="bg-primary hover:bg-primary/90 text-white rounded-md px-6"
        >
          Login
        </Button>
      </div>

      <Card className="border-none shadow-xl bg-white rounded-2xl overflow-hidden">
        <CardHeader className="text-center pt-10 pb-2">
          <CardTitle className="text-3xl font-bold mb-2">Welcome back</CardTitle>
          <CardDescription className="text-base">Please enter your details to login</CardDescription>
        </CardHeader>
        
        <CardContent className="p-8">
          {/* User Type Toggle */}
          <div className="bg-muted/50 p-1 rounded-lg flex mb-6">
            <button
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                userType === "customer" 
                  ? "bg-white text-primary shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => setUserType("customer")}
              data-testid="toggle-customer"
            >
              Customer
            </button>
            <button
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                userType === "technician" 
                  ? "bg-white text-primary shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => setUserType("technician")}
              data-testid="toggle-technician"
            >
              Technician
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input 
                id="email" 
                placeholder="hello@example.com" 
                className="h-12 border-gray-200 focus:border-primary/50 focus:ring-primary/20 rounded-lg"
                required
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="password">Password</Label>
                <Link href="/forgot-password">
                  <span className="text-sm font-semibold text-primary cursor-pointer hover:underline">Forgot password?</span>
                </Link>
              </div>
              <div className="relative">
                <Input 
                  id="password" 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Enter your password" 
                  className="h-12 border-gray-200 focus:border-primary/50 focus:ring-primary/20 rounded-lg pr-10"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2 py-1">
              <input 
                type="checkbox" 
                id="remember" 
                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <label htmlFor="remember" className="text-sm text-gray-600 cursor-pointer">
                Remember me for 30 days
              </label>
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-white shadow-md hover:shadow-lg transition-all rounded-lg"
              data-testid="button-login"
            >
              Log In
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-100" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-11 border-gray-200 hover:bg-gray-50 rounded-lg font-normal text-gray-700">
              <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path></svg>
              Google
            </Button>
            <Button variant="outline" className="h-11 border-gray-200 hover:bg-gray-50 rounded-lg font-normal text-gray-700">
              <svg className="mr-2 h-4 w-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              Facebook
            </Button>
          </div>
          
          <div className="mt-6 text-center text-sm text-gray-500">
            Don't have an account? <Link href="/register"><span className="text-primary font-semibold hover:underline cursor-pointer">Sign Up</span></Link>
          </div>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
