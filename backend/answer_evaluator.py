import json
from llm import ask_model

def build_evaluation_prompt(question, answer, jd_text, interview_plan):
    prompt = f"""
You are an independent technical interview evaluator.

Evaluate the candidate's answer objectively.

JOB DESCRIPTION:
{jd_text}

INTERVIEW PLAN:
{json.dumps(interview_plan, indent=2)}

INTERVIEW QUESTION:
{question}

CANDIDATE ANSWER:
{answer}

EVALUATION CRITERIA:

Score the answer from 1 to 5.

1 = Very poor understanding
2 = Limited understanding
3 = Average understanding
4 = Good understanding
5 = Excellent understanding

Evaluate based on:

- Technical correctness
- Depth of understanding
- Relevance to the question
- Practical knowledge
- Clarity of explanation

STRENGTHS:
Identify what the candidate explained correctly.

GAPS:
Identify missing concepts, incorrect explanations,
or areas where the answer could be improved.

IMPORTANT RULES:

- Evaluate only what the candidate actually said.
- Do not assume knowledge that was not demonstrated.
- Do not reward unrelated information.
- Be objective and consistent.
- Do not give excessively high scores for partially
  correct answers.
- If the answer is empty or irrelevant, assign a low score.
- Return ONLY valid JSON.
- Do not include Markdown code fences.
- Do not include explanations outside the JSON.

REQUIRED JSON FORMAT:

{{
    "score": 1,
    "strengths": [
        "string"
    ],
    "gaps": [
        "string"
    ]
}}

Return only the JSON object.
"""

    return prompt


def validate_evaluation(evaluation):

    if not isinstance(evaluation, dict):
        raise ValueError("Evaluation must be a JSON object.")

    required_fields = {
        "score",
        "strengths",
        "gaps"
    }

    if not required_fields.issubset(evaluation.keys()):
        raise ValueError("Missing evaluation fields.")

    score = evaluation["score"]

    if isinstance(score, bool) or not isinstance(score, int):
        raise ValueError("Score must be an integer.")

    if not 1 <= score <= 5:
        raise ValueError("Score must be between 1 and 5.")

    return evaluation

def evaluate_answer(question, answer, jd_text, interview_plan):

    prompt = build_evaluation_prompt(question, answer, jd_text, interview_plan)

    response = ask_model(prompt)

    for attempt in range(2):

        try:
            evaluation = json.loads(response)

            return validate_evaluation(evaluation)

        except (json.JSONDecodeError, ValueError) as error:

            if attempt == 1:
                raise ValueError(
                    "Could not generate a valid answer evaluation "
                    "after one retry."
                ) from error

            print("Evaluator response invalid. Retrying...")

            response = ask_model(
                prompt
                + "\n\nYour previous response was invalid: "
                + str(error)
                + "\nReturn corrected JSON using the exact "
                  "required structure."
            )