from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

from emotion_detector import detect_emotion
from risk_detection import detect_risk
from llm_therapist import therapist_response

from database import chat_collection
from auth import create_user, authenticate_user

app = FastAPI()

# CORS (for React frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# MODELS
# =========================

class Message(BaseModel):
    text: str
    user_id: str = None   # optional for chat


class AuthData(BaseModel):
    username: str
    password: str


# =========================
# AUTH ROUTES
# =========================

@app.post("/register")
def register(user: AuthData):
    print("REGISTER HIT:", user.username) 

    try:
        create_user(user.username, user.password)
        return {"msg": "User created successfully"}

    except Exception as e:
        return {"error": str(e)}

@app.post("/login")
def login(user: AuthData):

    try:
        user_id = authenticate_user(user.username, user.password)

        if not user_id:
            return {"error": "Invalid credentials"}

        return {"user_id": user_id}

    except Exception as e:
        return {"error": str(e)}
# =========================
# CHAT ROUTE
# =========================

from datetime import datetime   # ✅ add this at top if using timestamp

@app.post("/chat")
def chat(message: Message):

    text = message.text
    user_id = message.user_id

    # 🚨 Risk detection
    if detect_risk(text):

        response = "I'm really concerned about you. Please contact a trusted person or mental health helpline immediately."

        if user_id:
            chat_collection.insert_one({
                "user_id": user_id,
                "message": text,
                "emotion": "risk",
                "response": response,
                "timestamp": datetime.utcnow()
            })

        return {"emotion": "risk", "response": response}   # ✅ IMPORTANT

    # 🧠 Emotion detection
    emotion = detect_emotion(text)

    # 🤖 LLM therapist
    response = therapist_response(text, emotion)

    # 💾 Store normal chats
    if user_id:
        chat_collection.insert_one({
            "user_id": user_id,
            "message": text,
            "emotion": emotion,
            "response": response,
            "timestamp": datetime.utcnow()
        })

    return {
        "emotion": emotion,
        "response": response
    }

# =========================
# HISTORY ROUTE
# =========================

@app.get("/history/{user_id}")
def get_history(user_id: str):

    chats = list(chat_collection.find({"user_id": user_id}))

    for c in chats:
        c["_id"] = str(c["_id"])

    return chats