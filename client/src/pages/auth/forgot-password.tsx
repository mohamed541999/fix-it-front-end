import { Link } from "wouter";
import { Mail, ArrowLeft, RefreshCcw } from "lucide-react";
import AuthLayout from "@/layouts/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export default function ForgotPasswordPage() {
  return (
    <AuthLayout showLogo={true}>
      <Card className="border-none shadow-xl bg-white rounded-2xl overflow-hidden py-4">
        <CardContent className="p-8 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-6">
            <RefreshCcw className="w-8 h-8 text-primary" />
          </div>
          
          <h1 className="text-2xl font-bold mb-2 text-foreground">Forgot your password?</h1>
          <p className="text-muted-foreground mb-8 text-sm max-w-xs">
            No worries! Enter the email address associated with your account and we'll send you a link to reset your password.
          </p>

          <form className="w-full space-y-5">
            <div className="space-y-2 text-left">
              <Label htmlFor="email" className="font-semibold">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="e.g., technician@example.com" 
                  className="pl-10 h-12 rounded-lg bg-gray-50 border-gray-200"
                />
              </div>
            </div>

            <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg shadow-md">
              Send Reset Link
            </Button>
          </form>

          <Link href="/login">
            <div className="flex items-center gap-2 text-primary font-medium mt-8 cursor-pointer hover:underline">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Login</span>
            </div>
          </Link>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
