import { useEffect, useState } from "react";

function App() {

  const [carData, setCarData] = useState(null);
  const [error, setError] = useState(null);

  const fetchCarDetails = async (numberPlate) => {
    try {
      const response = await fetch(`http://localhost:3001/api/car/${numberPlate}`);
      const data = await response.json();
      setCarData(data);
    } catch (error) {
      setError("Failed to fetch car details");
      console.error(error);
    }
  };
  
  const numberPlate = "EJ60298";
  useEffect(() => {
    fetchCarDetails(numberPlate);
  }, []);

  return (
    <>
      <h2>API RESPONSE</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!carData && !error && <p>Loading car Data...</p>}

      {carData && (
        <div>
          <p><strong>Vehicle Info (Raw JSON):</strong></p>
          <pre>{JSON.stringify(carData, null, 2)}</pre>
        </div>
      )}
    </>
  )
}

export default App