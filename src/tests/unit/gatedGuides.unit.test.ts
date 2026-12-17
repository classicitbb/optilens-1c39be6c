import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";

// Sign-in-only guides must not carry their text in the page file: page files
// are downloadable by any visitor, signed in or not.
const GATED_GUIDES = ["TracingCuttingGuidePage", "LabProcessOverviewPage", "LensOrderingTipsPage"];

const proseIn = (file: string) => {
  const source = readFileSync(file, "utf8");
  const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const found: string[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isImportDeclaration(node)) return;
    if (ts.isJsxText(node) && /[A-Za-z]/.test(node.text)) found.push(node.text.trim());
    if (ts.isStringLiteral(node) && /^[A-Z][^-:/[\]]*\s\S+\s\S+\s\S+/.test(node.text)) found.push(node.text);
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return found;
};

describe("sign-in-only guides", () => {
  it.each(GATED_GUIDES)("%s keeps its text out of the page file", (name) => {
    expect(proseIn(path.join(process.cwd(), "src/pages/professionals", `${name}.tsx`))).toEqual([]);
  });

  it("stay behind the sign-in check and out of the public search index", () => {
    const routes = readFileSync(path.join(process.cwd(), "src/routes/public/PublicRoutes.tsx"), "utf8");
    const index = readFileSync(path.join(process.cwd(), "src/lib/generated/publicContentIndex.ts"), "utf8");
    for (const name of GATED_GUIDES) {
      expect(routes).toContain(`<ProtectedRoute><${name} /></ProtectedRoute>`);
      expect(index).not.toContain(`${name}.tsx`);
    }
  });
});
