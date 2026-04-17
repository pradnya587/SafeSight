from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import requests
import tempfile
import os
from deepface import DeepFace

router = APIRouter()

# 🔥 Input schema (from Node backend)
class ImageInput(BaseModel):
    image: str  # Cloudinary URL


@router.post("/")
async def generate_embedding(data: ImageInput):
    try:
        print("Received image URL:", data.image)

        # 1️⃣ Download image from URL
        response = requests.get(data.image)

        if response.status_code != 200:
            raise HTTPException(status_code=400, detail="Failed to download image")

        # 2️⃣ Save temporarily
        with tempfile.NamedTemporaryFile(delete=False, suffix=".jpg") as temp:
            temp.write(response.content)
            temp_path = temp.name

        print("Temp file saved at:", temp_path)

        # 3️⃣ Generate embedding
        embedding = DeepFace.represent(
            img_path=temp_path,
            model_name="Facenet",
            enforce_detection=False
        )[0]["embedding"]

        print("Embedding generated, length:", len(embedding))

        # 4️⃣ Cleanup
        os.remove(temp_path)

        # 5️⃣ Return ONLY embedding
        return {
            "embedding": embedding
        }

    except Exception as e:
        print("AI ERROR:", str(e))
        return {
            "embedding": []
        }