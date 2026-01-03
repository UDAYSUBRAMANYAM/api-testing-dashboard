import "./ApiResponsePanel.css";

function ApiResponsePanel({ loading, status, time, data, error }) {
  return (
    <div className="response-container">
      {loading && (
        <div className="response-state">Sending request...</div>
      )}

      {!loading && error && (
        <div className="response-error">{error}</div>
      )}

      {!loading && !error && !data && (
        <div className="response-state">
          No response yet. Send a request to see the result.
        </div>
      )}

      {!loading && data && (
        <>
          <div className="response-meta">
            <span className={`status ${status < 300 ? "ok" : "fail"}`}>
              Status: {status}
            </span>
            <span className="time">Time: {time} ms</span>
          </div>

          <pre className="response-body">
            {JSON.stringify(data, null, 2)}
          </pre>
        </>
      )}
    </div>
  );
}

export default ApiResponsePanel;
