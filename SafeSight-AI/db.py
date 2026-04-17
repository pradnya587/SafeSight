from pymongo import MongoClient

client = MongoClient("mongodb+srv://pradnya:BRDIWIWPF4pCfTlr@cluster0.uza0db2.mongodb.net/?appName=Cluster0")

db = client["safesight"]

missing_collection = db["missing_persons"]
found_collection = db["found_persons"]