import React from "react";
import { FaFacebook, FaLinkedin, FaGithub } from "react-icons/fa";

export default function DevTeam() {
  const team = [
    {
      img: "/rafi.png", // FIXED path (public files must start with "/")
      name: "M.S.I.Rafi",
      role: "Founder, Team Leader & Fullstack Web Developer",
      facebook: "https://www.facebook.com/md.rafi.shake.24281",
      linkedin: "https://www.linkedin.com/in/mdshahariarislamrafi-60aa74284?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      github: "https://github.com/MdRafiShake",
    },
    {
      img: "/arafat.jpg",  
      name: "Arafat Rahman",
      role: "Co-Founder, UI-UX Designer & FrontEnd Web Developer",
      facebook: "https://www.facebook.com/ARAFAT.EXE.R",
      linkedin: "https://www.linkedin.com/in/arafat-rahman-2a0a92276?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      github: "https://github.com/arstudio0092",
    },
    {
      img: "/wassla.jpg",
      name: "Wasibul Islam",
      role: "Fullstack Web Developer",
      facebook: "https://www.facebook.com/waslla.2005",
      linkedin: "https://www.linkedin.com/in/wasibul-islam-6593b439b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      github: "https://github.com/Wasib-2005",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex flex-col items-center py-12 px-5">
      
      {/* PAGE TITLE */}
      <h2 className="text-4xl font-extrabold mb-10 tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#FFCF40] to-[#BD8F04]">
        Our Development Team
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 w-full max-w-6xl">
        {team.map((member, i) => (
          <div
            key={i}
            className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8 flex flex-col items-center 
            shadow-xl hover:shadow-[0_0_20px_rgba(255,207,64,0.4)] hover:-translate-y-1 transition-all duration-500"
          >
            {/* HD IMAGE BORDER */}
            <div className="p-[4px] rounded-full bg-gradient-to-r from-[#FFCF40] to-[#BD8F04]">
              
              {/* HD IMAGE FIX */}
              <img
                src={member.img}
                alt={member.name}
                className="
                  w-32 h-32               /* Bigger image = higher resolution */
                  rounded-full
                  object-cover
                  object-center
                  select-none
                "
                style={{
                  imageRendering: "crisp-edges",   // Sharper image
                }}
              />
            </div>

            {/* NAME */}
            <h3 className="mt-5 text-xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#FFCF40] to-[#BD8F04]">
              {member.name}
            </h3>

            {/* ROLE */}
            <p className="text-gray-300 text-sm mt-1 text-center">
              {member.role}
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex gap-5 text-2xl mt-5">
              <a href={member.facebook} target="_blank" rel="noopener noreferrer">
                <FaFacebook className="text-gray-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#FFCF40] hover:to-[#BD8F04] transition" />
              </a>

              <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                <FaLinkedin className="text-gray-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#FFCF40] hover:to-[#BD8F04] transition" />
              </a>

              <a href={member.github} target="_blank" rel="noopener noreferrer">
                <FaGithub className="text-gray-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#FFCF40] hover:to-[#BD8F04] transition" />
              </a>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
