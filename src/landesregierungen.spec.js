import { findRelevantTable } from "./Landesregierungen.res.mjs";

// Mirrors the section layout of https://de.wikipedia.org/wiki/Kabinett_Siegmund:
// a later heading matches "Kabinett" but has no table below it.
const html = `
  <div class="mw-heading mw-heading2"><h2>Mitglieder der Landesregierung</h2></div>
  <table><tbody><tr><th>Amt</th></tr><tr><td>Ministerpräsident</td></tr></tbody></table>
  <div class="mw-heading mw-heading2"><h2>Veränderung gegenüber vorangegangenen Kabinett</h2></div>
  <p>Text only.</p>
  <div class="mw-heading mw-heading2"><h2>Weblinks</h2></div>
`;

describe("findRelevantTable", () => {
  test("skips a matching heading without a table and falls back to the next option", () => {
    const result = findRelevantTable(html);
    expect(result.TAG).toBe("TableHtml");
    expect(result._0).toContain("Ministerpräsident");
  });

  test("throws if no matching heading has a table", () => {
    const noTable = `<div><h2>Kabinett</h2></div><p>nothing</p>`;
    expect(() => findRelevantTable(noTable)).toThrow();
  });
});
