import { useState } from "react";
import CarSearchForm from "./components/CarSearchForm";
import Dropdown from "./components/Dropdown";
import Loader from "./components/Loader/Loader";

function App() {
  const [carData, setCarData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchCarDetails = async (numberPlate) => {
    if (!numberPlate) {
      setError("Please enter a valid number plate.");
      return;
    }

    setLoading(true);
    setError(null);
    setCarData(null);

    try {
      const response = await fetch(`http://localhost:3001/api/car/${numberPlate}`);
      if (!response.ok) throw new Error("Failed to fetch data");

      const data = await response.json();
      setCarData(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch car details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const brandObj =
    carData?.kjoretoy?.godkjenning?.tekniskGodkjenning?.tekniskeData?.generelt
      ?.merke?.[0];
  const brand = brandObj?.merke || "Unknown Brand";

  const model =
    carData?.kjoretoy?.godkjenning?.tekniskGodkjenning?.tekniskeData?.generelt
      ?.handelsbetegnelse?.[0] || "Unknown Model";

  const regNumber = carData?.kjoretoy?.kjoretoyId?.kjennemerke || "N/A";
  const kontrollfristDate =
    carData?.kjoretoy?.periodiskKjoretoyKontroll?.kontrollfrist;

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return `${date.getDate().toString().padStart(2, "0")}.${(date.getMonth() + 1)
      .toString()
      .padStart(2, "0")}.${date.getFullYear()}`;
  };

  return (
    <div className="max-w-7xl mx-auto p-4">
      <a className="border border-green-600 flex items-center text-[#697277] md:mt-40 mt-20 mb-[24px] xl:pl-24 cursor-pointer">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#697277" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-left-icon lucide-chevron-left"><path d="m15 18-6-6 6-6"/></svg>
        <h2 className="md:text-md text-sm "><span className="border-b-[2px] border-[#697277] hover:border-b-[3px] hover:border-[#2f3132]">Vehicle Information</span></h2>
      </a>
      <main className="border border-black w-full md:flex md:justify-center md:items-center ">
        <div className="border border-blue-500 md:max-w-[60rem] ">


        <CarSearchForm onSearch={fetchCarDetails} />

        {loading && <Loader />}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {carData && !loading && (
          <>
            <h1>
              {regNumber} {brand} {model}
            </h1>

            <Dropdown title="EU Control">
              <p>Deadline for approved EU control</p>
              <p>{formatDate(kontrollfristDate)}</p>
            </Dropdown>
          </>
        )}
        </div>
      </main>
    </div>
  );
}

export default App