
export const demoLogData = `
[2024-05-21 10:00:00] INFO: Application startup sequence initiated.
[2024-05-21 10:00:01] INFO: Database connection pool (size: 10) created.
[2024-05-21 10:00:02] INFO: User 'admin' logged in successfully from IP 192.168.1.10.
[2024-05-21 10:00:03] WARNING: API rate limit approaching for endpoint '/api/v1/data'. Current usage: 95/100 requests.
[2024-05-21 10:00:04] INFO: Data processing job 'JOB-12345' started.
[2024-05-21 10:00:05] ERROR: NullPointerException at com.example.Processor.process(Processor.java:42) - Cannot invoke "String.toUpperCase()" because "data" is null.
[2024-05-21 10:00:05] CRITICAL: Database transaction failed! Rollback initiated for transaction ID 'TX-9876'. ORA-01034: ORACLE not available.
[2024-05-21 10:00:06] INFO: User 'john.doe' accessed resource '/dashboard'.
[2024-05-21 10:00:07] WARNING: Disk space on '/var/log' is running low. Usage: 92%.
[2024-05-21 10:00:08] INFO: Data processing job 'JOB-12345' finished with status: FAILED.
`;

export const demoCodeData = `
import React, { useState } from 'react';

// A simple component to fetch and display data from an API
function DataFetcher({ endpoint }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const fetchData = () => {
    fetch(endpoint)
      .then(response => {
        // This will fail if the response is not ok (e.g. 404, 500)
        // It doesn't correctly parse the JSON body on error.
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(json => setData(json))
      .catch(err => {
        // The error state is not properly updated here.
        // It should be 'err.message' to be a valid string for the p tag.
        setError(err); 
      });
  };

  // This should be in a useEffect hook to prevent re-renders
  // from causing an infinite loop of fetch calls.
  fetchData();

  if (error) {
    return <p>Error loading data: {error}</p>;
  }

  return (
    <div>
      <h1>Data:</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
`;
