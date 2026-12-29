export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^skiff_(\d+(?:\.\d+)+)_x64-setup\.exe$/im,
		).groups[0],
	github: {
		owner: 'DrizzleTime',
		repo: 'Skiff',
		method: 'api-latest',
		assetRegex: /^skiff_[\d.]+_x64-setup\.exe$/i,
	},
});
