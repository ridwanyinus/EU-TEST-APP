import { useState } from "react";

function CarSearchForm({ onSearch, onClear }) {
  const [inputValue, setInputValue] = useState("");
  const [showError, setShowError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) {
      setShowError(true);
      return;
    }
    setShowError(false);
    onSearch(inputValue.trim().toUpperCase());
  };

  const handleBlur = () => {
    if (!inputValue.trim()) {
      setShowError(true);
    } else {
      setShowError(false);
    }
  };

  const handleChange = (e) => {
    setInputValue(e.target.value);
    onClear(); // clear old car data immediately when user types
  };

  return (
    <section className="p-2">
      <div>
        <h2 className="md:mb-[24px] mb-[16px] md:text-[3rem] text-[2.5rem] font-medium">
          Check vehicle information
        </h2>
        <p className="text-xl md:w-[63%] md:mb-[24px] mb-[16px]">
          Find information such as the deadline for EU inspection, and get
          information about the vehicle's engine, weight, tires and emissions.
        </p>
        <div>
          <p className="mb-[24px]">
            <span className="text-[18px] font-light leading-[1.5] text-[#697277]">
              You must fill in fields marked with
              <span style={{ color: "red" }}>*</span>
            </span>
          </p>
        </div>
      </div>

      <div>
        <form onSubmit={handleSubmit} className="pb-[32px]">
          <div className="mb-[24px]">
            <label
              className="md:text-xl font-bold leading-[1.5] mb-4"
              htmlFor="plate"
            >
              Registration, chassis number or personal plate
              <span style={{ color: "red" }}>*</span>
            </label>
            <div className="mt-2">
              <input
                className={`p-[14px] border-4 text-2xl md:w-[33%] w-full focus:outline-none 
                  hover:border-[#444f55] focus:border-[#444f55] 
                  focus:ring-2 focus:ring-[#FF8C00] focus:ring-offset-2 transition-all duration-300 
                  ${showError ? "border-red-700" : "border-[#697277]"}`}
                id="plate"
                type="text"
                placeholder="E.g. AB 12345"
                value={inputValue}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>

            {showError && (
              <p className="mt-3 p-3 bg-red-100 border-none md:w-[50%] text-sm">
                You must enter a registration number, a Vehicle Identification
                Number (VIN) or a personalised plate number.
              </p>
            )}
          </div>

          <button
            type="submit"
            className="py-[12px] px-[16px] bg-[#444f55] text-white font-bold text-lg border-b-4 border-transparent transition-all duration-300 hover:bg-black hover:border-orange-600"
          >
            Find Information
          </button>
        </form>
      </div>
    </section>
  );
}

export default CarSearchForm;
