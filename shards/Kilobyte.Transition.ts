export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^kilobyte-transition-(\d+(?:\.\d+)+)-windows-x64\.zip$/im,
		).groups[0],
	github: {
		owner: 'jgm240',
		repo: 'kilobyte',
		method: 'api-list',
		tagRegex: /^windows-v/,
		perPage: 100,
		assetRegex: /^kilobyte-transition-[\d.]+-windows-x64\.zip$/i,
	},
});
