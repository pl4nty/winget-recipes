export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^HeidiSQL_(\d+(?:\.\d+)+)_Setup\.exe$/im,
		).groups[0],
	github: {
		owner: 'HeidiSQL',
		repo: 'HeidiSQL',
		method: 'api-latest',
		assetRegex: /^HeidiSQL_[\d.]+_Setup\.exe$/i,
	},
});
