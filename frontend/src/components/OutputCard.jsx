function OutputCard({ data }) {

    if (!data) return null;

    return (

        <div
            style={{
                marginTop: "30px",
                padding: "20px",
                border: "1px solid #ddd",
                borderRadius: "10px",
                background: "#fff"
            }}
        >

            <h2>Predicted Persona</h2>

            <h3>{data.persona}</h3>

            <hr />

            <pre
                style={{
                    whiteSpace: "pre-wrap",
                    fontSize: "16px"
                }}
            >
                {data.pathway}
            </pre>

        </div>

    );
}

export default OutputCard;