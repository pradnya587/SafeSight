import os
import pickle
from deepface import DeepFace
import numpy as np

MISSING_FOLDER = "missing_images"
EMBEDDINGS_FILE = "missing_embeddings.pkl"

def compute_embeddings():
    embeddings = {}
    for img in os.listdir(MISSING_FOLDER):
        try:
            emb = DeepFace.represent(
                img_path=os.path.join(MISSING_FOLDER, img),
                model_name="Facenet",
                enforce_detection=False
            )[0]["embedding"]
            embeddings[img] = emb
        except Exception as e:
            print(f"Skipped {img}: {e}")
    with open(EMBEDDINGS_FILE, "wb") as f:
        pickle.dump(embeddings, f)
    print("Embeddings updated!")

def load_embeddings():
    import pickle
    if os.path.exists(EMBEDDINGS_FILE):
        with open(EMBEDDINGS_FILE, "rb") as f:
            return pickle.load(f)
    return {}
    
def cosine_similarity(emb1, emb2):
    return np.dot(emb1, emb2) / (np.linalg.norm(emb1) * np.linalg.norm(emb2))