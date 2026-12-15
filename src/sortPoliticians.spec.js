import { sortPoliticians } from "./Landesregierungen.res.mjs";

const politician = (amt, name) => ({
  amt,
  name,
  imageUrl: `https://example.org/${name}.jpg`,
  party: "XYZ",
});

describe("sortPoliticians", () => {
  const ministerpraesident = politician("Ministerpräsident", "Anna A");
  const bildung = politician("Minister für Bildung", "Bert B");
  const inneres = politician("Minister für Inneres", "Carla C");
  const zweiterStv = politician("Zweiter Stellvertreter", "Dirk D");

  test("sorts by amt", () => {
    const sorted = sortPoliticians([
      zweiterStv,
      ministerpraesident,
      inneres,
      bildung,
    ]);

    expect(sorted.map((p) => p.amt)).toEqual([
      "Minister für Bildung",
      "Minister für Inneres",
      "Ministerpräsident",
      "Zweiter Stellvertreter",
    ]);
  });

  test("a moved Wikipedia row does not change the result", () => {
    // Wikipedia moved the Chef der Staatskanzlei below the second deputy
    const chef = politician(
      "Minister für Bundes- und Europaangelegenheiten und Chef der Staatskanzlei",
      "Eva E",
    );
    const before = [inneres, chef, zweiterStv, bildung];
    const after = [inneres, zweiterStv, chef, bildung];

    expect(sortPoliticians(after)).toEqual(sortPoliticians(before));
  });

  test("breaks ties on the same amt by name", () => {
    const first = politician("Staatsminister", "Anna A");
    const second = politician("Staatsminister", "Zoe Z");

    expect(sortPoliticians([second, first])).toEqual([first, second]);
    expect(sortPoliticians([first, second])).toEqual([first, second]);
  });

  test("does not mutate the input array", () => {
    const input = [zweiterStv, bildung];

    sortPoliticians(input);

    expect(input).toEqual([zweiterStv, bildung]);
  });

  test("returns an empty array for no politicians", () => {
    expect(sortPoliticians([])).toEqual([]);
  });
});
