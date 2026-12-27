// Keep the complete input. Infer a town only when it has a recognizable boundary.
const towns = [
  "Spokane Valley",
  "Airway Heights",
  "Cheney",
  "Deer Park",
  "Liberty Lake",
  "Mead",
  "Medical Lake",
  "Millwood",
  "Nine Mile Falls",
  "Otis Orchards",
  "Spangle",
  "Spokane",
  "Elk",
  "Colbert",
  "Greenacres",
  "Newman Lake",
  "Veradale",
  "Chattaroy",
  "Fairfield",
  "Latah",
  "Rockford",
  "Waverly",
  "Four Lakes",
  "Athol",
  "Coeur d'Alene",
  "Dalton Gardens",
  "Harrison",
  "Hauser",
  "Hayden Lake",
  "Hayden",
  "Post Falls",
  "Rathdrum",
  "Spirit Lake",
  "Worley",
  "State Line",
  "Coeur d Alene",
].sort((a, b) => b.length - a.length);
const norm = (s: string) =>
  s.toLowerCase().replace(/[’']/g, "").replace(/\s+/g, " ").trim();
export function propertyAddress(input: string) {
  const address = input.trim();
  const m = address.match(
    /\b(WA|Washington|ID|Idaho)\b(?:[ ,]+(\d{5}(?:-\d{4})?))?$/i,
  );
  if (!m) return null;
  const state = /^w/i.test(m[1]) ? "WA" : "ID";
  const line = address
    .slice(0, m.index)
    .replace(/[,\s]+$/, "")
    .replace(/\s+/g, " ");
  const parts = line.split(/\s*,\s*/);
  const town = towns.find((t) => norm(line).endsWith(" " + norm(t)));
  const tail = parts.length > 1 ? parts[parts.length - 1] : "";
  let city = town || (/^[a-z][a-z .'’-]+$/i.test(tail) ? tail : "");
  if (city === "Coeur d Alene") city = "Coeur d'Alene";
  if (
    !city ||
    !/\d/.test(line) ||
    !/[a-z]/i.test(
      line.slice(0, Math.max(0, line.length - (town || tail).length)),
    )
  )
    return null;
  return { address, city, state, zip: m[2] || "" };
}
