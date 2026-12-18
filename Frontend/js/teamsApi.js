import { request } from "./apiClient";

// [{ id, name, slug, focus, description, recruitment_club, logo_url,
//    is_recruiting, application_url, contact_email }, ...]
export function fetchCompetitionTeams() {
  return request("/competition-teams/");
}
