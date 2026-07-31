// "3"This is a simple React component that checks the 
// health (functionality) of the backend server and displays its status. 
// It uses the `useEffect` hook to perform the health check 
// when the component mounts, and the `useState` hook to manage 
// the status state. If the server is available, it displays the 
// status returned from the backend; if not, it shows "Backend unavailable".
import { useEffect, useState } from "react"; // 

export default function Home() {
    const [status, setStatus] = useState("Checking server..."); // Initial value of 'status' = Checking server...'
    
    useEffect(() => {
        async function checkHealth() {
            try {
                const response = await fetch("/api/health");

                if (!response.ok) {
                    throw new Error("Server error");
                }

                const data = await response.json();

                setStatus(data.status);
            } catch (error) {
		        console.error(error);
                setStatus("Backend unavailable");
            }
        }

        checkHealth();
    }, []);

    return (
        <main>
            <h1>Royal Vision Academy SIS</h1>

            <p>Backend Status: {status}</p>
        </main>
    );
}
