import { EXECUTIVES, COMMITTEES } from "./content/org.js";

export const officers = [
  ...Object.values(EXECUTIVES).map(person => ({ ...person, group: "Executive Board" })),
  ...COMMITTEES.flatMap(c => [c.head, ...c.team].filter(p => p.name).map(person => ({
    ...person, group: c.name + " Committee",
  }))),
].map(person => ({
  ...person,
  slug: person.name.toLowerCase().replaceAll(".", "").replaceAll(" ", "-"),
}));

// A replacement in an admin slot must never inherit the previous person's QR.
export function profileFor(person) {
  return officers.find(p => p.name === person.name && p.role === person.role);
}
