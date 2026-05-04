import "./Crops.css";

function Crops() {
  const cropList = [
    { name: "Wheat", season: "Winter", price: "₹2200 / Quintal" },
    { name: "Rice", season: "Rainy", price: "₹3000 / Quintal" },
    { name: "Sugarcane", season: "Summer", price: "₹3500 / Quintal" },
    { name: "Maize", season: "Rainy", price: "₹1800 / Quintal" },
  ];

  return (
    <div className="crops-page">
      <h1>Crop List</h1>

      <table className="crop-table">
        <thead>
          <tr>
            <th>Crop Name</th>
            <th>Season</th>
            <th>Market Price</th>
          </tr>
        </thead>

        <tbody>
          {cropList.map((crop, index) => (
            <tr key={index}>
              <td>{crop.name}</td>
              <td>{crop.season}</td>
              <td>{crop.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Crops;