import API from "./api";

export const generateStudyPlan = async (data) => {
    console.log(data);
    return API.post("/study-plan", data);
};