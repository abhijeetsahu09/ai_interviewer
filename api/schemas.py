from pydantic import BaseModel, Field
from typing import Optional, Any

class InterviewStartRequest(BaseModel):
    jd_text: str = Field(min_length=1, max_length=2000)
    max_questions: int = Field(default=8, ge=1, le=10)

class QuestionResponse(BaseModel):
    question_number: int
    question: str

class ProgressResponse(BaseModel):
    current_question: int
    total_questions: int
    percentage: int

class InterviewStartResponse(BaseModel):
    session_id: str
    status: str
    interview_plan: Any
    progress: ProgressResponse
    question: QuestionResponse

class AnswerRequest(BaseModel):
    answer: str = Field(max_length=1000)

class AnswerResponse(BaseModel):
    session_id: str
    status: str
    feedback: Optional[dict] = None
    progress: ProgressResponse
    next_question: Optional[QuestionResponse] = None
    report_ready: bool = False

class HealthResponse(BaseModel):
    status: str
    services: str