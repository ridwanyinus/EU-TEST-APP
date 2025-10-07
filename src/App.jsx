import { useState } from "react";

function App() {
  const [carData, setCarData] = useState(null);
  const [error, setError] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchCarDetails = async (numberPlate) => {
    if (!numberPlate.trim()) {
      setError("Please enter a car number plate.");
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
    } catch (error) {
      console.error(error);
      setError("Failed to fetch car details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      fetchCarDetails(inputValue);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return `${date.getDate().toString().padStart(2, "0")}.${(date.getMonth() + 1)
      .toString()
      .padStart(2, "0")}.${date.getFullYear()}`;
  };

  // Extract brand safely (it's an object)
  const brandObj =
    carData?.kjoretoy?.godkjenning?.tekniskGodkjenning?.tekniskeData?.generelt
      ?.merke?.[0];
  const brand = brandObj?.merke || "Unknown Brand";

  const model =
    carData?.kjoretoy?.godkjenning?.tekniskGodkjenning?.tekniskeData?.generelt
      ?.handelsbetegnelse?.[0] || "Unknown Model";

  const firstRegDate = formatDate(
    carData?.kjoretoy?.forstegangsregistrering?.registrertForstegangNorgeDato
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Car Details Lookup</h2>

      <input
        type="text"
        placeholder="Enter Car Number (e.g. EJ60298)"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value.toUpperCase())}
        onKeyDown={handleKeyPress}
        style={{ padding: "8px", width: "220px", marginRight: "10px" }}
      />
      <button onClick={() => fetchCarDetails(inputValue)} style={{ padding: "8px 12px" }}>
        Search
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading && <p>Loading car data...</p>}

      {carData && !loading && (
        <div style={{ marginTop: "20px" }}>
          <p><strong>Brand:</strong> {brand}</p>
          <p><strong>Model:</strong> {model}</p>
          <p><strong>First Registered:</strong> {firstRegDate}</p>
          <hr />
          <p><strong>Full API Response (Raw JSON):</strong></p>
          <pre>{JSON.stringify(carData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App;
