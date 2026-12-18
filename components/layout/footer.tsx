import { FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";
import { IoLogoGooglePlaystore, IoLogoApple } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="flex min-h-[40vh] w-full flex-col justify-evenly gap-8 border-t border-gray-200 bg-white p-[5vw] text-black transition-colors md:flex-row dark:border-[#D4AF37]/20 dark:bg-[#0B0B0E] dark:text-[#E5DFD0]">
      {/* Logo Section */}
      <div className="w-full md:w-[20%]">
        <img src="/images/header/Navbarlogo.svg" alt="TIX ID Logo" className="w-32 dark:invert dark:hue-rotate-180 dark:mix-blend-lighten" />
      </div>

      {/* Links Section */}
      <div className="flex w-full flex-wrap justify-between gap-6 text-[length:clamp(0.85rem,1vw,1rem)] text-black sm:flex-nowrap md:w-[45%] dark:text-[#A69F8E]">
        <div className="flex flex-col gap-2">
          <div className="font-bold text-black dark:text-[#F5D061]">Company</div>
          <div>Contact Us</div>
          <div>About</div>
          <div>Partner</div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="font-bold dark:text-[#F5D061]">Affiliates</div>
          <div>TIX ID News</div>
          <div>Movie Theaters</div>
          <div>My Tickets</div>
          <div>Payment</div>
          <div>Installment</div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="font-bold dark:text-[#F5D061]">Support</div>
          <div>Help Center</div>
          <div>Privacy Policy</div>
          <div>FAQ</div>
          <div>Terms and Conditions</div>
          <div>Covid-19 Update</div>
        </div>
      </div>

      {/* Social & App Download Section */}
      <div className="flex w-full flex-col justify-between gap-4 md:w-[30%]">
        <div className="font-bold dark:text-[#F5D061]">Follow Social Media</div>
        <div className="flex gap-5 text-xl dark:text-[#D4AF37]">
          <FaInstagram className="cursor-pointer transition-opacity hover:opacity-75" />
          <FaTwitter className="cursor-pointer transition-opacity hover:opacity-75" />
          <FaFacebook className="cursor-pointer transition-opacity hover:opacity-75" />
        </div>

        <div className="font-bold dark:text-[#F5D061]">Download TIX ID App</div>
        <div className="flex gap-3">
          {/* Google Play Button */}
          <button className="flex flex-1 items-center justify-center gap-2 rounded-md bg-black px-3 py-2 dark:border dark:border-[#D4AF37]/30 dark:bg-[#141419]">
            <IoLogoGooglePlaystore className="shrink-0 text-[length:clamp(1.2rem,2vw,1.75rem)] text-white dark:text-[#D4AF37]" />
            <div className="flex flex-col items-start leading-tight text-left">
              <span className="text-[#d8d0d0] uppercase text-[length:clamp(8px,0.65vw,10px)] whitespace-nowrap">
                Get it on
              </span>
              <span className="text-white font-semibold capitalize text-[length:clamp(11px,0.95vw,14px)] whitespace-nowrap">
                Google Play
              </span>
            </div>
          </button>

          {/* App Store Button */}
          <button className="flex flex-1 items-center justify-center gap-2 rounded-md bg-black px-3 py-2 dark:border dark:border-[#D4AF37]/30 dark:bg-[#141419]">
            <IoLogoApple className="shrink-0 text-[length:clamp(1.4rem,2.2vw,2rem)] text-white dark:text-[#D4AF37]" />
            <div className="flex flex-col items-start leading-tight text-left">
              <span className="text-[#d8d0d0] text-[length:clamp(8px,0.65vw,10px)] whitespace-nowrap">
                Download on the
              </span>
              <span className="text-white font-semibold text-[length:clamp(11px,0.95vw,14px)] whitespace-nowrap">
                App Store
              </span>
            </div>
          </button>
        </div>

        <div className="mt-2 text-xs text-gray-600 dark:text-[#A69F8E]">
          2021 TIX ID - PT Nusantara Elang Sejahtera
        </div>
      </div>
    </footer>
  );
};

export default Footer;
