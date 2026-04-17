from fastapi import APIRouter
from pydantic import BaseModel
import requests, tempfile, os
from deepface import DeepFace
import numpy as np
from datetime import datetime
from db import missing_collection, found_collection
from PIL import Image
from io import BytesIO

router = APIRouter()

# ✅ Request schema
class FoundInput(BaseModel):
    image: str
    location: str
    dateTime: str
    description: str = ""

# ✅ Cosine similarity
def cosine_similarity(a, b):
    a = np.array(a)
    b = np.array(b)
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))


@router.post("/")
async def report_found(data: FoundInput):
    try:
        print("📥 Received image URL:", data.image)

        # ===============================
        # 1️⃣ Download image
        # ===============================
        response = requests.get(data.image)

        if response.status_code != 200:
            raise Exception("Failed to download image")

        # ===============================
        # 2️⃣ Convert AVIF → JPG properly
        # ===============================
        img = Image.open(BytesIO(response.content)).convert("RGB")

        with tempfile.NamedTemporaryFile(delete=False, suffix=".jpg") as temp:
            img.save(temp.name, "JPEG")
            temp_path = temp.name

        print("📁 Converted JPG saved:", temp_path)

        # ===============================
        # 3️⃣ Generate embedding
        # ===============================
        embedding = DeepFace.represent(
            img_path=temp_path,
            model_name="Facenet",
            enforce_detection=False
        )[0]["embedding"]

        os.remove(temp_path)

        print("🧠 Found embedding length:", len(embedding))

        # ===============================
        # 4️⃣ Fetch missing persons
        # ===============================
        missing_people = list(missing_collection.find())
        print("📊 Total missing persons:", len(missing_people))

        matches = []

        # ===============================
        # 5️⃣ Compare embeddings
        # ===============================
        for person in missing_people:
            if "embedding" not in person or len(person["embedding"]) == 0:
                continue

            sim = cosine_similarity(embedding, person["embedding"])

            print(f"🔍 Comparing with {person['name']} → {sim}")

            if sim > 0.4:
                print(f"✅ MATCH FOUND: {person['name']} ({sim})")

                matches.append({
                    "name": person["name"],
                    "similarity": round(float(sim), 2),
                    "image": person.get("image_url") or (
                        person.get("images")[0] if person.get("images") else None
                    ),
                    "lastSeen": person.get("last_seen_location") or person.get("lastSeenLocation")
                })

        # ===============================
        # 6️⃣ Sort matches
        # ===============================
        matches = sorted(matches, key=lambda x: x["similarity"], reverse=True)

        print("🏁 Final Matches:", matches)

        # ===============================
        # 7️⃣ Safe date handling
        # ===============================
        try:
            parsed_date = datetime.fromisoformat(data.dateTime)
        except:
            parsed_date = datetime.now()

        # ===============================
        # 8️⃣ Save found report
        # ===============================
        found_doc = {
            "image": data.image,
            "location": data.location,
            "dateTime": parsed_date,
            "description": data.description,
            "embedding": embedding,
            "matches": matches
        }

        found_collection.insert_one(found_doc)

        # ===============================
        # 9️⃣ Return response
        # ===============================
        return {
            "image": data.image,
            "location": data.location,
            "description": data.description,
            "matches": matches
        }

    except Exception as e:
        print("❌ ERROR:", str(e))
        return {
            "error": str(e),
            "matches": []
        }