import { Bell, CircleUserRound } from "lucide-react"
import Link from "next/link"
const Header = () => {
  return (
        <nav className=" flex justify-between py-[1%] px-[3%] bg-white font-semibold text-[#4a4949]">
            <div className="">
                <img src="/images/Header/Navbarlogo.svg" alt="Logo" />
            </div>
            <div className=" flex gap-2 justify-between items-center w-[40%] " >
                <Link href={"@"}>Home</Link>
                <Link href={"@"}>My Tickets</Link>
                <Link href={"@"}>TIX IX News</Link>
                <Bell/>
                <CircleUserRound/>
            </div>
        </nav>
   
  )
}

export default Header