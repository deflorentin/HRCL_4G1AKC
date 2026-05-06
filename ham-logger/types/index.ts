export interface Contact {
  id: string;
  name: string;
  callsign: string;
  gridLocator: string;
  country: string;
  signal: string;
  notes?: string | null;
  loggedAt: string; // ISO UTC string
  userId: string;
}

export interface User {
  id: string;
  callsign: string;
  name: string;
}

export interface ContactFormData {
  name: string;
  callsign: string;
  gridLocator: string;
  country: string;
  signal: string;
  notes?: string;
}

export interface SearchParams {
  q?: string;
  country?: string;
  from?: string;
  to?: string;
}
