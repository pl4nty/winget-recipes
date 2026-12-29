import { basename } from 'node:path';

import 'anthelion/globals';
import { loadGroup } from 'anthelion/packages';
import { $ } from 'bun';

// `BASE=<commit> bun scripts/changed-shards.ts <directory>` prints the package Ids of the shards changed since BASE.
// A bulk edit changes more shards than one run can test, so it prints an evenly spaced sample.
const files = (await $`git diff --name-only --diff-filter=AMR ${process.env.BASE} HEAD -- ${`:(glob)${process.argv[2]}/*.ts`}`.text())
	.split('\n')
	.filter(Boolean);
const ids: string[] = [];
for (const file of files) ids.push(...(file.endsWith('.Group.ts') ? Object.keys(await loadGroup(file)) : [basename(file, '.ts')]));
const step = ids.length > 200 ? ids.length / 50 : 1;
if (step > 1) console.error(`::warning::testing 50 of ${ids.length} changed shards`);
console.log(ids.filter((_, i) => Math.floor(i / step) !== Math.floor((i - 1) / step)).join(' '));
