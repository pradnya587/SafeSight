from fastapi import APIRouter, UploadFile, File
import shutil, os
from datetime import datetime
from cloudinary_config import cloudinary
from utils.embeddings import compute_embeddings

router = APIRouter()

MISSING_FOLDER = "missing_images"
os.makedirs(MISSING_FOLDER, exist_ok=True)

# Store missing person info
@router.post("/")
async def register_missing(
    first_name: str,
    last_name: str,
    age: int,
    gender: str,
    last_seen: str,
    date_time: str,
    description: str = "",
    file: UploadFile = File(...)
):
    # 1️⃣ Upload image to Cloudinary
    res = cloudinary.uploader.upload(file.file, folder="missing_persons")
    url = res["secure_url"]

    # 2️⃣ Save locally for AI
    file_path = os.path.join(MISSING_FOLDER, file.filename)
    with open(file_path, "wb") as f:
        shutil.copyfileobj(file.file, f)

    # 3️⃣ Recompute embeddings
    compute_embeddings()

    # 4️⃣ Save to DB (pseudo code / replace with MongoDB)
    missing_person = {
        "name": f"{first_name} {last_name}",
        "age": age,
        "gender": gender,
        "description": description,
        "last_seen_location": last_seen,
        "last_seen_date": datetime.fromisoformat(date_time),
        "images": [url]
    }
    # save missing_person to MongoDB here

    return {"message": "Missing person registered", "url": url}