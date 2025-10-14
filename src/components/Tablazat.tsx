import { useState } from "react";
import { useEffect } from "react";

interface Tablazat {
    tipus: string;
    szobaszam: number;
    ar_millio_ft: number;
}


export function Tablazat() {
    const [tablazat, setTablazat] = useState<Tablazat[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loader() {
            await new Promise(resolve => setTimeout(resolve, 1000));
            try {
                const response = await fetch("tablazat.json");
                if (!response.ok) {
                    throw new Error("Hiba a táblázat betöltésekor");
                }
                const data = await response.json();
                setTablazat(data);
                setLoading(false);
            } catch (err: any) {
                setError(err.message || "Hiba történt a betöltés során.");
                setLoading(false);
            }
        }
        loader();
    }, []);

    return (
        <section className="col-md-12">
            <h2>Táblázat</h2>
            {loading && (
                <div className="loader-container">
                    <div className="loader"></div>
                    <p className="loading-text">Betöltés...</p>
                </div>
            )}
            {error && (
                <div>
                    {error}
                </div>
            )}
            <table className="table table-striped table-bordered">
                <thead className="table-dark">
                    <tr>
                        <th>Ház típusa</th>
                        <th>Szobák száma</th>
                        <th>Ár (millió Ft)</th>
                    </tr>
                </thead>
                <tbody>
                    {tablazat.map((tablazat, id) => (
                        <tr key={id}>
                            <td>{tablazat.tipus}</td>
                            <td>{tablazat.szobaszam}</td>
                            <td>{tablazat.ar_millio_ft}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}