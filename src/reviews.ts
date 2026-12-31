import { z } from 'astro/zod';

export const categories = ['Bread', 'Bath', 'Beyond'] as const;

const text = z.string().trim().min(1);
const score = z.number().min(0).max(10).multipleOf(0.5).nullable();
const rating = z.strictObject({
  Bread: score,
  Bath: score,
  Beyond: score,
  comment: text.optional(),
});

const visit = z.strictObject({
  date: z.iso.date(),
  bread: z.strictObject({ type: text, free: z.boolean() }).nullable(),
  photos: z.array(z.strictObject({
    file: z.string().regex(/^[\w-]+\.webp$/),
    label: text.optional(),
    caption: text,
  })).default([]),
  Heath: rating,
  Maddy: rating,
}).refine(v => v.bread || (v.Heath.Bread === null && v.Maddy.Bread === null), {
  message: 'If bread was rated, include its type and whether it was free.',
});

const restaurant = z.strictObject({
  name: text,
  location: text,
  website: z.httpUrl().optional(),
  visits: z.array(visit).min(1),
});

function mean(values: (number | null)[]) {
  const rated = values.filter(value => value !== null);
  return rated.length ? rated.reduce((sum, value) => sum + value, 0) / rated.length : null;
}

export function review(data: unknown) {
  const { name, location, website, visits } = restaurant.parse(data);
  const latest = visits.reduce((a, b) => a.date > b.date ? a : b);
  const people = (['Heath', 'Maddy'] as const).map(who => {
    const scores = categories.map(category => latest[who][category]);
    return { who, scores, overall: mean(scores), comment: latest[who].comment };
  });
  const scores = categories.map((_, i) => mean(people.map(person => person.scores[i])));
  const gap = mean(categories.map(category => {
    const a = latest.Heath[category];
    const b = latest.Maddy[category];
    return a === null || b === null ? null : Math.abs(a - b);
  }));
  return {
    name, location, website, date: latest.date, bread: latest.bread, photos: latest.photos,
    people, scores, overall: mean(scores), gap,
  };
}
