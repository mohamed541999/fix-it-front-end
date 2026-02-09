import { Link, useRoute } from "wouter";
import { 
  Star, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  MessageSquare,
  Share2,
  Calendar,
  CheckCircle2,
  Trophy,
  ThumbsUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { TECHNICIANS, REVIEWS } from "@/lib/mockData";

export default function TechnicianProfilePage() {
  const [match, params] = useRoute("/technician/:id");
  const techId = params ? parseInt(params.id) : 1;
  const tech = TECHNICIANS.find(t => t.id === techId) || TECHNICIANS[0];

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* Navbar for Profile Page (different from dashboard usually, or same) */}
      <header className="bg-white border-b border-gray-100 h-16 flex items-center justify-between px-8 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-md">
            <div className="w-4 h-4 bg-white/20 rounded-sm"></div>
          </div>
          <span className="font-bold text-xl">HandyHelper</span>
        </div>
        <div className="flex gap-6 text-sm font-medium">
          <Link href="/dashboard" className="text-gray-600 hover:text-primary">Find Technicians</Link>
          <Link href="/dashboard" className="text-gray-600 hover:text-primary">My Bookings</Link>
        </div>
        <div className="flex items-center gap-3">
          <Button className="bg-primary hover:bg-primary/90 text-white px-6">Profile</Button>
           <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-orange-100 text-orange-700">AJ</AvatarFallback>
          </Avatar>
        </div>
      </header>

      <main className="container mx-auto max-w-6xl p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (Main Content) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Header Card */}
          <Card className="border-none shadow-sm rounded-2xl overflow-hidden p-6 bg-white">
            <div className="flex justify-between items-start mb-6">
              <div className="flex gap-5">
                <Avatar className="h-20 w-20 rounded-full border-4 border-white shadow-md">
                  <AvatarImage src={tech.image} className="object-cover" />
                  <AvatarFallback>{tech.name.substring(0, 2)}</AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{tech.name}</h1>
                  <p className="text-primary font-medium">{tech.role}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <MapPin className="w-3 h-3" />
                    <span>{tech.location}</span>
                  </div>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-bold text-gray-900">{tech.rating}</span>
                      <span className="text-gray-500 text-xs">({tech.reviews} reviews)</span>
                    </div>
                    <Badge variant="secondary" className="bg-orange-50 text-orange-700 hover:bg-orange-100 border-none">
                      <Trophy className="w-3 h-3 mr-1" />
                      {tech.jobs} Jobs
                    </Badge>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-gray-100">
                <Share2 className="w-5 h-5 text-gray-500" />
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-6">
              <div className="text-center border-r border-gray-100">
                <p className="text-2xl font-bold text-primary">{tech.experience}</p>
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Years Exp.</p>
              </div>
              <div className="text-center border-r border-gray-100">
                <p className="text-2xl font-bold text-primary">{tech.response}</p>
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Response</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{tech.successRate}</p>
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Success Rate</p>
              </div>
            </div>
          </Card>

          {/* About Card */}
          <Card className="border-none shadow-sm rounded-2xl overflow-hidden p-6 bg-white">
            <h3 className="font-bold text-lg mb-4">About {tech.name.split(' ')[0]}</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              {tech.about}
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>24/7 Emergency Service Available</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                <span>EPA Certified Lead-Safe</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Free Estimates on Large Jobs</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                <span>Member of PHCC National</span>
              </div>
            </div>
          </Card>

          {/* Previous Work Gallery */}
          <Card className="border-none shadow-sm rounded-2xl overflow-hidden p-6 bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">Previous Work</h3>
              <Button variant="link" className="text-primary text-sm h-auto p-0">View All</Button>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
               {/* Gallery Grid */}
               <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                 <img src={tech.gallery[0]} alt="Work 1" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
               </div>
               <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                 <img src={tech.gallery[1] || tech.gallery[0]} alt="Work 2" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
               </div>
               <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 relative group cursor-pointer">
                 <img src="/src/assets/work-1.jpg" alt="Work 3" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                 <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white font-bold text-sm">+5 more</span>
                 </div>
               </div>
               
               {/* Row 2 */}
               <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                  {/* Placeholder for plumbing part */}
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <img src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=500&auto=format&fit=crop&q=60" className="w-full h-full object-cover" />
                  </div>
               </div>
               <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                  <div className="w-full h-full bg-gray-200">
                    <img src="https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=500&auto=format&fit=crop&q=60" className="w-full h-full object-cover" />
                  </div>
               </div>
               <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                  <div className="w-full h-full bg-gray-200">
                    <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&auto=format&fit=crop&q=60" className="w-full h-full object-cover" />
                  </div>
               </div>
            </div>
          </Card>
          
          {/* Reviews */}
           <Card className="border-none shadow-sm rounded-2xl overflow-hidden p-6 bg-white">
            <h3 className="font-bold text-lg mb-6">Customer Reviews</h3>
            <div className="space-y-6">
              {REVIEWS.map((review) => (
                <div key={review.id}>
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8 bg-orange-100 text-orange-600">
                        <AvatarFallback>{review.user.substring(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <span className="font-bold text-sm text-gray-900">{review.user}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                  <div className="flex gap-0.5 mb-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {review.text}
                  </p>
                  <Separator className="mt-6" />
                </div>
              ))}
              <Button variant="outline" className="w-full border-primary/20 text-primary hover:bg-primary/5">
                Load More Reviews
              </Button>
            </div>
           </Card>
        </div>

        {/* Right Column (Sidebar/Booking) */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-lg rounded-2xl overflow-hidden sticky top-24">
             <div className="p-6 space-y-6">
               <div className="flex justify-between items-center">
                 <div>
                   <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Hourly Rate</p>
                   <p className="text-3xl font-bold text-gray-900">${tech.hourlyRate}<span className="text-sm font-normal text-muted-foreground">/hr</span></p>
                 </div>
                 <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none px-3 py-1">
                   ● Available Now
                 </Badge>
               </div>

               <div className="space-y-3">
                 <div className="bg-orange-50 p-3 rounded-lg flex items-center gap-3 border border-orange-100">
                   <Calendar className="w-5 h-5 text-orange-600" />
                   <div>
                     <p className="text-xs font-bold text-orange-900">Next Available</p>
                     <p className="text-xs text-orange-700">Today, Oct 24 • 2:00 PM</p>
                   </div>
                 </div>
                 
                 <div className="bg-gray-50 p-3 rounded-lg flex items-center gap-3 border border-gray-100">
                   <ShieldCheck className="w-5 h-5 text-gray-600" />
                   <div>
                     <p className="text-xs font-bold text-gray-900">HandyHelper Guarantee</p>
                     <p className="text-xs text-gray-500">Up to $10,000 protection</p>
                   </div>
                 </div>
               </div>

               <div className="space-y-3 pt-2">
                 <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold text-base shadow-md">
                   Book Service
                 </Button>
                 <Button variant="secondary" className="w-full h-12 font-semibold">
                   <MessageSquare className="w-4 h-4 mr-2" />
                   Message {tech.name.split(' ')[0]}
                 </Button>
               </div>

               <p className="text-[10px] text-center text-gray-400 px-2">
                 No credit card required to request. Payment happens only after work is completed to your satisfaction.
               </p>
             </div>
          </Card>

          {/* Specialties Card */}
          <Card className="border-none shadow-sm rounded-2xl overflow-hidden p-6 bg-white">
            <h3 className="font-bold text-sm mb-4">Specialties</h3>
            <div className="flex flex-wrap gap-2">
              {tech.specialties.map((tag) => (
                <Badge key={tag} variant="secondary" className="bg-gray-100 text-gray-600 hover:bg-gray-200 font-normal">
                  {tag}
                </Badge>
              ))}
            </div>
          </Card>

          {/* Map Card Placeholder */}
          <Card className="border-none shadow-sm rounded-2xl overflow-hidden bg-white">
            <div className="h-40 bg-blue-50 relative">
               {/* Just a visual placeholder for map */}
               <div className="absolute inset-0 opacity-50 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/San_Francisco_OpenStreetMap.png/640px-San_Francisco_OpenStreetMap.png')] bg-cover bg-center"></div>
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="bg-primary/20 p-4 rounded-full animate-pulse">
                   <div className="bg-primary text-white p-2 rounded-full shadow-lg border-2 border-white">
                     <MapPin className="w-6 h-6" />
                   </div>
                 </div>
               </div>
            </div>
            <div className="p-3 bg-white text-center">
              <p className="text-[10px] font-bold text-gray-500 tracking-wider uppercase">Servicing San Francisco Metro</p>
            </div>
          </Card>
        </div>

      </main>

      <footer className="py-8 text-center text-xs text-gray-400">
        © 2024 HandyHelper Inc. All technicians are independent contractors.
      </footer>
    </div>
  );
}
