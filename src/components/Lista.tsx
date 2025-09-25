interface HazakProps {
    data: string[];
}

const ListJSONData = (props: HazakProps) => {
    return (
        <div className="col-md-6 my-3">
            <h2>Lista</h2>
            <div className="list-group">
                <ul className="list-group-item">
                    {props.data.map((nev, index) => (
                        <li key={index} className="list-group-item">{nev}</li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
export default ListJSONData