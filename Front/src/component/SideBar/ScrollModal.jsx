import React, { useRef, useEffect } from "react";

import { Star } from "lucide-react";
import { Pencil } from "lucide-react";
import { Archive } from "lucide-react";
import { Trash2 } from "lucide-react";

function Modal({ onClose }) {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  const modalData = [
    {
      title: "Ajouter aux favoris",
      icon: <Star className="w-4" />,
    },
    {
      title: "Renommer",
      icon: <Pencil className="w-4" />,
    },
    {
      title: "Ajouter au projet",
      icon: <Archive className="w-4" />,
    },
  ];

  return (
    <div
      ref={modalRef}
      className="z-1 absolute top-8 right-0 rounded-lg bg-white border-1 border-[#D5D5CE] w-42 h-38 flex items-center justify-center"
    >
      <div className="flex flex-col  justify-center text-center ">
        {modalData.map((data, i) => {
          return (
            <div
              className="flex  items-center hover:bg-[#D5D5CE]  rounded-lg px-2 py-1   "
              key={i}
            >
              <div className="">{data.icon}</div>
              <div className="ml-3  text-xs">{data.title}</div>
            </div>
          );
        })}
        <hr className="w-35 border-0.5 my-1 border-[#D5D5CE] " />
        <div className="flex items-center hover:bg-[#F9ECEC] rounded-lg  px-2 py-1  ">
          <Trash2 color="#b46f6f" className="w-4" />
          <div className="text-[#b46f6f] ml-3 text-xs  ">Supprimer</div>
        </div>
      </div>
    </div>
  );
}

export default Modal;
