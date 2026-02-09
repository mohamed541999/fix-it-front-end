// Mock Data for the application

export const SERVICES = [
  { id: 1, name: "Plumbing", icon: "Wrench" },
  { id: 2, name: "Electrical", icon: "Zap" },
  { id: 3, name: "HVAC", icon: "Thermometer" },
  { id: 4, name: "Painting", icon: "PaintBucket" },
  { id: 5, name: "Cleaning", icon: "Sparkles" },
];

export const TECHNICIANS = [
  {
    id: 1,
    name: "Marcus Rivera",
    role: "Master Plumber & Pipefitter",
    location: "San Francisco, CA • Licensed & Insured",
    rating: 4.9,
    reviews: 128,
    jobs: "450+",
    hourlyRate: 85,
    experience: 12,
    response: "1h",
    successRate: "98%",
    about: "Specializing in residential plumbing, emergency repairs, and high-end fixture installations. I pride myself on punctuality, clean workspaces, and transparent communication. With over a decade of experience in the Bay Area, I've handled everything from minor faucet leaks to full multi-story plumbing renovations.",
    specialties: ["Drain Cleaning", "Water Heaters", "Toilet Repair", "Pipe Thawing", "Garbage Disposals", "Sump Pumps"],
    image: "/src/assets/tech-man.jpg",
    gallery: ["/src/assets/work-1.jpg", "/src/assets/work-2.jpg"]
  },
  {
    id: 2,
    name: "Sarah Smith",
    role: "Plumbing Expert",
    location: "Oakland, CA",
    rating: 4.8,
    reviews: 95,
    jobs: "300+",
    hourlyRate: 75,
    experience: 8,
    response: "2h",
    successRate: "96%",
    about: "Efficient and reliable plumbing services.",
    specialties: ["Leak Repair", "Fixture Installation"],
    image: "/src/assets/tech-woman.jpg",
    gallery: ["/src/assets/work-1.jpg"]
  }
];

export const BOOKINGS = [
  {
    id: "BK-7829",
    technicianId: 1, // Marcus Rivera - wait, the screenshot shows John Doe, but I'll use my mock data
    technicianName: "John Doe",
    technicianRole: "Electrical Specialist",
    technicianImage: "/src/assets/tech-man.jpg",
    service: "Light Fixture Installation",
    status: "IN_PROGRESS",
    date: "Today",
    time: "2:00 PM - 4:00 PM",
    address: "123 Maple Avenue, Apt 4B",
    price: 120
  },
  {
    id: "BK-7830",
    technicianId: 2, 
    technicianName: "Sarah Smith",
    technicianRole: "Plumbing Expert",
    technicianImage: "/src/assets/tech-woman.jpg",
    service: "Sink Leak Repair",
    status: "SCHEDULED",
    date: "Tomorrow",
    time: "9:00 AM - 11:00 AM",
    address: "123 Maple Avenue, Apt 4B",
    price: 95
  },
  {
    id: "BK-7815",
    technicianId: 3,
    technicianName: "Mike Ross",
    technicianRole: "HVAC Technician",
    service: "AC Maintenance",
    status: "COMPLETED",
    date: "Oct 20, 2023",
    price: 85,
    paid: true
  }
];

export const REVIEWS = [
  {
    id: 1,
    user: "John Doe",
    date: "2 days ago",
    rating: 5,
    text: "Marcus was incredibly professional. He fixed a persistent leak in my kitchen that three other plumbers couldn't solve. Clean, fast, and fairly priced!"
  },
  {
    id: 2,
    user: "Sarah Miller",
    date: "1 week ago",
    rating: 5,
    text: "Highly recommend Marcus for any fixture installation. He installed our new master bath vanity and did a flawless job. He even pointed out some preventative maintenance we should do."
  }
];
