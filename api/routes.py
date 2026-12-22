import sys
import os

# Get the project root directory
ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Add root directory to Python path
sys.path.append(ROOT_DIR)

from fastapi import APIRouter, HTTPException
from uuid import uuid4

from interview_engine import start_interview, submit_answer, finish_interview

from api.session_store import create_session, get_session
from api.schemas import InterviewStartRequest, InterviewStartResponse,  AnswerRequest, AnswerResponse, ProgressResponse, QuestionResponse

router = APIRouter()

@router.post(
        "/sessions",
        response_model=InterviewStartResponse
)
def create_interview(request: InterviewStartRequest):

    try:
        session_id = str(uuid4())

        state, first_question = start_interview(
            jd_text=request.jd_text,
            max_questions=request.max_questions
        )

        create_session(session_id, state)

        return {
            "session_id": session_id,
            "status": state["status"],
            "interview_plan": state["interview_plan"],
            "progress": {
                "current_question": state["question_count"],
                "total_questions": state["max_questions"],
                "percentage": round(
                    state["question_count"]
                    / state["max_questions"] * 100
                )
            },
            "question": {
                "question_number": state["question_count"],
                "question": first_question
            }
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to start interview."
        )

@router.post(
        "/sessions/{session_id}/answer",
        response_model=AnswerResponse
)
def answer_interview(session_id: str, request: AnswerRequest):

    state = get_session(session_id)

    if state is None:
        raise HTTPException(
            status_code=404,
            detail="Interview session not found."
        )

    try:
        previous_evaluations = len(state["evaluation_history"])

        state, next_question = submit_answer(
            state, request.answer
        )

        feedback =  (
            state["evaluation_history"][-1]
            if len(state["evaluation_history"]) > previous_evaluations
            else None
        )

        report_ready = False
        if state["status"] == "completed":
            state, _ = finish_interview(state)
            report_ready = True

        return {
            "session_id": session_id,
            "status": state["status"],
            "feedback": feedback,
            "progress": {
                "current_question": state["question_count"],
                "total_questions": state["max_questions"],
                "percentage": round(
                    state["question_count"]
                    / state["max_questions"] * 100
                )
            },
            "next_question": (
                {
                    "question_number": state["question_count"],
                    "question": next_question
                }
                if next_question is not None
                else None
            ),
            "report_ready": report_ready
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to process interview answer."
        )


@router.get("/sessions/{session_id}/report")
def get_interview_report(session_id: str):

    state = get_session(session_id)

    if state is None:
        raise HTTPException(
            status_code=404,
            detail="Interview session not found."
        )

    if state["status"] != "completed":
        raise HTTPException(
            status_code=409,
            detail="Interview has not been completed."
        )

    if state["final_report"] is None:
        state, _ = finish_interview(state)

    return {
        "session_id": session_id,
        "report": state["final_report"]
    }

@router.get("/sessions/{session_id}/transcript")
def get_transcript(session_id: str):

    state = get_session(session_id)

    if state is None:
        raise HTTPException(
            status_code=404,
            detail="Interview session not found."
        )

    return {
        "session_id": session_id,
        "conversation_history": state["conversation_history"],
        "evaluation_history": state["evaluation_history"]
    }
