import { useState } from "react";

function CarSearchForm({ onSearch }) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(inputValue.trim().toUpperCase());
  };

  return (
    <section className="border border-black">
        <div>
            <h2 className="md:mb-[24px] mb-[16px] md:text-[3rem] text-[2.5rem] font-medium ">Check vehicle information</h2>
            <p className="text-xl md:w-[63%] md:mb-[24px] mb-[16px] ">Find information such as the deadline for EU inspection, and get information about the vehicle's engine, weight, tires and emissions.</p>
            <div>
                <p className="mb-[24px]">
                    <span className="text-[18px] font-light leading-[1.5] text-[#697277]">You must fill in fields marked with<span style={{ color: "red" }}>*</span></span>
                </p>
            </div>
        </div>

        <div>
            <form onSubmit={handleSubmit} className="pb-[32px]">
                <div className="mb-[24px]">
                    <label className="md:text-xl font-bold leading-[1.5] mb-4" htmlFor="plate">Registration, chassis number or personal plate<span style={{ color: "red" }}>*</span></label>
                        <div className="mt-2">
                            <input className="p-[14px] border-4  border-[#697277] focus:outline-none text-2xl md:w-[33%] w-full hover:border-[#444f55]
                                focus:border-[#444f55] focus:ring-2 focus:ring-[#FF8C00] focus:ring-offset-2 transition-all duration-300" 
                                id="plate"
                                type="text"
                                placeholder="e.g. AB12345"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                            />
                        </div>
                </div>
            <button type="submit" className="py-[12px] px-[16px] bg-[#444f55] text-white font-bold text-lg border-b-4 border-transparent transition-all duration-300 hover:bg-black hover:border-orange-600">Find Information</button>
            </form>
        </div>
    </section>
  );
}

export default CarSearchForm;
