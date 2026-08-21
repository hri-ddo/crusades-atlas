from fastapi import APIRouter

from app.api.routes import health, journey, quiz

api_router = APIRouter()
api_router.include_router(health.router)
api_router.include_router(journey.router)
api_router.include_router(quiz.router)
