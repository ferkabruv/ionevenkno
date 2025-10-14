import { useState } from "react";
import { useEffect } from "react";


export function Lista() {
    const [lista, setLista] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loader() {
            await new Promise(resolve => setTimeout(resolve, 1000));
            try {
                const response = await fetch("lista.json");
                if (!response.ok) {
                    throw new Error("Hiba a lista betöltésekor");
                }
                const data = await response.json();
                setLista(data);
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
                <h2>Lista</h2>
                {error && <p style={{ color: 'red' }}>👹{error}</p>}
                <ul>

                    {loading ? <p>Betöltés...</p> : (
                        lista.map((item: string, index) => (
                            <li key={index} className="list-group-item">{item}</li>
                        ))
                    )}
                </ul>
            </div>
        </div>
    )
}