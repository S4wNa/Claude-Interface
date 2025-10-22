import React from "react";
import { ChevronDown } from "lucide-react";
import { useToggleStore } from "../../stores/useToggleStores";
import PanelModal from "./PanelModal";
function Bottom() {
  const { isPanelOpen, handleOpenPanel, handleClosePanel, toggleOpen } =
    useToggleStore();
  return (
    <div
      onClick={handleOpenPanel}
      className={` relative  rounded-lg py-1 mb-3  flex group mt-auto  items-center cursor-pointer hover:bg-[#E8E6DC] `}
    >
      <div
        className={`cursor-pointer w-7 h-7 flex mx-2 px-2  items-center justify-center  font-bold text-xs text-white rounded-full bg-[#3D3D3A]  `}
      >
        DK
      </div>

      {toggleOpen && (
        <div className="flex w-full justify-between items-center ">
          <div className=" flex items-center  ">
            <div className="flex flex-col text-xs">
              <p className=" group-hover:text-[#141413] font-semibold  ">
                dark killer
              </p>
              <p>Forfait Free</p>
            </div>
          </div>
          <ChevronDown className="w-4 mr-4 " />
        </div>
      )}
      {isPanelOpen && <PanelModal />}
    </div>
  );
}

export default Bottom;
