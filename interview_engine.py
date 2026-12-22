from backend.answer_evaluator import evaluate_answer
from backend.interviewer import build_interviewer_system_prompt
from backend.interview_plan import generate_interview_plan
from backend.final_report import generate_final_report
from llm import ask_model


def start_interview(jd_text, max_questions=8):

    if not jd_text or not jd_text.strip():
        raise ValueError("Job description cannot be empty.")

    interview_plan = generate_interview_plan(jd_text)

    system_prompt = build_interviewer_system_prompt(
        jd_text,
        interview_plan
    )

    state = {
        "jd_text": jd_text,
        "interview_plan": interview_plan,
        "system_prompt": system_prompt,
        "max_questions": max_questions,
        "question_count": 0,
        "conversation_history": [],
        "evaluation_history": [],
        "status": "active",
        "final_report": None
    }

    state["conversation_history"].append({
        "role": "user",
        "content": "Start the interview. Ask your first question."
    })

    response = ask_model(
        state["conversation_history"],
        system_instruction=system_prompt
    )

    state["conversation_history"].append({
        "role": "assistant",
        "content": response
    })

    state["question_count"] = 1

    return state, response


def submit_answer(state, answer):

    if state["status"] != "active":
        raise ValueError("Interview is not active.")

    if not isinstance(answer, str):
        raise ValueError("Answer must be text.")

    answer = answer.strip()

    if not answer:
        answer = "[No answer provided]"

    question = next(
        item["content"]
        for item in reversed(state["conversation_history"])
        if item["role"] == "assistant"
    )

    state["conversation_history"].append({
        "role": "user",
        "content": answer
    })

    try:
        evaluation = evaluate_answer(
            question=question,
            answer=answer,
            jd_text=state["jd_text"],
            interview_plan=state["interview_plan"]
        )

        state["evaluation_history"].append({
            "question_number": state["question_count"],
            "question": question,
            "answer": answer,
            "score": evaluation["score"],
            "strengths": evaluation["strengths"],
            "gaps": evaluation["gaps"]
        })

    except Exception as error:

        state["evaluation_history"].append({
            "question_number": state["question_count"],
            "question": question,
            "answer": answer,
            "score": None,
            "strengths": [],
            "gaps": [],
            "evaluation_error": str(error)
        })

    if state["question_count"] >= state["max_questions"]:
        state["status"] = "completed"
        return state, None

    response = ask_model(
        state["conversation_history"],
        system_instruction=state["system_prompt"]
    )

    state["conversation_history"].append({
        "role": "assistant",
        "content": response
    })

    state["question_count"] += 1

    return state, response


def finish_interview(state):

    state["status"] = "completed"

    report = generate_final_report(
        jd_text=state["jd_text"],
        interview_plan=state["interview_plan"],
        conversation_history=state["conversation_history"],
        evaluation_history=state["evaluation_history"]
    )

    state["final_report"] = report

    return state, report
