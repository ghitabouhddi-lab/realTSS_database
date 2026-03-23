from app.core.python_check import check_python_version
from app.router import api_router
from fastapi import FastAPI

check_python_version()

app = FastAPI(title="RealTSS")

app.include_router(api_router)


@app.get("/")
def root():
    return {"message": "API is running"}
