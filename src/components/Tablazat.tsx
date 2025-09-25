interface Tulajdonsag{
    tipus: string,
    szobaszam: number,
    ar_millio_ft: number

}

interface tablazatJSONProps {
    data: Tulajdonsag[];
}

const tablazatJSONData = (props: tablazatJSONProps) => {
    return (
        <div className="col-md-12">
            <h2>Táblázat</h2>
            <table className="table table-striped table-bordered">
                <thead className="table-dark">
                    <tr>
                        <th>Ház típusa</th>
                        <th>Szobák száma</th>
                        <th>Ár (millió Ft)</th>
                    </tr>
                </thead>
                <tbody>
                    {props.data.map((item, index) => (
                        <tr key={index}>
                            <td>{item.tipus}</td>
                            <td>{item.szobaszam}</td>
                            <td>{item.ar_millio_ft}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default tablazatJSONData