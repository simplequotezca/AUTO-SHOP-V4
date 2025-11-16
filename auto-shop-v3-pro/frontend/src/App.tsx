import React, { useEffect, useState } from \"react\";

const App: React.FC = () => {
  const [status, setStatus] = useState<string>(\"Checking backend status...\");

  useEffect(() => {
    fetch(\"/\")
      .then((r) => r.json())
      .then((data) => setStatus(data.status ?? JSON.stringify(data)))
      .catch(() =>
        setStatus(\"Backend not reachable from browser (this is normal if only SMS is used).\")
      );
  }, []);

  return (
    <main
      style={{
        minHeight: \"100vh\",
        display: \"flex\",
        flexDirection: \"column\",
        gap: \"1.5rem\",
        alignItems: \"center\",
        justifyContent: \"center\",
        padding: \"1.5rem\",
        fontFamily: \"system-ui, -apple-system, BlinkMacSystemFont, sans-serif\",
      }}
    >
      <h1 style={{ fontSize: \"2rem\", textAlign: \"center\" }}>SJ Auto Body – AI Damage Estimate</h1>
      <p style={{ maxWidth: 520, textAlign: \"center\", lineHeight: 1.5 }}>
        Text clear photos of your vehicle damage to your shop's SMS number. Our AI estimator,
        calibrated for Ontario 2025 pricing, will send back a repair cost range and offer you
        in-person appointment times.
      </p>
      <p style={{ fontSize: \"0.9rem\", opacity: 0.8 }}>Backend status: {status}</p>
    </main>
  );
};

export default App;
