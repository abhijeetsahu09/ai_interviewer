from llm import ask_model
from backend.answer_evaluator import evaluate_answer

MAX_QUESTIONS = 2
 

def get_candidate_answer():

    print("\nYour answer (blank line to submit):")

    first_line = input().strip()

    # Recognize commands before collecting multiple lines
    if first_line.lower() in ["skip", "hint", "quit", "end"]:
        return first_line

    lines = [first_line] if first_line else []

    while True:
        line = input()

        if line == "":
            break

        lines.append(line)

    return "\n".join(lines).strip()



def run_interview(system_prompt, jd_text, interview_plan):

    conversation_history = [
        {
            "role": "user",
            "content": "Start the interview. Ask your first question."
        }
    ]

    evaluation_history = []

    question_count = 0

    print("\n" + "=" * 50)
    print("       AI INTERVIEW STARTED")
    print("=" * 50)

    try:
        while question_count < MAX_QUESTIONS:

            response = ask_model(
                conversation_history,
                system_instruction=system_prompt
            )

            print("\nInterviewer:", response)

            conversation_history.append({
                "role": "assistant",
                "content": response
            })

            question_count += 1

            print(
                f"\nQuestion {question_count}/{MAX_QUESTIONS}"
            )

            # Get candidate answer
            answer = get_candidate_answer()

            if answer.lower() in ["quit", "end"]:
                print("\nInterview ended by candidate.")
                break

            # Store candidate answer
            conversation_history.append({
                "role": "user",
                "content": answer
            })

            try:

                evaluation = evaluate_answer(
                    question=response,
                    answer=answer,
                    jd_text=jd_text,
                    interview_plan=interview_plan
                )

                # Store evaluation internally
                evaluation_history.append({
                    "question_number": question_count,
                    "question": response,
                    "answer": answer,
                    "score": evaluation["score"],
                    "strengths": evaluation["strengths"],
                    "gaps": evaluation["gaps"]
                })

            except ValueError as error:

                print("\nWarning: Answer evaluation failed.")

                # Preserve the interview even if evaluation fails
                evaluation_history.append({
                    "question_number": question_count,
                    "question": response,
                    "answer": answer,
                    "score": None,
                    "strengths": [],
                    "gaps": [],
                    "evaluation_error": str(error)
                })

            performance_context = build_performance_context(evaluation_history)

            system_prompt = (system_prompt + "\n\n" + performance_context)

        else:
            print("\nMaximum interview questions reached.")

        print("\n" + "=" * 50)
        print("          INTERVIEW COMPLETED")
        print("=" * 50)

    except KeyboardInterrupt:
        print("\n\nInterview interrupted by user.")
        print("Preserving interview progress...")

    return conversation_history, evaluation_history


def build_performance_context(evaluation_history):

    if not evaluation_history:
        return "No performance data available."

    valid_scores = [
        item["score"]
        for item in evaluation_history
        if item["score"] is not None
    ]

    if not valid_scores:
        return "No successfully evaluated answers yet."

    average_score = sum(valid_scores) / len(valid_scores)

    if average_score >= 4:
        return "Candidate is performing well. Increase difficulty."

    elif average_score >= 3:
        return "Maintain current difficulty."

    else:
        return "Candidate is struggling. Ask simpler questions."
