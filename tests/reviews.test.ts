import assert from 'node:assert/strict';
import test from 'node:test';
import { review } from '../src/reviews.ts';

const visit = {
  date: '2026-11-08',
  bread: { type: 'Sourdough', free: true },
  Heath: { Bread: 10, Bath: 0, Beyond: 7.5 },
  Maddy: { Bread: 6, Bath: null, Beyond: 9.5 },
};
const place = { name: 'Flour House', location: 'Yarmouth, ME', visits: [visit] };

test('restaurant websites are optional and only accept web links', () => {
  const website = 'https://example.com/yarmouth';
  assert.equal(review({ ...place, website }).website, website);
  assert.equal(review(place).website, undefined);
  assert.throws(() => review({ ...place, website: 'javascript:alert(1)' }));
});

test('each category has equal weight, but only shared ratings contribute to disagreement', () => {
  const result = review(place);
  assert.deepEqual(result.scores, [8, 0, 8.5]);
  assert.equal(result.overall, 5.5);
  assert.equal(result.gap, 3);
  assert.equal(result.people[1].overall, 7.75);
});

test('photos belong only to the latest visit, in the order provided', () => {
  const photos = [
    { file: 'sourdough.webp', label: 'Bread', caption: 'The crust' },
    { file: 'dining-room.webp', caption: 'Our table' },
  ];
  const withPhotos = { ...visit, photos };
  assert.deepEqual(review({ ...place, visits: [withPhotos] }).photos, photos);
  const revisit = { ...visit, date: '2026-12-01' };
  assert.deepEqual(review({ ...place, visits: [revisit, withPhotos] }).photos, []);
});

test('only the newest visit counts, even when it has no bread or shared ratings', () => {
  const latest = {
    date: '2027-01-01', bread: null,
    Heath: { Bread: null, Bath: 6, Beyond: null },
    Maddy: { Bread: null, Bath: null, Beyond: 9 },
  };
  const result = review({ ...place, visits: [visit, latest, { ...visit, date: '2026-12-02' }] });
  assert.deepEqual(result.scores, [null, 6, 9]);
  assert.equal(result.overall, 7.5);
  assert.equal(result.gap, null);
});

test('reject invalid scores and ambiguous bread service before publishing', () => {
  for (const Bath of [-0.5, 1.25, 10.5]) {
    assert.throws(() => review({ ...place, visits: [{ ...visit, Heath: { ...visit.Heath, Bath } }] }));
  }
  for (const bread of [null, { type: 'Sourdough' }]) {
    assert.throws(() => review({ ...place, visits: [{ ...visit, bread }] }));
  }
});
