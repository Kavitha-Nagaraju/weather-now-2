const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export async function getWeather(city) {
  console.log("Fetching weather for:", city, "from:", API_BASE_URL); // 👈 Debug line
  try {
    const response = await fetch(`${API_BASE_URL}/api/weather/${city}`);
    console.log("Response status:", response.status); // 👈 Debug line
    if (!response.ok) {
      throw new Error("City not found");
    }
    const data = await response.json();
    console.log("Weather data received:", data); // 👈 Debug line
    return data;
  } catch (err) {
    console.error("Error fetching weather:", err);
    throw err;
  }
}