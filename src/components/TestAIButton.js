import React, { useState } from "react";
import { pingAI } from "../utils/aiClient";

export default function TestAIButton() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      const data = await pingAI("blogger");
      setResult(data);
    } catch (e) {
      setResult({ ok: false, message: String(e) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 12, border: "1px solid #ddd", borderRadius: 8 }}>
      <button onClick={handleClick} disabled={loading}>
        {loading ? "Calling Cloud Function..." : "Test Cloud Function"}
      </button>
      {result && (
        <pre style={{ marginTop: 12, background: "#f7f7f7", padding: 8 }}>
{JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
