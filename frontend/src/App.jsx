import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import StudyPlanner from "./pages/StudyPlanner";

function App() {

  return (

    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/study-planner" element={<StudyPlanner />} />

    </Routes>

  );

}

export default App;