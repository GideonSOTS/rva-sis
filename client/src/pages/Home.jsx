import { useEffect, useState } from "react";

export default function Home() {
    const [status, setStatus] = useState("Checking server...");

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
