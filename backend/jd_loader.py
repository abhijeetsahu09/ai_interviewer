import os
import re

MAX_JD_LENGTH = 2000

def clean_text(text):

    text = re.sub(r'\s+', ' ', text)

    return text.strip()

def load_jd_from_file(file_path):

    if not os.path.exists(file_path):
        raise FileNotFoundError("JD file does not exist.")

    if not os.path.isfile(file_path):
        raise ValueError("Provided path is not a file.")

    if not file_path.lower().endswith(".txt"):
        raise ValueError("Only .text files are supported.")

    with open(file_path, "r", encoding="utf-8") as file:
        text = file.read()

    return validate_jd(text)

def validate_jd(text):

    if not text or not text.strip():
        raise ValueError("Job Description cannot be empty.")

    text = clean_text(text)

    if len(text) > MAX_JD_LENGTH:
        raise ValueError(
            f"Job Description is too long."
            f"Maximum allowed length is {MAX_JD_LENGTH} characters."
        )

    return text