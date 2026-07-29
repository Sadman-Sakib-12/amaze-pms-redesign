import Link from "next/link";

const footerLinks = {
  menu: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Our Strength", href: "/our-strength" },
    { label: "Gallery", href: "/gallery" },
  ],
  quick: [
    { label: "Our Clients", href: "/our-clients" },
    { label: "Recruitments", href: "/recruitments" },
    { label: "Careers", href: "/careers" },
    { label: "Contact Us", href: "/contact" },
  ],
  presence: [
    "Telangana",
    "Andhra Pradesh",
    "Karnataka",
    "Tamilnadu",
    "Odisha",
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link href="/" className="text-2xl font-bold text-gold">
              Amaze<span className="text-white">PMS</span>
            </Link>
            <p className="mt-4 text-white/60 text-sm leading-relaxed">
              Amaze Property Management Solutions Pvt Ltd — a one stop solutions for all your property management needs.
            </p>
          </div>

          <div>
            <h3 className="text-gold font-semibold mb-4">Menu</h3>
            <ul className="space-y-2">
              {footerLinks.menu.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/60 hover:text-gold text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-gold font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.quick.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/60 hover:text-gold text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-gold font-semibold mb-4">Contact</h3>
            <div className="space-y-3 text-sm text-white/60">
              <p>4th floor, High Mark Chambers, Khajaguda X road, Cyberabad, Hyderabad-500008</p>
              <p>
                <a href="tel:+919100694137" className="hover:text-gold transition-colors">+91 9100694137</a>
              </p>
              <p>
                <a href="mailto:Info@amazepms.com" className="hover:text-gold transition-colors">Info@amazepms.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-white/40">
          Copyright © Amaze Property Management | All Right Reserved
        </div>
      </div>
    </footer>
  );
}
