from pymongo import MongoClient
from bson.objectid import ObjectId
import hashlib

# ✅ Mongo connection
client = MongoClient("mongodb://localhost:27017")
db = client["therapy_app"]

users_collection = db["users"]

# =========================
# PASSWORD HASHING
# =========================
def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()


# =========================
# CREATE USER
# =========================
def create_user(username, password):

    print("Creating user:", username)

    # check if already exists
    existing = users_collection.find_one({"username": username})
    if existing:
        raise Exception("User already exists")

    hashed = hash_password(password)

    users_collection.insert_one({
        "username": username,
        "password": hashed
    })

    print("User inserted successfully")


# =========================
# AUTHENTICATE USER
# =========================
def authenticate_user(username, password):

    print("Login attempt:", username)

    user = users_collection.find_one({"username": username})

    if not user:
        print("User not found")
        return None

    hashed = hash_password(password)

    if user["password"] != hashed:
        print("Wrong password")
        return None

    print("Login success")
    return str(user["_id"])