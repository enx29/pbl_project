from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)

def therapist_response(user_input, emotion=None):

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {
                    "role": "system",
                    "content": f"""
                    You are a compassionate AI therapist.

                    The user is feeling: {emotion}.
                    Respond with empathy and support.
                    """
                },
                {
                    "role": "user",
                    "content": user_input
                }
            ],
            temperature=0.7
        )

        return response.choices[0].message.content

    except Exception as e:
        print("OpenAI Error:", e)

        return f"I understand you're feeling {emotion}. I'm here for you. Can you tell me more?"