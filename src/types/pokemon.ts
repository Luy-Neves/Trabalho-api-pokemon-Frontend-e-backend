// ========================================
// DOMAIN TYPES
// ========================================

export interface PokemonTypeRelation {
  id: number;
  pokemonId: number;
  typeId: number;
  createdAt: string;
  type: PokemonElementType;
}

export interface PokemonElementType {
  id: number;
  name: string;
  color: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface Pokemon {
  id: number;
  name: string;
  height: number; // altura em metros
  weight: number; // peso em kg
  description: string;
  imageUrl: string | null;

  baseHp: number;
  baseAttack: number;
  baseDefense: number;
  baseSpeed: number;

  createdAt: string;
  updatedAt: string;

  PokemonType: PokemonTypeRelation[];
}

// ========================================
// PAGINATION
// ========================================

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// ========================================
// API RESPONSE (GENERIC)
// ========================================

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  pagination?: Pagination;
}

// ========================================
// SPECIFIC RESPONSE
// ========================================

export type PokemonListResponse = ApiResponse<Pokemon[]>;
