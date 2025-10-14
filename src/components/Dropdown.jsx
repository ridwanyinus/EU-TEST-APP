import { useState } from "react";

function Dropdown({ title, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full ">
      <button onClick={() => setIsOpen(!isOpen)} className={`md:w-[63%] w-full md:p-[24px] p-[16px]  border-b-2 border-[#697277] hover:font-bold hover:border-[#444f55] hover:border-x-2 focus:border-2 focus:border-[#444f55] focus:ring-2 focus:ring-[#FF8C00] focus:ring-offset-2  ${isOpen ? "font-bold border-b-4 border-b-[#FF8C00]" : ""}`}>
      <div className="flex justify-between items-center w-full ">
        <span className={`text-xl `}>{title} </span>
        {isOpen ? 
          <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" width={34} height={34} fill="none" stroke="#444f55" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-up-icon lucide-chevron-up"><path d="m18 15-6-6-6 6"/></svg>
        : 
          <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" width={34} height={34} fill="none" stroke="#444f55" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down-icon lucide-chevron-down"><path d="m6 9 6 6 6-6"/></svg>
        }
      </div>
        {isOpen && (
            <div className="text-left font-normal transition-all duration-500 ease-in-out">
              {children}
            </div>
          )}
     </button>
    </div>
  );
}

export default Dropdown;
