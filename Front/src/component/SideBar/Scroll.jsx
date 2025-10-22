import React from "react";
import { Ellipsis } from "lucide-react";
import Modal from "./ScrollModal";
import { useToggleStore } from "../../stores/useToggleStores";
function Scroll() {
  const { isModalOpen, selectedIndex, handleOpenModal, handleCloseModal } =
    useToggleStore();
  const truncate = (str, maxLen) => {
    return str.length > maxLen ? str.slice(0, maxLen - 1) + "..." : str;
  };

  const dummy = [
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
    { text: "Web sefsagsahgeasagsaegsgefesa" },
  ];

  return (
    <div className=" mb-2 pl-1  overflow-hidden flex flex-col ">
      <p className="text-xs   font-normal mt-6 mb-2 ">Recents</p>

      <div className="  overflow-y-scroll h-full scrollbar-custom">
        <div className="flex flex-col  ">
          {dummy.map((it, i) => {
            return (
              <div
                key={i}
                className=" relative flex group justify-between  items-center cursor-pointer rounded-lg pl-1 py-1 mr-2 hover:bg-[#E8E6DC] "
              >
                <div className="flex text-sm relative">
                  {truncate(it.text, 26)}
                </div>

                <div className="pr-1 " onClick={() => handleOpenModal(i)}>
                  <Ellipsis className="w-4  hidden group-hover:block " />
                </div>
                {isModalOpen && selectedIndex === i && (
                  <Modal onClose={() => handleCloseModal()} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Scroll;
