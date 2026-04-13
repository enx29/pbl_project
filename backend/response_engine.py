
def generate_response(emotion):

    responses = {
        "sad": "I'm sorry you're feeling sad. Want to talk about what's bothering you?",
        "happy": "That's great to hear! What made your day good?",
        "angry": "It sounds like you're frustrated. Taking a few deep breaths might help.",
        "anxious": "Feeling anxious is tough. Would you like to try a breathing exercise?",
        "neutral": "I'm here to listen. Tell me more about how you're feeling."
    }

    return responses.get(emotion, "I'm here for you.")