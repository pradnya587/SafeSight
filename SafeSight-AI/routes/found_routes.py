from fastapi import APIRouter, UploadFile, File
import shutil, os
from cloudinary_config import cloudinary
from utils.embeddings import load_embeddings, cosine_similarity
from deepface import DeepFace
from datetime import datetime

router = APIRouter()
UPLOAD_FOLDER = "temp"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@router.post("/")
async def report_found(
    location: str,
    date_time: str,
    description: str = "",
    file: UploadFile = File(...)
):
    # 1️⃣ Upload found image to Cloudinary
    res = cloudinary.uploader.upload(file.file, folder="found_persons")
    url = res["secure_url"]

    # 2️⃣ Save temporary file locally for AI
    file_path = os.path.join(UPLOAD_FOLDER, file.filename)
    with open(file_path, "wb") as f:
        file.file.seek(0)
        shutil.copyfileobj(file.file, f)

    # 3️⃣ Load embeddings and compute uploaded image embedding
    embeddings = load_embeddings()
    uploaded_emb = DeepFace.represent(file_path, model_name="Facenet", enforce_detection=False)[0]["embedding"]

    results = []
    for img_name, emb in embeddings.items():
        sim = cosine_similarity(uploaded_emb, emb)
        results.append({"image": img_name, "similarity": float(sim)})

    top_matches = sorted(results, key=lambda x: x["similarity"], reverse=True)[:3]

    # 4️⃣ Remove temp file
    os.remove(file_path)

    # 5️⃣ Save found person to DB (pseudo code / replace with MongoDB)
    found_person = {
        "image": url,
        "location": location,
        "date": datetime.fromisoformat(date_time),
        "description": description,
        "matches": top_matches
    }
    # save found_person to MongoDB here

    return {"message": "Found person reported", "url": url, "matches": top_matches}