import json
from datetime import datetime
from pathlib import Path

from llm import ask_model

def build_final_report_prompt(
    jd_text,
    interview_plan,
    conversation_history,
    evaluation_history
):
    prompt = f"""
You are a senior technical interviewer and interview assessment expert.

Generate a comprehensive final interview feedback report.

JOB DESCRIPTION:
{jd_text}

INTERVIEW PLAN:
{json.dumps(interview_plan, indent=2, ensure_ascii=False)}

COMPLETE INTERVIEW TRANSCRIPT:
{json.dumps(conversation_history, indent=2, ensure_ascii=False)}

QUESTION-WISE EVALUATION SCORES:
{json.dumps(evaluation_history, indent=2, ensure_ascii=False)}

REPORT REQUIREMENTS:

1. OVERALL SCORE
- Give an overall score out of 100.
- Explain the reasoning behind the score.
- Consider all successfully evaluated answers.
- Mention how many answers were evaluated.

2. STRENGTHS
- Identify demonstrated technical strengths.
- Map each strength to relevant skills in the JD.
- Support observations with evidence from answers.

3. WEAKNESSES
- Identify technical gaps and incorrect explanations.
- Map weaknesses to JD requirements.
- Distinguish major skill gaps from minor improvements.

4. TOPICS TO STUDY
- Recommend specific technical topics.
- Explain what the candidate should learn.
- Suggest practical exercises or projects.
- Prioritize topics based on the JD and interview performance.

5. SAMPLE BETTER ANSWERS
- Select 2 or 3 questions where improvement is useful.
- Include the original interview question.
- Explain what was missing from the original answer.
- Provide a technically correct, improved sample answer.

IMPORTANT:
- Evaluate only demonstrated knowledge.
- Do not invent candidate experience.
- Do not assume skills that were not demonstrated.
- Use the JD as the primary assessment benchmark.
- Be constructive, specific, and objective.
- If an answer was not evaluated, mention that limitation.
- Do not fabricate scores or interview responses.

OUTPUT FORMAT:
Return a complete, professionally formatted Markdown report.
"""

    return prompt

def generate_final_report(
    jd_text,
    interview_plan,
    conversation_history,
    evaluation_history
):
    prompt = build_final_report_prompt(
        jd_text,
        interview_plan,
        conversation_history,
        evaluation_history
    )

    return ask_model(prompt)

def save_interview_report(
    conversation_history,
    evaluation_history,
    final_report
):
    transcripts_dir = Path("transcripts")
    transcripts_dir.mkdir(parents=True, exist_ok=True)

    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S_%f")

    file_path = transcripts_dir / f"interview_{timestamp}.md"

    transcript = "\n".join(
        f"{item['role'].upper()}:\n{item['content']}\n"
        for item in conversation_history
    )

    scores = json.dumps(
        evaluation_history,
        indent=2,
        ensure_ascii=False
    )

    content = f"""# Interview Transcript and Final Feedback

Date: {datetime.now().strftime("%Y-%m-%d %H:%M:%S")}

---

# 1. Complete Interview Transcript

{transcript}

---

# 2. Question-wise Evaluation Scores

```json
{scores}
```

---

# 3. Final Interview Feedback Report

{final_report}
"""

    file_path.write_text(content, encoding="utf-8")

    return file_path