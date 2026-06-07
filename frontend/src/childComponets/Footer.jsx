import { FaFacebook, FaDiscord, FaWhatsapp, FaTelegram, FaLinkedin, FaGithub } from "react-icons/fa";
import { Link } from "react-router";

export default function Footer() {
  const socialLinksLeft = [
    { icon: <FaWhatsapp />, to: "https://wa.me/+8801878666388", hover: "hover:text-green-500" },
    { icon: <FaTelegram />, to: "http://t.me/shuvomridha02", hover: "hover:text-sky-400" },
    { icon: <FaFacebook />, to: "https://www.facebook.com/groups/1815398512096281/?ref=share&mibextid=NSMWBT", hover: "hover:text-blue-500" },
    { icon: <FaDiscord />, to: "https://discord.gg/KsFCG6W9XN", hover: "hover:text-indigo-400" },
  ];

  const socialLinksRight = [
    { icon: <FaWhatsapp />, to: "https://wa.me/message/XLB7N7RVPGXHL1", hover: "hover:text-green-500" },
    { icon: <FaLinkedin />, to: "https://www.linkedin.com/in/zeroone-orbit-corporation-a12436388?utm_source=share_via&utm_content=profile&utm_medium=member_android", hover: "hover:text-blue-600" },
    { icon: <FaFacebook />, to: "https://www.facebook.com/share/1D1fYeNBre/", hover: "hover:text-blue-500" },
    { icon: <FaGithub />, to: "https://github.com/ZeroOneOrbitCorporation/", hover: "hover:text-gray-800" },
  ];

  const importantLinks = [
    { name: "Home", to: "/" },
    { name: "Support", to: "/support" },
    { name: "Profile", to: "/profile" },
    { name: "Log In", to: "/login" },
    { name: "Register", to: "/register" },
    { name: "Reset Password", to: "/forgot" },
  ];

  return (
    <footer className="bg-black text-white py-10 mt-10 px-6 md:px-16 2xl:max-w-[2000px] 2xl:rounded-2xl mx-auto">
      {/* Top Section: Left, Middle, Right */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-10">
        {/* Left: Title + Social Icons */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <h2 className="text-2xl md:text-3xl font-bold">Hasibul Game Point</h2>
          <div className="flex gap-4 text-2xl mt-2">
            {socialLinksLeft.map((link, index) => (
              <a
                key={index}
                href={link.to}
                className={`${link.hover} transition transform hover:scale-110`}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Middle: Important Links */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="flex flex-col gap-2 text-gray-300">
            {importantLinks.map((link, index) => (
              <li key={index}>
                <Link to={link.to} className="hover:text-white transition">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Developer + Logo + Social Icons */}
        <div className="flex flex-col items-center md:items-end gap-4">
          <p className="text-gray-400 text-sm md:text-base flex flex-col md:flex-row items-center">
            Developed by{" "}
            <span className="ml-2 font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#FFCF40] to-[#BD8F04] hover:from-[#BD8F04] hover:to-[#FFCF40] hover:underline underline-offset-4 transition cursor-pointer flex items-center gap-2">
              <Link to="/devteam">
              <span className="flex flex-row items-center">
              <img
                src="../public/Zero_one_logo_gold.png"
                alt="Zero One Logo"
                className="w-6 h-6 md:w-14 md:h-14"
              />
              Zero One Orbit Corporation
              </span>
              </Link>
            </span>
          </p>

          <div className="flex gap-4 text-2xl">
            {socialLinksRight.map((link, index) => (
              <a
                key={index}
                href={link.to}
                className={`${link.hover} transition transform hover:scale-110`}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
