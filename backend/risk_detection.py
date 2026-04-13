risk_words = [
    "suicide",
    "kill myself",
    "end my life",
    "no reason to live"
]

def detect_risk(text):

    text = text.lower()

    for word in risk_words:
        if word in text:
            return True

    return False