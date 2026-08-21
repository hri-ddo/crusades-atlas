export type LatLng = [number, number]
export type TerritorySide = 'christian' | 'muslim' | 'byzantine'
export type LeaderSide = 'christian' | 'muslim'

export interface Leader {
  name: string
  title: string
  side: LeaderSide
}

export interface PublicQuiz {
  question: string
  options: [string, string, string, string] | string[]
}

export interface CrusadeLocation {
  id: string
  name: string
  shortLabel: string
  chipLabel: string
  appearsYear: number
  yearsLabel: string
  coords: LatLng
  overview: string
  background: string
  keyEvent: string
  immediateResult: string
  significance: string
  memorableFact: string
  story: [string, string, string] | string[]
  leaders: {
    christian: Leader
    muslim: Leader
  }
  quiz: PublicQuiz
}

export interface CrusadeRouteBranch {
  id: string
  name: string
  path: LatLng[]
}

export interface CrusadeRoute {
  id: string
  name: string
  color: string
  startYear: number
  endYear: number
  branches: CrusadeRouteBranch[]
}

export interface TerritoryPolygon {
  id: string
  side: TerritorySide
  name: string
  controller: string
  periodLabel: string
  summary: string
  background: string
  history: [string, string, string] | string[]
  significance: string
  positions: LatLng[]
}

export interface TerritoryCheckpoint {
  year: number
  polygons: TerritoryPolygon[]
}

export interface MapConfig {
  center: LatLng
  zoom: number
  yearMin: number
  yearMax: number
  sideColors: Record<TerritorySide, string>
}

export interface JourneyPayload {
  map: MapConfig
  locations: CrusadeLocation[]
  routes: CrusadeRoute[]
  territories: TerritoryCheckpoint[]
}

export interface QuizAnswerResponse {
  correct: boolean
  correctIndex: number
  explain: string
  selectedIndex: number
}

export function getActiveLocations(
  locations: CrusadeLocation[],
  year: number,
): CrusadeLocation[] {
  return locations.filter((location) => location.appearsYear <= year)
}

export function getRoutesForYear(
  routes: CrusadeRoute[],
  year: number,
): CrusadeRoute[] {
  return routes.filter((route) => route.startYear <= year)
}

export function isRouteActive(route: CrusadeRoute, year: number): boolean {
  return route.startYear <= year && year <= route.endYear
}

export function getTerritoriesForYear(
  checkpoints: TerritoryCheckpoint[],
  year: number,
): TerritoryPolygon[] {
  if (checkpoints.length === 0) return []
  let chosen = checkpoints[0]
  for (const checkpoint of checkpoints) {
    if (checkpoint.year <= year) chosen = checkpoint
    else break
  }
  return chosen.polygons
}
