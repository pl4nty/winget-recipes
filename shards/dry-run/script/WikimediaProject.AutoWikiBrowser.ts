import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';
import ky from 'ky';

// Releases are filed as AutoWikiBrowser<digits>/AutoWikiBrowser<digits>.zip
// (6510 = 6.5.1.0); the Snapshots folder holds nightly builds and is skipped.
export default defineShard(async () => {
	const feed = await ky(
		'https://sourceforge.net/projects/autowikibrowser/rss?path=/autowikibrowser',
		{
			timeout: 60_000,
			retry: 3,
		},
	).text();

	const {
		groups: [build],
	} = match(feed, /\/autowikibrowser\/AutoWikiBrowser(\d{4})\/AutoWikiBrowser\1\.zip/);

	return {
		version: build.split('').join('.'),
		urls: () => [
			`https://downloads.sourceforge.net/project/autowikibrowser/autowikibrowser/AutoWikiBrowser${build}/AutoWikiBrowser${build}.zip`,
		],
	};
});
