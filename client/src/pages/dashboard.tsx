import { useState } from "react";
import { useLocation } from "wouter";
import DashboardLayout from "@/layouts/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Filter, 
  MessageSquare, 
  MapPin, 
  Clock, 
  Zap, 
  Droplets, 
  Wind,
  CheckCircle,
  Receipt
} from "lucide-react";
import { BOOKINGS } from "@/lib/mockData";

export default function DashboardPage() {
  const [_, setLocation] = useLocation();

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Bookings</h1>
            <p className="text-muted-foreground mt-1">You have 2 services currently in progress</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="bg-white border-gray-200 text-gray-700">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" className="bg-white border-gray-200 text-gray-700">
              Latest
            </Button>
          </div>
        </div>

        <Tabs defaultValue="active" className="w-full">
          <TabsList className="bg-transparent border-b border-gray-200 w-full justify-start h-auto p-0 rounded-none mb-6">
            <TabsTrigger 
              value="active" 
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-3 px-4 text-gray-500 data-[state=active]:text-gray-900 font-medium"
            >
              Active Bookings <Badge className="ml-2 bg-primary text-white hover:bg-primary rounded-full h-5 w-5 p-0 flex items-center justify-center text-xs">2</Badge>
            </TabsTrigger>
            <TabsTrigger 
              value="history" 
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-3 px-4 text-gray-500 data-[state=active]:text-gray-900 font-medium"
            >
              Past History
            </TabsTrigger>
          </TabsList>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            {BOOKINGS.filter(b => b.status !== "COMPLETED").map((booking) => (
              <Card key={booking.id} className="border-none shadow-sm rounded-xl overflow-hidden hover:shadow-md transition-all">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-4">
                      <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                        <AvatarImage src={booking.technicianImage} />
                        <AvatarFallback>TD</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-gray-900">{booking.technicianName}</h3>
                          <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-100 text-[10px] px-1.5 py-0 h-5">
                             ★ 4.9
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{booking.technicianRole}</p>
                      </div>
                    </div>
                    <Badge 
                      variant="secondary" 
                      className={`uppercase text-[10px] font-bold tracking-wider ${
                        booking.status === "IN_PROGRESS" 
                          ? "bg-orange-50 text-orange-600" 
                          : "bg-blue-50 text-blue-600"
                      }`}
                    >
                      {booking.status.replace("_", " ")}
                    </Badge>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-sm text-gray-700">
                      {booking.service.includes("Light") ? <Zap className="w-4 h-4 text-gray-400" /> : <Droplets className="w-4 h-4 text-gray-400" />}
                      <span className="font-medium">{booking.service}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>{booking.date}, {booking.time}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>{booking.address}</span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      className="flex-1 bg-primary hover:bg-primary/90 text-white shadow-sm"
                      onClick={() => setLocation(`/technician/${booking.technicianId}`)}
                    >
                      View Details
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2 bg-gray-50 border-gray-100 hover:bg-gray-100">
                      <MessageSquare className="w-4 h-4" />
                      Message
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            Recent History <span className="text-gray-300 text-sm">↺</span>
          </h2>

          <Card className="border-none shadow-sm rounded-xl overflow-hidden mb-4">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">AC Maintenance</h3>
                  <p className="text-xs text-muted-foreground">Completed on Oct 20, 2023 • Mike Ross</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">$85.00</p>
                <div className="flex items-center justify-end gap-1 text-[10px] text-green-600 font-bold uppercase">
                  <span>Paid</span>
                  <Receipt className="w-3 h-3" />
                </div>
              </div>
            </CardContent>
          </Card>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
