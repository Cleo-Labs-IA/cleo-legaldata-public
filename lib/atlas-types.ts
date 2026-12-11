export interface AtlasAuthority {
  name: string;
  acronym: string | null;
  website: string | null;
  type: string | null;
}
export interface AtlasCountry {
  code: string;
  name: string;
  flag: string;
  lat: number | null;
  lng: number | null;
  regulations: number;
  documents: number;
  authorities: AtlasAuthority[];
}
export interface AtlasData {
  as_of: string;
  countries: AtlasCountry[];
}
