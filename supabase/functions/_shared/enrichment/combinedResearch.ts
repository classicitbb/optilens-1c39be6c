import { fetchPlaceDetails, findPlaceForContact } from "./googlePlaceDetails.ts";
import type { PublicWebSource } from "./publicWebResearch.ts";

/** A real answer, not an outage: several businesses fit, so a person must choose. */
export class AmbiguousMatchError extends Error {}

export type ResearchProvider = "google_places" | "openai_web_search";
type Findings = { sources: PublicWebSource[]; summary: string };
/** Web research is injected so this module stays free of Deno-only imports. */
export async function researchProvider(provider: ResearchProvider, apiKey: string, query: string, name: string, _model: string, webResearch?: (query: string) => Promise<Findings>): Promise<Findings> {
  if (provider === "openai_web_search") {
    if (!webResearch) throw new Error("Web research is not available.");
    return webResearch(query);
  }
  const match = await findPlaceForContact(apiKey, query, name);
  if (match.kind === "no_match") return { sources: [], summary: "" };
  if (match.kind === "ambiguous") throw new AmbiguousMatchError(`Google Places found several possible matches (${match.candidates.join("; ")}). Add the city or exact business name to the contact, save, and research again.`);
  const place = await fetchPlaceDetails(apiKey, match.placeId);
  return {
    sources: [{ title: `Google Places: ${place.name}`, url: place.mapsUrl,
      snippet: [place.formattedAddress, place.phone, place.website].filter(Boolean).join(" · "), emails: [] }],
    summary: [place.name, place.formattedAddress && `- Address: ${place.formattedAddress}`, place.phone && `- Phone: ${place.phone}`,
      place.website && `- Website: ${place.website}`].filter(Boolean).join("\n"),
  };
}
