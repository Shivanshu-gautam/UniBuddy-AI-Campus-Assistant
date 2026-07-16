import { useState } from "react";
import Navbar from "../components/Navbar";
import StudyPlanCard from "../components/StudyPlanCard";
import { generateStudyPlan } from "../services/studyApi";

function StudyPlanner() {

    const [examName, setExamName] = useState("");
    const [daysLeft, setDaysLeft] = useState("");
    const [studyHours, setStudyHours] = useState("");
    const [subjects, setSubjects] = useState("");
    const [weakSubject, setWeakSubject] = useState("");
    const [strongSubject, setStrongSubject] = useState("");

    const [plan, setPlan] = useState("");

    const handleSubmit = async () => {

        try {

            const response = await generateStudyPlan({

                exam_name: examName,
                days_left: daysLeft,
                study_hours: studyHours,
                subjects: subjects,
                weak_subject: weakSubject,
                strong_subject: strongSubject

            });

            setPlan(response.data.study_plan);

        }

        catch (error) {

            console.log(error);

            alert("Failed to Generate Study Plan");

        }

    };

    return (

        <>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h2>AI Study Planner</h2>

                <input
                    placeholder="Exam Name"
                    value={examName}
                    onChange={(e) => setExamName(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Days Left"
                    value={daysLeft}
                    onChange={(e) => setDaysLeft(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Daily Study Hours"
                    value={studyHours}
                    onChange={(e) => setStudyHours(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Subjects"
                    value={subjects}
                    onChange={(e) => setSubjects(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Weak Subject"
                    value={weakSubject}
                    onChange={(e) => setWeakSubject(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Strong Subject"
                    value={strongSubject}
                    onChange={(e) => setStrongSubject(e.target.value)}
                />

                <br /><br />

                <button onClick={handleSubmit}>

                    Generate Study Plan

                </button>

                <StudyPlanCard plan={plan} />

            </div>

        </>

    );

}

export default StudyPlanner;