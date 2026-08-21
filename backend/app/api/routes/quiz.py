from fastapi import APIRouter, Depends

from app.schemas.crusades import QuizAnswerRequest, QuizAnswerResponse
from app.services.journey import JourneyService, get_journey_service

router = APIRouter(tags=["quiz"])


@router.post("/quiz/{location_id}/answer", response_model=QuizAnswerResponse)
def answer_quiz(
    location_id: str,
    payload: QuizAnswerRequest,
    service: JourneyService = Depends(get_journey_service),
) -> QuizAnswerResponse:
    return service.grade_quiz(location_id, payload.selected_index)
