import { useToggleStore } from "../../stores/useToggleStores";
import Bottom from "./Bottom";
import Scroll from "./Scroll";
import Header from "./Header";

function RightSideBar() {
  const { toggleOpen } = useToggleStore();

  return (
    <div
      className={` transition-all transform ease-in-out duration-300   border-r-1 border-[#D5D5CE] bg-[#F5F4ED]  ${
        toggleOpen ? "md:w-65 pl-2 pr-0.5 " : " hidden md:block  w-11"
      }`}
    >
      <div
        className={` flex flex-col h-screen   ${
          toggleOpen ? "" : "items-center"
        }`}
      >
        <Header />
        {toggleOpen && <Scroll />}

        <Bottom />
      </div>
    </div>
  );
}

export default RightSideBar;
