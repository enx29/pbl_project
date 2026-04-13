from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017")
db = client["therapy_app"]

chat_collection = db["chats"]