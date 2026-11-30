import { Home, Building2, MapPin, BarChart3, Scale, Calculator } from "lucide-react";

export const navLinks = [
  { label: "Home", href: "/", icon: Home },
  { label: "Properties", href: "/properties", icon: Building2, children: [
    { label: "Buy", href: "/properties?type=buy", text: "Homes for sale" },
    { label: "Rent", href: "/properties?type=rent", text: "Homes for rent" },
    { label: "Saved homes", href: "/saved", text: "Your shortlist" },
  ] },
  { label: "DataMap", href: "/datamap", icon: MapPin },
  { label: "Market Insights", href: "/market", icon: BarChart3 },
  { label: "Compare", href: "/compare", icon: Scale },
  { label: "Affordability", href: "/affordability", icon: Calculator },
];

export const modules = [
  { title: "Properties", text: "Search and filter homes on a list or a map.", cta: "Explore properties", href: "/properties", icon: Home, color: "bg-blue-500" },
  { title: "DataMap", text: "Values, rents and growth by district.", cta: "Explore map", href: "/datamap", icon: MapPin, color: "bg-emerald-500" },
  { title: "Market Insights", text: "Trends, inventory and days on market.", cta: "Explore insights", href: "/market", icon: BarChart3, color: "bg-violet-500" },
  { title: "Compare Lab", text: "Put up to four homes side by side.", cta: "Start comparing", href: "/compare", icon: Scale, color: "bg-orange-500" },
  { title: "Affordability Studio", text: "Estimate your monthly payment.", cta: "Open studio", href: "/affordability", icon: Calculator, color: "bg-emerald-500" },
];

export const trust = [
  { title: "Open to everyone", text: "No login or signup" },
  { title: "64 districts", text: "Sample data for every one" },
  { title: "Saved on your device", text: "Shortlists stay in your browser" },
  { title: "Clearly labeled", text: "Demo estimates, not valuations" },
];
