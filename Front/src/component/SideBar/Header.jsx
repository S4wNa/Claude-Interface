import React from "react";

import {
  Archive,
  PanelRight,
  MessageCircle,
  Plus,
  Settings2,
} from "lucide-react";

import { useToggleStore } from "../../stores/useToggleStores";

function Header() {
  const { toggleOpen, toggleSideBar } = useToggleStore();

  const up = [
    {
      title: "Nouvelle conversation",
      icon: <Plus className="w-4 cursor-pointer" />,
    },
    {
      title: "Discussions",
      icon: <MessageCircle className="w-4 cursor-pointer" />,
    },
    {
      title: "Projets",
      icon: <Archive className="w-4 cursor-pointer" />,
    },
    {
      title: "Artefacts",
      icon: <Settings2 className="w-4 cursor-pointer" />,
    },
  ];

  return (
    <div className="flex flex-col">
      <div
        className={` flex  items-center mt-2   ${
          toggleOpen ? "" : "justify-center"
        }`}
      >
        <div className=" hover:bg-[#F0EEE6] px-2 py-1 ">
          <PanelRight className="w-4 cursor-pointer " onClick={toggleSideBar} />
        </div>
        {toggleOpen && (
          <h1 className="font-[600] text-lg font-ant ml-1 cursor-pointer text-[#30302E]">
            Claude
          </h1>
        )}
      </div>

      <div className={`  mt-6 ${toggleOpen ? " pr-2 " : ""}`}>
        {up.map((item, i) => {
          return (
            <div
              className={`group  flex items-center  cursor-pointer  mb-1 py-1 rounded-lg  ${
                toggleOpen ? "  px-1  " : "justify-center "
              }  ${i === 0 ? "hover:bg-[#F2E9DF]  " : "hover:bg-[#E8E6DC]"}`}
              key={i}
            >
              <div
                key={i}
                className={` flex justify-center items-center  ${
                  i === 0
                    ? "bg-[#C9613F]   w-5 h-5 rounded-full text-white "
                    : "group "
                }`}
              >
                {item.icon}
              </div>
              {toggleOpen && (
                <div
                  className={`text-sm ${
                    i === 0
                      ? "text-[#C9613F] font-semibold  ml-2 "
                      : "  text-[#1A2826] group-hover:text-[#141413]   ml-3"
                  }`}
                >
                  {item.title}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Header;
