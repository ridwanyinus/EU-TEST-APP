import { useState } from "react";

function App() {
  const [carData, setCarData] = useState(null);
  const [error, setError] = useState(null);
  const [inputValue, setInputValue] = useState("");

  const fetchCarDetails = async (numberPlate) => {
    try {
      const response = await fetch(`http://localhost:3001/api/car/${numberPlate}`);
      const data = await response.json();
      setCarData(data);
      setError(null);
    } catch (error) {
      setError("Failed to fetch car details");
      console.error(error);
    }
  };

  const handleSearch = () => {
    if (inputValue.trim() !== "") {
      fetchCarDetails(inputValue.trim());
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // Format date as "day.month.year"
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return `${date.getDate().toString().padStart(2, "0")}.${(date.getMonth() + 1)
      .toString()
      .padStart(2, "0")}.${date.getFullYear()}`;
  };

  const modelName =
    carData?.kjoretoy?.godkjenning?.tekniskGodkjenning?.tekniskeData?.generelt
      ?.handelsbetegnelse?.[0] || "Unknown Model";

  const firstRegDate = formatDate(
    carData?.kjoretoy?.forstegangsregistrering?.registrertForstegangNorgeDato
  );

  return (
    <>
      <h2>Vehicle Info</h2>

      <input
        type="text"
        placeholder="F.eks. AB12345"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyPress}
      />
      <button onClick={handleSearch}>Hent opplysninger</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!carData && !error && <p>Enter a number plate and press Enter or Search</p>}

      {carData && (
        <div>
          <p><strong>Model:</strong> {modelName}</p>
          <p><strong>First Registered:</strong> {firstRegDate}</p>
          <hr />
          <p><strong>Full Response (Raw JSON):</strong></p>
          <pre>{JSON.stringify(carData, null, 2)}</pre>
        </div>
      )}
    </>
  );
}

export default App