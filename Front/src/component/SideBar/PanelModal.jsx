import React, { useEffect, useRef } from "react";
import { useToggleStore } from "../../stores/useToggleStores";
import { ChevronDown } from "lucide-react";
function PanelModal() {
  const { handleClosePanel } = useToggleStore();
  const panelRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        handleClosePanel();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handleClosePanel]);

  return (
    <div
      ref={panelRef}
      className="absolute bottom-12 right-1 w-61 h-69 rounded-lg bg-white border-[#D5D5CE] "
    >
      <p>marguerita746@gmail.com</p>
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
      <hr className="border-0.5 w-57 border-[#D5D5CE] " />
      <div>Parametre</div>
      <div>Langue</div>
      <div>Obtenir de l'aide</div>
      <hr className="border-0.5 w-57 border-[#D5D5CE] " />
      <div>Mettre a niveau l'abonnement</div>
      <div>En savoir plus</div>
      <hr className="border-0.5 w-57 border-[#D5D5CE] " />
      <div>Se deconnecter</div>
    </div>
  );
}

export default PanelModal;
