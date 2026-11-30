// Demo data only. Not real valuations.
export const estimates = [
  { id: "gulshan", address: "House 12, Road 5, Gulshan 2", value: 24600000, low: 23100000, high: 26200000, growth: 5.1, confidence: 88,
    comps: [["Road 9, Gulshan 2", "0.3 km", 23800000], ["Road 3, Gulshan 1", "0.6 km", 25500000], ["Road 11, Gulshan 2", "0.8 km", 24900000]] },
  { id: "uttara", address: "Flat 6B, Sector 7, Uttara", value: 9800000, low: 9200000, high: 10500000, growth: 6.2, confidence: 91,
    comps: [["Sector 9, Uttara", "0.4 km", 9500000], ["Sector 6, Uttara", "0.7 km", 10100000], ["Sector 10, Uttara", "1.1 km", 9700000]] },
  { id: "dhanmondi", address: "Flat 4A, Road 27, Dhanmondi", value: 15200000, low: 14300000, high: 16200000, growth: 4.0, confidence: 86,
    comps: [["Road 19, Dhanmondi", "0.5 km", 14800000], ["Road 32, Dhanmondi", "0.9 km", 15600000], ["Road 8A, Dhanmondi", "1.2 km", 15100000]] },
  { id: "bashundhara", address: "Flat 9C, Block D, Bashundhara", value: 8900000, low: 8300000, high: 9600000, growth: 7.3, confidence: 84,
    comps: [["Block C, Bashundhara", "0.3 km", 8700000], ["Block F, Bashundhara", "0.8 km", 9300000], ["Block B, Bashundhara", "1.0 km", 8800000]] },
];
export const crore = (v) => `৳ ${(v / 10000000).toFixed(2)} Cr`;