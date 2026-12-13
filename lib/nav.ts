export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/rooms", label: "Rooms & Accommodation" },
  { href: "/boat-safari", label: "Boat Safari" },
  { href: "/weddings", label: "Weddings & Events" },
  { href: "/restaurant", label: "Restaurant" },
  { href: "/gallery", label: "Gallery" },
  { href: "/booking", label: "Booking" },
  { href: "/contact", label: "Contact Us" },
] as const;

/** Links shown left of the centered logo on the home hero */
export const heroLeftLinks = navLinks.slice(0, 4);

/** Links shown right of the centered logo on the home hero */
export const heroRightLinks = navLinks.slice(4);
