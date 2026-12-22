import json
from llm import ask_model 
from backend.prompts import prompt_for_generating_interview_details

def build_interview_prompt(jd_text):

    prompt = prompt_for_generating_interview_details + jd_text

    return prompt

def validate_plan(plan):

    required_fields = {
        "role_title",
        "seniority_level",
        "must_have_skills",
        "nice_to_have_skills",
        "interview_topics",
        "overall_difficulty"
    }

    if not isinstance(plan, dict):
        raise ValueError("Output must be a JSON object.")

    if not required_fields.issubset(plan.keys()):
        raise ValueError("Missing required JSON fields.")

    return plan

def generate_interview_plan(jd_text):

    prompt = build_interview_prompt(jd_text)

    response = ask_model(prompt)

    for attempt in range(2):

        try:
            plan = json.loads(response)

            return validate_plan(plan)

        except (json.JSONDecodeError, ValueError) as error:
            if attempt == 1:
                raise ValueError("Could not generate a valid interview plan"
                                 "after one retry.") from error
            print("Invalid LLM response. Retrying once...")

            response = ask_model(prompt
                + "\n\nYour previous response was invalid: "
                + str(error)
                + "\nPlease return a corrected JSON object "
                  "following the exact required structure."
            )
