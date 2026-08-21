from fastapi import APIRouter, Depends

from app.schemas.crusades import JourneyPayload, PublicLocation
from app.services.journey import JourneyService, get_journey_service

router = APIRouter(tags=["journey"])


@router.get("/journey", response_model=JourneyPayload)
def get_journey(
    service: JourneyService = Depends(get_journey_service),
) -> JourneyPayload:
    return service.journey()


@router.get("/locations", response_model=list[PublicLocation])
def list_locations(
    service: JourneyService = Depends(get_journey_service),
) -> list[PublicLocation]:
    return [service.to_public(location) for location in service.locations]


@router.get("/locations/{location_id}", response_model=PublicLocation)
def get_location(
    location_id: str,
    service: JourneyService = Depends(get_journey_service),
) -> PublicLocation:
    return service.to_public(service.get_location(location_id))
