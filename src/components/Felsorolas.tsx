import { useState } from "react";
import { useEffect } from "react";


export function Felsorolas() {
    const [felsorolas, setFelsorolas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loader() {
            await new Promise(resolve => setTimeout(resolve, 1000));
            try {
                const response = await fetch("felsorolas.json");
                if (!response.ok) {
                    throw new Error("Hiba a felsorolás betöltésekor");
                }
                const data = await response.json();
                setFelsorolas(data);
                setLoading(false);
            } catch (err: any) {
                setError(err.message || "Hiba történt a betöltés során.");
                setLoading(false);
            }
        }
        loader();
    }, []);

    return (
        <div className="col-md-6 my-3">
            <div className="list-group list-group-numbered">
                <h2>Felsorolás</h2>
                {error && <p style={{ color: 'red' }}>👹{error}</p>}
                {loading ? <p>Betöltés...</p> : (
                    felsorolas.map((item: string, index) => (
                        <li key={index} className="list-group-item">{item}</li>
                    ))
                )}
            </div>
        </div>
    )
}