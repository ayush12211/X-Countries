import React, { useEffect, useState } from "react";

function CountriesApp() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    
    const timer = setTimeout(() => {
      fetch("https://xcountries-backend.labs.crio.do/all")
        .then((res) => res.json())
        .then((data) => setCountries(data))
        .catch((err) => {
          console.error("Error fetching data:", err);
        });
    }, 100); // 100ms delay

    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Countries App</h1>
      {countries.length === 0 && <p>Loading countries...</p>}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {countries.map((country, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "10px",
              textAlign: "center",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            
            <img
              src={country.flag}
              alt={country.name}
              style={{ width: "100px", height: "60px", objectFit: "cover" }}
            />
            
            <p style={{ marginTop: "10px", fontWeight: "bold" }}>
              {country.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CountriesApp;
