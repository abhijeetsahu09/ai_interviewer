from llm import ask_model
from backend.jd_loader import load_jd_from_file
from backend.interview_plan import generate_interview_plan
from backend.interviewer import build_interviewer_system_prompt
from backend.interview_loop import run_interview
from backend.final_report import generate_final_report, save_interview_report

def main(): 

    try:
        jd_text = load_jd_from_file("jd.txt")

        print("\n Job Description loaded successfully.")

        interview_plan = generate_interview_plan(jd_text)

        print("\nInterview plan generated.")
        # print("Role:", interview_plan["role_title"])
        # print("Seniority:", interview_plan["seniority_level"])
        # print("\nMust-have skills:")
        # for skill in interview_plan["must_have_skills"]:
        #     print("-", skill)
        # print("\nNice to have skills")
        # for skill in interview_plan["nice_to_have_skills"]:
        #     print("-", skill)
        # print("\nInterview Topics:")

        # for topic in interview_plan["interview_topics"]:
        #     print("\nTopic:", topic["topic"])
        #     print("Focus areas:", ", ".join(topic["focus_areas"]))
        #     print("Difficulty:", topic["suggested_difficulty"])

        # print("\nOverall Difficulty:",
        #       interview_plan["overall_difficulty"])

        system_prompt = build_interviewer_system_prompt(jd_text, interview_plan)

        print("\nInterviewer initialized.")

        conversation_history, evaluation_history = run_interview(system_prompt, jd_text, interview_plan)

        print("\nInterview session saved in memory.")
        print("\nGenerating final interview feedback report...")

        final_report = generate_final_report(
            jd_text=jd_text,
            interview_plan=interview_plan,
            conversation_history=conversation_history,
            evaluation_history=evaluation_history
        )

        file_path = save_interview_report(
            conversation_history,
            evaluation_history,
            final_report
        )

        print("Interview transcript and report saved successfully.")
        print(f"File location: {file_path}")

        

    except (FileNotFoundError, ValueError, UnicodeDecodeError) as e:
        print(f"\nError: {e}")

    # job_des = prompt + jd_text
    # response = ask_model(job_des)
    # print(response)


if __name__ == "__main__":
    main()