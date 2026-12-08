import { FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";
import { IoLogoGooglePlaystore, IoLogoApple } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="text-black flex flex-col md:flex-row w-full justify-evenly gap-8 min-h-[40vh] p-[5vw] border-t border-gray-200">
      {/* Logo Section */}
      <div className="w-full md:w-[20%]">
        <img src="/images/header/Navbarlogo.svg" alt="TIX ID Logo" className="w-32" />
      </div>

      {/* Links Section */}
      <div className="text-black flex flex-wrap sm:flex-nowrap w-full md:w-[45%] justify-between gap-6 text-[length:clamp(0.85rem,1vw,1rem)]">
        <div className="flex flex-col gap-2">
          <div className="font-bold text-black">Company</div>
          <div>Contact Us</div>
          <div>About</div>
          <div>Partner</div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="font-bold">Affiliates</div>
          <div>TIX ID News</div>
          <div>Movie Theaters</div>
          <div>My Tickets</div>
          <div>Payment</div>
          <div>Installment</div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="font-bold">Support</div>
          <div>Help Center</div>
          <div>Privacy Policy</div>
          <div>FAQ</div>
          <div>Terms and Conditions</div>
          <div>Covid-19 Update</div>
        </div>
      </div>

      {/* Social & App Download Section */}
      <div className="w-full md:w-[30%] flex flex-col justify-between gap-4">
        <div className="font-bold">Follow Social Media</div>
        <div className="flex gap-5 text-xl">
          <FaInstagram className="cursor-pointer hover:opacity-75" />
          <FaTwitter className="cursor-pointer hover:opacity-75" />
          <FaFacebook className="cursor-pointer hover:opacity-75" />
        </div>

        <div className="font-bold">Download TIX ID App</div>
        <div className="flex gap-3">
          {/* Google Play Button */}
          <button className="bg-black flex-1 py-2 px-3 flex items-center justify-center gap-2 rounded-md">
            <IoLogoGooglePlaystore className="text-white text-[length:clamp(1.2rem,2vw,1.75rem)] shrink-0" />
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
          <button className="bg-black flex-1 py-2 px-3 flex items-center justify-center gap-2 rounded-md">
            <IoLogoApple className="text-white text-[length:clamp(1.4rem,2.2vw,2rem)] shrink-0" />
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

        <div className="text-xs text-gray-600 mt-2">
          2021 TIX ID - PT Nusantara Elang Sejahtera
        </div>
      </div>
    </footer>
  );
};

export default Footer;
