import { newestRelease } from '../../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'postgresql-interfaces',
			repo: 'psqlodbc',
			asset: /^psqlodbc(?:-setup\.exe|_x(?:86|64)\.msi)$/,
			version: { tag: /^REL-(\d+_\d+_\d+)-mimalloc$/ },
		}),
	version: ({ version }) => version.replaceAll('_', '.'),
	urls: ({ data: { urls } }) => urls,
});
