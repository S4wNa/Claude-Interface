import React from "react";
import claude from "/claude.png";
function MainChatBefore() {
  return (
    <div className="bg-[#FAF9F5] flex-1 flex flex-col min-h-screen ">
      <div className="fixed w-full sm:hidden h-10 bg-amber-950"></div>
      <div>
        <p>Forfait Free</p>
      </div>
      <div>
        <img src={claude} alt="claude logo" className="w-20 h-20" />
        <h2 className="text-[#4C4C49]">Bonsoir, Mister.</h2>
      </div>

      <div>
        <textarea name="" id="" placeholder="Comment puis-je vous aider ?" />
        <div>
          <div></div>
          <div></div>
        </div>
      </div>
    </div>
  );
}

export default MainChatBefore;
