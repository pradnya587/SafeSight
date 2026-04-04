from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class MissingPerson(BaseModel):
    name: str
    age: int
    gender: str
    description: Optional[str]
    last_seen_location: str
    last_seen_date: datetime
    images: List[str]

class FoundPerson(BaseModel):
    image: str  # Cloudinary URL
    location: str
    date: datetime
    description: Optional[str]
    matches: Optional[List[dict]] = []