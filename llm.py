from dotenv import load_dotenv
from google import genai
import os

load_dotenv()
client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

def ask_model(messages, system_instruction=None):

    if isinstance(messages, str):
        input_data = messages

    # Case 2: Conversation history
    elif isinstance(messages, list):

        conversation = []

        for message in messages:
            role = message["role"].upper()
            content = message["content"]

            conversation.append(
                f"{role}: {content}"
            )

        input_data = "\n".join(conversation)

    
    interaction = client.interactions.create(
        model='gemini-3.5-flash-lite',
        input=input_data,
        system_instruction=system_instruction,
    )

    return interaction.output_text