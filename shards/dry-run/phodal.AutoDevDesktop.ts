export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^AutoDev\.Desktop-(\d+(?:\.\d+)+)\.msi$/im,
		).groups[0],
	github: {
		owner: 'phodal',
		repo: 'auto-dev',
		method: 'api-latest',
		assetRegex: /^AutoDev\.Desktop-[\d.]+\.msi$/i,
	},
});
