from typing import Literal

from pydantic import BaseModel, ConfigDict, Field
from pydantic.alias_generators import to_camel

LatLng = tuple[float, float]
TerritorySide = Literal["christian", "muslim", "byzantine"]
LeaderSide = Literal["christian", "muslim"]


class CamelModel(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
        serialize_by_alias=True,
    )


class Leader(CamelModel):
    name: str
    title: str
    side: LeaderSide


class Leaders(CamelModel):
    christian: Leader
    muslim: Leader


class QuizQuestion(CamelModel):
    question: str
    options: list[str] = Field(min_length=4, max_length=4)
    correct_index: int = Field(ge=0, le=3)
    explain: str


class PublicQuiz(CamelModel):
    question: str
    options: list[str]


class LocationRecord(CamelModel):
    id: str
    name: str
    short_label: str
    chip_label: str
    appears_year: int
    years_label: str
    coords: LatLng
    overview: str
    background: str
    key_event: str
    immediate_result: str
    significance: str
    memorable_fact: str
    story: list[str] = Field(min_length=3, max_length=3)
    leaders: Leaders
    quiz: QuizQuestion


class PublicLocation(CamelModel):
    id: str
    name: str
    short_label: str
    chip_label: str
    appears_year: int
    years_label: str
    coords: LatLng
    overview: str
    background: str
    key_event: str
    immediate_result: str
    significance: str
    memorable_fact: str
    story: list[str]
    leaders: Leaders
    quiz: PublicQuiz


class RouteBranch(CamelModel):
    id: str
    name: str
    path: list[LatLng]


class RouteRecord(CamelModel):
    id: str
    name: str
    color: str
    start_year: int
    end_year: int
    branches: list[RouteBranch]


class TerritoryPolygon(CamelModel):
    id: str
    side: TerritorySide
    name: str
    controller: str
    period_label: str
    summary: str
    background: str
    history: list[str] = Field(min_length=3, max_length=3)
    significance: str
    positions: list[LatLng]


class TerritoryCheckpoint(CamelModel):
    year: int
    polygons: list[TerritoryPolygon]


class MapConfig(CamelModel):
    center: LatLng
    zoom: int
    year_min: int
    year_max: int
    side_colors: dict[TerritorySide, str]


class JourneyPayload(CamelModel):
    map: MapConfig
    locations: list[PublicLocation]
    routes: list[RouteRecord]
    territories: list[TerritoryCheckpoint]


class QuizAnswerRequest(CamelModel):
    selected_index: int = Field(ge=0, le=3)


class QuizAnswerResponse(CamelModel):
    correct: bool
    correct_index: int
    explain: str
    selected_index: int
