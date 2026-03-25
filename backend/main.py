"""
AI Global Oil Field Optimization Platform — FastAPI Backend
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import fields, wells, analysis

app = FastAPI(
    title="AI Global Oil Field Optimization Platform",
    description="AI-powered platform for oil field exploration, drilling optimization, and production forecasting.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(fields.router)
app.include_router(wells.router)
app.include_router(analysis.router)


@app.get("/")
def root():
    return {
        "platform": "AI Global Oil Field Optimization Platform",
        "version": "1.0.0",
        "status": "operational",
        "docs": "/docs",
    }


@app.get("/health")
def health():
    return {"status": "healthy", "service": "oil-field-ai-backend"}
