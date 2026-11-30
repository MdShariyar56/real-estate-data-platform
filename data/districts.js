// Demo data only. Not real market statistics.
export const layers = [
  { id: "price", label: "Price per sq ft", unit: "৳", fmt: (v) => `৳ ${v.toLocaleString("en-US")}` },
  { id: "rent", label: "Monthly rent (2 bed)", unit: "৳", fmt: (v) => `৳ ${v.toLocaleString("en-US")}` },
  { id: "growth", label: "1-year growth", unit: "%", fmt: (v) => `${v > 0 ? "+" : ""}${v.toFixed(1)}%` },
];

export const areas = [
  { id: "gulshan", name: "Gulshan", price: 18500, rent: 62000, growth: 5.1 },
  { id: "banani", name: "Banani", price: 17200, rent: 58000, growth: 4.6 },
  { id: "baridhara", name: "Baridhara", price: 20400, rent: 70000, growth: 3.8 },
  { id: "uttara", name: "Uttara", price: 9800, rent: 34000, growth: 6.2 },
  { id: "dhanmondi", name: "Dhanmondi", price: 15600, rent: 48000, growth: 4.0 },
  { id: "mohammadpur", name: "Mohammadpur", price: 8600, rent: 27000, growth: 5.4 },
  { id: "mirpur", name: "Mirpur", price: 7400, rent: 24000, growth: 6.8 },
  { id: "bashundhara", name: "Bashundhara", price: 9200, rent: 31000, growth: 7.3 },
  { id: "motijheel", name: "Motijheel", price: 11800, rent: 36000, growth: 2.2 },
  { id: "badda", name: "Badda", price: 8100, rent: 26000, growth: 5.9 },
  { id: "mohakhali", name: "Mohakhali", price: 13900, rent: 44000, growth: 3.1 },
  { id: "jatrabari", name: "Jatrabari", price: 5900, rent: 19000, growth: 4.4 },
];
