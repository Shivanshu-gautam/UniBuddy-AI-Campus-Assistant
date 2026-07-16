from openai import OpenAI
import os
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("GROQ_API_KEY")

print("API KEY FOUND:", api_key)

client = OpenAI(
    api_key=api_key,
    base_url="https://api.groq.com/openai/v1"
)


def generate_study_plan(student):

    prompt = f"""
You are an expert AI Study Planner.

Generate a personalized study timetable.

Exam Name: {student['exam_name']}
Days Left: {student['days_left']}
Daily Study Hours: {student['study_hours']}
Subjects: {student['subjects']}
Weak Subject: {student['weak_subject']}
Strong Subject: {student['strong_subject']}

Return response in Markdown.
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    print(response)

    return response.choices[0].message.content