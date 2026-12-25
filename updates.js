/* ROHINI HOME BUYER'S DESK: this is the only file to change each week.
   1. Change "updated".  2. Edit, add or remove the blocks below.  3. Upload this file to GitHub.
   An item with "closes" marks itself Closed once that date (year-month-day) has passed.
   RULE: for ARED homes, sector only. Never a block, pocket, plot number or address. */
window.DESK = {
  updated: "24 December 2026",
  // The WhatsApp number comes from site.js, so you add it only once, there.

  dates: [
    { closes: "2026-12-31", day: "31 December", what: "Booking closes for three DDA flat schemes in Narela and Siraspur", to: "#flats" },
    { closes: "2027-01-15", day: "15 January", what: "Registration and deposit close for the DDA plot auction", to: "#auctions" },
    { closes: "", day: "After 15 January", what: "DDA publishes the bidding schedule for each plot", to: "#auctions" }
  ],

  // Reserve price of each Rohini plot in the live auction: [size in sq m, price in crore]
  plots: [[126,4.338],[119,4.549],[126,5.028],[119,5.189],[119,5.269],[126,5.273],[119,5.549],[119,5.719],[119,5.759],[119,5.814],[126,6.048],[119,6.089],[126,7.178],[126,7.178]],

  // place: "Rohini" or "Sonipat".  kind: "Homes", "Plots" or "Commercial"
  projects: [
    { name: "Noble Ayra I", by: "CRA Developers", place: "Rohini", area: "Sector 32, Rohini", kind: "Homes", what: "4 BHK apartments", ready: "October 2028", price: "Ask for today’s price", rera: "DLRERA2023P0018", link: "https://cradevelopers.com/" },
    { name: "Noble Ayra II", by: "CRA Developers", place: "Rohini", area: "Sector 32, Rohini", kind: "Homes", what: "4 BHK apartments", ready: "November 2028", price: "Ask for today’s price", rera: "DLRERA2024P0001", link: "https://cradevelopers.com/" },
    { name: "Maxvel Al Vista", by: "CRA Developers", place: "Rohini", area: "Sector 32, Rohini", kind: "Homes", what: "3 and 4 BHK apartments", ready: "2028 or 2029, listings differ", price: "₹3.55 to 5.65 crore", rera: "DLRERA2024P0004", link: "https://cradevelopers.com/" },
    { name: "Ambition The Platinum", by: "Ambition Homes", place: "Rohini", area: "Sector 32, Rohini", kind: "Homes", what: "3 BHK apartments", ready: "Mid to late 2029", price: "₹4.13 to 4.55 crore", rera: "DLRERA2024P0008", link: "https://www.squareyards.com/delhi-residential-property/ambition-the-platinum/249262/project" },
    { name: "Ozar 96", by: "Ozar Organic LLP", place: "Rohini", area: "Sector 32, Rohini", kind: "Homes", what: "4 BHK apartments, 96 homes", ready: "May 2030", price: "₹6.69 to 7.33 crore", rera: "DLRERA2025P0015", link: "https://www.squareyards.com/delhi-residential-property/ozar-96/342234/project" },
    { name: "Migsun Rohini Central", by: "Migsun Group", place: "Rohini", area: "Sector 22, Rohini", kind: "Commercial", what: "Shops, food court and studios", ready: "October 2029", price: "₹32 lakh to 3.40 crore", rera: "DLRERA2023P0019", link: "https://www.mores.in/project/view-project/Migsun-Rohini-Central-Commercial-Delhi-Rohini-Commercial-Shop/6807745b8f06d8daa29348f1" },
    { name: "Jindal Smart City", by: "Jindal Realty", place: "Sonipat", area: "Sector 34, Sonipat", kind: "Plots", what: "Plots, villas and floors, 95 acres", ready: "June 2028", price: "Price on request", rera: "HRERA-PKL-SNP-499-2023", link: "https://www.squareyards.com/sonipat-residential-property/jindal-smart-city/311586/project" },
    { name: "NeoLiv Grand Park", by: "NeoLiv", place: "Sonipat", area: "Sector 70, Kundli", kind: "Plots", what: "Plots of 100 to 180 sq yd", ready: "December 2028", price: "From about ₹88 lakh", rera: "HRERA-PKL-SNP-698-2025", link: "https://www.neolivgroup.com/projects-in-sonipat/neoliv-grand-park/" }
  ],

  flats: [
    { name: "Karmajeevi Awaas Yojana", where: "Narela", who: "Government employees and working professionals", offer: "Ready flats, 25% off", status: "Open until 31 December", closes: "2026-12-31" },
    { name: "Nagrik Awaas Yojana", where: "Narela and Siraspur", who: "Any citizen", offer: "EWS to HIG flats, 25% off", status: "Open until 31 December", closes: "2026-12-31" },
    { name: "Karmayogi Awaas Yojana", where: "Narela", who: "Serving and retired government employees", offer: "Ready flats, 25% off", status: "Open until 31 December", closes: "2026-12-31" },
    { name: "Khushhaal Pariwaar Yojana", where: "Loknayakpuram, Narela and Jahangirpuri", who: "Families looking for MIG flats", offer: "About 445 flats", status: "Booking opened 16 November. Check the closing date with DDA", closes: "" },
    { name: "Awaas Nivesh Yojana", where: "Narela", who: "Any Indian aged 18 or over", offer: "LIG flats at about ₹15 lakh", status: "Sold out. Watch for new flats", closes: "", shut: true }
  ]
};
