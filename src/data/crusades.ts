/**
 * Frontend types and helpers for the Crusades journey.
 * Canonical location / route / territory data lives in FastAPI:
 * `backend/app/data/dataset.py` and is served from `/api/v1/journey`.
 */
export {
  getActiveLocations,
  getTerritoriesForYear,
  type CrusadeLocation,
  type CrusadeRoute,
  type JourneyPayload,
  type LatLng,
  type Leader,
  type MapConfig,
  type PublicQuiz,
  type QuizAnswerResponse,
  type TerritoryCheckpoint,
  type TerritoryPolygon,
  type TerritorySide,
} from '../types/crusades'
