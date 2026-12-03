import { readFileSync } from "node:fs";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

function studio() {
  const window = {
    __dcLogicBase: class {},
    __dcLogicClasses: {} as Record<string, new () => {
      state: Record<string, string | boolean>;
      buildSocialPost: () => string;
      FILE_KEYS: { social: string[] };
    }>,
  };
  vm.runInNewContext(readFileSync("public/ds/studio-logic.js", "utf8"), { window, document });
  return new window.__dcLogicClasses.studio();
}

const photo = "data:image/png;base64,abcd";
describe("Doc Studio Social image placement", () => {
  it.each([
    ["instagram", 1080, 1080],
    ["facebook", 1200, 630],
    ["whatsapp_chat", 1200, 628],
    ["outdoor", 2400, 1200],
  ])("supports background and blank-canvas modes in %s", (smFormat, width, height) => {
    const app = studio();
    Object.assign(app.state, { smFormat, smBackground: photo });
    const branded = app.buildSocialPost();
    expect(branded).toContain(`width:${width}px;height:${height}px`);
    expect(branded).toContain("data-social-background");
    expect(branded).toContain("CLASSIC VISIONS");
    Object.assign(app.state, { smPlainCanvas: true });
    expect(app.buildSocialPost()).not.toContain("CLASSIC VISIONS");
    expect(app.buildSocialPost()).toContain("data-social-content");
  });

  it("keeps a no-text blank canvas image-only and rejects malformed sources", () => {
    const app = studio();
    Object.assign(app.state, { smPlainCanvas: true, smBackground: photo, smHeadline: "", smBody: "", smHandle: "" });
    const html = app.buildSocialPost();
    expect(html).toContain("data-social-background");
    expect(html).not.toContain("data-social-content");
    app.state.smBackground = 'data:image/png;base64,abc" onerror="alert(1)';
    expect(app.buildSocialPost()).not.toContain("onerror");
  });

  it("keeps WhatsApp Status unchanged and saves background preferences with the draft", () => {
    const app = studio();
    app.state.smFormat = "whatsapp_status";
    const existing = app.buildSocialPost();
    Object.assign(app.state, { smPlainCanvas: true, smBackground: photo });
    expect(app.buildSocialPost()).toBe(existing);
    expect(app.FILE_KEYS.social).toEqual(expect.arrayContaining(["smPlainCanvas", "smBackground"]));
  });
});
