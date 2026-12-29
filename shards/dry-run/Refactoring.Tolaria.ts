export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^Tolaria_(\d+(?:\.\d+)+)_x64-setup\.exe$/im,
		).groups[0],
	github: {
		owner: 'refactoringhq',
		repo: 'tolaria',
		method: 'api-latest',
		assetRegex: /^Tolaria_[\d.]+_x64-setup\.exe$/i,
	},
});
