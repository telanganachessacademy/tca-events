import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  Crown,
  Shield,
  GraduationCap,
} from "lucide-react";

export function Footer() {
  const socialLinks = [
    {
      icon: Facebook,
      href: "https://www.facebook.com/telanganachessacademy",
      label: "Facebook",
    },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  const quickLinks = [
    { name: "Events & Tournaments", href: "/" },
    { name: "Tournament Results", href: "/results" },
    { name: "Chess Training Courses", href: "/courses" },
    { name: "Contact", href: "/contact" },
    { name: "Admin Panel", href: "/admin" },
  ];

  const academyLinks = [
    // Telangana Network
    {
      name: "Telangana Chess Academy",
      href: "https://telanganachessacademy.com/",
      domain: "telanganachessacademy.com",
    },
    {
      name: "Telangana Chess Institute",
      href: "https://telanganachessinstitute.com/",
      domain: "telanganachessinstitute.com",
    },
    {
      name: "Telangana Chess School",
      href: "https://www.telanganachessschool.com/",
      domain: "telanganachessschool.com",
    },
    {
      name: "Telangana Chess School",
      href: "https://www.telanganachess.com/",
      domain: "telanganachess.com",
    },
    {
      name: "Telangana Chess Foundation",
      href: "https://www.telanganachessfoundation.com/",
      domain: "telanganachessfoundation.com",
    },
    {
      name: "Telangana Sports Academy",
      href: "https://www.telanganasportsacademy.com/",
      domain: "telanganasportsacademy.com",
    },
    {
      name: "Telangana Chess Centre",
      href: "https://www.telanganachesscentre.com/",
      domain: "telanganachesscentre.com",
    },
    // Bharat Network
    {
      name: "Bharat Chess Academy",
      href: "https://www.bharatchessacademy.com/",
      domain: "bharatchessacademy.com",
    },
    {
      name: "Bharat Chess School",
      href: "https://bharatchess.com/",
      domain: "bharatchess.com",
    },
    {
      name: "Bharat Chess School",
      href: "https://www.bharatchessschool.com/",
      domain: "bharatchessschool.com",
    },
    {
      name: "Bharat Chess Institute",
      href: "http://www.bharatchessinstitute.com/",
      domain: "bharatchessinstitute.com",
    },
    {
      name: "Bharat Sports Academy",
      href: "https://www.bharatsportsacademy.com/",
      domain: "bharatsportsacademy.com",
    },
    // Hyderabad Network
    {
      name: "Hyderabad Chess Institute",
      href: "https://www.hyderabadchessinstitute.com/",
      domain: "hyderabadchessinstitute.com",
    },
    {
      name: "Hyderabad Chess Club",
      href: "https://www.hyderabadchessclub.com/",
      domain: "hyderabadchessclub.com",
    },
    // Student Platform
    {
      name: "Live Student Classroom",
      href: "https://app.chesslang.com/app",
      domain: "app.chesslang.com",
    },
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white relative overflow-hidden">
      <div className="container mx-auto px-4 py-12 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-12 md:grid-cols-2 gap-10 mb-8">
          {/* Brand Info */}
          <div className="lg:col-span-4">
            <div className="flex items-center space-x-3 mb-5">
              <div className="w-14 h-14 rounded-xl overflow-hidden border border-amber-400/50 shadow-lg flex-shrink-0">
                <Image
                  src="/logo.jpeg"
                  alt="Telangana Chess Events Logo"
                  width={56}
                  height={56}
                  className="object-cover w-full h-full"
                />
              </div>
              <div>
                <h3 className="font-bold text-xl text-white">
                  Telangana Chess Events
                </h3>
                <p className="text-amber-300 text-xs font-medium tracking-wide uppercase">
                  Tournaments &amp; Year-Round Chess Training
                </p>
              </div>
            </div>
            <p className="text-slate-300 text-sm mb-4 leading-relaxed">
              Your central hub for FIDE-rated tournaments, state &amp; district
              championships, and rapid &amp; blitz events across Telangana.
            </p>
            <div className="bg-white/5 border border-amber-400/25 rounded-xl p-3.5 mb-5 flex items-start gap-3">
              <GraduationCap className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-slate-200 leading-relaxed">
                <strong className="text-amber-300">
                  We also provide Chess Training all year round!
                </strong>{" "}
                Online &amp; offline coaching from Beginner to FIDE-rated levels.{" "}
                <Link
                  href="/courses"
                  className="text-amber-300 underline hover:text-amber-200"
                >
                  Explore Courses →
                </Link>
              </p>
            </div>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 border border-white/15 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-105"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-semibold text-white mb-5 text-lg">
              Quick Links
              <div className="mt-1 w-12 h-0.5 bg-gradient-to-r from-amber-400 to-blue-400 rounded-full" />
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-amber-300 transition-colors flex items-center group text-sm"
                  >
                    {link.href === "/admin" ? (
                      <Shield className="w-3.5 h-3.5 mr-2.5 text-amber-400" />
                    ) : (
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-3 group-hover:scale-150 transition-transform" />
                    )}
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="font-semibold text-white mb-5 text-lg">
              Contact Info
              <div className="mt-1 w-12 h-0.5 bg-gradient-to-r from-amber-400 to-blue-400 rounded-full" />
            </h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-amber-300" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">+91 9864646481</p>
                  <p className="text-slate-400 text-xs">
                    Mon - Sun, 10:00 AM - 8:00 PM
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-amber-300" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">
                    telanganachessacademy.com
                  </p>
                  <p className="text-slate-400 text-xs">
                    Tournament &amp; coaching inquiries
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-amber-300" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">
                    Hyderabad, Telangana
                  </p>
                  <p className="text-slate-400 text-xs">India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Our Network */}
          <div className="lg:col-span-3">
            <h4 className="font-semibold text-white mb-5 text-lg">
              Our Network
              <div className="mt-1 w-12 h-0.5 bg-gradient-to-r from-amber-400 to-blue-400 rounded-full" />
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 max-h-64 overflow-y-auto pr-1">
              {academyLinks.map((academy, index) => (
                <a
                  key={index}
                  href={academy.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group hover:bg-white/5 px-2.5 py-1.5 rounded-lg transition-all duration-200 block"
                >
                  <div className="text-white text-xs font-medium group-hover:text-amber-300 transition-colors">
                    {academy.name}
                  </div>
                  <div className="text-slate-400 text-[11px] flex items-center">
                    <span className="w-1 h-1 bg-amber-400/70 rounded-full mr-1.5" />
                    {academy.domain}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-slate-400">
          <p>
            © {new Date().getFullYear()} Telangana Chess Events &amp; Academy.
            All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-amber-300/90 text-xs">
            <Crown className="w-4 h-4" />
            <span>
              Tournaments &amp; Professional Chess Coaching Across Telangana
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
