 import { useState } from "react";

export default function App() {
  const [status, setStatus] = useState("idle");
  const [coords, setCoords] = useState(null);
  const [error, setError] = useState("");

  const getLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    setStatus("requesting");
    setError("");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setStatus("granted");
        setCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      (err) => {
        setStatus("error");

        if (err.code === 1) setError("Permission denied");
        else if (err.code === 2) setError("Position unavailable");
        else if (err.code === 3) setError("Timeout");
        else setError("Unknown error");
      }
    );
  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "#0f172a",
      color: "white"
    }}>
      <h1>Location Test</h1>

      <button onClick={getLocation} style={{
        padding: "15px 30px",
        fontSize: 18,
        borderRadius: 10,
        background: "#6c4cff",
        color: "white",
        border: "none"
      }}>
        Get My Location
      </button>

      <div style={{ marginTop: 20 }}>
        <p>Status: {status}</p>

        {coords && (
          <>
            <p>Lat: {coords.lat}</p>
            <p>Lng: {coords.lng}</p>
          </>
        )}

        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </div>
  );
}