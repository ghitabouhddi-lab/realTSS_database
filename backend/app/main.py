from fastapi import FastAPI
import app.core.python_check
from app.router import api_router

app = FastAPI(title="RealTSS")

app.include_router(api_router)

@app.get("/")
def root():
    return {"message": "API is running"}