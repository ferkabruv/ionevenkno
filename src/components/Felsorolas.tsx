interface TulajdonsagokProps {
    data: string[];
}

const felsorolasJSONData = (props: TulajdonsagokProps) => {
    return (
        <div className="col-md-6 my-3">
            <div className="list-group list-group-numbered">

                <h2>Felsorolás</h2>
                <ol>
                    {props.data.map((tulajdonsag, index) => (
                        <li key={index} className="list-group-item">{tulajdonsag}</li>
                    ))}
                </ol>
            </div>
        </div>
    )
}
export default felsorolasJSONData