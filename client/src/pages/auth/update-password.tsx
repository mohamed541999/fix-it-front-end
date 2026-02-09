import { useState } from "react";
import { Link } from "wouter";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import AuthLayout from "@/layouts/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function UpdatePasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <AuthLayout showLogo={true}>
      <Card className="border-none shadow-xl bg-white rounded-2xl overflow-hidden py-4">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-2xl font-bold mb-2">Update Password</CardTitle>
          <CardDescription>Choose a strong password to keep your TechBook account secure.</CardDescription>
        </CardHeader>

        <CardContent className="p-8">
          <form className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="new-password">New Password</Label>
              <div className="relative">
                <Input 
                  id="new-password" 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  className="h-12 rounded-lg pr-10"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Password Strength Meter */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                <span className="text-gray-500">Password Strength</span>
                <span className="text-green-600">Strong</span>
              </div>
              <div className="flex gap-2 h-1.5">
                <div className="flex-1 bg-primary rounded-full"></div>
                <div className="flex-1 bg-primary rounded-full"></div>
                <div className="flex-1 bg-primary rounded-full"></div>
                <div className="flex-1 bg-gray-200 rounded-full"></div>
              </div>
              <p className="text-xs text-muted-foreground">Mix letters, numbers, and symbols for better security.</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm New Password</Label>
              <div className="relative">
                <Input 
                  id="confirm-password" 
                  type={showConfirm ? "text" : "password"} 
                  placeholder="••••••••" 
                  className="h-12 rounded-lg pr-10"
                />
                <button 
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg shadow-md mt-4">
              Update Password
            </Button>
          </form>

          <div className="flex justify-center mt-6">
            <Link href="/login">
              <div className="flex items-center gap-2 text-primary font-medium text-sm cursor-pointer hover:underline">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Login</span>
              </div>
            </Link>
          </div>
        </CardContent>
      </Card>
      
      <div className="text-center mt-8 text-sm text-gray-500 flex items-center justify-center gap-1">
        <span className="w-4 h-4 rounded-full bg-gray-400 text-white flex items-center justify-center text-xs font-bold">?</span>
        <span>Need help? <a href="#" className="underline">Contact Support</a></span>
      </div>
    </AuthLayout>
  );
}
