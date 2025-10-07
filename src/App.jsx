import { useState } from "react";

function App() {
  const [numberPlate, setNumberPlate] = useState("");
  const [carData, setCarData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchCarDetails = async (plate) => {
    if (!plate) {
      setError("Please enter a car number plate");
      return;
    }

    setLoading(true);
    setError(null);
    setCarData(null);

    try {
      const response = await fetch(`http://localhost:3001/api/car/${plate}`);
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
      const data = await response.json();
      setCarData(data);
    } catch (error) {
      console.error(error);
      setError("Failed to fetch car details");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      fetchCarDetails(numberPlate);
    }
  };

  return (
    <div>
      <h2>Car Details Lookup</h2>
      <input
        type="text"
        placeholder="F.eks. AB12345"
        value={numberPlate}
        onChange={(e) => setNumberPlate(e.target.value.toUpperCase())}
        onKeyDown={handleKeyDown}
      />

      <button onClick={() => fetchCarDetails(numberPlate)}>
        Hent opplysninger
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {loading && <p>Loading car data...</p>}

      {carData && (
        <div style={{ marginTop: "20px" }}>
          <p><strong>Vehicle Info (Raw JSON):</strong></p>
          <pre>{JSON.stringify(carData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App