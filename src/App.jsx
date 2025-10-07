import { useEffect } from "react";

function App() {
  const fetchCarDetails = async (numberPlate) => {
    try {
      const response = await fetch(`http://localhost:3001/api/car/${numberPlate}`);
      const data = await response.json();
      console.log("Car Data:", data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    fetchCarDetails("EJ60298");
  }, []);

  return (
    <>
      <h1>EU Vehicle Registration </h1>
    </>
  )
}

export default App