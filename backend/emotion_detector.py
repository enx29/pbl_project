from transformers import pipeline

emotion_classifier = pipeline(
    "text-classification",
    model="../models/emotion_model"
)

# ✅ correct mapping
label_map = {
    "LABEL_0": "joy",
    "LABEL_1": "sadness",
    "LABEL_2": "anger",
    "LABEL_3": "fear",
    "LABEL_4": "love",
    "LABEL_5": "surprise"
}

def detect_emotion(text):
    result = emotion_classifier(text)
    
    raw_label = result[0]["label"]   # e.g. LABEL_3
    
    return label_map.get(raw_label, "neutral")   # ✅ converted