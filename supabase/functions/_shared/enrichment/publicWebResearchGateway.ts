import type {} from "../ai-gateway/models.d.ts";
import { GatewayError, streamResponse } from "npm:@lovable.dev/ai-gateway@0.1.21";
import { buildResearchRequest, parseResearchSources, parseResearchSummary, type PublicWebSource } from "./publicWebResearch.ts";

/** Cited web research via the Lovable AI Gateway (uses the managed LOVABLE_API_KEY). */
export async function researchPublicWeb(query: string): Promise<{ sources: PublicWebSource[]; summary: string }> {
  let final: unknown = null;
  try {
    const stream = await streamResponse(buildResearchRequest(query));
    for await (const event of stream) {
      if (event.type === "response.completed") final = event.response;
    }
  } catch (error) {
    if (error instanceof GatewayError) throw new Error(`Public web search failed (${error.httpStatus ?? error.code}).`, { cause: error });
    throw error;
  }
  if (!final) throw new Error("Public search returned an incomplete or unexpected response.");
  return { sources: parseResearchSources(final), summary: parseResearchSummary(final) };
}
