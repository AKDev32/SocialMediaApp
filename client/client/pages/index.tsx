// import Image from "next/image";
import { Inter } from "next/font/google";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

import React from "react";
import { BsTwitterX } from "react-icons/bs";
import { FaHome } from "react-icons/fa";
import { FaHashtag } from "react-icons/fa6";
import { FaBell } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import { IoBookmarks } from "react-icons/io5";
import { FaUser } from "react-icons/fa";

interface TwitterXSidebarButton {
  title: string;
  icon: React.ReactNode;
}

const sidebarMenuItems: TwitterXSidebarButton[] = [
  {
    title: "Home",
    icon: <FaHome />,
  },
  {
    title: "Explore",
    icon: <FaHashtag />,
  },
  {
    title: "Notifications",
    icon: <FaBell />,
  },
  {
    title: "Messages",
    icon: <FaEnvelope />,
  },
  {
    title: "Bookmarks",
    icon: <IoBookmarks />,
  },
  {
    title: "Profile",
    icon: <FaUser />,
  }
];

export default function Home() {
  return (
    <div className={inter.className}>
      <div className="grid grid-cols-12 h-screen w-screen px-56">
        <div className="col-span-3 pt-8">
          <div className="text-4xl h-fit w-fit hover:bg-gray-600 rounded-full p-4  cursor-pointer transition-all">
            <BsTwitterX />
          </div>
          <div className="mt-4 text-2xl pr-4">
            <ul>
              {sidebarMenuItems.map((item) => (
                <li className="flex justify-start items-center gap-4 hover:bg-gray-600 rounded-full px-5 py-2 w-fit cursor-pointer mt-2" key={item.title}>
                  <span>{item.icon}</span>
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 px-3">

            <button className="bg-[#1d9bf0] text-lg p-4 font-semibold rounded-full w-full">Tweet</button>
            </div>
          </div>
        </div>
        <div className="col-span-6 border-r-[1px] border-l-[1px] border-gray-400">
          <div className="col-span-3">{/* contenet */}</div>
        </div>
      </div>
    </div>
  );
}
