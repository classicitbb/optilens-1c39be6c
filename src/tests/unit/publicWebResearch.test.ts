import { describe, expect, it } from "vitest";
import { buildResearchQuery, parseResearchSources, buildResearchRequest } from "../../../supabase/functions/_shared/enrichment/publicWebResearch";

describe("Public web contact research", () => {
  it("uses company and location context to distinguish people", () => {
    expect(buildResearchQuery({ name: "Alex Example", business_name: "Example Optical", city: "Bridgetown", country_code: "BB" }))
      .toBe("Alex Example Example Optical Bridgetown BB");
  });
  const answer = (text: string, annotations: unknown[]) => ({ status: "completed", output: [
    { type: "web_search_call", status: "completed" },
    { type: "message", content: [{ type: "output_text", text, annotations }] },
  ] });
  const citation = (url: string, start: number, end: number) => ({ type: "url_citation", title: "Example", url, start_index: start, end_index: end });
  it("returns cited paragraphs and candidates without trusting unsafe or model-invented URLs", () => {
    const text = "Email alex@example.com [1]\nOther unrelated bad@example.com [2]";
    const sources = parseResearchSources(answer(text, [
      citation("https://example.com/team", text.indexOf("[1]"), text.indexOf("[1]") + 3),
      citation("https://example.com/team", text.indexOf("[1]"), text.indexOf("[1]") + 3),
      citation("javascript:alert(1)", text.indexOf("[2]"), text.length),
      citation("https://user:secret@example.com", 0, 3),
      citation("https://invalid.example", -1, 3), null,
    ]));
    expect(sources).toEqual([{ title: "Example", url: "https://example.com/team", snippet: "AI search suggestion: Email alex@example.com", emails: ["alex@example.com"] }]);
    expect(parseResearchSources(answer("Invented https://invented.example and guess@example.com", []))).toEqual([]);
  });
  it("rejects incomplete and ungrounded responses and handles a searched no-match", () => {
    expect(() => parseResearchSources(null)).toThrow("unexpected response");
    expect(() => parseResearchSources({ status: "incomplete", output: [] })).toThrow("incomplete");
    expect(() => parseResearchSources({ status: "completed", output: [] })).toThrow("web search evidence");
    expect(parseResearchSources(answer("No relevant matches.", []))).toEqual([]);
  });
  it("caps sources at eight and keeps emails with their cited paragraph", () => {
    const lines = Array.from({ length: 10 }, (_, i) => `Email person${i}@example.com [${i}]`);
    const text = lines.join("\n");
    const sources = parseResearchSources(answer(text, lines.map((_, i) => {
      const start = text.indexOf(`[${i}]`);
      return citation(`https://example.com/${i}`, start, start + 3);
    })));
    expect(sources).toHaveLength(8);
    expect(sources[1].emails).toEqual(["person1@example.com"]);
  });
  it("asks the gateway for required, bounded web search on the research model", () => {
    expect(buildResearchRequest("Alex Example")).toMatchObject({ model: "openai/gpt-5.5", tools: [{ type: "web_search", search_context_size: "medium" }], tool_choice: "required", max_tool_calls: 4, max_output_tokens: 2500 });
  });
});
