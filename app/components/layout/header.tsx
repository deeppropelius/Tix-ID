import { Bell, CircleUserRound } from "lucide-react";
import Link from "next/link";

const Header = () => {
  return (
    <nav className="flex items-center justify-between py-[clamp(0.75rem,1.2vw,1.25rem)] px-[clamp(1rem,3vw,3rem)] bg-white font-semibold text-[#4a4949] border-b border-gray-100">
      {/* Logo */}
      <Link href="/" className="shrink-0">
        <img
          src="/images/Header/Navbarlogo.svg"
          alt="Logo"
          className="w-[clamp(5rem,8vw,7.5rem)] h-auto"
        />
      </Link>

      {/* Navigation Links & Icons */}
      <div className="flex items-center gap-[clamp(0.75rem,2.5vw,2.5rem)] text-[length:clamp(0.8rem,1.1vw,1rem)]">
        <Link href="/" className="hover:text-black transition-colors whitespace-nowrap">
          Home
        </Link>
        <Link href="/tickets" className="hover:text-black transition-colors whitespace-nowrap">
          My Tickets
        </Link>
        <Link href="/news" className="hover:text-black transition-colors whitespace-nowrap">
          TIX ID News
        </Link>

        {/* Action Icons */}
        <div className="flex items-center gap-[clamp(0.75rem,1.5vw,1.5rem)] ml-1">
          <button aria-label="Notifications" className="hover:text-black transition-colors">
            <Bell className="w-[clamp(1.1rem,1.5vw,1.4rem)] h-auto" />
          </button>
          <Link href="/profile" aria-label="User Profile" className="hover:text-black transition-colors">
            <CircleUserRound className="w-[clamp(1.25rem,1.7vw,1.6rem)] h-auto" />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Header;
