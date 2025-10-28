import React from "react";

export default function WeatherCard({ data }) {
  const { city, temperature, description, icon } = data;

  return (
    <div
      style={{
        display: "inline-block",
        marginTop: "20px",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        width: "250px",
        backgroundColor: "#f5f5f5"
      }}
    >
      <h2>{city}</h2>
      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={description}
      />
      <h3>{temperature}°C</h3>
      <p>{description}</p>
    </div>
  );
}