export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^dandanplay-x64_(\d+(?:\.\d+)+)\.exe$/im,
		).groups[0],
	github: {
		owner: 'kaedei',
		repo: 'dandanplay',
		method: 'api-list',
		tagRegex: /^windows-/,
		perPage: 100,
		assetRegex: /^dandanplay-x64_[\d.]+\.exe$/i,
	},
});
