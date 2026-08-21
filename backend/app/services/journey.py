from functools import lru_cache

from fastapi import HTTPException, status

from app.data.dataset import (
    LOCATIONS,
    MAP_CENTER,
    MAP_ZOOM,
    ROUTES,
    SIDE_COLORS,
    TERRITORY_CHECKPOINTS,
    YEAR_MAX,
    YEAR_MIN,
)
from app.schemas.crusades import (
    JourneyPayload,
    LocationRecord,
    MapConfig,
    PublicLocation,
    PublicQuiz,
    QuizAnswerResponse,
    RouteRecord,
    TerritoryCheckpoint,
    TerritoryPolygon,
)


class JourneyService:
    def __init__(self) -> None:
        self.locations = [LocationRecord.model_validate(item) for item in LOCATIONS]
        self.routes = [RouteRecord.model_validate(item) for item in ROUTES]
        self.territories = [
            TerritoryCheckpoint.model_validate(item) for item in TERRITORY_CHECKPOINTS
        ]
        self._by_id = {location.id: location for location in self.locations}

    def get_location(self, location_id: str) -> LocationRecord:
        location = self._by_id.get(location_id)
        if location is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Unknown location: {location_id}",
            )
        return location

    def to_public(self, location: LocationRecord) -> PublicLocation:
        return PublicLocation(
            id=location.id,
            name=location.name,
            short_label=location.short_label,
            chip_label=location.chip_label,
            appears_year=location.appears_year,
            years_label=location.years_label,
            coords=location.coords,
            overview=location.overview,
            background=location.background,
            key_event=location.key_event,
            immediate_result=location.immediate_result,
            significance=location.significance,
            memorable_fact=location.memorable_fact,
            story=location.story,
            leaders=location.leaders,
            quiz=PublicQuiz(
                question=location.quiz.question,
                options=location.quiz.options,
            ),
        )

    def journey(self) -> JourneyPayload:
        return JourneyPayload(
            map=MapConfig(
                center=MAP_CENTER,
                zoom=MAP_ZOOM,
                year_min=YEAR_MIN,
                year_max=YEAR_MAX,
                side_colors=SIDE_COLORS,
            ),
            locations=[self.to_public(location) for location in self.locations],
            routes=self.routes,
            territories=self.territories,
        )

    def grade_quiz(self, location_id: str, selected_index: int) -> QuizAnswerResponse:
        location = self.get_location(location_id)
        correct_index = location.quiz.correct_index
        return QuizAnswerResponse(
            correct=selected_index == correct_index,
            correct_index=correct_index,
            explain=location.quiz.explain,
            selected_index=selected_index,
        )

    def territories_for_year(self, year: int) -> list[TerritoryPolygon]:
        chosen = self.territories[0]
        for checkpoint in self.territories:
            if checkpoint.year <= year:
                chosen = checkpoint
            else:
                break
        return chosen.polygons


@lru_cache
def get_journey_service() -> JourneyService:
    return JourneyService()
