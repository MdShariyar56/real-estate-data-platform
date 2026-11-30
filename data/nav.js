import { Tag, Key, Sparkles, Bookmark, Landmark, Scale, BarChart3, TrendingUp, Newspaper, Calculator, ArrowLeftRight } from "lucide-react";

// One place to edit the menu. Items with `groups` open a mega menu; items with only `href` are plain links.
export const navItems = [
  {
    label: "Discover",
    groups: [
      { title: "Properties", items: [
        { label: "Buy", text: "Homes for sale across districts", href: "/properties?type=buy", icon: Tag, badge: "Popular" },
        { label: "Rent", text: "Rentals with market rent context", href: "/properties?type=rent", icon: Key },
        { label: "New listings", text: "Recently added demo listings", href: "/properties?sort=new", icon: Sparkles },
        { label: "Saved homes", text: "Your shortlist, kept on this device", href: "/saved", icon: Bookmark },
      ] },
      { title: "Neighborhoods", items: [
        { label: "Neighborhood Intelligence", text: "Values, rents and activity by area", href: "/neighborhoods", icon: Landmark },
        { label: "Compare areas", text: "Two districts, side by side", href: "/compare", icon: Scale },
      ] },
    ],
    footer: { label: "Explore all properties", href: "/properties" },
  },
  { label: "DataMap", href: "/datamap" },
  {
    label: "Market",
    groups: [
      { title: "Market Intelligence", items: [
        { label: "Market Insights", text: "Trends, inventory and days on market", href: "/market", icon: BarChart3, badge: "Popular" },
        { label: "Home Value Explorer", text: "Estimated value, range and comparables", href: "/value-explorer", icon: TrendingUp },
        { label: "Housing Data Stories", text: "Scroll stories with charts and maps", href: "/stories", icon: Newspaper },
      ] },
    ],
    footer: { label: "Open Market Insights", href: "/market" },
  },
  { label: "Compare Lab", href: "/compare" },
  {
    label: "Financial Tools",
    groups: [
      { title: "Calculators", items: [
        { label: "Affordability Studio", text: "Estimate a monthly payment", href: "/affordability", icon: Calculator, badge: "Popular" },
        { label: "Rent vs. Buy", text: "See when buying beats renting", href: "/rent-vs-buy", icon: ArrowLeftRight },
      ] },
    ],
    footer: { label: "Open the studio", href: "/affordability" },
  },
  { label: "Saved", href: "/saved" },
];
