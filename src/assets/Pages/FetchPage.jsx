import { useState } from "react";
import ApiRequestForm from "../Components/ApiRequestForm";
import ApiResponsePanel from "../Components/ApiResponsePanel";
function JsonTestPage() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [time, setTime] = useState(null);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const handleRequest = async ({ method, url, body }) => {
    setLoading(true);
    setError(null);
    setData(null);
    setStatus(null);
    setTime(null);

    const start = performance.now();

    try {
      const options = {
        method,
        headers: {
          "Content-Type": "application/json"
        }
      };

      if ((method === "POST" || method === "PUT") && body) {
        options.body = body;
      }

      const response = await fetch(url, options);
      const end = performance.now();

      setStatus(response.status);
      setTime(Math.round(end - start));

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError("Failed to fetch API");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ApiRequestForm onSubmit={handleRequest} />

      <ApiResponsePanel
        loading={loading}
        status={status}
        time={time}
        data={data}
        error={error}
      />
    </>
  );
}

export default JsonTestPage;
