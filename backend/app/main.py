from fastapi import FastAPI
from app.router import api_router

app = FastAPI(title="Project API")

app.include_router(api_router)

@app.get("/")
def root():
    return {"message": "API is running"}