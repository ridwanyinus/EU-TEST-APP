import { useState } from "react";

function CarSearchForm({ onSearch }) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(inputValue.trim().toUpperCase());
  };

  return (
    <section>
        <div className="border border-red-500">
            <h2 className="md:mb-[24px] mb-[16px] text-[2.5rem] font-medium ">Check vehicle details</h2>
            <p className="text-xl md:w-[63%] md:mb-[24px] mb-[16px] border border-rose-800">Find information such as the deadline for EU inspection, and get information about the vehicle's engine, weight, tires and emissions.</p>
            <div className="border border-yellow-500">
                <p className="mb-[24px]">
                    <div className="text-[18px] font-light leading-[1.5] text-[#697277]">You must fill in fields marked with<span style={{ color: "red" }}>*</span></div>
                </p>
            </div>
        </div>

        <div>
            <form onSubmit={handleSubmit}>
                <div className="mb-[24px]">
                    <label className="md:text-xl font-bold leading-[1.5] mb-4" htmlFor="plate">Registration, chassis number or personal plate<span style={{ color: "red" }}>*</span></label>
                        <div className="border border-gray-300 mt-2">
                            <input className="p-[14px] border-2 border-[#697277] focus:outline-none text-2xl md:w-[33%] w-full 
                                focus:border-[#697277] focus:ring-2 focus:ring-[#FF8C00] focus:ring-offset-1 transition-all duration-300" 
                                id="plate"
                                type="text"
                                placeholder="e.g. AB12345"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                            />
                        </div>
                </div>
            <button type="submit" className="py-[12px] px-[16px] bg-[#697277] text-white font-bold text-lg border-b-4 border-transparent transition-all duration-300 hover:bg-black hover:border-orange-600">Get Information</button>
            </form>
        </div>
    </section>
  );
}

export default CarSearchForm;
