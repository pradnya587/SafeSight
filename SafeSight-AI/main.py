from fastapi import FastAPI
from routes import missing_routes, found_routes


app = FastAPI()

app.include_router(missing_routes.router, prefix="/api/missing", tags=["missing"])
app.include_router(found_routes.router, prefix="/api/found", tags=["found"])