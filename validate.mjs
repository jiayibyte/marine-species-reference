import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const data = JSON.parse(readFileSync('marine-species-reference.json', 'utf8'));
assert.equal(data.license, 'MIT');
assert.equal(data.totalCount, 180);
assert.equal(data.speciesCount, 120);
assert.equal(data.coralsCount, 60);
assert.equal(data.species.length, 120);
assert.equal(data.corals.length, 60);

const speciesCsvLines = readFileSync('marine-species.csv', 'utf8').trim().split('\n');
const coralsCsvLines = readFileSync('marine-corals.csv', 'utf8').trim().split('\n');
assert.equal(speciesCsvLines.length, 121, 'Expected header + 120 species rows');
assert.equal(coralsCsvLines.length, 61, 'Expected header + 60 coral rows');

for (const s of data.species) {
  assert.ok(s.id && s.name && s.scientificName, `Invalid species row: ${s.id}`);
  assert.ok(s.minTankGallonsUS > 0 && s.minTankLiters > 0);
  assert.equal(s.salinitySG.length, 2);
  assert.ok(s.salinitySG[0] >= 1.018 && s.salinitySG[1] <= 1.030);
  assert.equal(s.tempRangeC.length, 2);
  assert.ok(s.tempRangeC[0] < s.tempRangeC[1]);
}

for (const c of data.corals) {
  assert.ok(c.id && c.name && c.scientificName, `Invalid coral row: ${c.id}`);
  assert.equal(c.parRange.length, 2);
  assert.ok(c.parRange[0] <= c.parRange[1]);
}

console.log(`OK: validated ${data.species.length} marine species + ${data.corals.length} corals (schema ${data.schemaVersion})`);
