import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import OutputCard from "../components/OutputCard";
import API from "../services/api";

function Dashboard() {

  const [result, setResult] = useState(null);

  const generatePath = async () => {
    try {
      const response = await API.get("/generate");
      console.log(response.data);
      setResult(response.data);
    } catch (error) {
      console.log(error);
      alert("Backend Connection Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "40px" }}>
        <h2>Welcome 👋</h2>

        {/* Learning Path Button */}
        <button onClick={generatePath}>
          Generate Learning Path
        </button>

        {/* Study Planner Button */}
        <Link to="/study-planner">
          <button style={{ marginLeft: "15px" }}>
            AI Study Planner
          </button>
        </Link>

        {/* Output */}
        <OutputCard data={result} />
      </div>
    </>
  );
}

export default Dashboard;