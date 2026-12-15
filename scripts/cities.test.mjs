import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CITIES } from '../src/content/cities.js';
import { cityCopy } from '../src/content/cityCopy.js';

const all = CITIES.map((c) => ({ c, nl: cityCopy(c, 'nl'), en: cityCopy(c, 'en') }));

test('titles fit in 65 characters and name the city', () => {
  for (const { c, nl } of all) {
    assert.ok(nl.title.length <= 65, `${c.slug}: ${nl.title.length}`);
    assert.ok(nl.title.includes(c.name), c.slug);
  }
});

test('descriptions fit in 165 characters', () => {
  for (const { c, nl } of all) assert.ok(nl.description.length <= 165, `${c.slug}: ${nl.description.length}`);
});

test('titles and descriptions are unique', () => {
  assert.equal(new Set(all.map((x) => x.nl.title)).size, CITIES.length);
  assert.equal(new Set(all.map((x) => x.nl.description)).size, CITIES.length);
});

test('copy includes the city note and province', () => {
  for (const { c, nl } of all) {
    const text = JSON.stringify(nl);
    assert.ok(text.includes(c.note), c.slug);
    assert.ok(text.includes(c.province), c.slug);
  }
});

test('client section only where real clients exist', () => {
  for (const { c, nl } of all) {
    const has = nl.sections.some((s) => s.id === 'regio');
    assert.equal(has, Boolean(c.clients?.length), c.slug);
  }
  const almere = all.find((x) => x.c.slug === 'almere').nl;
  assert.match(JSON.stringify(almere), /Raffa Personal Training/);
  const denHaag = all.find((x) => x.c.slug === 'den-haag').nl;
  assert.match(JSON.stringify(denHaag), /Rijswijk/);
});

test('no copy mentions Zoetermeer', () => {
  for (const { c, nl, en } of all) assert.doesNotMatch(JSON.stringify([nl, en]), /zoetermeer/i, c.slug);
});
