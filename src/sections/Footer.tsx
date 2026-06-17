import { Link } from "react-router";
import { Gamepad2, Twitter, Youtube, MessageCircle } from "lucide-react";

const footerLinks = {
  store: [
    { label: "Browse", href: "/" },
    { label: "New Releases", href: "/" },
    { label: "Specials", href: "/" },
    { label: "Categories", href: "/" },
    { label: "Wishlist", href: "/library" },
  ],
  community: [
    { label: "Discussions", href: "/community" },
    { label: "Guides", href: "/community" },
    { label: "Reviews", href: "/community" },
    { label: "Support", href: "/community" },
  ],
  account: [
    { label: "Profile", href: "/library" },
    { label: "Library", href: "/library" },
    { label: "Settings", href: "/library" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#1A1A2E] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Gamepad2 className="w-6 h-6 text-[#00D4FF]" />
              <span className="font-['Orbitron'] text-lg font-bold gradient-text">
                GameVault
              </span>
            </Link>
            <p className="text-sm text-[#64748B] mb-6">
              Your ultimate gaming destination. Discover, play, and share amazing games.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="p-2 rounded-lg bg-white/5 text-[#64748B] hover:text-[#00D4FF] hover:bg-white/10 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-white/5 text-[#64748B] hover:text-[#00D4FF] hover:bg-white/10 transition-all"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-white/5 text-[#64748B] hover:text-[#00D4FF] hover:bg-white/10 transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Store */}
          <div>
            <h4 className="font-['Orbitron'] text-sm font-semibold text-white mb-4">
              Store
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.store.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-[#64748B] hover:text-[#00D4FF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-['Orbitron'] text-sm font-semibold text-white mb-4">
              Community
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.community.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-[#64748B] hover:text-[#00D4FF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="font-['Orbitron'] text-sm font-semibold text-white mb-4">
              Account
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.account.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-[#64748B] hover:text-[#00D4FF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#64748B]">
            &copy; 2025 GameVault. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-[#64748B] hover:text-[#A0AEC0] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-[#64748B] hover:text-[#A0AEC0] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
