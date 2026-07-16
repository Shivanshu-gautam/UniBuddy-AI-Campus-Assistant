function StudyPlanCard({ plan }) {

    if (!plan) return null;

    return (

        <div
            style={{
                marginTop: "30px",
                padding: "20px",
                border: "1px solid gray",
                borderRadius: "10px",
                whiteSpace: "pre-wrap"
            }}
        >

            <h2>AI Study Plan</h2>

            <p>{plan}</p>

        </div>

    );

}

export default StudyPlanCard;