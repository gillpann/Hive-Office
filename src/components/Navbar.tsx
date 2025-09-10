import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
    return (
        <nav className="bg-white">
            <div className="flex items-center justify-between w-full max-w-[1130px] py-[22px] mx-auto">
                <Link href="/" >
                    <Image width={156} height={36} src="/assets/images/logos/logoo.svg" alt="logo" />
                </Link>
                <ul className="flex items-center gap-[50px] w-fit">
                    <li>
                        
                        <a href="#Cities">City</a>
                    </li>
                
                    <li>
                        <a href="#Fresh-Space">Office</a>
                    </li>
                    <li>
                        <Link href="/" >Events</Link>
                    </li>
                    <li>
                        <Link href="/" >My Booking</Link>
                    </li>
                </ul>
                <a
                    href="#"
                    className="flex items-center gap-[10px] rounded-full border border-[#000929] py-3 px-5"
                >
                    <Image
                        src="/assets/images/icons/call.svg"
                        className="w-6 h-6"
                        width={24}
                        height={24}
                        alt="icon"
                    />
                    <span className="font-semibold">Contact Us</span>
                </a>
            </div>
        </nav>
    )
}

export default Navbar;