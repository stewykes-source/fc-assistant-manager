/**
 * Canonical football data model.
 * Master records describe a game/database snapshot; career records describe
 * what happened inside one save. Never mutate a master record with career data.
 */
export type GameEdition = "FC26" | "FC27" | (string & {});
export type DataGender = "mens" | "womens" | "mixed" | "unknown";
export type DataSource = {
  id: string;
  name: string;
  version?: string;
  uri?: string;
  licence?: string;
  importedAt: string;
  checksum?: string;
};
export type DatabaseSnapshot = {
  id: string;
  gameEdition: GameEdition;
  label: string;
  gender: DataGender;
  sourceId: string;
  createdAt: string;
  playerCount: number;
};
export type MasterPlayer = {
  id: string;
  sourcePlayerId?: string;
  snapshotId: string;
  name: string;
  age?: number;
  dateOfBirth?: string;
  nationalityIds: string[];
  primaryPosition: string;
  positions: string[];
  clubId?: string;
  overall?: number;
  potential?: number;
  attributes: Record<string, number>;
  playStyleIds: string[];
  preferredFoot?: "Left" | "Right";
  weakFoot?: number;
  skillMoves?: number;
  gender: "mens" | "womens" | "unknown";
};
export type CareerPlayerState = {
  id: string;
  careerId: string;
  masterPlayerId?: string;
  sourcePlayerId?: string;
  displayName: string;
  age: number;
  positions: string[];
  clubId?: string;
  overall: number;
  potential?: number;
  attributes: Record<string, number>;
  morale?: number;
  fitness?: number;
  sharpness?: number;
  contractExpiry?: string;
  updatedAt: string;
  generated: boolean;
};
export type Career = {
  id: string;
  name: string;
  gameEdition: GameEdition;
  createdAt: string;
  currentSeason?: string;
  managerName?: string;
  clubId?: string;
};
export type ImportReport = {
  sourceId: string;
  snapshotId: string;
  accepted: number;
  rejected: number;
  warnings: string[];
  errors: string[];
};
